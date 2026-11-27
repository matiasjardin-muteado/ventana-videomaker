import type React from "react";
import { fuenteTitulos } from "../diseno/fuentes";
import { COLOR } from "../diseno/tema";

type InsigniaProps = {
  /** Un número o un <Icono>. */
  readonly children: React.ReactNode;
  readonly color?: string;
  /** Color del número o ícono. Sobre fondos claros va oscuro. */
  readonly colorContenido?: string;
  readonly tamano?: number;
};

// Círculo de color con un número o un ícono adentro.
export const Insignia: React.FC<InsigniaProps> = ({
  children,
  color = COLOR.tinta,
  colorContenido = color === COLOR.amarillo || color === COLOR.tinta
    ? COLOR.fondo
    : "white",
  tamano = 96,
}) => {
  return (
    <div
      style={{
        flexShrink: 0,
        width: tamano,
        height: tamano,
        borderRadius: tamano / 2,
        backgroundColor: color,
        color: colorContenido,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fuenteTitulos,
        fontSize: tamano * 0.54,
        fontWeight: 800,
      }}
    >
      {children}
    </div>
  );
};
