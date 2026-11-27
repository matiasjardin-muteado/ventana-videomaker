import { limitar } from "../../diseno/animacion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type SilosProps = PropsIlustracion & {
  /** Color del grano que se ve en el indicador de nivel. */
  readonly carga?: string;
  /** Cuánto grano hay, de 0 a 1. */
  readonly nivel?: number;
  /** Cuántos silos tiene la batería (1 a 4). */
  readonly cantidad?: number;
};

const ANCHO_SILO = 120;
const ALTO_SILO = 260;

// Batería de silos de chapa para acopio de granos, con torre de elevación y
// cinta de carga. Cada silo tiene un visor que muestra el nivel. El punto de
// apoyo es el centro de la base. Unos 520 × 420 con tres silos.
export const Silos: React.FC<SilosProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  carga = "#E0A21A",
  nivel = 0,
  cantidad = 3,
}) => {
  const id = useIdSvg();
  const n = Math.max(1, Math.min(4, Math.round(cantidad)));
  const separacion = ANCHO_SILO + 16;
  const inicio = -((n - 1) * separacion) / 2 - 50;
  const torre = inicio + (n - 1) * separacion + ANCHO_SILO / 2 + 70;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-chapa`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ACERO.medio} />
          <stop offset="0.3" stopColor={ACERO.brillo} />
          <stop offset="0.6" stopColor={ACERO.claro} />
          <stop offset="1" stopColor={ACERO.oscuro} />
        </linearGradient>
      </defs>
      <ellipse
        cx={torre / 2}
        cy={4}
        rx={(n * separacion) / 2 + 120}
        ry={12}
        fill="#000000"
        opacity={0.5}
      />
      {/* Torre de elevación con su cinta hasta los silos */}
      <rect
        x={torre - 18}
        y={-ALTO_SILO - 150}
        width={36}
        height={ALTO_SILO + 150}
        fill={ACERO.oscuro}
      />
      {new Array(10).fill(null).map((_, i) => (
        <path
          key={i}
          d={`M ${torre - 18} ${-i * 40} L ${torre + 18} ${-i * 40 - 40}`}
          stroke={ACERO.medio}
          strokeWidth={3}
        />
      ))}
      <rect
        x={torre - 28}
        y={-ALTO_SILO - 180}
        width={56}
        height={40}
        rx={4}
        fill={ACERO.sombra}
      />
      <path
        d={`M ${torre - 20} ${-ALTO_SILO - 160} L ${inicio} ${-ALTO_SILO - 80}`}
        stroke={ACERO.medio}
        strokeWidth={10}
        strokeLinecap="round"
      />
      {new Array(n).fill(null).map((_, i) => {
        const cx = inicio + i * separacion;
        return (
          <path
            key={i}
            d={`M ${cx} ${-ALTO_SILO - 84 + i * 4} L ${cx} ${-ALTO_SILO - 56}`}
            stroke={ACERO.medio}
            strokeWidth={6}
          />
        );
      })}
      {/* Silos */}
      {new Array(n).fill(null).map((_, i) => {
        const cx = inicio + i * separacion;
        const izq = cx - ANCHO_SILO / 2;
        const visor = {
          x: cx - 10,
          arriba: -ALTO_SILO + 20,
          alto: ALTO_SILO - 40,
        };
        const lleno = limitar(nivel * 1.15 - i * 0.05);
        return (
          <g key={i}>
            <rect
              x={izq}
              y={-ALTO_SILO}
              width={ANCHO_SILO}
              height={ALTO_SILO}
              fill={`url(#${id}-chapa)`}
            />
            {new Array(12).fill(null).map((_, k) => (
              <rect
                key={k}
                x={izq}
                y={-ALTO_SILO + 12 + k * 21}
                width={ANCHO_SILO}
                height={3}
                fill="#000000"
                opacity={0.12}
              />
            ))}
            <path
              d={`M ${izq - 6} ${-ALTO_SILO} L ${cx} ${-ALTO_SILO - 56} L ${izq + ANCHO_SILO + 6} ${-ALTO_SILO} Z`}
              fill={ACERO.claro}
            />
            <path
              d={`M ${cx} ${-ALTO_SILO - 56} L ${izq + ANCHO_SILO + 6} ${-ALTO_SILO} L ${cx} ${-ALTO_SILO} Z`}
              fill="#000000"
              opacity={0.2}
            />
            <rect
              x={cx - 8}
              y={-ALTO_SILO - 62}
              width={16}
              height={10}
              rx={3}
              fill={ACERO.oscuro}
            />
            {/* Visor de nivel */}
            <rect
              x={visor.x}
              y={visor.arriba}
              width={20}
              height={visor.alto}
              rx={5}
              fill="#22252A"
            />
            <rect
              x={visor.x + 3}
              y={visor.arriba + visor.alto * (1 - lleno)}
              width={14}
              height={visor.alto * lleno}
              rx={4}
              fill={carga}
            />
            <rect
              x={izq}
              y={-24}
              width={ANCHO_SILO}
              height={24}
              fill={ACERO.sombra}
            />
          </g>
        );
      })}
    </g>
  );
};
