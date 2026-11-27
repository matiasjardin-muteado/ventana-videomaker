// Posiciones compartidas entre escenas y zonas de la pantalla.

/**
 * Zona que no tapa la interfaz de Instagram Reels en 1080 × 1920: arriba va
 * el encabezado, abajo el nombre de la cuenta, el texto y el audio, y a la
 * derecha (en la mitad de abajo) los botones. Los textos y los datos van
 * adentro; las fotos pueden salirse.
 */
export const ZONA = {
  arriba: 230,
  abajo: 1530,
  izquierda: 70,
  derecha: 1010,
  /** Desde esta altura, la columna de botones ocupa la derecha. */
  inicioBotones: 960,
  derechaConBotones: 900,
} as const;

/**
 * El recipiente graduado: es el tanque que se abre en la escena 1, se llena
 * en la 2 (nafta) y vuelve en la 3 (gasoil). Mismo lugar y tamaño.
 */
export const RECIPIENTE = { x: 110, y: 330, ancho: 400, alto: 1150 } as const;

/**
 * El mismo recipiente en la apertura, a la derecha y más grande: es lo que se
 * ve al entrar en el tanque. Al empezar la escena 2 se corre a `RECIPIENTE`.
 */
export const RECIPIENTE_APERTURA = { x: 520, y: 340, escala: 1.18 } as const;

/** Los dos recipientes de la propuesta (escena 7), más chicos, lado a lado. */
export const RECIPIENTES_PROPUESTA = {
  nafta: { x: 120, y: 470, ancho: 300, alto: 820 },
  gasoil: { x: 640, y: 470, ancho: 300, alto: 820 },
} as const;

/** Auto de la apertura; vuelve igual en la escena 11. */
export const AUTO = { x: 430, base: 1610, ancho: 1000 } as const;

/** Surtidor de la apertura, detrás de la cola del auto. */
export const SURTIDOR = { x: 930, base: 1606, ancho: 300 } as const;

/** Tapa del tanque del auto, en pantalla: ahí entra la cámara. */
export const TAPA_TANQUE = { x: 730, y: 1354 } as const;
