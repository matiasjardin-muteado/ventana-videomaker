// Piezas comunes de la estación de pedidos.

import mammoth from "mammoth";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Carpeta del proyecto. */
export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

/** Carpeta donde el equipo deja los pedidos (en la estación, la de Drive). */
export const CARPETA_PEDIDOS = path.resolve(process.env.CARPETA_PEDIDOS ?? path.join(RAIZ, "pedidos"));

const AUDIOS = [".wav", ".mp3", ".m4a", ".aac", ".ogg", ".opus", ".flac", ".mp4", ".mov"];
const FICHAS = ["ficha.md", "ficha.txt", "ficha.docx"];
const RESPUESTAS = ["respuesta.txt", "respuesta.md"];

export const ETAPAS = ["guion", "storyboard", "video"];

/** Minutos máximos que puede trabajar cada etapa antes de darla por colgada. */
export const LIMITE_MINUTOS = { guion: 20, storyboard: 60, video: 240 };

export const ahora = () => new Date().toISOString();

/** Texto de la ficha del pedido. Una ficha de Word se pasa a texto. */
export const leerFicha = async (carpeta) => {
  const nombre = FICHAS.find((f) => existsSync(path.join(carpeta, f)));
  if (!nombre) {
    return null;
  }
  const ruta = path.join(carpeta, nombre);
  if (nombre.endsWith(".docx")) {
    const { value } = await mammoth.extractRawText({ path: ruta });
    // Queda una copia en texto para que la lea quien procesa el pedido.
    writeFileSync(path.join(carpeta, "ficha.md"), value);
    return { ruta: path.join(carpeta, "ficha.md"), texto: value };
  }
  return { ruta, texto: readFileSync(ruta, "utf8") };
};

/** Valor de un renglón "Campo: valor" de la ficha, en minúsculas y sin espacios. */
export const campo = (texto, nombre) => {
  const m = texto.match(new RegExp(`^\\s*\\**${nombre}\\**\\s*:\\s*\\**\\s*([^\\n*]+)`, "im"));
  return m ? m[1].trim().toLowerCase().replace(/\s+/g, "-") : null;
};

/** Grabación que dejó el periodista: el audio que no generó la estación. */
export const buscarAudio = (carpeta) => {
  const candidatos = readdirSync(carpeta).filter(
    (f) => AUDIOS.includes(path.extname(f).toLowerCase()) && !/^\d-/.test(f),
  );
  return candidatos.length > 0 ? path.join(carpeta, candidatos[0]) : null;
};

/** Respuesta pendiente del periodista (aprobación o correcciones), si hay. */
export const leerRespuesta = (carpeta) => {
  const nombre = RESPUESTAS.find((f) => existsSync(path.join(carpeta, f)));
  if (!nombre) {
    return null;
  }
  const ruta = path.join(carpeta, nombre);
  const texto = readFileSync(ruta, "utf8").trim();
  return texto ? { ruta, texto } : null;
};

/** Una respuesta corta que solo dice que sí. */
export const esAprobacion = (texto) =>
  /^\s*(aprobad[oa]s?|ok|okey|okay|dale|listo|s[ií]|va|perfecto|de una)[\s.!¡👍✅]*$/i.test(texto);

const rutaEstado = (carpeta) => path.join(carpeta, "estado.json");

export const leerEstado = (carpeta) =>
  existsSync(rutaEstado(carpeta)) ? JSON.parse(readFileSync(rutaEstado(carpeta), "utf8")) : null;

export const guardarEstado = (carpeta, estado) => {
  estado.actualizado = ahora();
  writeFileSync(rutaEstado(carpeta), JSON.stringify(estado, null, 2) + "\n");
};

/** Carpeta `historial/` del pedido, con el número que sigue. */
export const siguienteEnHistorial = (carpeta, nombre) => {
  const historial = path.join(carpeta, "historial");
  mkdirSync(historial, { recursive: true });
  const numero = String(readdirSync(historial).length + 1).padStart(2, "0");
  return path.join(historial, `${numero}-${nombre}`);
};

/** Presets disponibles, como "cuenta/preset". */
export const presetsDisponibles = () => {
  const base = path.join(RAIZ, "presets");
  return readdirSync(base)
    .filter((cuenta) => !cuenta.startsWith("_") && statSync(path.join(base, cuenta)).isDirectory())
    .flatMap((cuenta) =>
      readdirSync(path.join(base, cuenta))
        .filter((preset) => existsSync(path.join(base, cuenta, preset, "preset.md")))
        .map((preset) => `${cuenta}/${preset}`),
    );
};

/** Dónde está el programa de Claude Code en esta máquina. */
export const encontrarClaude = () => {
  if (process.env.CLAUDE_BIN) {
    return process.env.CLAUDE_BIN;
  }
  // En una Mac o PC de trabajo puede estar solo dentro de la extensión de VS Code.
  const extensiones = path.join(homedir(), ".vscode", "extensions");
  if (existsSync(extensiones)) {
    const carpetas = readdirSync(extensiones)
      .filter((f) => f.startsWith("anthropic.claude-code-"))
      .sort()
      .reverse();
    for (const carpeta of carpetas) {
      for (const nombre of ["claude", "claude.exe"]) {
        const ruta = path.join(extensiones, carpeta, "resources", "native-binary", nombre);
        if (existsSync(ruta)) {
          return ruta;
        }
      }
    }
  }
  // Si no, se espera que esté instalado y a mano como `claude`.
  return "claude";
};
