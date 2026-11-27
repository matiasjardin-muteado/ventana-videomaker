// Genera las texturas de papel de los collages, por código (sin licencias de
// terceros). Son mosaicos que se repiten sin costuras.
//
// Uso:  node scripts/fotos/texturas.mjs
//
// public/texturas/papel.webp   grano y fibras, gris claro: se multiplica sobre
//                              cualquier color de papel.
// public/texturas/grano.webp   grano fino y parejo, para el fondo oscuro.

import { mkdirSync } from "node:fs";
import sharp from "sharp";

const LADO = 1024;
mkdirSync("public/texturas", { recursive: true });

const ruido = (frecuencia, octavas, semilla) =>
  `<feTurbulence type="fractalNoise" baseFrequency="${frecuencia}" numOctaves="${octavas}" seed="${semilla}" stitchTiles="stitch"/>`;

// Papel: manchas grandes y suaves, fibras alargadas y grano fino.
const papel = `<svg xmlns="http://www.w3.org/2000/svg" width="${LADO}" height="${LADO}">
  <filter id="manchas" x="0" y="0" width="100%" height="100%">${ruido(0.006, 3, 4)}
    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.9 0.3 0 0 -0.35"/></filter>
  <filter id="fibras" x="0" y="0" width="100%" height="100%">${ruido("0.018 0.11", 2, 9)}
    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.78"/></filter>
  <filter id="grano" x="0" y="0" width="100%" height="100%">${ruido(0.85, 2, 2)}
    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -0.62"/></filter>
  <rect width="100%" height="100%" fill="#fff"/>
  <rect width="100%" height="100%" filter="url(#manchas)" opacity="0.08"/>
  <rect width="100%" height="100%" filter="url(#fibras)" opacity="0.045"/>
  <rect width="100%" height="100%" filter="url(#grano)" opacity="0.2"/>
</svg>`;

// Grano del fondo oscuro: casi invisible, solo quita lo plano del negro.
const grano = `<svg xmlns="http://www.w3.org/2000/svg" width="${LADO}" height="${LADO}">
  <filter id="g" x="0" y="0" width="100%" height="100%">${ruido(0.75, 2, 7)}
    <feColorMatrix type="saturate" values="0"/></filter>
  <rect width="100%" height="100%" filter="url(#g)"/>
</svg>`;

await sharp(Buffer.from(papel)).grayscale().webp({ quality: 88 }).toFile("public/texturas/papel.webp");
await sharp(Buffer.from(grano)).grayscale().webp({ quality: 85 }).toFile("public/texturas/grano.webp");
for (const archivo of ["papel", "grano"]) {
  const s = await sharp(`public/texturas/${archivo}.webp`).stats();
  console.log(`public/texturas/${archivo}.webp   media ${s.channels[0].mean.toFixed(0)}, desvío ${s.channels[0].stdev.toFixed(1)}`);
}
