import type React from "react";
import { TINTA } from "../../diseno/collage";

type PicoProps = {
  /** Punta del pico (de donde sale el chorro). */
  readonly x: number;
  readonly y: number;
  /** Hasta dónde llega el chorro (la superficie del líquido). */
  readonly hasta: number;
  /** Cuánto sale, de 0 (cerrado) a 1. */
  readonly caudal: number;
  readonly color: string;
  readonly opacidad?: number;
  readonly frame: number;
};

// Pico de surtidor que carga el recipiente desde arriba, con su chorro.
// Dibujado en papel negro, como una silueta recortada.
export const Pico: React.FC<PicoProps> = ({ x, y, hasta, caudal, color, opacidad = 1, frame }) => {
  if (opacidad <= 0) {
    return null;
  }
  const ancho = 26 * caudal;
  const onda = Math.sin(frame * 0.7) * 2;
  return (
    <svg
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: opacidad }}
    >
      {caudal > 0 ? (
        <path
          d={`M ${x - ancho / 2} ${y} L ${x + ancho / 2} ${y} L ${x + ancho / 2 + onda} ${hasta} L ${x - ancho / 2 + onda} ${hasta} Z`}
          fill={color}
          stroke={TINTA.negra}
          strokeWidth={3}
        />
      ) : null}
      <g transform={`translate(${x} ${y})`}>
        {/* caño */}
        <path d="M -16 0 L 16 0 L 22 -70 L -10 -78 Z" fill={TINTA.negra} />
        {/* cuerpo y gatillo */}
        <path
          d="M -22 -64 L 120 -110 Q 150 -118 150 -88 L 150 -60 Q 150 -40 128 -38 L 30 -30 Z"
          fill={TINTA.negra}
        />
        <path d="M 40 -34 Q 70 4 110 -36" fill="none" stroke={TINTA.negra} strokeWidth={9} />
        {/* manguera que sale de cuadro */}
        <path d="M 146 -84 C 220 -110, 260 -220, 330 -260" fill="none" stroke={TINTA.negra} strokeWidth={22} />
      </g>
    </svg>
  );
};
