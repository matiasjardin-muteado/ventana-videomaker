// Prepara los recortes de fotos que usa un video: corta la zona elegida,
// le da a todas el mismo tratamiento de color, quita el fondo si hace falta y
// agrega el borde de papel de los recortes de collage.
//
// Uso:  node scripts/fotos/recortar.mjs <carpeta> [nombre…]
// Ej.:  node scripts/fotos/recortar.mjs 004-biocombustibles-v2
//       node scripts/fotos/recortar.mjs 004-biocombustibles-v2 auto surtidor
//
// Lee fotos/<carpeta>/recortes.json. Cada recorte:
//   foto      id de fotos/<carpeta>/fuentes.json
//   zona      [izquierda, arriba, derecha, abajo], en fracciones de la foto (0 a 1)
//   fondo     "quitar" (recorte con transparencia), "conservar" (rectángulo) o
//             "poligono" (recorte con la forma de `poligono`, dibujada a mano)
//   poligono  puntos [x, y] en fracciones de la zona, para fondo "poligono"
//   ancho     ancho final en píxeles (por defecto, el de la zona, hasta 1800)
//   borde     ancho del borde de papel alrededor del recorte, en píxeles
//   duotono   [colorOscuro, colorClaro]: pasa la foto a dos tintas
//   saturacion, contraste   ajustes de color (por defecto 0,86 y 1,06)
//
// Escribe public/<carpeta>/recortes/<nombre>.webp, la lista de recortes con
// sus medidas en src/videos/<carpeta>/recortes.ts (para usarlos desde las
// escenas) y una hoja para revisarlos en out/capturas/recortes-<carpeta>.jpg.
// Para quitar el fondo usa BiRefNet (licencia MIT), que corre en la máquina;
// la primera vez baja el modelo (unos 220 MB).

import { pipeline, RawImage } from "@huggingface/transformers";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [carpeta, ...soloEstos] = process.argv.slice(2);
if (!carpeta) {
  console.error("Falta la carpeta. Ej.: node scripts/fotos/recortar.mjs 004-biocombustibles-v2");
  process.exit(1);
}
const base = path.join("fotos", carpeta);
const fuentes = JSON.parse(readFileSync(path.join(base, "fuentes.json"), "utf8"));
const recortes = JSON.parse(readFileSync(path.join(base, "recortes.json"), "utf8"));
const salida = path.join("public", carpeta, "recortes");
mkdirSync(salida, { recursive: true });

/** Color del papel del borde de los recortes. */
const PAPEL = { r: 243, g: 239, b: 230 };

let quitarFondo = null;
const mascara = async (buffer, ancho, alto) => {
  quitarFondo ??= await pipeline("background-removal", "onnx-community/BiRefNet_lite-ONNX", {
    dtype: "fp32",
  });
  const png = await sharp(buffer).png().toBuffer();
  const imagen = await RawImage.fromBlob(new Blob([png]));
  let resultado = await quitarFondo(imagen);
  resultado = Array.isArray(resultado) ? resultado[0] : resultado;
  const alfa = await sharp(Buffer.from(resultado.data), {
    raw: { width: resultado.width, height: resultado.height, channels: resultado.channels },
  })
    .extractChannel(resultado.channels - 1)
    .resize(ancho, alto)
    .raw()
    .toBuffer();
  // Bordes firmes: lo casi transparente desaparece y lo casi opaco queda lleno.
  for (let i = 0; i < alfa.length; i++) {
    alfa[i] = Math.max(0, Math.min(255, Math.round(((alfa[i] - 30) / 190) * 255)));
  }
  return alfa;
};

// Máscara dibujada a mano: un polígono en fracciones de la zona recortada.
// Para objetos que el modelo no separa bien del fondo (por ejemplo, un
// surtidor gris contra una pared gris).
const poligono = async (puntos, ancho, alto) => {
  const d = puntos.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x * ancho} ${y * alto}`).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}"><rect width="100%" height="100%" fill="#000"/><path d="${d} Z" fill="#fff"/></svg>`;
  return sharp(Buffer.from(svg)).extractChannel(0).raw().toBuffer();
};

const hex = (color) => {
  const n = parseInt(color.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const duotono = async (buffer, [oscuro, claro]) => {
  const { data, info } = await sharp(buffer).grayscale().raw().toBuffer({ resolveWithObject: true });
  const a = hex(oscuro);
  const b = hex(claro);
  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < data.length; i++) {
    const t = data[i] / 255;
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(a[c] + (b[c] - a[c]) * t);
  }
  return sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } })
    .png()
    .toBuffer();
};

