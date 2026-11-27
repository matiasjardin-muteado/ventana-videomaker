// Voz provisoria local de macOS. No modifica la fuente ni usa servicios pagos.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { ffmpeg, duracion } from "../lib/ffmpeg.mjs";
const carpeta = "005-mercado-carbono";
const escenas = JSON.parse(
  readFileSync(`src/videos/${carpeta}/guion.json`, "utf8"),
);
const base = `audio/${carpeta}/provisoria`;
const velocidad = Number(process.env.VELOCIDAD_CARBONO ?? 205);
mkdirSync(base, { recursive: true });
mkdirSync(`public/${carpeta}/voz`, { recursive: true });
let inicio = 0;
const tiempos = [];
for (const escena of escenas) {
  let cursor = escena.id === "gancho" ? 0.04 : 0.1;
  const frases = [];
  const entradas = [];
  for (let i = 0; i < escena.frases.length; i++) {
    const texto = escena.frases[i];
    const huella = createHash("sha256")
      .update(`${velocidad}:${texto}`)
      .digest("hex")
      .slice(0, 12);
    const ruta = `${base}/${escena.id}-${i}-${huella}.aiff`;
    if (!existsSync(ruta)) {
      const r = spawnSync(
        "say",
        ["-v", "Paulina", "-r", String(velocidad), "-o", ruta, texto],
        { encoding: "utf8" },
      );
      if (r.status !== 0) throw Error(r.stderr);
    }
    const segundos = duracion(ruta);
    frases.push({ texto, inicio: cursor, fin: cursor + segundos });
    entradas.push({ ruta, inicio: cursor });
    cursor += segundos + 0.1;
  }
  const segundos = escena.silencio
    ? Math.max(
        escena.silencio,
        Math.min(2.3, Math.round((60 - inicio) * 30) / 30),
      )
    : Math.ceil((cursor + 0.1) * 30) / 30;
  if (!entradas.length) {
    ffmpeg([
      "-y",
      "-f",
      "lavfi",
      "-i",
      "anullsrc=r=48000:cl=mono",
      "-t",
      String(segundos),
      "-c:a",
      "pcm_s16le",
      `public/${carpeta}/voz/${escena.id}.wav`,
    ]);
    tiempos.push({
      id: escena.id,
      inicio,
      segundos,
      frames: Math.round(segundos * 30),
      frases,
    });
    inicio += segundos;
    continue;
  }
  const filtros = entradas.map(
    (e, i) =>
      `[${i}:a]aresample=48000,aformat=channel_layouts=mono,adelay=${Math.round(e.inicio * 1000)}:all=1[a${i}]`,
  );
  filtros.push(
    `${entradas.map((_, i) => `[a${i}]`).join("")}amix=inputs=${entradas.length}:normalize=0,apad,atrim=duration=${segundos},highpass=f=75,loudnorm=I=-17:TP=-3:LRA=7,aresample=48000,aformat=channel_layouts=mono[out]`,
  );
  ffmpeg([
    "-y",
    ...entradas.flatMap((e) => ["-i", e.ruta]),
    "-filter_complex",
    filtros.join(";"),
    "-map",
    "[out]",
    "-c:a",
    "pcm_s16le",
    `public/${carpeta}/voz/${escena.id}.wav`,
  ]);
  tiempos.push({
    id: escena.id,
    inicio,
    segundos,
    frames: Math.round(segundos * 30),
    frases,
  });
  inicio += segundos;
  console.log(`${escena.id}: ${segundos.toFixed(2)} s`);
}
writeFileSync(
  `src/videos/${carpeta}/tiempos.json`,
  JSON.stringify(
    {
      voz: "Paulina (macOS), provisoria",
      fps: 30,
      duracion: inicio,
      escenas: tiempos,
    },
    null,
    2,
  ) + "\n",
);
console.log(`TOTAL ${inicio.toFixed(2)} s`);
ffmpeg([
  "-y",
  ...tiempos.flatMap((e) => ["-i", `public/${carpeta}/voz/${e.id}.wav`]),
  "-filter_complex",
  `${tiempos.map((_, i) => `[${i}:a]`).join("")}concat=n=${tiempos.length}:v=0:a=1[out]`,
  "-map",
  "[out]",
  "-c:a",
  "pcm_s16le",
  `public/${carpeta}/narracion.wav`,
]);
