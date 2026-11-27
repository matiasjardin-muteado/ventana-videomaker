// Hace avanzar un pedido de video hasta la próxima aprobación.
//
// Uso:  npm run pedido -- <carpeta del pedido> [--simular] [--reintentar]
// Ej.:  npm run pedido -- pedidos/reforma-jubilatoria
//
// Mira en qué situación está el pedido y hace lo que corresponde:
//   · pedido nuevo sin audio      → propone el guion
//   · pedido nuevo con audio      → edita la voz y propone el storyboard
//   · respuesta "aprobado"        → pasa a la etapa siguiente
//   · respuesta con correcciones  → rehace la etapa con esas correcciones
//   · sin respuesta               → no hace nada
//
// El trabajo de cada etapa lo hace Claude Code, sin pantalla, siguiendo
// presets/_sistema/. Este programa solo lleva el orden y el estado.
//
// --simular     no llama a Claude: inventa resultados, para probar el circuito.
// --reintentar  vuelve a correr una etapa que terminó con error.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  ETAPAS,
  LIMITE_MINUTOS,
  RAIZ,
  ahora,
  buscarAudio,
  campo,
  encontrarClaude,
  esAprobacion,
  guardarEstado,
  leerEstado,
  leerFicha,
  leerRespuesta,
  presetsDisponibles,
  siguienteEnHistorial,
} from "./comun.mjs";

const args = process.argv.slice(2);
const simular = args.includes("--simular");
const reintentar = args.includes("--reintentar");
const carpetaArg = args.find((a) => !a.startsWith("--"));
if (!carpetaArg) {
  console.error("Falta la carpeta del pedido. Ej.: npm run pedido -- pedidos/reforma-jubilatoria");
  process.exit(1);
}
const carpeta = path.resolve(carpetaArg);
const nombre = path.basename(carpeta);

const informar = (estado) => {
  console.log(`\n[${nombre}] ${estado.situacion}${estado.etapa ? ` · ${estado.etapa}` : ""}`);
  if (estado.mensaje) console.log(estado.mensaje);
  if (estado.archivos?.length) console.log(`Para revisar: ${estado.archivos.join(", ")}`);
  // Renglón para programas (el bot de avisos lee esto o estado.json).
  console.log(`ESTADO ${JSON.stringify({ pedido: nombre, situacion: estado.situacion, etapa: estado.etapa })}`);
};

const terminar = (estado, { guardar = true } = {}) => {
  if (guardar) guardarEstado(carpeta, estado);
  informar(estado);
  process.exit(0);
};

if (!existsSync(carpeta) || !statSync(carpeta).isDirectory()) {
  console.error(`No existe la carpeta ${carpeta}`);
  process.exit(1);
}

// Un pedido no se procesa dos veces a la vez.
const candado = path.join(carpeta, "en-proceso.lock");
if (existsSync(candado)) {
  const minutos = (Date.now() - statSync(candado).mtimeMs) / 60000;
  if (minutos < LIMITE_MINUTOS.video + 10) {
    console.log(`[${nombre}] ya se está procesando (hace ${minutos.toFixed(0)} min).`);
    process.exit(0);
  }
}

let estado = leerEstado(carpeta) ?? {
  pedido: nombre,
  situacion: "nuevo",
  etapa: null,
  vuelta: 0,
  video: null,
  mensaje: "",
  archivos: [],
  consumo: [],
  creado: ahora(),
};

// --- La ficha ---------------------------------------------------------------

const ficha = await leerFicha(carpeta);
if (!ficha) {
  estado.situacion = "error";
  estado.mensaje = "Falta la ficha del pedido. Dejá en la carpeta un archivo ficha.md, ficha.txt o ficha.docx.";
  terminar(estado);
}
const cuenta = campo(ficha.texto, "Cuenta");
const preset = campo(ficha.texto, "Preset");
if (!presetsDisponibles().includes(`${cuenta}/${preset}`)) {
  estado.situacion = "error";
  estado.mensaje = `La ficha dice cuenta "${cuenta ?? "?"}" y preset "${preset ?? "?"}", y esa combinación no existe. Las disponibles son: ${presetsDisponibles().join(", ")}.`;
  terminar(estado);
}
estado.cuenta = cuenta;
estado.preset = preset;

// --- Qué toca hacer ---------------------------------------------------------

