import type React from "react";
import { TINTA } from "../../diseno/collage";
import { fuenteTitulos } from "../../diseno/fuentes";

type BidonProps = {
  /** Centro del bidón. */
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly escala?: number;
  readonly giro?: number;
  readonly opacidad?: number;
  /** Cruz de tinta encima (un litro que ya no se compra). */
  readonly tachado?: number;
};

// Bidón de un litro, recortado en papel: la unidad de "cada litro".
export const Bidon: React.FC<BidonProps> = ({ x, y, color, escala = 1, giro = 0, opacidad = 1, tachado = 0 }) => {
  if (opacidad <= 0) {
    return null;
  }
  return (
    <svg
      width={120}
      height={140}
      viewBox="-60 -70 120 140"
      style={{
        position: "absolute",
        left: x - 60,
        top: y - 70,
        overflow: "visible",
        scale: String(escala),
        rotate: `${giro}deg`,
        opacity: opacidad,
        filter: "drop-shadow(0px 5px 6px rgba(0,0,0,0.35))",
      }}
    >
      <path
        d="M -40 -38 L 10 -38 L 22 -54 L 38 -54 L 38 -40 Q 44 -36 44 -28 L 44 52 Q 44 60 36 60 L -36 60 Q -44 60 -44 52 L -44 -30 Q -44 -38 -40 -38 Z"
        fill={color}
        stroke={TINTA.negra}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <rect x={-30} y={-30} width={30} height={12} rx={6} fill="none" stroke={TINTA.negra} strokeWidth={5} />
      <text x={0} y={30} textAnchor="middle" fontFamily={fuenteTitulos} fontWeight={800} fontSize={34} fill={TINTA.negra}>
        1 L
      </text>
      {tachado > 0 ? (
        <g stroke={TINTA.negra} strokeWidth={9} strokeLinecap="round" opacity={Math.min(1, tachado * 1.5)}>
          <line x1={-50} y1={-56} x2={-50 + 100 * Math.min(1, tachado * 2)} y2={-56 + 120 * Math.min(1, tachado * 2)} />
          {tachado > 0.5 ? (
            <line x1={50} y1={-56} x2={50 - 100 * Math.min(1, (tachado - 0.5) * 2)} y2={-56 + 120 * Math.min(1, (tachado - 0.5) * 2)} />
          ) : null}
        </g>
      ) : null}
    </svg>
  );
};
