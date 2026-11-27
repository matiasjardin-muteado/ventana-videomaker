import type React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fuenteTexto } from "../diseno/fuentes";
import { COLOR, MARGEN } from "../diseno/tema";
import { Fondo } from "./Fondo";

type EscenaProps = {
  readonly children: React.ReactNode;
  readonly alinear?: "centro" | "arriba";
  /** Separación vertical entre los bloques de la escena. */
  readonly separacion?: number;
  /** Desvanecer el contenido al final. Apagarlo en la última escena del video. */
  readonly salida?: boolean;
  readonly style?: React.CSSProperties;
};

// Base de toda escena: fondo, zona segura y una columna centrada.
// El contenido se desvanece al final para suavizar el corte.
export const Escena: React.FC<EscenaProps> = ({
  children,
  alinear = "centro",
  separacion = 48,
  salida = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        fontFamily: fuenteTexto,
        color: COLOR.tinta,
        ...style,
      }}
    >
      <Fondo />
      <AbsoluteFill
        style={{
          paddingTop: MARGEN.arriba,
          paddingBottom: MARGEN.abajo,
          paddingLeft: MARGEN.lados,
          paddingRight: MARGEN.lados,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: alinear === "centro" ? "center" : "flex-start",
          gap: separacion,
          opacity: salida
            ? interpolate(
                frame,
                [durationInFrames - 0.3 * fps, durationInFrames - 1],
                [1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            : 1,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
