import type React from "react";
import { COLOR } from "../diseno/tema";
import { Entrada } from "./Entrada";

type TarjetaProps = {
  readonly children: React.ReactNode;
  /** Frame de la escena en que aparece. */
  readonly inicio?: number;
  readonly style?: React.CSSProperties;
};

// Caja blanca para agrupar contenido. Ocupa todo el ancho disponible.
export const Tarjeta: React.FC<TarjetaProps> = ({
  children,
  inicio = 0,
  style,
}) => {
  return (
    <Entrada
      inicio={inicio}
      style={{
        alignSelf: "stretch",
        display: "flex",
        alignItems: "center",
        gap: 32,
        padding: "30px 36px",
        borderRadius: 36,
        backgroundColor: COLOR.tarjeta,
        border: `3px solid ${COLOR.linea}`,
        boxShadow: "0 14px 34px rgba(11, 11, 11, 0.07)",
        ...style,
      }}
    >
      {children}
    </Entrada>
  );
};
