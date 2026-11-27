// Dos utilidades de audio para usar desde la terminal, iguales en Mac y Windows.
//
//   npm run medir -- <archivo>              duración, volumen y pico
//   npm run convertir -- <entrada> <salida> pasa a otro formato (según la extensión)

import { duracion, ffmpeg, medirVolumen } from "./ffmpeg.mjs";

const [accion, entrada, salida] = process.argv.slice(2);

if (accion === "medir" && entrada) {
  const { lufs, pico } = medirVolumen(entrada);
  console.log(`Duración: ${duracion(entrada).toFixed(2)} s`);
  console.log(`Volumen:  ${lufs} LUFS`);
  console.log(`Pico:     ${pico} dB`);
} else if (accion === "convertir" && entrada && salida) {
  const calidad = salida.toLowerCase().endsWith(".mp3") ? ["-b:a", "160k"] : [];
  ffmpeg(["-y", "-i", entrada, "-vn", ...calidad, salida]);
  console.log(`Listo: ${salida}`);
} else {
  console.error("Uso: npm run medir -- <archivo>   |   npm run convertir -- <entrada> <salida>");
  process.exit(1);
}
