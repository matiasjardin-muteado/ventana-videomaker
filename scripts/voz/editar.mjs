// Edita la grabación de una narración: saca los errores (se queda con los
// tramos buenos) y mejora el sonido (limpieza, claridad y volumen parejo).
// Funciona igual en Mac y en Windows.
//
// Uso:  npm run voz -- <carpeta de audio del video>
// Ej.:  npm run voz -- audio/001-biocombustibles
//
// Lee   <carpeta>/edicion.json   (qué tramos se conservan y ajustes de sonido)
// Crea  <carpeta>/narracion-editada.wav
//
// edicion.json:
//   original     grabación sin tocar, relativa a la carpeta
//   tramos       [[inicio, fin], …] en segundos de la grabación original. Lo que
//                queda entre un tramo y el siguiente se descarta. Cada corte va
//                en un silencio; la pausa que queda es la suma de lo que sobra
//                al final de un tramo y al principio del siguiente.
//   descartado   notas para personas: qué se sacó y por qué
//   volumenLufs  volumen final (por defecto -14)
//   suavizarEses dB que se les baja a las "s" (por defecto 4.5; 0 = nada)
//   ruido        dB de reducción de ruido de sala (por defecto 8; 0 = nada)
//   ecualizacion opcional, para corregir el timbre de una grabación puntual.
//                Reemplaza el ajuste de claridad de siempre:
//                { "graves": [hz, dB], "bandas": [[hz, dB, ancho], …], "agudos": [hz, dB] }
//                graves y agudos son estantes; las bandas, campanas (ancho en
//                octavas aproximadas: 1 = una octava).
//   estudio      opcional, para acercar una grabación casera al sonido de estudio:
//                { "expansor": dB, "compresion": "radio", "deesser": 0-1, "brillo": 0-3 }
//                expansor   cuánto se bajan el eco de la sala y las respiraciones
//                           entre palabras (por ejemplo 12)
//                compresion "radio" suma una segunda etapa: volumen muy parejo
//                deesser    baja solo las "s" fuertes (reemplaza a suavizarEses)
//                brillo     regenera agudos que la grabación perdió (aexciter)

import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { duracion, ffmpeg, medirVolumen } from "../lib/ffmpeg.mjs";

const carpeta = process.argv[2];
if (!carpeta) {
  console.error("Falta la carpeta. Ej.: npm run voz -- audio/001-biocombustibles");
  process.exit(1);
}

const config = JSON.parse(readFileSync(path.join(carpeta, "edicion.json"), "utf8"));
const original = path.join(carpeta, config.original);
const salida = path.join(carpeta, config.salida ?? "narracion-editada.wav");
const volumen = config.volumenLufs ?? -14;
// Techo del limitador. Los picos reales quedan unos 0,5 dB por encima.
const techo = config.techoDb ?? -1.8;
const eses = config.suavizarEses ?? 4.5;
const ruido = config.ruido ?? 8;
const tramos = config.tramos;
const estudio = config.estudio ?? {};

for (let i = 0; i < tramos.length; i++) {
  const [inicio, fin] = tramos[i];
  if (!(fin > inicio) || (i > 0 && inicio < tramos[i - 1][1])) {
    throw new Error(`Tramo ${i + 1} mal definido: [${inicio}, ${fin}]. Tienen que ir en orden y sin pisarse.`);
  }
}

// Ecualización: la de la grabación, si el edicion.json la trae, o un poco
// menos de "caja" y un poco más de claridad.
const ecualizar = (eq) => {
  if (!eq) {
    return ["equalizer=f=250:t=q:w=1.2:g=-1.5", "equalizer=f=2800:t=q:w=1:g=2"];
  }
  return [
    eq.graves ? `lowshelf=f=${eq.graves[0]}:g=${eq.graves[1]}` : null,
    ...(eq.bandas ?? []).map(([f, g, ancho = 1]) => `equalizer=f=${f}:t=o:w=${ancho}:g=${g}`),
    eq.agudos ? `highshelf=f=${eq.agudos[0]}:g=${eq.agudos[1]}` : null,
  ];
};

