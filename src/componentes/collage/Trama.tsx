import type React from "react";

type TramaProps = {
  /** Distancia entre puntos, en píxeles. */
  readonly paso?: number;
  readonly color?: string;
  readonly opacidad?: number;
  /** Ángulo de la trama, como en la impresión offset. */
  readonly angulo?: number;
  readonly style?: React.CSSProperties;
};

// Trama de puntos de impresión, por encima de una foto o un color plano.
// Se dibuja con CSS: no carga ningún archivo.
export const Trama: React.FC<TramaProps> = ({
  paso = 7,
  color = "rgba(20, 18, 16, 0.9)",
  opacidad = 0.22,
  angulo = 15,
  style,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: "-20%",
        backgroundImage: `radial-gradient(circle, ${color} ${(paso * 0.2).toFixed(2)}px, transparent ${(paso * 0.32).toFixed(2)}px)`,
        backgroundSize: `${paso}px ${paso}px`,
        mixBlendMode: "multiply",
        opacity: opacidad,
        rotate: `${angulo}deg`,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};