const hechos = [];
for (const [nombre, r] of Object.entries(recortes)) {
  if (soloEstos.length > 0 && !soloEstos.includes(nombre)) {
    continue;
  }
  const fuente = fuentes.find((f) => f.id === r.foto);
  const original = sharp(path.join(base, "originales", fuente.archivo)).rotate();
  const { data: plano, info: medida } = await original.toBuffer({ resolveWithObject: true });
  const [x0, y0, x1, y1] = r.zona ?? [0, 0, 1, 1];
  const zona = {
    left: Math.round(x0 * medida.width),
    top: Math.round(y0 * medida.height),
    width: Math.round((x1 - x0) * medida.width),
    height: Math.round((y1 - y0) * medida.height),
  };
  const ancho = r.ancho ?? Math.min(zona.width, 1800);
  let imagen = await sharp(plano)
    .extract(zona)
    .resize({ width: ancho, kernel: "lanczos3" })
    .modulate({ saturation: r.saturacion ?? 0.86 })
    .linear(r.contraste ?? 1.06, -(((r.contraste ?? 1.06) - 1) * 128))
    .toBuffer();
  if (r.duotono) {
    imagen = await duotono(imagen, r.duotono);
  }
  const { info } = await sharp(imagen).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  let final;
  if (r.fondo === "quitar" || r.fondo === "poligono") {
    const alfa = r.fondo === "poligono" ? await poligono(r.poligono, w, h) : await mascara(imagen, w, h);
    const color = await sharp(imagen).removeAlpha().raw().toBuffer();
    const recorte = await sharp(color, { raw: { width: w, height: h, channels: 3 } })
      .joinChannel(alfa, { raw: { width: w, height: h, channels: 1 } })
      .png()
      .toBuffer();
    const borde = r.borde ?? 0;
    if (borde > 0) {
      // Borde de papel: la silueta engordada y rellena de color papel, debajo.
      const m = borde * 2;
      // Cada paso por separado: sharp no encadena dos desenfoques en una pasada.
      const crudo = { raw: { width: w + 2 * m, height: h + 2 * m, channels: 1 } };
      const engordada = await sharp(alfa, { raw: { width: w, height: h, channels: 1 } })
        .extend({ top: m, bottom: m, left: m, right: m, background: "#000000" })
        .blur(borde * 0.55)
        .extractChannel(0)
        .raw()
        .toBuffer();
      const llena = await sharp(engordada, crudo).threshold(18).extractChannel(0).raw().toBuffer();
      const ancha = await sharp(llena, crudo).blur(0.8).extractChannel(0).raw().toBuffer();
      const papel = await sharp({
        create: { width: w + 2 * m, height: h + 2 * m, channels: 3, background: PAPEL },
      })
        .joinChannel(ancha, { raw: { width: w + 2 * m, height: h + 2 * m, channels: 1 } })
        .png()
        .toBuffer();
      final = sharp(papel).composite([{ input: recorte, left: m, top: m }]);
    } else {
      final = sharp(recorte);
    }
    final = sharp(await final.png().toBuffer()).trim({ threshold: 1 });
  } else {
    final = sharp(imagen);
  }
  const destino = path.join(salida, `${nombre}.webp`);
  await final.webp({ quality: 90, alphaQuality: 100, effort: 5 }).toFile(destino);
  const m = await sharp(destino).metadata();
  console.log(`${destino}   ${m.width} × ${m.height}`);
  hechos.push(destino);
}

// Lista de recortes con sus medidas, para las escenas.
const carpetaVideo = path.join("src", "videos", carpeta);
if (existsSync(carpetaVideo)) {
  const lista = [];
  for (const archivo of readdirSync(salida).filter((a) => a.endsWith(".webp")).sort()) {
    const m = await sharp(path.join(salida, archivo)).metadata();
    const clave = archivo.replace(/\.webp$/, "");
    lista.push(
      `  "${clave}": { archivo: "${carpeta}/recortes/${archivo}", ancho: ${m.width}, alto: ${m.height} },`,
    );
  }
  writeFileSync(
    path.join(carpetaVideo, "recortes.ts"),
    `// Generado por scripts/fotos/recortar.mjs. No editar a mano: cambiar\n` +
      `// fotos/${carpeta}/recortes.json y volver a correr el script.\n\n` +
      `export const RECORTES = {\n${lista.join("\n")}\n} as const;\n\n` +
      `export type NombreRecorte = keyof typeof RECORTES;\n`,
  );
  console.log(`Medidas en ${path.join(carpetaVideo, "recortes.ts")}`);
}

// Hoja de control: cada recorte sobre fondo magenta, para ver halos y cortes.
if (hechos.length > 0) {
  const celda = 420;
  const columnas = 4;
  const filas = Math.ceil(hechos.length / columnas);
  const piezas = [];
  for (const [i, archivo] of hechos.entries()) {
    const img = await sharp(archivo)
      .resize(celda - 20, celda - 44, { fit: "inside" })
      .toBuffer();
    piezas.push({ input: img, left: (i % columnas) * celda + 10, top: Math.floor(i / columnas) * celda + 34 });
    const titulo = Buffer.from(
      `<svg width="${celda}" height="30"><text x="10" y="22" font-size="20" font-family="Arial" fill="#fff">${path.basename(archivo)}</text></svg>`,
    );
    piezas.push({ input: titulo, left: (i % columnas) * celda, top: Math.floor(i / columnas) * celda });
  }
  mkdirSync(path.join("out", "capturas"), { recursive: true });
  const hoja = path.join("out", "capturas", `recortes-${carpeta}.jpg`);
  await sharp({
    create: { width: columnas * celda, height: filas * celda, channels: 3, background: "#b0306a" },
  })
    .composite(piezas)
    .jpeg({ quality: 85 })
    .toFile(hoja);
  console.log(`\nHoja de control: ${hoja}`);
}
