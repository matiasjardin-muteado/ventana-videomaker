import type React from "react";
import { AbsoluteFill } from "remotion";
import { ALTO, ANCHO } from "../diseno/tema";

type CamaraProps = {
  readonly children: React.ReactNode;
  /** Punto de la escena que queda en el centro de la pantalla. */
  readonly x?: number;
  readonly y?: number;
  /** 1 = sin acercamiento; 2 = el doble de cerca. */
  readonly zoom?: number;
  readonly style?: React.CSSProperties;
};

// Simula una cámara: acerca, aleja y recorre lo que tiene adentro.
// Para animarla, pasarle `x`, `y` y `zoom` calculados con `interpolate()`.
export const Camara: React.FC<CamaraProps> = ({
  children,
  x = ANCHO / 2,
  y = ALTO / 2,
  zoom = 1,
  style,
}) => {
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "0 0",
        transform: `translate(${ANCHO / 2 - x * zoom}px, ${ALTO / 2 - y * zoom}px) scale(${zoom})`,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
