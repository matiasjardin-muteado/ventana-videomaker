import { loadFont } from "@remotion/google-fonts/Poppins";
import { loadFont as cargarMono } from "@remotion/google-fonts/IBMPlexMono";

const poppins = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

// Monoespaciada para anotaciones chicas de los collages (pies de foto,
// fuentes, aclaraciones), como las de una ficha de redacción.
const mono = cargarMono("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

export const fuenteTitulos = poppins.fontFamily;
export const fuenteTexto = poppins.fontFamily;
export const fuenteMono = mono.fontFamily;

// Se resuelve cuando las tipografías terminaron de cargar. Hace falta esperar
// antes de medir textos.
export const fuentesListas = Promise.all([poppins.waitUntilDone(), mono.waitUntilDone()]);
