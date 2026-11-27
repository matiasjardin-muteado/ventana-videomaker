// Posiciones compartidas entre escenas, para que un objeto que pasa de una
// escena a la siguiente quede exactamente en el mismo lugar.

/** Depósito grande del centro: final de la escena 1 y principio de la 2. */
export const TANQUE = { x: 540, y: 1360, escala: 1 } as const;

/** Depósito chico arriba a la izquierda: final de la escena 2. */
export const TANQUE_CHICO = { x: 290, y: 1050, escala: 0.62 } as const;

/** Depósito de la escena del gasoil. */
export const TANQUE_GASOIL = { x: 790, y: 840, escala: 0.62 } as const;

/** Mapa de la escena 10, que sigue en el mismo lugar al empezar la 11. */
export const MAPA_TRES = { x: 540, y: 380, alto: 1130 } as const;

/** Puntos del mapa donde llegan las tres ideas de la escena 10. */
export const LLEGADAS = [
  { x: 760, y: 650 },
  { x: 742, y: 890 },
  { x: 716, y: 1130 },
] as const;
