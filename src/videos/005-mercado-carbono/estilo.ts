import { loadFont } from "@remotion/google-fonts/Anton";
import datos from "./tiempos.json";
export const titular = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
export const C = {
  amarillo: "#F5FF38",
  rosa: "#FF4188",
  azul: "#233AF4",
  crema: "#F7F0DD",
  tinta: "#171818",
  verde: "#087A4E",
  bordo: "#71182E",
  gris: "#B9B8B0",
} as const;
export type EscenaId =
  | "gancho"
  | "huella"
  | "reducir"
  | "proyectos"
  | "verificar"
  | "credito"
  | "compradores"
  | "mercado"
  | "uso"
  | "senado"
  | "cierre";
export const escena = (id: EscenaId) => datos.escenas.find((e) => e.id === id)!;
export const duracion = (id: EscenaId) => escena(id).frames;
export const TOTAL = datos.escenas.reduce((s, e) => s + e.frames, 0);
export const inicio = (id: EscenaId) => Math.round(escena(id).inicio * 30);
export const palabra = (id: EscenaId, frase: number) =>
  escena(id).frases[frase]?.inicio ?? 0;
