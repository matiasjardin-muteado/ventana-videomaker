import { type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

export type Pais =
  | "argentina"
  | "uruguay"
  | "india"
  | "paraguay"
  | "brasil"
  | "bolivia"
  | "chile";

type BanderaProps = PropsIlustracion & {
  readonly pais: Pais;
  readonly ancho?: number;
};

const Sol: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly color: string;
}> = ({ cx, cy, r, color }) => (
  <g transform={`translate(${cx} ${cy})`}>
    {new Array(12).fill(null).map((_, i) => (
      <rect
        key={i}
        x={-r * 0.16}
        y={-r * 1.75}
        width={r * 0.32}
        height={r * 0.8}
        fill={color}
        transform={`rotate(${i * 30})`}
      />
    ))}
    <circle r={r} fill={color} />
  </g>
);

const DIBUJOS: Record<Pais, React.ReactNode> = {
  argentina: (
    <>
      <rect width={90} height={60} fill="#FFFFFF" />
      <rect width={90} height={20} fill="#74ACDF" />
      <rect y={40} width={90} height={20} fill="#74ACDF" />
      <Sol cx={45} cy={30} r={5.2} color="#F6B40E" />
    </>
  ),
  uruguay: (
    <>
      <rect width={90} height={60} fill="#FFFFFF" />
      {[1, 3, 5, 7].map((i) => (
        <rect
          key={i}
          y={(60 / 9) * i}
          width={90}
          height={60 / 9}
          fill="#0038A8"
        />
      ))}
      <rect width={34} height={(60 / 9) * 5} fill="#FFFFFF" />
      <Sol cx={17} cy={(60 / 9) * 2.5} r={6} color="#FCD116" />
    </>
  ),
  india: (
    <>
      <rect width={90} height={60} fill="#FFFFFF" />
      <rect width={90} height={20} fill="#FF9933" />
      <rect y={40} width={90} height={20} fill="#138808" />
      <circle
        cx={45}
        cy={30}
        r={7.5}
        fill="none"
        stroke="#000080"
        strokeWidth={1.6}
      />
      {new Array(12).fill(null).map((_, i) => (
        <path
          key={i}
          d="M 45 30 L 45 22.5"
          stroke="#000080"
          strokeWidth={1}
          transform={`rotate(${i * 30} 45 30)`}
        />
      ))}
      <circle cx={45} cy={30} r={1.6} fill="#000080" />
    </>
  ),
  paraguay: (
    <>
      <rect width={90} height={60} fill="#FFFFFF" />
      <rect width={90} height={20} fill="#D52B1E" />
      <rect y={40} width={90} height={20} fill="#0038A8" />
      <circle
        cx={45}
        cy={30}
        r={7.5}
        fill="#FFFFFF"
        stroke="#17181B"
        strokeWidth={1.2}
      />
      <circle
        cx={45}
        cy={30}
        r={5}
        fill="none"
        stroke="#009B3A"
        strokeWidth={1.8}
      />
      <circle cx={45} cy={30} r={2} fill="#F6B40E" />
    </>
  ),
  brasil: (
    <>
      <rect width={90} height={60} fill="#009C3B" />
      <path d="M 45 6 L 83 30 L 45 54 L 7 30 Z" fill="#FFDF00" />
      <circle cx={45} cy={30} r={13} fill="#002776" />
      <path
        d="M 32.5 27 Q 46 24 58 33"
        stroke="#FFFFFF"
        strokeWidth={2.6}
        fill="none"
      />
    </>
  ),
  bolivia: (
    <>
      <rect width={90} height={20} fill="#D52B1E" />
      <rect y={20} width={90} height={20} fill="#F9E300" />
      <rect y={40} width={90} height={20} fill="#007934" />
    </>
  ),
  chile: (
    <>
      <rect width={90} height={60} fill="#FFFFFF" />
      <rect y={30} width={90} height={30} fill="#D52B1E" />
      <rect width={30} height={30} fill="#0039A6" />
      <path
        d="M 15 7 L 17.6 12.4 L 23.6 12.4 L 18.8 16.2 L 20.6 22 L 15 18.6 L 9.4 22 L 11.2 16.2 L 6.4 12.4 L 12.4 12.4 Z"
        fill="#FFFFFF"
      />
    </>
  ),
};

// Bandera simplificada, de proporción 3:2. El punto de apoyo es su centro.
export const Bandera: React.FC<BanderaProps> = ({
  x = 0,
  y = 0,
  escala = 1,
  espejo,
  opacidad = 1,
  pais,
  ancho = 90,
}) => {
  const id = useIdSvg();
  const k = (ancho / 90) * escala;

  return (
    <g
      transform={`${ubicar(x, y, k, espejo)} translate(-45 -30)`}
      opacity={opacidad}
    >
      <defs>
        <clipPath id={`${id}-borde`}>
          <rect width={90} height={60} rx={7} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-borde)`}>{DIBUJOS[pais]}</g>
      <rect
        width={90}
        height={60}
        rx={7}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.35}
        strokeWidth={1.5}
      />
    </g>
  );
};
