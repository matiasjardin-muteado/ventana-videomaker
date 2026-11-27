import type React from "react";
import { ALTO, ANCHO } from "../diseno/tema";

type LienzoProps = {
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

// Superficie de dibujo de 1080 × 1920 para las ilustraciones (todo lo de
// `src/ilustraciones` se dibuja adentro de un Lienzo).
export const Lienzo: React.FC<LienzoProps> = ({ children, style }) => {
  return (
    <svg
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      width={ANCHO}
      height={ALTO}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        overflow: "visible",
        ...style,
      }}
    >
      {children}
    </svg>
  );
};