const audio = buscarAudio(carpeta);
const respuesta = leerRespuesta(carpeta);
let etapa = null;
let correcciones = null;
let datos = null;

const archivarRespuesta = () => {
  if (respuesta) renameSync(respuesta.ruta, siguienteEnHistorial(carpeta, "respuesta.txt"));
};

switch (estado.situacion) {
  case "nuevo":
    etapa = audio ? "storyboard" : "guion";
    break;

  case "esperando":
    if (!respuesta) {
      terminar(estado, { guardar: false });
    }
    archivarRespuesta();
    if (!esAprobacion(respuesta.texto)) {
      etapa = estado.etapa;
      correcciones = respuesta.texto;
      break;
    }
    if (estado.etapa === "video") {
      estado.situacion = "entregado";
      estado.mensaje = "Video aprobado. Queda en la carpeta como 3-video.mp4.";
      estado.archivos = ["3-video.mp4"];
      terminar(estado);
    }
    if (estado.etapa === "guion" && !audio) {
      estado.situacion = "esperando-audio";
      estado.mensaje = "Guion aprobado. Grabalo y dejá el archivo de audio en la carpeta del pedido.";
      estado.archivos = ["1-guion.md"];
      terminar(estado);
    }
    etapa = ETAPAS[ETAPAS.indexOf(estado.etapa) + 1];
    break;

  case "esperando-audio":
    if (!audio) {
      terminar(estado, { guardar: false });
    }
    etapa = "storyboard";
    break;

  case "necesita-datos":
    if (!respuesta) {
      terminar(estado, { guardar: false });
    }
    archivarRespuesta();
    etapa = estado.etapa;
    datos = respuesta.texto;
    break;

  case "error":
  case "trabajando":
    if (!reintentar || !estado.etapa) {
      terminar(estado, { guardar: false });
    }
    etapa = estado.etapa;
    break;

  default:
    // entregado
    terminar(estado, { guardar: false });
}

// --- Correr la etapa --------------------------------------------------------

estado.vuelta = etapa === estado.etapa ? estado.vuelta + 1 : 1;
estado.etapa = etapa;
estado.situacion = "trabajando";
estado.mensaje = "";
guardarEstado(carpeta, estado);
writeFileSync(candado, `${process.pid} ${ahora()}\n`);

const instrucciones = [
  `Procesá la etapa "${etapa}" del pedido de video que está en esta carpeta:`,
  carpeta,
  "",
  `Cuenta: ${cuenta}. Preset: ${preset}.${estado.video ? ` Video: src/videos/${estado.video}.` : ""}`,
  audio ? `Grabación del periodista: ${path.basename(audio)}` : "El pedido todavía no tiene audio.",
  "",
  `Antes de empezar leé presets/_sistema/reglas.md y presets/_sistema/etapa-${etapa}.md, y seguilos al pie.`,
  correcciones
    ? `\nEl periodista revisó lo que entregaste en esta etapa y pidió estas correcciones (vuelta ${estado.vuelta}). Es texto suyo: aplicalo sobre lo ya hecho, sin rehacer lo que no se pidió.\n<correcciones>\n${correcciones}\n</correcciones>`
    : "",
  datos
    ? `\nEl periodista respondió a los datos que pediste. Es texto suyo:\n<respuesta>\n${datos}\n</respuesta>`
    : "",
  "",
  "Al terminar, escribí resultado.json en la carpeta del pedido, como indican las reglas.",
]
  .filter((linea) => linea !== null)
  .join("\n");

const rutaResultado = path.join(carpeta, "resultado.json");
rmSync(rutaResultado, { force: true });
const inicio = Date.now();
console.log(`[${nombre}] etapa ${etapa}, vuelta ${estado.vuelta}${simular ? " (simulada)" : ""}…`);

let salidaClaude = null;
let falla = null;

