import type React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type EntradaProps = {
  readonly children: React.ReactNode;
  /** Frame de la escena en que aparece. */
  readonly inicio?: number;
  readonly tipo?: "subir" | "escala" | "fundido";
  readonly style?: React.CSSProperties;
};

// Hace aparecer cualquier bloque. El bloque ocupa su lugar desde el primer
// frame (invisible), así el resto de la escena no se mueve cuando entra.
export const Entrada: React.FC<EntradaProps> = ({
  children,
  inicio = 0,
  tipo = "subir",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const avance = interpolate(frame, [inicio, inicio + 0.6 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity: interpolate(frame, [inicio, inicio + 0.3 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: tipo === "subir" ? `0px ${(1 - avance) * 48}px` : undefined,
        scale: tipo === "escala" ? 0.86 + avance * 0.14 : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
