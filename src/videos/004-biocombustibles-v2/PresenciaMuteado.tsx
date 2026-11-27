import type React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SelloMuteado, type TonoMarca, type VarianteMarca } from "../../componentes/MarcaMuteado";
import { rebote, SALIDA, tramo } from "../../diseno/animacion";
import { T } from "./tiempos";

type Escena = Parameters<typeof T.inicio>[0];

type Lugar = {
  readonly variante: VarianteMarca;
  readonly tono: TonoMarca;
  readonly soporte: "papel" | "carbon" | "ninguno";
  /** Centro del sello en pantalla. */
  readonly x: number;
  readonly y: number;
};

/**
 * Tamaño en pantalla: el imagotipo y el isotipo tienen proporciones muy
 * distintas, así que se igualan por peso visual y no por alto.
 */
const ALTO: Record<VarianteMarca, number> = { imagotipo: 30, isotipo: 46 };

/**
 * Dónde está el sello en cada escena. Siempre en un lugar libre, con buen
 * contraste y lejos de la interfaz de Instagram (ver ZONA en medidas.ts).
 * La placa final ya es de Muteado: ahí no va.
 */
const LUGARES: Partial<Record<Escena, Lugar>> = {
  gancho: { variante: "isotipo", tono: "negro", soporte: "papel", x: 975, y: 282 },
  nafta: { variante: "imagotipo", tono: "negro", soporte: "ninguno", x: 178, y: 262 },
  gasoil: { variante: "isotipo", tono: "negro", soporte: "ninguno", x: 540, y: 262 },
  cadena: { variante: "imagotipo", tono: "blanco", soporte: "carbon", x: 905, y: 262 },
  plantas: { variante: "isotipo", tono: "negro", soporte: "ninguno", x: 975, y: 262 },
  congreso: { variante: "imagotipo", tono: "negro", soporte: "papel", x: 840, y: 1480 },
  propuesta: { variante: "isotipo", tono: "negro", soporte: "ninguno", x: 985, y: 262 },
  mundo: { variante: "imagotipo", tono: "blanco", soporte: "carbon", x: 178, y: 1490 },
  importar: { variante: "isotipo", tono: "negro", soporte: "papel", x: 975, y: 262 },
  tres: { variante: "imagotipo", tono: "negro", soporte: "papel", x: 905, y: 1480 },
  define: { variante: "isotipo", tono: "blanco", soporte: "carbon", x: 975, y: 262 },
};

/** Cuánto después del comienzo de la escena aparece (deja pasar el cambio). */
const DEMORA = 14;
/** Cuántos cuadros antes del final se va. */
const ANTES = 7;

// La presencia chica de Muteado durante el video: una sola a la vez, quieta
// mientras se leen los datos, y con un saltito cada vez que cambia de lugar.
export const PresenciaMuteado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  for (const [escena, lugar] of Object.entries(LUGARES) as [Escena, Lugar][]) {
    const inicio = T.inicio(escena, fps);
    const fin = inicio + T.duracion(escena, fps);
    if (frame < inicio || frame >= fin) {
      continue;
    }
    const entrada = rebote(frame, fps, inicio + DEMORA);
    const salida = tramo(frame, fin - ANTES, ANTES - 1, SALIDA);
    return (
      <SelloMuteado
        variante={lugar.variante}
        tono={lugar.tono}
        soporte={lugar.soporte}
        x={lugar.x}
        y={lugar.y}
        alto={ALTO[lugar.variante]}
        entrada={frame < inicio + DEMORA ? 0 : entrada}
        salida={salida}
      />
    );
  }
  return null;
};
