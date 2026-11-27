import { COLOR } from "../../diseno/tema";

// Un color por concepto, igual en todo el video.

/**
 * Acento único del video: biocombustibles y datos destacados. Sobre papel
 * claro casi no contrasta (1,1:1), así que ahí va siempre con contorno de
 * tinta y con su rótulo al lado. Sobre el fondo oscuro contrasta de sobra.
 */
export const BIO = "#C6EE2F";

/** Lo fósil: el resto del combustible, lo importado. Gris cálido. */
export const FOSIL = "#77706A";
export const FOSIL_OSCURO = "#4A4540";

/** Rojo de Muteado: solo en el cierre. */
export const MUTEADO = COLOR.acento;

/**
 * Las partes de un porcentaje de bioetanol se distinguen por textura además
 * de por nombre: la caña va lisa, el maíz rayado y lo abierto a competencia,
 * en rayas sobre papel.
 */
export const PATRON = {
  cana: "liso",
  maiz: "rayas",
  abierto: "abierto",
} as const;
