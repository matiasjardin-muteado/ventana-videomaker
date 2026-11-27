// Recorre la carpeta de pedidos y hace avanzar todo lo que esté listo para
// avanzar, de a uno. Sirve para correrlo a mano o cada tantos minutos.
//
// Uso:  npm run pedidos [-- --simular] [-- --solo-ver]
//
// La carpeta de pedidos es ./pedidos, o la que diga la variable
// CARPETA_PEDIDOS (en la estación, la carpeta de Drive del equipo).

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { CARPETA_PEDIDOS, RAIZ, leerEstado } from "./comun.mjs";

const extras = process.argv.slice(2).filter((a) => a !== "--solo-ver");
const soloVer = process.argv.includes("--solo-ver");

mkdirSync(CARPETA_PEDIDOS, { recursive: true });
const pedidos = readdirSync(CARPETA_PEDIDOS)
  .map((nombre) => path.join(CARPETA_PEDIDOS, nombre))
  .filter((ruta) => statSync(ruta).isDirectory())
  .filter((ruta) => ["ficha.md", "ficha.txt", "ficha.docx"].some((f) => existsSync(path.join(ruta, f))));

if (pedidos.length === 0) {
  console.log(`No hay pedidos en ${CARPETA_PEDIDOS}`);
}

for (const pedido of pedidos) {
  if (!soloVer) {
    spawnSync(process.execPath, [path.join(RAIZ, "scripts", "pedidos", "procesar.mjs"), pedido, ...extras], {
      stdio: "inherit",
      cwd: RAIZ,
    });
  }
}

console.log(`\nPedidos en ${CARPETA_PEDIDOS}`);
for (const pedido of pedidos) {
  const estado = leerEstado(pedido);
  const consumo = (estado?.consumo ?? []).reduce((total, c) => total + (c.minutos ?? 0), 0);
  console.log(
    `  ${path.basename(pedido).padEnd(34)} ${(estado?.situacion ?? "nuevo").padEnd(16)} ${(estado?.etapa ?? "").padEnd(11)} ${consumo ? `${consumo.toFixed(0)} min de trabajo` : ""}`,
  );
}
