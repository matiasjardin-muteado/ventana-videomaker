import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("../../", import.meta.url));
const fuente = path.join(raiz, ".claude", "skills");
const destino = path.join(raiz, ".agents", "skills");
mkdirSync(destino, { recursive: true });

for (const entrada of readdirSync(fuente, { withFileTypes: true })) {
  const nombre = entrada.name;
  const skill = path.join(fuente, nombre);
  if (!entrada.isDirectory() || nombre.startsWith("local-") || !existsSync(path.join(skill, "SKILL.md"))) {
    continue;
  }

  const copia = path.join(destino, nombre);
  rmSync(copia, { recursive: true, force: true });
  cpSync(skill, copia, { recursive: true });
  console.log(`Skill compartida: ${nombre}`);
}
