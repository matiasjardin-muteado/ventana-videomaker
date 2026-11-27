import { type PropsIlustracion, ubicar } from "../estilo";

type MiniPlantaProps = PropsIlustracion & {
  readonly color?: string;
  readonly tamano?: number;
};

// Símbolo chico de planta industrial, para marcar puntos en un mapa o armar
// conteos. El punto de apoyo es el centro de la base.
export const MiniPlanta: React.FC<MiniPlantaProps> = ({
  x,
  y,
  escala = 1,
  espejo,
  opacidad = 1,
  color = "#2FBF71",
  tamano = 48,
}) => {
  return (
    <g
      transform={ubicar(x, y, (tamano / 48) * escala, espejo)}
      opacity={opacidad}
    >
      <circle cx={0} cy={-18} r={30} fill="#0D0D0C" opacity={0.55} />
      <rect x={-21} y={-40} width={7} height={40} fill={color} />
      <path
        d="M -11 0 L -11 -20 L 0 -28 L 0 -20 L 11 -28 L 11 0 Z"
        fill={color}
      />
      <rect x={13} y={-24} width={10} height={24} rx={2} fill={color} />
      <rect x={-7} y={-13} width={5} height={7} fill="#0D0D0C" opacity={0.6} />
      <rect x={3} y={-13} width={5} height={7} fill="#0D0D0C" opacity={0.6} />
      <rect x={-24} y={-2} width={49} height={4} rx={2} fill={color} />
    </g>
  );
};
