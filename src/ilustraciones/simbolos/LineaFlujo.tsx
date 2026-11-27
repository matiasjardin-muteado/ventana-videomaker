import { evolvePath } from "@remotion/paths";
import { useCurrentFrame } from "remotion";

type LineaFlujoProps = {
  /** Recorrido, en formato de path SVG. */
  readonly d: string;
  readonly color: string;
  /** Cuánto del recorrido está dibujado, de 0 a 1. */
  readonly avance?: number;
  readonly grosor?: number;
  /** Velocidad de los guiones que circulan, en px por frame. 0 = quietos. */
  readonly velocidad?: number;
  /** Intensidad de los guiones que circulan, de 0 a 1. */
  readonly flujo?: number;
  /** Color del caño por el que circula. */
  readonly colorFondo?: string;
};

// Caño o línea de conexión que se dibuja sola y por la que circula algo.
export const LineaFlujo: React.FC<LineaFlujoProps> = ({
  d,
  color,
  avance = 1,
  grosor = 10,
  velocidad = 3,
  flujo = 1,
  colorFondo = "#2B2D31",
}) => {
  const frame = useCurrentFrame();
  const { strokeDasharray, strokeDashoffset } = evolvePath(avance, d);

  if (avance <= 0) {
    return null;
  }

  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={d}
        stroke={colorFondo}
        strokeWidth={grosor}
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
      />
      <path
        d={d}
        stroke={color}
        strokeOpacity={0.35}
        strokeWidth={grosor * 0.5}
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
      />
      {avance >= 0.999 && flujo > 0 ? (
        <path
          d={d}
          stroke={color}
          strokeOpacity={flujo}
          strokeWidth={grosor * 0.5}
          strokeDasharray={`${grosor * 1.6} ${grosor * 2.4}`}
          strokeDashoffset={-frame * velocidad}
        />
      ) : null}
    </g>
  );
};
