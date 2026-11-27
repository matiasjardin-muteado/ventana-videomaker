import { random } from "remotion";
import { limitar } from "../../diseno/animacion";
import { ACERO, MATERIAL } from "../estilo";
import { useIdSvg } from "../ids";

type ViasProps = {
  /** Extremo izquierdo. */
  readonly x?: number;
  /** Nivel de los rieles: donde apoyan las ruedas del tren. */
  readonly y?: number;
  readonly ancho?: number;
  /**
   * Abandono, de 0 (vía en uso) a 1 (vía abandonada): el riel se oxida,
   * faltan durmientes, crecen yuyos y aparecen cortes en el riel.
   */
  readonly deterioro?: number;
  /** Cuánto de la vía está tendido, de 0 a 1, de izquierda a derecha. */
  readonly tendido?: number;
  readonly semilla?: string;
  readonly opacidad?: number;
};

const PASO = 46;

// Mata de pasto que crece según `alto` (0 a 1).
const Yuyo: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly alto: number;
  readonly tamano: number;
  readonly semilla: string;
}> = ({ x, y, alto, tamano, semilla }) => {
  if (alto <= 0) {
    return null;
  }
  const hojas = 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${tamano * alto})`}>
      {new Array(hojas).fill(null).map((_, i) => {
        const angulo =
          -50 + (i / (hojas - 1)) * 100 + random(`${semilla}-${i}`) * 16;
        const largo = 34 + random(`${semilla}-l-${i}`) * 26;
        return (
          <path
            key={i}
            d={`M -3 0 Q ${angulo * 0.25} ${-largo * 0.6} ${angulo * 0.5} ${-largo} Q ${angulo * 0.2} ${-largo * 0.5} 3 0 Z`}
            fill={i % 2 === 0 ? MATERIAL.hojaOscura : "#5E8C3A"}
          />
        );
      })}
    </g>
  );
};

// Vía férrea de costado: terraplén de piedra, durmientes y riel.
export const Vias: React.FC<ViasProps> = ({
  x = 0,
  y = 0,
  ancho = 1080,
  deterioro = 0,
  tendido = 1,
  semilla = "vias",
  opacidad = 1,
}) => {
  const id = useIdSvg();
  const d = limitar(deterioro);
  const largo = ancho * limitar(tendido);
  const cantidad = Math.ceil(ancho / PASO) + 1;
  const colorRiel = d < 0.5 ? ACERO.claro : "#9A5A36";
  const cortes = [0.27, 0.71].map((t) => x + ancho * t);

  if (largo <= 0) {
    return null;
  }

  return (
    <g opacity={opacidad}>
      <defs>
        <clipPath id={`${id}-tendido`}>
          <rect x={x - 40} y={y - 400} width={largo + 40} height={600} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-tendido)`}>
        {/* Terraplén de piedra partida */}
        <path
          d={`M ${x - 30} ${y + 56} L ${x - 10} ${y + 12} L ${x + ancho + 10} ${y + 12} L ${x + ancho + 30} ${y + 56} Z`}
          fill={d > 0.5 ? "#4A4540" : "#55524D"}
        />
        {new Array(Math.ceil(ancho / 18)).fill(null).map((_, i) => (
          <circle
            key={i}
            cx={x + i * 18 + random(`${semilla}-p-${i}`) * 10}
            cy={y + 22 + random(`${semilla}-q-${i}`) * 28}
            r={3 + random(`${semilla}-r-${i}`) * 3}
            fill="#000000"
            opacity={0.2}
          />
        ))}
        {/* Durmientes */}
        {new Array(cantidad).fill(null).map((_, i) => {
          const falta = random(`${semilla}-d-${i}`) < d * 0.45;
          if (falta) {
            return null;
          }
          return (
            <rect
              key={i}
              x={x + i * PASO - 14}
              y={y + 2}
              width={28}
              height={14}
              rx={2}
              fill={d > 0.5 ? "#5B4A3A" : "#3E3128"}
              transform={
                d > 0.3
                  ? `rotate(${(random(`${semilla}-g-${i}`) - 0.5) * 14 * d} ${x + i * PASO} ${y + 9})`
                  : undefined
              }
            />
          );
        })}
        {/* Riel: patín, alma y hongo */}
        <rect x={x} y={y + 1} width={ancho} height={4} fill={ACERO.sombra} />
        <rect
          x={x}
          y={y - 8}
          width={ancho}
          height={9}
          rx={2}
          fill={colorRiel}
        />
        <rect
          x={x}
          y={y - 8}
          width={ancho}
          height={3}
          fill="#FFFFFF"
          opacity={0.3 * (1 - d)}
        />
        {/* Cortes en el riel abandonado */}
        {d > 0.55
          ? cortes.map((cx, i) => (
              <rect
                key={i}
                x={cx}
                y={y - 10}
                width={limitar((d - 0.55) / 0.3) * 30}
                height={16}
                fill="#4A4540"
              />
            ))
          : null}
        {/* Yuyos */}
        {new Array(Math.ceil(ancho / 70)).fill(null).map((_, i) => {
          const umbral = random(`${semilla}-y-${i}`) * 0.5;
          return (
            <Yuyo
              key={i}
              x={x + i * 70 + random(`${semilla}-yx-${i}`) * 40}
              y={y + 16 + random(`${semilla}-yy-${i}`) * 26}
              alto={limitar((d - umbral) / 0.4)}
              tamano={0.7 + random(`${semilla}-yt-${i}`) * 0.9}
              semilla={`${semilla}-${i}`}
            />
          );
        })}
      </g>
    </g>
  );
};
