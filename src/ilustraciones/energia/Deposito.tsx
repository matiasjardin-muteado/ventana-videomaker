import { useCurrentFrame } from "remotion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

export type CapaDeposito = {
  /** Porcentaje del depósito que ocupa esta capa (0 a 100). */
  readonly porcentaje: number;
  readonly color: string;
};

type DepositoProps = PropsIlustracion & {
  readonly ancho?: number;
  readonly alto?: number;
  /** Líquidos, de abajo hacia arriba. La altura de cada uno es proporcional a su porcentaje. */
  readonly capas: readonly CapaDeposito[];
  /** Marcas de medición en el costado, cada 25 %. */
  readonly marcas?: boolean;
  /** Color del borde. Para destacar un depósito entre varios. */
  readonly colorBorde?: string;
  /** Resplandor alrededor, de 0 a 1. */
  readonly halo?: number;
  readonly radio?: number;
};

// Depósito transparente con líquidos apilados. El nivel es continuo: 7,5 %
// ocupa exactamente el 7,5 % de la altura. Para comparar varios, usar el
// mismo `alto` en todos.
export const Deposito: React.FC<DepositoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  ancho = 240,
  alto = 420,
  capas,
  marcas = false,
  colorBorde = "#FFFFFF",
  halo = 0,
  radio = 26,
}) => {
  const id = useIdSvg();
  const frame = useCurrentFrame();
  const izquierda = -ancho / 2;
  const total = capas.reduce((suma, capa) => suma + capa.porcentaje, 0);

  let acumulado = 0;
  const niveles = capas.map((capa) => {
    const desde = acumulado;
    acumulado += capa.porcentaje;
    return { ...capa, desde, hasta: acumulado };
  });

  const superficie = (nivel: number, amplitud: number) => {
    const base = -(nivel / 100) * alto;
    const puntos = [];
    for (let i = 0; i <= 8; i++) {
      const px = izquierda + (ancho * i) / 8;
      const py = base + Math.sin(frame / 9 + i * 1.1) * amplitud;
      puntos.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return puntos.join(" L ");
  };

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <clipPath id={`${id}-recorte`}>
          <rect
            x={izquierda}
            y={-alto}
            width={ancho}
            height={alto}
            rx={radio}
          />
        </clipPath>
        <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="0.2" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <ellipse
        cx={0}
        cy={ancho * 0.05 + 8}
        rx={ancho * 0.6}
        ry={Math.max(6, ancho * 0.04)}
        fill="#000000"
        opacity={0.5}
      />
      <rect
        x={izquierda - ancho * 0.05}
        y={0}
        width={ancho * 1.1}
        height={Math.max(8, ancho * 0.06)}
        rx={4}
        fill={ACERO.sombra}
      />
      {halo > 0 ? (
        <rect
          x={izquierda - 10}
          y={-alto - 10}
          width={ancho + 20}
          height={alto + 20}
          rx={radio + 10}
          fill="none"
          stroke={colorBorde}
          strokeOpacity={halo * 0.35}
          strokeWidth={14}
        />
      ) : null}
      <rect
        x={izquierda}
        y={-alto}
        width={ancho}
        height={alto}
        rx={radio}
        fill="#FFFFFF"
        fillOpacity={0.05}
      />
      <g clipPath={`url(#${id}-recorte)`}>
        {niveles.map((capa, i) => {
          if (capa.porcentaje <= 0) {
            return null;
          }
          const esLaDeArriba = i === niveles.length - 1;
          const amplitud = esLaDeArriba ? Math.min(4, ancho * 0.015) : 0;
          return (
            <path
              key={i}
              d={`M ${izquierda} ${-(capa.desde / 100) * alto + 0.5} L ${superficie(capa.hasta, amplitud)} L ${izquierda + ancho} ${-(capa.desde / 100) * alto + 0.5} Z`}
              fill={capa.color}
            />
          );
        })}
        {total > 0 ? (
          <path
            d={`M ${superficie(total, Math.min(4, ancho * 0.015))}`}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.45}
            strokeWidth={3}
          />
        ) : null}
        <rect
          x={izquierda}
          y={-alto}
          width={ancho}
          height={alto}
          fill={`url(#${id}-vidrio)`}
        />
      </g>
      {marcas
        ? [25, 50, 75].map((marca) => (
            <path
              key={marca}
              d={`M ${izquierda + ancho - 26} ${-(marca / 100) * alto} L ${izquierda + ancho - 6} ${-(marca / 100) * alto}`}
              stroke="#FFFFFF"
              strokeOpacity={0.4}
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))
        : null}
      <rect
        x={izquierda}
        y={-alto}
        width={ancho}
        height={alto}
        rx={radio}
        fill="none"
        stroke={colorBorde}
        strokeOpacity={colorBorde === "#FFFFFF" ? 0.5 : 1}
        strokeWidth={Math.max(3, ancho * 0.022)}
      />
      <path
        d={`M ${izquierda + ancho * 0.09} ${-alto + radio + 6} L ${izquierda + ancho * 0.09} ${-alto * 0.5}`}
        stroke="#FFFFFF"
        strokeOpacity={0.3}
        strokeWidth={Math.max(3, ancho * 0.02)}
        strokeLinecap="round"
      />
    </g>
  );
};
