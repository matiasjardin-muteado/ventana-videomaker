import { interpolateColors } from "remotion";
import { COLOR } from "../../diseno/tema";
import { limitar } from "../../diseno/animacion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

export type TramoDeposito = {
  /** Hasta qué unidad llega este color, contando desde abajo. Acepta medios. */
  readonly hasta: number;
  readonly color: string;
};

type DepositoCienProps = PropsIlustracion & {
  /** Cuántas de las 100 unidades están cargadas (0 a 100). Se llena de abajo hacia arriba. */
  readonly lleno?: number;
  /** Tramos de color, desde abajo. Lo que no entra en ningún tramo queda del color base. */
  readonly tramos?: readonly TramoDeposito[];
  /** Cuántas unidades ya tomaron su color (0 a 100). Animarlo para que se pinten de a una. */
  readonly pintado?: number;
  readonly colorBase?: string;
  readonly celda?: number;
  readonly separacion?: number;
};

const LADO = 10;

/** Medidas exteriores del depósito, para ubicarlo y ponerle etiquetas. */
export const medidasDepositoCien = (celda = 46, separacion = 9) => {
  const interior = LADO * celda + (LADO - 1) * separacion;
  const borde = 26;
  return {
    interior,
    ancho: interior + 2 * borde,
    alto: interior + 2 * borde,
    borde,
    /** Altura de la unidad `n` (contando desde abajo), medida desde la base. */
    alturaDeFila: (fila: number) => borde + fila * (celda + separacion),
  };
};

// Depósito transparente dividido en 100 unidades: cada una es un litro de
// cada 100. Sirve para mostrar porcentajes que se pueden contar.
export const DepositoCien: React.FC<DepositoCienProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  lleno = 100,
  tramos = [],
  pintado = 100,
  colorBase = COLOR.fosil,
  celda = 46,
  separacion = 9,
}) => {
  const id = useIdSvg();
  const m = medidasDepositoCien(celda, separacion);
  const izquierda = -m.ancho / 2;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="0.18" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.12" />
        </linearGradient>
        <clipPath id={`${id}-unidad`}>
          <rect
            x={-celda / 2}
            y={-celda / 2}
            width={celda}
            height={celda}
            rx={celda * 0.2}
          />
        </clipPath>
      </defs>
      <ellipse
        cx={0}
        cy={18}
        rx={m.ancho * 0.56}
        ry={12}
        fill="#000000"
        opacity={0.5}
      />
      {/* Base y tapa */}
      <rect
        x={izquierda - 14}
        y={0}
        width={m.ancho + 28}
        height={18}
        rx={6}
        fill={ACERO.sombra}
      />
      <rect
        x={-m.ancho * 0.14}
        y={-m.alto - 30}
        width={m.ancho * 0.28}
        height={24}
        rx={6}
        fill={ACERO.oscuro}
      />
      <rect
        x={-m.ancho * 0.19}
        y={-m.alto - 12}
        width={m.ancho * 0.38}
        height={14}
        rx={5}
        fill={ACERO.medio}
      />
      {/* Vidrio */}
      <rect
        x={izquierda}
        y={-m.alto}
        width={m.ancho}
        height={m.alto}
        rx={30}
        fill="#FFFFFF"
        fillOpacity={0.04}
      />
      {/* Unidades */}
      {new Array(LADO * LADO).fill(null).map((_, orden) => {
        const fila = Math.floor(orden / LADO);
        const columna = orden % LADO;
        const presente = limitar(lleno - orden);
        if (presente <= 0) {
          return null;
        }

        // Porciones de esta unidad que caen en cada tramo de color. Una unidad
        // puede repartirse entre dos tramos (por ejemplo, 7,5 y 10).
        let anterior = 0;
        const porciones = tramos
          .map((t) => {
            const desde = limitar(anterior - orden);
            const hasta = limitar(t.hasta - orden);
            anterior = t.hasta;
            const pintura =
              hasta > desde
                ? limitar((pintado - orden - desde) / (hasta - desde))
                : 0;
            return { desde, hasta, color: t.color, pintura };
          })
          .filter((p) => p.hasta > p.desde);
        const pintura = porciones.reduce(
          (maximo, p) => Math.max(maximo, p.pintura),
          0,
        );
        const cx = izquierda + m.borde + columna * (celda + separacion);
        const cy = -m.alturaDeFila(fila) - celda;
        const salto =
          1 + 0.2 * Math.sin(Math.PI * pintura) * (pintura < 1 ? 1 : 0);

        return (
          <g
            key={orden}
            transform={`translate(${cx + celda / 2} ${cy + celda / 2}) scale(${(0.4 + 0.6 * presente) * salto})`}
            opacity={presente}
          >
            <rect
              x={-celda / 2}
              y={-celda / 2}
              width={celda}
              height={celda}
              rx={celda * 0.2}
              fill={colorBase}
            />
            <g clipPath={`url(#${id}-unidad)`}>
              {porciones.map((porcion, i) => (
                <rect
                  key={i}
                  x={-celda / 2 + celda * porcion.desde}
                  y={-celda / 2}
                  width={celda * (porcion.hasta - porcion.desde)}
                  height={celda}
                  fill={interpolateColors(
                    porcion.pintura,
                    [0, 1],
                    [colorBase, porcion.color],
                  )}
                />
              ))}
            </g>
            <rect
              x={-celda / 2 + celda * 0.12}
              y={-celda / 2 + celda * 0.1}
              width={celda * 0.76}
              height={celda * 0.2}
              rx={celda * 0.1}
              fill="#FFFFFF"
              opacity={0.16}
            />
          </g>
        );
      })}
      {/* Reflejos y borde del vidrio */}
      <rect
        x={izquierda}
        y={-m.alto}
        width={m.ancho}
        height={m.alto}
        rx={30}
        fill={`url(#${id}-vidrio)`}
      />
      <rect
        x={izquierda}
        y={-m.alto}
        width={m.ancho}
        height={m.alto}
        rx={30}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.5}
        strokeWidth={5}
      />
      <path
        d={`M ${izquierda + 13} ${-m.alto + 46} L ${izquierda + 13} ${-m.alto * 0.45}`}
        stroke="#FFFFFF"
        strokeOpacity={0.35}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
};
