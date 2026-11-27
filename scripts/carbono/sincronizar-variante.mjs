// Ajusta una voz de catálogo al montaje aprobado, conservando el original.
// Uso: node scripts/carbono/sincronizar-variante.mjs <id> <audio> <nombre>
// Requiere <audio-sin-extension>.palabras.json y coincidencia con el guion.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { ffmpeg, duracion, silencios, medirVolumen } from "../lib/ffmpeg.mjs";

const [id, archivo, nombre, transcripcionAlineada] = process.argv.slice(2);
if (
  !["valentino", "warm", "elevenlabs", "matias", "barbie"].includes(id) ||
  !archivo ||
  !nombre
)
  throw Error("Faltan id, archivo de audio y nombre de la voz.");
const carpeta = "005-mercado-carbono";
const leer = (p) => JSON.parse(readFileSync(p, "utf8"));
const guardar = (p, datos) =>
  writeFileSync(p, JSON.stringify(datos, null, 2) + "\n");
const tiempos = leer(`src/videos/${carpeta}/tiempos.json`);
const frases = tiempos.escenas.flatMap((e) =>
  e.frases.map((f) => ({
    ...f,
    escena: e.id,
    inicio: e.inicio + f.inicio,
    fin: e.inicio + f.fin,
  })),
);
const palabras = leer(
  transcripcionAlineada ?? archivo.replace(/\.[^.]+$/, ".palabras.json"),
);
const esperadas = frases.flatMap((f) => f.texto.trim().split(/\s+/));
const normalizar = (t) =>
  t
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
if (palabras.length !== esperadas.length)
  throw Error(
    `Revisar transcripción: ${palabras.length} palabras, se esperan ${esperadas.length}.`,
  );
const diferencias = palabras.flatMap((p, i) =>
  normalizar(p.text) === normalizar(esperadas[i])
    ? []
    : [{ i, reconocido: p.text, esperado: esperadas[i] }],
);
if (diferencias.length)
  throw Error(
    `Revisar estas palabras antes de montar: ${JSON.stringify(diferencias)}`,
  );

const pausas = silencios(archivo, { umbralDb: -38, minimo: 0.09 });
const longitud = duracion(archivo);
let cursor = 0;
const tramos = frases.map((f) => {
  const cantidad = f.texto.trim().split(/\s+/).length;
  const lista = palabras.slice(cursor, cursor + cantidad);
  cursor += cantidad;
  return { ...f, palabras: lista };
});
const cortes = [];
for (let i = 0; i < tramos.length - 1; i++) {
  const anterior = tramos[i].palabras.at(-1);
  const siguiente = tramos[i + 1].palabras[0];
  const candidatos = pausas.filter(
    (p) =>
      p.desde > anterior.startMs / 1000 &&
      p.hasta < siguiente.endMs / 1000 &&
      p.dura >= 0.15,
  );
  const pausa = candidatos.sort((a, b) => b.dura - a.dura)[0];
  if (!pausa)
    throw Error(`Falta un corte silencioso después de la frase ${i + 1}.`);
  cortes.push(pausa);
}
const inicial = pausas.find((p) => p.desde === 0);
const final = pausas.findLast((p) => p.desde > palabras.at(-1).startMs / 1000);
const destino = `public/${carpeta}/voces/${id}.wav`;
const registro = `audio/${carpeta}/variantes/${id}`;
mkdirSync(path.dirname(destino), { recursive: true });
mkdirSync(registro, { recursive: true });
const nuevasPalabras = [];
const edicion = tramos.map((f, i) => {
  const desde = Math.max(
    0,
    (i ? cortes[i - 1].hasta : (inicial?.hasta ?? 0)) - 0.05,
  );
  const hasta = Math.min(
    longitud,
    (i < cortes.length ? cortes[i].desde : (final?.desde ?? longitud)) + 0.05,
  );
  const velocidad = (hasta - desde) / (f.fin - f.inicio);
  if (velocidad < 0.75 || velocidad > 1.4)
    throw Error(
      `La frase ${i + 1} requiere revisar el ritmo (${velocidad.toFixed(3)}x).`,
    );
  for (const p of f.palabras) {
    const convertir = (ms) =>
      Math.max(
        f.inicio,
        Math.min(f.fin, f.inicio + (ms / 1000 - desde) / velocidad),
      ) * 1000;
    nuevasPalabras.push({
      ...p,
      text: esperadas[nuevasPalabras.length],
      startMs: convertir(p.startMs),
      endMs: convertir(p.endMs),
      timestampMs: p.timestampMs === null ? null : convertir(p.timestampMs),
    });
  }
  return {
    escena: f.escena,
    texto: f.texto,
    desde,
    hasta,
    inicio: f.inicio,
    fin: f.fin,
    velocidad,
  };
});
const filtros = edicion.map((e, i) => {
  const segundos = e.fin - e.inicio;
  return (
    `[0:a]atrim=start=${e.desde}:end=${e.hasta},asetpts=PTS-STARTPTS,` +
    `atempo=${e.velocidad},aresample=48000,aformat=channel_layouts=mono,` +
    `apad,atrim=duration=${segundos},afade=t=in:d=0.003,` +
    `afade=t=out:st=${segundos - 0.003}:d=0.003,adelay=${Math.round(e.inicio * 48000)}S:all=1[a${i}]`
  );
});
filtros.push(
  edicion.map((_, i) => `[a${i}]`).join("") +
    `amix=inputs=${edicion.length}:normalize=0,apad,atrim=duration=${tiempos.duracion},` +
    "highpass=f=75,loudnorm=I=-17:TP=-3:LRA=7,aresample=48000,aformat=channel_layouts=mono[out]",
);
ffmpeg([
  "-y",
  "-i",
  archivo,
  "-filter_complex",
  filtros.join(";"),
  "-map",
  "[out]",
  "-c:a",
  "pcm_s16le",
  destino,
]);
const version = createHash("sha256")
  .update(readFileSync(destino))
  .digest("hex")
  .slice(0, 12);
guardar(`${registro}/edicion.json`, {
  original: archivo,
  nombre,
  edicion,
  duracion: duracion(destino),
  volumen: medirVolumen(destino),
});
guardar(`${registro}/palabras-sincronizadas.json`, nuevasPalabras);
const rutaVersiones = `src/videos/${carpeta}/versiones.json`;
const versiones = leer(rutaVersiones);
versiones[id] = {
  nombre,
  archivo: `${carpeta}/voces/${id}.wav`,
  version,
  palabras: nuevasPalabras,
};
guardar(rutaVersiones, versiones);
console.log(
  `${nombre}: ${nuevasPalabras.length} palabras, ${tiempos.duracion.toFixed(2)} s.`,
);
console.table(
  edicion.map((e) => ({
    escena: e.escena,
    velocidad: e.velocidad.toFixed(3),
    inicio: e.inicio.toFixed(2),
    fin: e.fin.toFixed(2),
  })),
);
