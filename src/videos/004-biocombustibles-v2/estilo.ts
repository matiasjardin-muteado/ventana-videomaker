import { TINTA } from "../../diseno/collage";
import { BIO } from "./colores";

// Rellenos con textura, iguales a los del recipiente (ver Recipiente.tsx):
// así la misma parte se reconoce en el tanque y en las ampliaciones.

/** Bioetanol de maíz: acento con rayas de tinta. */
export const RAYAS_BIO = `repeating-linear-gradient(45deg, ${BIO} 0px, ${BIO} 9px, #667721 9px, #667721 14px)`;

/** Lo abierto a competencia: rayas de acento sobre papel. */
export const RAYAS_ABIERTO = `repeating-linear-gradient(-45deg, ${BIO} 0px, ${BIO} 6px, #F7F4EE 6px, #F7F4EE 14px)`;

export const CONTORNO = `4px solid ${TINTA.negra}`;
