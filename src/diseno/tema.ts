// Sistema de diseño compartido por todos los videos.
// Cambiar un valor acá lo cambia en todas las escenas.
// Estilo editorial de Muteado: fondo casi negro, textos blancos, Poppins.

export const COLOR = {
  fondo: "#0D0D0C",
  fondoAlto: "#171614",
  tarjeta: "#1C1B19",
  linea: "#383532",
  tinta: "#F2F0EC",
  tintaSuave: "#B9B4AC",
  neutro: "#4A4744",
  /** Rojo señal de Muteado. Para resaltar, con moderación. */
  acento: "#FF4D63",
  // Colores para datos. Van en formas (líquidos, barras, celdas), nunca en
  // textos, y siempre con su etiqueta al lado: verde y bordó se confunden
  // para personas con daltonismo.
  /** Energía renovable, biodiésel, soja. */
  verde: "#2FBF71",
  /** Maíz. */
  amarillo: "#E0A21A",
  /** Bioetanol, caña de azúcar. */
  bordo: "#B4234F",
  /** Combustibles fósiles. */
  fosil: "#6E6A64",
  celeste: "#4CB5E8",
  azul: "#3987E5",
} as const;

// Zona segura del formato vertical (1080 × 1920): deja libre el espacio que
// tapan los botones y textos de Reels, TikTok y Shorts. Los textos importantes
// van adentro; las ilustraciones pueden salirse.
export const MARGEN = {
  lados: 80,
  arriba: 180,
  abajo: 260,
} as const;

export const ANCHO = 1080;
export const ALTO = 1920;
export const ANCHO_UTIL = ANCHO - 2 * MARGEN.lados;

// Tamaños de texto pensados para 1080 px de ancho.
// Mínimos para que se lea en el teléfono: título 84, texto de apoyo 44.
// Los rótulos de gráficos densos pueden bajar hasta 26.
export const TAMANO = {
  titulo: 108,
  tituloChico: 88,
  texto: 48,
  detalle: 42,
  etiqueta: 32,
  rotulo: 30,
} as const;