const mejoras = [
  // Saca graves que no son voz: golpes, viento, vibraciones.
  "highpass=f=75",
  // Expansor: abajo de la voz, baja el eco de la sala y las respiraciones.
  estudio.expansor
    ? `agate=threshold=0.015:ratio=2.5:range=${Math.pow(10, -estudio.expansor / 20).toFixed(3)}:attack=4:release=160:knee=3`
    : null,
  // Baja el ruido de fondo de la sala.
  ruido > 0 ? `afftdn=nr=${ruido}:nf=-55:tn=1` : null,
  ...ecualizar(config.ecualizacion),
  // Empareja el volumen: acerca las partes fuertes a las suaves.
  "acompressor=threshold=-24dB:ratio=3:attack=8:release=140:knee=6",
  // Segunda etapa, más rápida, para un volumen de locución de radio.
  estudio.compresion === "radio"
    ? "acompressor=threshold=-16dB:ratio=4:attack=2:release=60:knee=4:makeup=2"
    : null,
  // El compresor realza las "s": o se bajan solo las fuertes (de-esser) o un
  // recorte parejo de agudos las devuelve a su lugar.
  estudio.deesser
    ? `deesser=i=${estudio.deesser}:m=0.5:f=0.5:s=o`
    : eses > 0
      ? `highshelf=f=5500:g=${-eses}`
      : null,
  // Agudos regenerados a partir de la voz, para la grabación que los perdió.
  estudio.brillo ? `aexciter=amount=${estudio.brillo}:drive=5:freq=7000:ceil=16000` : null,
].filter(Boolean);

// Une los tramos. Cada uno entra y sale con un fundido de 12 ms para que el
// corte no haga "clic". La grabación se pasa a un solo canal.
const n = tramos.length;
let grafo = `[0:a]aformat=channel_layouts=mono,asplit=${n}${tramos.map((_, i) => `[e${i}]`).join("")};`;
tramos.forEach(([inicio, fin], i) => {
  const d = fin - inicio;
  grafo += `[e${i}]atrim=start=${inicio}:end=${fin},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st=${(d - 0.012).toFixed(3)}:d=0.012[t${i}];`;
});
grafo += `${tramos.map((_, i) => `[t${i}]`).join("")}concat=n=${n}:v=0:a=1[unido];[unido]${mejoras.join(",")}[mejorado]`;

const temporal = mkdtempSync(path.join(tmpdir(), "voz-"));
try {
  const mejorado = path.join(temporal, "mejorado.wav");
  ffmpeg(["-y", "-i", original, "-filter_complex", grafo, "-map", "[mejorado]", "-ar", "48000", "-c:a", "pcm_s24le", mejorado]);

  // Lleva el volumen al nivel elegido. El limitador frena los picos y baja
  // apenas el volumen; una segunda pasada lo compensa.
  const largo = duracion(mejorado);
  let ganancia = volumen - medirVolumen(mejorado).lufs;
  let final = { lufs: NaN, pico: NaN };
  for (let pasada = 0; pasada < 2; pasada++) {
    ffmpeg([
      "-y",
      "-i",
      mejorado,
      "-af",
      `volume=${ganancia.toFixed(2)}dB,alimiter=limit=${techo}dB:attack=5:release=80:level=false,afade=t=out:st=${(largo - 0.25).toFixed(3)}:d=0.25`,
      "-ar",
      "48000",
      "-c:a",
      "pcm_s16le",
      salida,
    ]);
    final = medirVolumen(salida);
    ganancia += volumen - final.lufs;
  }

  console.log(`Listo: ${salida}`);
  console.log(`Duración: ${duracion(salida).toFixed(2)} s (la original dura ${duracion(original).toFixed(2)} s)`);
  console.log(`Volumen:  ${final.lufs} LUFS (objetivo ${volumen})`);
  console.log(`Pico:     ${final.pico} dB`);
} finally {
  rmSync(temporal, { recursive: true, force: true });
}
