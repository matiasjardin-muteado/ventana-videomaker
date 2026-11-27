import type React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SALIDA, SUAVE, tramo } from "../diseno/animacion";
import { fuenteTexto } from "../diseno/fuentes";
import { ANCHO, COLOR } from "../diseno/tema";
import { Fondo } from "./Fondo";

export type Paso =
  | "izquierda"
  | "derecha"
  | "arriba"
  | "abajo"
  | "fundido"
  | "ninguno";

type EscenaIlustradaProps = {
  readonly children: React.ReactNode;
  /** Cómo entra el contenido. "ninguno" para continuar la escena anterior sin corte. */
  readonly entra?: Paso;
  /** Cómo sale el contenido. "ninguno" si la escena siguiente continúa esta. */
  readonly sale?: Paso;
  readonly style?: React.CSSProperties;
};

const FRAMES_DE_PASO = 9;

const corrimiento = (paso: Paso, avance: number) => {
  const d = (1 - avance) * ANCHO * 0.45;
  switch (paso) {
    case "izquierda":
      return `${-d}px 0px`;
    case "derecha":
      return `${d}px 0px`;
    case "arriba":
      return `0px ${-d}px`;
    case "abajo":
      return `0px ${d}px`;
    default:
      return "0px 0px";
  }
};

// Base de las escenas con ilustraciones: fondo fijo y contenido que entra y
// sale desplazándose, para que el paso de una escena a otra se sienta como un
// movimiento de cámara y no como un corte.
export const EscenaIlustrada: React.FC<EscenaIlustradaProps> = ({
  children,
  entra = "fundido",
  sale = "fundido",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const llegada =
    entra === "ninguno" ? 1 : tramo(frame, 0, FRAMES_DE_PASO, SUAVE);
  const partida =
    sale === "ninguno"
      ? 1
      : 1 -
        tramo(frame, durationInFrames - FRAMES_DE_PASO, FRAMES_DE_PASO, SALIDA);
  const enSalida = frame >= durationInFrames - FRAMES_DE_PASO;

  return (
    <AbsoluteFill
      style={{ fontFamily: fuenteTexto, color: COLOR.tinta, ...style }}
    >
      <Fondo />
      <AbsoluteFill
        style={{
          opacity: Math.min(llegada, partida),
          translate: enSalida
            ? corrimiento(sale, partida)
            : corrimiento(entra, llegada),
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
