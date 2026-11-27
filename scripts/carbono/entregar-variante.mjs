// Copia el video renderizado a la carpeta de comparación, ajustando la mezcla.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { ffmpeg, duracion, medirVolumen } from "../lib/ffmpeg.mjs";
const [id, render, nombre] = process.argv.slice(2);
if (!id || !render || !nombre)
  throw Error("Faltan id, render y nombre de entrega.");
const carpeta = "out/mercado-de-carbono-versiones";
mkdirSync(carpeta, { recursive: true });
const volumen = medirVolumen(render);
const ganancia = -14 - volumen.lufs;
const limite =
  volumen.pico + ganancia > -1 ? ",alimiter=limit=0.891251:level=false" : "";
const archivo = `${carpeta}/${nombre}.mp4`;
ffmpeg([
  "-y",
  "-i",
  render,
  "-c:v",
  "copy",
  "-af",
  `volume=${ganancia}dB${limite}`,
  "-c:a",
  "aac",
  "-b:a",
  "320k",
  "-movflags",
  "+faststart",
  archivo,
]);
const final = {
  archivo,
  duracion: duracion(archivo),
  ...medirVolumen(archivo),
  ganancia,
};
if (Math.abs(final.lufs + 14) > 0.5 || final.pico > -0.8)
  throw Error(`Revisar la mezcla final: ${JSON.stringify(final)}`);
writeFileSync(
  `audio/005-mercado-carbono/variantes/${id}/medicion-entrega.json`,
  JSON.stringify(final, null, 2) + "\n",
);
const versiones = [
  "01-Agustin-ElevenLabs",
  "02-Matias-ElevenLabs",
  "03-Barbie-ElevenLabs",
  "04-Valentino-CapCut",
  "05-Warm-CapCut",
];
writeFileSync(
  `${carpeta}/LEEME.txt`,
  "MERCADO DE CARBONO — FLAVIA ROYON\nComparación de voces: mismo guion y montaje de 59,47 segundos.\n1080 × 1920, 30 fps, MP4. Volumen final: aproximadamente −14 LUFS.\n\n" +
    versiones
      .map(
        (v) =>
          `${existsSync(`${carpeta}/${v}.mp4`) ? "LISTO" : "PENDIENTE"} — ${v}.mp4`,
      )
      .join("\n") +
    "\n\nEl cierre «Hoy» corresponde al 29 de octubre de 2026, fecha que figura en el video.\nRevisar escuchando cada voz antes de elegir la versión para publicar.\n",
);
console.log(JSON.stringify(final));
