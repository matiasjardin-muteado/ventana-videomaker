import type React from "react";
import { random } from "remotion";
import { CINTA } from "../../diseno/collage";

type CintaProps = {
  /** Centro de la cinta. */
  readonly x: number;
  readonly y: number;
  readonly ancho?: number;
  readonly alto?: number;
  readonly giro?: number;
  readonly color?: string;
  readonly opacidad?: number;
  readonly semilla?: string;
};

// Tira de cinta de papel que sostiene un recorte. Las puntas quedan
// cortadas en zigzag, como cortadas con la mano.
export const Cinta: React.FC<CintaProps> = ({
  x,
  y,
  ancho = 170,
  alto = 44,
  giro = -4,
  color = CINTA,
  opacidad = 1,
  semilla = "cinta",
}) => {
  if (opacidad <= 0) {
    return null;
  }
  const dientes = 5;
  const izquierda: string[] = [];
  const derecha: string[] = [];
  for (let i = 0; i <= dientes; i++) {
    const yy = ((alto * i) / dientes).toFixed(1);
    izquierda.push(`${(random(`${semilla}-i${i}`) * 7).toFixed(1)}px ${yy}px`);
    derecha.push(`${(ancho - random(`${semilla}-d${i}`) * 7).toFixed(1)}px ${yy}px`);
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x - ancho / 2,
        top: y - alto / 2,
        width: ancho,
        height: alto,
        rotate: `${giro}deg`,
        backgroundColor: color,
        opacity: opacidad,
        clipPath: `polygon(${[...izquierda, ...derecha.reverse()].join(", ")})`,
        boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.25)",
        mixBlendMode: "normal",
      }}
    />
  );
};
