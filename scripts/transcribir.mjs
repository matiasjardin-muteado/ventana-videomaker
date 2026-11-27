// Transcribe la narración de un video con Whisper, en esta computadora (sin
// servicios externos ni costo), y guarda en qué momento se dice cada palabra.
// Con esos tiempos se sincronizan las escenas con la voz.
//
// Uso:  npm run transcribir -- <carpeta-del-video> [modelo]
// Ej.:  npm run transcribir -- 000-prueba
//
// Lee   public/<carpeta>/narracion.(wav|mp3|m4a|aac|ogg|flac)
// Crea  src/videos/<carpeta>/narracion.json
//
// También acepta la ruta de un audio cualquiera (por ejemplo, una grabación
// sin editar) y guarda los tiempos al lado, en <audio>.palabras.json.
// Modelos: "small" (rápido) o "large-v3-turbo" (más preciso, 1,6 GB).
//
// Para transcribir solo un pedazo:  --desde 55.8 --hasta 61.7  (en segundos).
// Sirve para ver qué se dijo en un hueco que la transcripción completa saltea.

import { registerMediabunnyServer } from "@mediabunny/server";
import {
  WHISPER_WEBGPU_SAMPLE_RATE,
  canUseWhisperWebGpu,
  downloadWhisperModel,
  loadWhisperModel,
  toCaptions,
  transcribe,
} from "@remotion/whisper-webgpu";
import {
  ALL_FORMATS,
  Conversion,
  FilePathSource,
  Input,
  NullTarget,
  Output,
  WavOutputFormat,
} from "mediabunny";
import { existsSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const FPS = 30;
const EXTENSIONES = ["wav", "mp3", "m4a", "aac", "ogg", "flac"];

const argumentos = process.argv.slice(2);
const opcion = (nombre) => {
  const i = argumentos.indexOf(`--${nombre}`);
  if (i === -1) return null;
  const valor = Number(argumentos[i + 1]);
  argumentos.splice(i, 2);
  return valor;
};
// Para transcribir solo un pedazo (por ejemplo, un hueco sospechoso).
const desde = opcion("desde");
const hasta = opcion("hasta");
const [origen, model = "small"] = argumentos;
if (!origen) {
  console.error("Falta la carpeta del video. Ej.: npm run transcribir -- 000-prueba");
  process.exit(1);
}

// `origen` puede ser la carpeta de un video o la ruta de cualquier audio.
const esArchivo = existsSync(origen) && statSync(origen).isFile();
const audio = esArchivo
  ? origen
  : EXTENSIONES.map((ext) =>
      path.join("public", origen, `narracion.${ext}`),
    ).find((ruta) => existsSync(ruta));
if (!audio) {
  console.error(
    `No encontré la narración. Guardala como public/${origen}/narracion.wav (o .mp3 / .m4a).`,
  );
  process.exit(1);
}
const salida = esArchivo
  ? origen.replace(/\.[^.]+$/, "") + ".palabras.json"
  : path.join("src", "videos", origen, "narracion.json");

registerMediabunnyServer();

const support = await canUseWhisperWebGpu();
if (!support.supported) {
  throw new Error(support.detailedReason);
}

// Decodifica el audio a mono de 16 kHz, que es lo que espera Whisper.
const chunks = [];
const input = new Input({
  formats: ALL_FORMATS,
  source: new FilePathSource(audio),
});
const audioTrack = await input.getPrimaryAudioTrack();
if (audioTrack === null) {
  throw new Error(`${audio} no tiene pista de audio.`);
}

const conversion = await Conversion.init({
  input,
  output: new Output({
    format: new WavOutputFormat(),
    target: new NullTarget(),
  }),
  video: { discard: true },
  audio: (track) => {
    if (track.id !== audioTrack.id) {
      return { discard: true };
    }

    return {
      codec: "pcm-f32",
      forceTranscode: true,
      numberOfChannels: 1,
      sampleFormat: "f32",
      sampleRate: WHISPER_WEBGPU_SAMPLE_RATE,
      process: (sample) => {
        const waveform = new Float32Array(
          sample.allocationSize({ format: "f32", planeIndex: 0 }) /
            Float32Array.BYTES_PER_ELEMENT,
        );
        sample.copyTo(waveform, { format: "f32", planeIndex: 0 });
        chunks.push({
          startFrame: Math.round(sample.timestamp * WHISPER_WEBGPU_SAMPLE_RATE),
          waveform,
        });
        return sample;
      },
    };
  },
});

if (!conversion.isValid) {
  throw new Error(`No se pudo decodificar el audio de ${audio}.`);
}

await conversion.execute();
input.dispose();

const waveformLength = chunks.reduce(
  (max, chunk) => Math.max(max, chunk.startFrame + chunk.waveform.length),
  0,
);
const channelWaveform = new Float32Array(waveformLength);
for (const chunk of chunks) {
  const destinationStart = Math.max(0, chunk.startFrame);
  const sourceStart = Math.max(0, -chunk.startFrame);
  const availableLength = Math.min(
    chunk.waveform.length - sourceStart,
    channelWaveform.length - destinationStart,
  );

  if (availableLength > 0) {
    channelWaveform.set(
      chunk.waveform.subarray(sourceStart, sourceStart + availableLength),
      destinationStart,
    );
  }
}

const duracion = waveformLength / WHISPER_WEBGPU_SAMPLE_RATE;
const corrimiento = desde ?? 0;
const tramo =
  desde === null && hasta === null
    ? channelWaveform
    : channelWaveform.slice(
        Math.round(corrimiento * WHISPER_WEBGPU_SAMPLE_RATE),
        Math.round((hasta ?? duracion) * WHISPER_WEBGPU_SAMPLE_RATE),
      );
console.log(`Audio: ${audio} (${duracion.toFixed(2)} s)`);
console.log(`Modelo: ${model} (la primera vez se descarga y queda guardado)`);

await downloadWhisperModel({ model });
const modelHandle = await loadWhisperModel({ model });
const transcription = await transcribe({
  channelWaveform: tramo,
  model,
  language: "es",
});
const { captions: crudas } = toCaptions({ whisperWebGpuOutput: transcription });
// Los tiempos se informan siempre sobre el audio completo.
const captions = crudas.map((c) => ({
  ...c,
  startMs: c.startMs + corrimiento * 1000,
  endMs: c.endMs + corrimiento * 1000,
  timestampMs: c.timestampMs === null ? null : c.timestampMs + corrimiento * 1000,
}));
const esTramo = desde !== null || hasta !== null;
await modelHandle[Symbol.asyncDispose]?.();

if (!esTramo) {
  await mkdir(path.dirname(salida), { recursive: true });
  await writeFile(salida, JSON.stringify(captions, null, 2) + "\n");
}

console.log("\n  seg    frame  palabra");
for (const caption of captions) {
  const segundos = caption.startMs / 1000;
  console.log(
    `${segundos.toFixed(2).padStart(6)}  ${String(Math.round(segundos * FPS)).padStart(6)}  ${caption.text.trim()}`,
  );
}
console.log(
  `\nDuración: ${duracion.toFixed(2)} s = ${Math.ceil(duracion * FPS)} frames a ${FPS} fps`,
);
console.log(esTramo ? "Tramo transcripto (no se guarda en archivo)." : `Guardado en ${salida}`);
process.exit(0);
