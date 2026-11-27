import { coordenadas } from "../../ilustraciones/lugares/MapaArgentina";

// Posiciones compartidas entre escenas, para que un objeto que pasa de una
// escena a la siguiente quede exactamente en el mismo lugar.

/**
 * Mapa acercado sobre Salta: final de la escena 2 y escenas 5, 6 y 7.
 * La provincia ocupa de x 110 a 968 y de y 250 a 1015.
 */
export const MAPA_SALTA = { x: -576, y: 213, alto: 5800 } as const;

/** Mapa del país entero, al empezar la escena 2. */
export const MAPA_PAIS = { x: 120, y: 330, alto: 1250 } as const;

/** Nivel de los rieles en las escenas 8 y 9, que comparten la vía. */
export const RIEL_CARGAS = 1250;

/** Tren de las escenas 8 y 9: donde queda la locomotora al pasar de una a otra. */
export const TREN_CARGAS = { fin: 2000 } as const;

/** Recuadro de la vista lateral debajo del mapa (escenas 6 y 7). */
export const VENTANA = { x: 60, y: 1080, ancho: 960, alto: 600 } as const;

// Lugares, en la caja del mapa. Sirven para dibujar los ramales de forma
// esquemática (así lo dice en pantalla): no son el trazado real de las vías.
export const LUGAR = {
  salta: coordenadas(-24.79, -65.41),
  /** Paso de Socompa, en el límite con Chile. */
  socompa: coordenadas(-24.45, -68.29),
  /** Punto del límite con Bolivia al que llega el C15. */
  bolivia: coordenadas(-22.05, -63.69),
  /** Zona de los puertos del Gran Rosario. */
  puertos: coordenadas(-32.95, -60.65),
} as const;

/** Recorrido esquemático del C14: de Salta, por la Puna, hasta Socompa. */
export const RECORRIDO_C14 = [
  coordenadas(-24.79, -65.41),
  coordenadas(-24.62, -65.75),
  coordenadas(-24.22, -66.32),
  coordenadas(-24.3, -67.2),
  coordenadas(-24.45, -68.29),
] as const;

/** Recorrido esquemático del C15: del valle hacia el norte, hasta Bolivia. */
export const RECORRIDO_C15 = [
  coordenadas(-24.67, -65.05),
  coordenadas(-24.0, -64.7),
  coordenadas(-23.32, -64.22),
  coordenadas(-22.52, -63.8),
  coordenadas(-22.05, -63.69),
] as const;
