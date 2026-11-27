import type React from "react";
import { Img, staticFile } from "remotion";
import {
  contornoRasgado,
  type Lados,
  PAPEL,
  sombraPapel,
  TODOS_LOS_LADOS,
} from "../../diseno/collage";

type PapelProps = {
  readonly ancho: number;
  readonly alto: number;
  readonly color?: string;
  /** Grano y fibras de papel encima del color. */
  readonly textura?: boolean;
  /** Lados rasgados. Los demás quedan con corte recto. */
  readonly rasgado?: Lados;
  readonly semilla?: string;
  /** Qué tan hondo entra el rasgado, en píxeles. */
  readonly profundidad?: number;
  /** Altura sobre la mesa, de 0 (apoyado) a 1 (levantado). `null`: sin sombra. */
  readonly altura?: number | null;
  readonly children?: React.ReactNode;
  /** Posición y transformaciones del papel (left, top, rotate, scale…). */
  readonly style?: React.CSSProperties;
};

// Hoja o tira de papel con textura, bordes rasgados y sombra. Lo que va
// adentro queda recortado por el borde del papel.
export const Papel: React.FC<PapelProps> = ({
  ancho,
  alto,
  color = PAPEL.claro,
  textura = true,
  rasgado = TODOS_LOS_LADOS,
  semilla = "papel",
  profundidad = 9,
  altura = 0,
  children,
  style,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        width: ancho,
        height: alto,
        filter: altura === null ? undefined : sombraPapel(altura),
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          backgroundColor: color,
          clipPath: contornoRasgado(ancho, alto, semilla, rasgado, {
            profundidad,
          }),
        }}
      >
        {textura ? (
          <Img
            src={staticFile("texturas/papel.webp")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              mixBlendMode: "multiply",
            }}
          />
        ) : null}
        {children}
      </div>
    </div>
  );
};