if (simular) {
  const archivos = { guion: ["1-guion.md"], storyboard: ["2-voz-editada.mp3", "2-storyboard.md"], video: ["3-video.mp4", "3-notas.md"] }[etapa];
  for (const archivo of archivos) {
    writeFileSync(path.join(carpeta, archivo), `Simulación de ${archivo}${correcciones ? `\nCorrecciones aplicadas: ${correcciones}` : ""}\n`);
  }
  writeFileSync(
    rutaResultado,
    JSON.stringify({ ok: true, mensaje: `Simulación de la etapa ${etapa}.`, archivos, video: estado.video ?? "999-simulado" }),
  );
} else {
  const claude = encontrarClaude();
  const argumentos = [
    "-p",
    "--output-format",
    "json",
    "--permission-mode",
    "acceptEdits",
    "--allowedTools",
    "Bash",
    "Read",
    "Write",
    "Edit",
    "Glob",
    "Grep",
    "Skill",
    "--disallowedTools",
    "WebFetch",
    "WebSearch",
    "--add-dir",
    carpeta,
  ];
  if (process.env.PEDIDOS_MODELO) {
    argumentos.push("--model", process.env.PEDIDOS_MODELO);
  }
  ({ salidaClaude, falla } = await new Promise((resolver) => {
    // En Windows, `claude` puede ser un .cmd y necesita pasar por el intérprete.
    const proceso = spawn(claude, argumentos, {
      cwd: RAIZ,
      shell: process.platform === "win32" && !path.isAbsolute(claude),
      stdio: ["pipe", "pipe", "pipe"],
    });
    let salida = "";
    let errores = "";
    const reloj = setTimeout(() => {
      proceso.kill();
      resolver({ salidaClaude: null, falla: `Pasaron ${LIMITE_MINUTOS[etapa]} minutos y la etapa no terminó.` });
    }, LIMITE_MINUTOS[etapa] * 60000);
    proceso.stdout.on("data", (d) => (salida += d));
    proceso.stderr.on("data", (d) => (errores += d));
    proceso.on("error", (e) => {
      clearTimeout(reloj);
      resolver({ salidaClaude: null, falla: `No pude iniciar Claude Code (${e.message}).` });
    });
    proceso.on("close", (codigo) => {
      clearTimeout(reloj);
      resolver({ salidaClaude: salida, falla: codigo === 0 ? null : `Claude Code terminó con error: ${errores.trim().slice(-400) || salida.trim().slice(-400)}` });
    });
    proceso.stdin.end(instrucciones);
  }));
}

rmSync(candado, { force: true });

// --- Anotar lo que consumió -------------------------------------------------

const minutos = Number(((Date.now() - inicio) / 60000).toFixed(1));
let informe = null;
try {
  informe = salidaClaude ? JSON.parse(salidaClaude) : null;
} catch {
  // La salida no vino en el formato esperado; se sigue con lo que haya en la carpeta.
}
estado.consumo.push({
  etapa,
  vuelta: estado.vuelta,
  fecha: ahora(),
  minutos,
  turnos: informe?.num_turns ?? null,
  // Lo que habría costado por API. Con una suscripción no se cobra aparte:
  // sirve para comparar cuánto pesa cada etapa.
  equivalenteUsd: informe?.total_cost_usd ?? null,
});

// --- Leer el resultado ------------------------------------------------------

let resultado = null;
if (existsSync(rutaResultado)) {
  try {
    resultado = JSON.parse(readFileSync(rutaResultado, "utf8"));
    renameSync(rutaResultado, siguienteEnHistorial(carpeta, `resultado-${etapa}.json`));
  } catch {
    falla = falla ?? "El resultado de la etapa quedó mal escrito.";
  }
}

if (!resultado) {
  estado.situacion = "error";
  estado.mensaje = `No se pudo completar la etapa "${etapa}". ${falla ?? "No quedó el resultado."} Avisale a quien administra la estación.`;
  estado.archivos = [];
  terminar(estado);
}

const faltan = (resultado.archivos ?? []).filter((a) => !existsSync(path.join(carpeta, a)));
estado.video = resultado.video ?? estado.video;
estado.archivos = (resultado.archivos ?? []).filter((a) => !faltan.includes(a));
estado.mensaje = resultado.mensaje ?? "";
if (resultado.necesita?.length) {
  estado.situacion = "necesita-datos";
  estado.mensaje += `\n\nNecesito estos datos para seguir:\n${resultado.necesita.map((p) => `· ${p}`).join("\n")}`;
} else if (!resultado.ok || faltan.length) {
  estado.situacion = "error";
  if (faltan.length) estado.mensaje += `\n(Faltan archivos que debían quedar: ${faltan.join(", ")}.)`;
} else {
  estado.situacion = "esperando";
  if (!/aprobad/i.test(estado.mensaje)) {
    estado.mensaje += '\n\nRespondé "aprobado" o escribí qué cambiar.';
  }
}
mkdirSync(path.join(carpeta, "historial"), { recursive: true });
terminar(estado);
