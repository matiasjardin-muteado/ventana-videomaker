import type React from "react";
import { COLOR, TAMANO } from "../diseno/tema";
import { Entrada } from "./Entrada";

type TextoProps = {
  readonly children: React.ReactNode;
  /** Frame de la escena en que aparece. */
  readonly inicio?: number;
  readonly tamano?: number;
  readonly color?: string;
  readonly alinear?: "center" | "left";
  readonly style?: React.CSSProperties;
};

// Párrafo de apoyo.
export const Texto: React.FC<TextoProps> = ({
  children,
  inicio = 0,
  tamano = TAMANO.texto,
  color = COLOR.tintaSuave,
  alinear = "center",
  style,
}) => {
  return (
    <Entrada
      inicio={inicio}
      style={{
        fontSize: tamano,
        fontWeight: 500,
        lineHeight: 1.3,
        textAlign: alinear,
        textWrap: "balance",
        color,
        ...style,
      }}
    >
      {children}
    </Entrada>
  );
};
