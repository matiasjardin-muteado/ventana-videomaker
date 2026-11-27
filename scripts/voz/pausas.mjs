// Acorta las pausas de una narración editada: parte los tramos de
// edicion.json en cada silencio largo y deja de cada pausa solo un poco
// después de la voz y un poco antes de la siguiente. No acelera la voz: los
// cortes caen siempre dentro de silencios.
//
// Uso:  npm run pausas -- <carpeta de audio del video> [pausa máxima en s] [opciones]
// Ej.:  npm run pausas -- audio/003-belgrano-cargas 0.25 --umbral -32 --margen 0.1
//
//   pausa máxima  las pausas más largas que esto se acortan (por defecto 0.4)
//   --umbral      dB por debajo de los cuales se considera pausa (por defecto
//                 -42). Con -32 también cuentan como pausa las respiraciones y
//                 la cola del eco de la sala, que se sienten como silencio.
//   --margen      s que se dejan a cada lado de la voz (por defecto 0.17)
//
// La primera vez guarda los tramos originales en "tramosBase" (los que eligió
// una persona) y escribe los nuevos en "tramos". Las siguientes veces parte
// siempre de "tramosBase", así se puede probar otra pausa máxima.
// Después: npm run voz -- <carpeta>

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { silencios } from "../lib/ffmpeg.mjs";

const args = process.argv.slice(2);
const opcion = (nombre, porDefecto) => {
  const i = args.indexOf(`--${nombre}`);
  return i === -1 ? porDefecto : Number(args[i + 1]);
};
const [carpeta, maximoTexto = "0.4"] = args.filter(
  (a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"),
);
if (!carpeta) {
  console.error("Falta la carpeta. Ej.: npm run pausas -- audio/003-belgrano-cargas");
  process.exit(1);
}
const MAXIMO = Number(maximoTexto);
// Lo que queda de cada pausa: después de la voz y antes de la siguiente.
const DESPUES_DE_LA_VOZ = opcion("margen", 0.17);
const ANTES_DE_LA_VOZ = opcion("margen", 0.18);
const UMBRAL = opcion("umbral", -42);

const archivo = path.join(carpeta, "edicion.json");
const config = JSON.parse(readFileSync(archivo, "utf8"));
config.tramosBase ??= config.tramos;
const lista = silencios(path.join(carpeta, config.original), { umbralDb: UMBRAL, minimo: 0.12 });

const tramos = [];
for (const [inicio, fin] of config.tramosBase) {
  const alInicio = lista.find((s) => s.desde <= inicio + 0.01 && s.hasta > inicio);
  let desde = alInicio ? Math.max(inicio, alInicio.hasta - ANTES_DE_LA_VOZ) : inicio;
  for (const s of lista) {
    if (s.desde < desde + 0.05 || s.hasta > fin || s.dura <= MAXIMO) {
      continue;
    }
    tramos.push([desde, s.desde + DESPUES_DE_LA_VOZ]);
    desde = s.hasta - ANTES_DE_LA_VOZ;
  }
  const alFinal = lista.find((s) => s.desde < fin && s.hasta >= fin - 0.01);
  tramos.push([desde, alFinal ? Math.min(fin, alFinal.desde + DESPUES_DE_LA_VOZ) : fin]);
}
config.tramos = tramos.map(([a, b]) => [Math.round(a * 100) / 100, Math.round(b * 100) / 100]);

const texto = JSON.stringify(config, null, 2).replace(/\[\s+([\d.]+),\s+([\d.]+)\s+\]/g, "[$1, $2]");
writeFileSync(archivo, texto + "\n");
const largo = (lista) => lista.reduce((t, [a, b]) => t + b - a, 0);
console.log(`Pausas de más de ${MAXIMO} s acortadas en ${archivo}`);
console.log(`Voz: ${largo(config.tramosBase).toFixed(1)} s → ${largo(config.tramos).toFixed(1)} s (${config.tramos.length} tramos)`);
