// ffmpeg propio del proyecto: se instala con `npm install` y es el mismo en
// Mac y Windows, así los resultados no dependen de lo que tenga cada máquina.

import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "node:child_process";

/** Corre ffmpeg y devuelve lo que escribió. Falla si ffmpeg falla. */
export const ffmpeg = (args, { permitirError = false } = {}) => {
  const r = spawnSync(ffmpegPath, ["-hide_banner", ...args], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (r.status !== 0 && !permitirError) {
    throw new Error(`ffmpeg falló:\n${r.stderr.split("\n").slice(-12).join("\n")}`);
  }
  return { stdout: r.stdout, stderr: r.stderr };
};

/** Duración de un archivo de audio o video, en segundos. */
export const duracion = (archivo) => {
  const { stderr } = ffmpeg(["-i", archivo], { permitirError: true });
  const m = stderr.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
  if (!m) {
    throw new Error(`No pude leer la duración de ${archivo}`);
  }
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

/** Volumen integrado (LUFS) y pico real (dB) de un archivo. */
export const medirVolumen = (archivo) => {
  const { stderr } = ffmpeg(["-i", archivo, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"]);
  const resumen = stderr.slice(stderr.lastIndexOf("Summary:"));
  const lufs = resumen.match(/I:\s+(-?\d+(?:\.\d+)?) LUFS/);
  const pico = resumen.match(/Peak:\s+(-?\d+(?:\.\d+)?) dBFS/);
  return { lufs: lufs ? Number(lufs[1]) : NaN, pico: pico ? Number(pico[1]) : NaN };
};

/** Silencios de un audio: lista de { desde, hasta, dura } en segundos. */
export const silencios = (archivo, { umbralDb = -42, minimo = 0.18 } = {}) => {
  const { stderr } = ffmpeg([
    "-i",
    archivo,
    "-af",
    `silencedetect=noise=${umbralDb}dB:d=${minimo}`,
    "-vn",
    "-f",
    "null",
    "-",
  ]);
  const lista = [];
  let desde = null;
  for (const linea of stderr.split("\n")) {
    const inicio = linea.match(/silence_start: (-?\d+(?:\.\d+)?)/);
    const fin = linea.match(/silence_end: (-?\d+(?:\.\d+)?) \| silence_duration: (\d+(?:\.\d+)?)/);
    if (inicio) desde = Math.max(0, Number(inicio[1]));
    if (fin && desde !== null) {
      lista.push({ desde, hasta: Number(fin[1]), dura: Number(fin[2]) });
      desde = null;
    }
  }
  return lista;
};
