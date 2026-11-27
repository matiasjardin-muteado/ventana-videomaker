// Colores y recursos comunes a todas las ilustraciones, para que se vean
// como una misma familia.

export const ACERO = {
  brillo: "#EEF1F4",
  claro: "#CDD3DA",
  medio: "#98A1AC",
  oscuro: "#5E6772",
  sombra: "#343A42",
} as const;

export const PIEL = ["#E8B894", "#C98F68", "#8E5B3C"] as const;

export const MATERIAL = {
  neumatico: "#17181B",
  llanta: "#C9CED6",
  vidrio: "#7FB7DA",
  vidrioOscuro: "#22394A",
  luz: "#FFD98A",
  luzRoja: "#FF5A4D",
  tierra: "#5B4632",
  tierraOscura: "#3B2D20",
  hoja: "#3FA95A",
  hojaOscura: "#2A7A40",
  hojaClara: "#7CCB6A",
  piedra: "#DAD4C8",
  piedraSombra: "#A39C8E",
  agua: "#1C4E6E",
} as const;

/** Transformación SVG para ubicar y escalar una ilustración. */
export const ubicar = (x = 0, y = 0, escala = 1, espejo = false) =>
  `translate(${x} ${y}) scale(${espejo ? -escala : escala} ${escala})`;

export type PropsIlustracion = {
  /** Posición del punto de apoyo: centro de la base. */
  readonly x?: number;
  readonly y?: number;
  readonly escala?: number;
  /** Dibuja la ilustración mirando para el otro lado. */
  readonly espejo?: boolean;
  readonly opacidad?: number;
};
