import { useCurrentFrame } from "remotion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";

type CiguenaProps = PropsIlustracion & {
  /** Velocidad del vaivén. 0 la deja quieta. */
  readonly velocidad?: number;
  readonly color?: string;
};

// Bomba de extracción de petróleo ("cigüeña") de costado. Unos 330 × 250.
export const Ciguena: React.FC<CiguenaProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  velocidad = 1,
  color = "#8C8780",
}) => {
  const frame = useCurrentFrame();
  const fase = (frame / 22) * velocidad;
  const inclinacion = Math.sin(fase) * 13;
  const manivela = (fase * 180) / Math.PI;
  // Extremo trasero del balancín, para unirlo con la manivela.
  const rad = (inclinacion * Math.PI) / 180;
  const cola = { x: -118 * Math.cos(rad), y: -168 - 118 * Math.sin(rad) };
  const perno = {
    x: -112 + 30 * Math.sin(fase),
    y: -70 - 30 * Math.cos(fase),
  };

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <ellipse cx={0} cy={4} rx={170} ry={9} fill="#000000" opacity={0.5} />
      <rect
        x={-160}
        y={-12}
        width={300}
        height={12}
        rx={3}
        fill={ACERO.sombra}
      />
      {/* Motor y manivela con contrapeso */}
      <rect
        x={-156}
        y={-62}
        width={42}
        height={50}
        rx={4}
        fill={ACERO.oscuro}
      />
      <rect x={-150} y={-56} width={30} height={10} rx={2} fill={ACERO.medio} />
      <g transform={`translate(-112 -70) rotate(${manivela})`}>
        <rect x={-7} y={-36} width={14} height={44} rx={7} fill={ACERO.medio} />
        <path d="M -24 6 L 24 6 L 18 30 Q 0 40 -18 30 Z" fill={color} />
      </g>
      <circle cx={-112} cy={-70} r={7} fill={ACERO.sombra} />
      <path
        d={`M ${cola.x} ${cola.y} L ${perno.x} ${perno.y}`}
        stroke={ACERO.claro}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* Torre */}
      <path
        d="M -34 -12 L -6 -168 L 6 -168 L 34 -12 L 20 -12 L 0 -138 L -20 -12 Z"
        fill={color}
      />
      <path
        d="M -24 -66 L 24 -66 M -15 -112 L 15 -112"
        stroke={ACERO.sombra}
        strokeWidth={5}
      />
      {/* Balancín con cabeza de caballo */}
      <g transform={`translate(0 -168) rotate(${inclinacion})`}>
        <rect x={-124} y={-9} width={236} height={18} rx={4} fill={color} />
        <rect
          x={-124}
          y={-9}
          width={236}
          height={6}
          rx={3}
          fill="#FFFFFF"
          opacity={0.22}
        />
        <path d="M 108 -30 L 126 -30 Q 150 0 126 46 L 108 46 Z" fill={color} />
        <path
          d="M 126 -30 Q 150 0 126 46"
          stroke={ACERO.sombra}
          strokeWidth={4}
          fill="none"
        />
        <circle r={9} fill={ACERO.sombra} />
      </g>
      {/* Varilla y boca de pozo */}
      <path
        d={`M ${134 * Math.cos(rad) - 44 * Math.sin(rad)} ${-168 + 134 * Math.sin(rad) + 44 * Math.cos(rad)} L 138 -34`}
        stroke={ACERO.claro}
        strokeWidth={3}
      />
      <rect x={128} y={-36} width={20} height={36} rx={3} fill={ACERO.oscuro} />
      <rect x={122} y={-24} width={32} height={8} rx={3} fill={ACERO.medio} />
    </g>
  );
};
