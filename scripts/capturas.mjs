// Saca capturas de cada escena de un video en varios momentos y arma una
// tira por escena, para revisar el video entero de un vistazo sin
// exportarlo ni mirarlo completo.
//
// Uso:  npm run capturas -- <IdDelVideo> [--momentos 3] [--escena 5]
// Ej.:  npm run capturas -- Biocombustibles
//       npm run capturas -- Biocombustibles --momentos 5 --escena 8
//
// Las escenas son las composiciones registradas como "<IdDelVideo>-NN-Nombre".
// Crea  out/capturas/<IdDelVideo>/NN-Nombre.jpg  (una tira por escena).

import { bundle } from "@remotion/bundler";
import { getCompositions, openBrowser, renderStill } from "@remotion/renderer";
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { ffmpeg } from "./lib/ffmpeg.mjs";

const args = process.argv.slice(2);
const video = args.find((a) => !a.startsWith("--"));
const opcion = (nombre, porDefecto) => {
  const i = args.indexOf(`--${nombre}`);
  return i === -1 ? porDefecto : args[i + 1];
};
if (!video) {
  console.error("Falta el id del video. Ej.: npm run capturas -- Biocombustibles");
  process.exit(1);
}
const momentos = Number(opcion("momentos", 3));
const soloEscena = opcion("escena", null);
const escala = Number(opcion("escala", 0.4));

const salida = path.join("out", "capturas", video);
const temporal = path.join(salida, ".frames");
mkdirSync(temporal, { recursive: true });

console.log("Preparando el proyecto…");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome");
const composiciones = await getCompositions(serveUrl, { puppeteerInstance: browser });

const principal = composiciones.find((c) => c.id === video);
if (!principal) {
  console.error(`No existe la composición "${video}".`);
  process.exit(1);
}
const escenas = composiciones
  .filter((c) => new RegExp(`^${video}-\\d+-`).test(c.id))
  .sort((a, b) => a.id.localeCompare(b.id));

let inicio = 0;
for (const escena of escenas) {
  const nombre = escena.id.slice(video.length + 1);
  const numero = Number(nombre.split("-")[0]);
  const desde = inicio;
  inicio += escena.durationInFrames;
  if (soloEscena !== null && numero !== Number(soloEscena)) {
    continue;
  }

  // Momentos repartidos: el primero un poco después de empezar y el último
  // justo antes de que la escena empiece a salir.
  const frames = [];
  for (let i = 0; i < momentos; i++) {
    const t = momentos === 1 ? 0.5 : i / (momentos - 1);
    const local = Math.round(12 + t * (escena.durationInFrames - 12 - 14));
    frames.push(desde + local);
  }

  const archivos = [];
  for (const frame of frames) {
    const archivo = path.join(temporal, `${nombre}-${String(frame).padStart(5, "0")}.jpg`);
    await renderStill({
      composition: principal,
      serveUrl,
      output: archivo,
      frame,
      scale: escala,
      imageFormat: "jpeg",
      jpegQuality: 88,
      puppeteerInstance: browser,
    });
    archivos.push(archivo);
  }

  const tira = path.join(salida, `${nombre}.jpg`);
  ffmpeg([
    "-y",
    "-loglevel",
    "error",
    ...archivos.flatMap((a) => ["-i", a]),
    "-filter_complex",
    archivos.length > 1 ? `hstack=inputs=${archivos.length}` : "null",
    tira,
  ]);
  const segundos = frames.map((f) => (f / principal.fps).toFixed(1) + " s").join(" · ");
  console.log(`${tira}   (${segundos})`);
}

await browser.close({ silent: true });
rmSync(temporal, { recursive: true, force: true });
process.exit(0);
