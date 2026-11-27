import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type BarrilProps = PropsIlustracion & {
  readonly color?: string;
};

// Tambor de 200 litros con una gota: aceite, combustible o cualquier líquido
// a granel. Unos 110 × 150.
export const Barril: React.FC<BarrilProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#E0A21A",
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-lata`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000000" stopOpacity="0.3" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={66} ry={8} fill="#000000" opacity={0.5} />
      <rect x={-52} y={-146} width={104} height={146} rx={10} fill={color} />
      <rect
        x={-52}
        y={-146}
        width={104}
        height={146}
        rx={10}
        fill={`url(#${id}-lata)`}
      />
      {[-146, -100, -54, -10].map((py) => (
        <rect
          key={py}
          x={-56}
          y={py}
          width={112}
          height={10}
          rx={5}
          fill={ACERO.sombra}
          opacity={0.55}
        />
      ))}
      <ellipse cx={0} cy={-146} rx={52} ry={7} fill="#FFFFFF" opacity={0.25} />
      <path
        d="M 0 -92 C 0 -92 -17 -70 -17 -59 a 17 17 0 0 0 34 0 C 17 -70 0 -92 0 -92 Z"
        fill="#0D0D0C"
        opacity={0.75}
      />
    </g>
  );
};
