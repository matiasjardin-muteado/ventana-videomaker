import type React from "react";
import { limitar } from "../../diseno/animacion";
import { TINTA } from "../../diseno/collage";
import { fuenteMono, fuenteTitulos } from "../../diseno/fuentes";

type TextoProps = {
  /** Un renglón o varios. No se parte solo: los renglones van a mano. */
  readonly children: string | readonly string[];
  readonly x: number;
  /** Arriba del primer renglón. */
  readonly y: number;
  readonly tamano?: number;
  readonly peso?: number;
  readonly mono?: boolean;
  readonly color?: string;
  readonly alinear?: "left" | "center" | "right";
  readonly aparece?: number;
  readonly mayusculas?: boolean;
  readonly interlinea?: number;
  readonly espaciado?: number;
};

// Texto suelto del collage (rótulos de datos, aclaraciones).
export const Texto: React.FC<TextoProps> = ({
  children,
  x,
  y,
  tamano = 34,
  peso = 700,
  mono = false,
  color = TINTA.negra,
  alinear = "left",
  aparece = 1,
  mayusculas = true,
  interlinea = 1.12,
  espaciado,
}) => {
  if (aparece <= 0) {
    return null;
  }
  const renglones = typeof children === "string" ? [children] : children;
  const desplazamiento = alinear === "center" ? "-50%" : alinear === "right" ? "-100%" : "0%";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + (1 - limitar(aparece)) * 18,
        translate: `${desplazamiento} 0px`,
        opacity: limitar(aparece * 1.6),
        fontFamily: mono ? fuenteMono : fuenteTitulos,
        fontWeight: mono ? Math.min(peso, 600) : peso,
        fontSize: tamano,
        lineHeight: interlinea,
        letterSpacing: espaciado ?? (mono ? tamano * 0.04 : 0),
        color,
        textAlign: alinear,
        whiteSpace: "nowrap",
        textTransform: mayusculas ? "uppercase" : "none",
      }}
    >
      {renglones.map((r, i) => (
        <div key={i}>{r}</div>
      ))}
    </div>
  );
};
