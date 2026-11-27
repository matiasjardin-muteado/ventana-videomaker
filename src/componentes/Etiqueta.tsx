import type React from "react";
import { COLOR, TAMANO } from "../diseno/tema";
import { Entrada } from "./Entrada";

type EtiquetaProps = {
  readonly children: string;
  /** Frame de la escena en que aparece. */
  readonly inicio?: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
};

// Rótulo corto que va arriba del título (tema, sección, número de paso).
export const Etiqueta: React.FC<EtiquetaProps> = ({
  children,
  inicio = 0,
  color = COLOR.tinta,
  style,
}) => {
  return (
    <Entrada
      inicio={inicio}
      tipo="escala"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "14px 30px",
        borderRadius: 999,
        backgroundColor: color,
        // Sobre fondo claro (el color por defecto), el texto va oscuro.
        color:
          color === COLOR.tinta || color === COLOR.amarillo
            ? COLOR.fondo
            : "white",
        fontSize: TAMANO.etiqueta,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </Entrada>
  );
};
