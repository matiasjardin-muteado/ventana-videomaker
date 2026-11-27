// Baja las fotos originales de un video y registra de dónde salió cada una.
//
// Uso:  node scripts/fotos/bajar.mjs <carpeta>
// Ej.:  node scripts/fotos/bajar.mjs 004-biocombustibles-v2
//
// Lee fotos/<carpeta>/fuentes.json, una lista de fotos con:
//   id        nombre corto con el que se usa en el video
//   commons   título del archivo en Wikimedia Commons ("File:…"), o
//   url       dirección directa (para fotos que no están en Commons)
//   uso       para qué se usa (texto libre)
//   lugar     qué muestra, si es un lugar o instalación concreta
// Para las de Commons completa solo autor, licencia y página. Para las otras
// hay que cargar esos datos a mano en el mismo archivo.
//
// Deja los originales en fotos/<carpeta>/originales/ y escribe
// fotos/<carpeta>/CREDITOS.md con la lista de fuentes.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const carpeta = process.argv[2];
if (!carpeta) {
  console.error("Falta la carpeta. Ej.: node scripts/fotos/bajar.mjs 004-biocombustibles-v2");
  process.exit(1);
}
const base = path.join("fotos", carpeta);
const archivoFuentes = path.join(base, "fuentes.json");
const fuentes = JSON.parse(readFileSync(archivoFuentes, "utf8"));
const destino = path.join(base, "originales");
mkdirSync(destino, { recursive: true });

const UA = { "User-Agent": "VentanaVideomaker/1.0 (https://muteado.com)" };
// Alcanza para un video de 1080 de ancho con acercamientos de cámara.
const ANCHO_MAXIMO = 3200;
const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));

// Wikimedia corta si se le pide mucho seguido: reintenta esperando cada vez más.
const pedir = async (url) => {
  for (let intento = 0; intento < 6; intento++) {
    const r = await fetch(url, { headers: UA });
    if (r.status !== 429) {
      return r;
    }
    await esperar(5000 * 2 ** intento);
  }
  throw new Error(`Wikimedia sigue rechazando: ${url}`);
};
const limpiar = (html = "") =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/["“”]+$/, "")
    .trim();

for (const foto of fuentes) {
  if (foto.commons) {
    const consulta = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(foto.commons)}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=${ANCHO_MAXIMO}&iiextmetadatafilter=LicenseShortName|LicenseUrl|Artist|ImageDescription`;
    const datos = await (await pedir(consulta)).json();
    const info = Object.values(datos.query.pages)[0].imageinfo?.[0];
    if (!info) {
      console.error(`No encontré ${foto.commons}`);
      continue;
    }
    const meta = info.extmetadata ?? {};
    foto.autor = limpiar(meta.Artist?.value);
    foto.licencia = limpiar(meta.LicenseShortName?.value);
    foto.licenciaUrl = meta.LicenseUrl?.value ?? "";
    foto.pagina = info.descriptionurl;
    foto.descripcion = limpiar(meta.ImageDescription?.value).slice(0, 300);
    foto.tamano = `${info.width} × ${info.height}`;
    foto.url = info.url;
    foto.bajada = info.width > ANCHO_MAXIMO ? info.thumburl : info.url;
  }
  const extension = path.extname(new URL(foto.url).pathname).toLowerCase() || ".jpg";
  foto.archivo = `${foto.id}${extension}`;
  const local = path.join(destino, foto.archivo);
  if (!existsSync(local)) {
    const r = await pedir(foto.bajada ?? foto.url);
    if (!r.ok) {
      console.error(`Error ${r.status} al bajar ${foto.id}`);
      continue;
    }
    writeFileSync(local, Buffer.from(await r.arrayBuffer()));
    await esperar(2500);
  }
  console.log(`${local}   ${foto.licencia} · ${foto.autor}`);
}

writeFileSync(archivoFuentes, JSON.stringify(fuentes, null, 2) + "\n");

const renglones = fuentes.map(
  (f) =>
    `| ${f.id} | ${f.uso ?? ""} | ${f.lugar ?? "—"} | ${f.autor ?? ""} | ${f.licencia ?? ""} | ${f.pagina ?? f.url} |`,
);
writeFileSync(
  path.join(base, "CREDITOS.md"),
  `# Fotos de ${carpeta}\n\nGenerado por \`scripts/fotos/bajar.mjs\` a partir de \`fuentes.json\`.\n` +
    `Los originales están en \`originales/\`; los recortes que usa el video, en ` +
    `\`public/${carpeta}/recortes/\`.\n\n` +
    `| Id | Uso en el video | Qué muestra (si es un lugar concreto) | Autor | Licencia | Fuente |\n` +
    `|----|-----------------|---------------------------------------|-------|----------|--------|\n` +
    renglones.join("\n") +
    "\n",
);
console.log(`\nCréditos en ${path.join(base, "CREDITOS.md")}`);
