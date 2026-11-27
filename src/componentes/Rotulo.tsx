import { fuenteTitulos } from "../diseno/fuentes";
import { COLOR, TAMANO } from "../diseno/tema";

type RotuloProps = {
  readonly x: number;
  /** Línea de base del primer renglón. */
  readonly y: number;
  /** Un texto, o varios renglones. El texto no se parte solo. */
  readonly children: string | readonly string[];
  readonly tamano?: number;
  readonly peso?: number;
  readonly color?: string;
  readonly ancla?: "start" | "middle" | "end";
  /** Cuánto apareció, de 0 a 1. Sube y se hace visible. */
  readonly aparece?: number;
  /** Desde cuántos px más abajo entra. */
  readonly recorrido?: number;
  readonly mayusculas?: boolean;
  /** Alto de renglón, en veces el tamaño. */
  readonly interlinea?: number;
  readonly espaciado?: number;
  readonly opacidad?: number;
};

// Texto para usar adentro de un Lienzo, junto a las ilustraciones.
export const Rotulo: React.FC<RotuloProps> = ({
  x,
  y,
  children,
  tamano = TAMANO.rotulo,
  peso = 700,
  color = COLOR.tinta,
  ancla = "middle",
  aparece = 1,
  recorrido = 26,
  mayusculas = true,
  interlinea = 1.16,
  espaciado = 0,
  opacidad = 1,
}) => {
  if (aparece <= 0) {
    return null;
  }
  const renglones = typeof children === "string" ? [children] : children;

  return (
    <text
      x={x}
      y={y + (1 - aparece) * recorrido}
      fontFamily={fuenteTitulos}
      fontSize={tamano}
      fontWeight={peso}
      fill={color}
      textAnchor={ancla}
      letterSpacing={espaciado}
      opacity={Math.min(1, aparece * 1.4) * opacidad}
    >
      {renglones.map((renglon, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : tamano * interlinea}>
          {mayusculas ? renglon.toUpperCase() : renglon}
        </tspan>
      ))}
    </text>
  );
};

type PastillaProps = {
  readonly x: number;
  /** Centro vertical. */
  readonly y: number;
  readonly children: string;
  readonly tamano?: number;
  readonly color?: string;
  readonly colorTexto?: string;
  readonly aparece?: number;
  /** Ancho total. Si no se indica, se estima según el texto. */
  readonly ancho?: number;
};

// Etiqueta con fondo redondeado, centrada en (x, y).
export const Pastilla: React.FC<PastillaProps> = ({
  x,
  y,
  children,
  tamano = TAMANO.rotulo,
  color = COLOR.tinta,
  colorTexto = COLOR.fondo,
  aparece = 1,
  ancho,
}) => {
  if (aparece <= 0) {
    return null;
  }
  const w = ancho ?? children.length * tamano * 0.72 + tamano * 1.5;
  const h = tamano * 1.9;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * aparece})`}
      opacity={Math.min(1, aparece * 1.4)}
    >
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={color}
      />
      <text
        y={tamano * 0.36}
        fontFamily={fuenteTitulos}
        fontSize={tamano}
        fontWeight={700}
        letterSpacing={tamano * 0.06}
        fill={colorTexto}
        textAnchor="middle"
      >
        {children.toUpperCase()}
      </text>
    </g>
  );
};
