import { random } from "remotion";

type CordilleraProps = {
  /** Extremo izquierdo. */
  readonly x?: number;
  /** Base de las montañas. */
  readonly y?: number;
  readonly ancho?: number;
  /** Altura del pico más alto. */
  readonly alto?: number;
  /** Cuántos picos tiene la cadena del frente. */
  readonly picos?: number;
  /** Nieve en las cumbres, de 0 a 1. */
  readonly nieve?: number;
  /** Color de la cadena del frente; la del fondo sale más clara. */
  readonly color?: string;
  readonly colorFondo?: string;
  /** Cuánto sube la cadena de izquierda a derecha (−1 a 1). 0 = pareja. */
  readonly pendiente?: number;
  readonly semilla?: string;
  readonly opacidad?: number;
};

type Pico = { readonly x: number; readonly alto: number };

const crearPicos = (
  cantidad: number,
  ancho: number,
  alto: number,
  pendiente: number,
  semilla: string,
): Pico[] =>
  new Array(cantidad + 2).fill(null).map((_, i) => {
    const t = (i - 0.5) / cantidad;
    const tendencia = 1 + pendiente * (t - 0.5);
    return {
      x:
        t * ancho +
        (random(`${semilla}-x-${i}`) - 0.5) * (ancho / cantidad) * 0.5,
      alto: alto * (0.55 + random(`${semilla}-a-${i}`) * 0.45) * tendencia,
    };
  });

// Silueta de una cadena: picos unidos por valles.
const silueta = (picos: Pico[], x: number, y: number) => {
  let d = `M ${x + picos[0].x} ${y}`;
  picos.forEach((pico, i) => {
    d += ` L ${x + pico.x} ${y - pico.alto}`;
    const siguiente = picos[i + 1];
    if (siguiente) {
      const valle = Math.min(pico.alto, siguiente.alto) * 0.5;
      d += ` L ${x + (pico.x + siguiente.x) / 2} ${y - valle}`;
    }
  });
  return `${d} L ${x + picos[picos.length - 1].x} ${y} Z`;
};

// Cumbre nevada: el triángulo de arriba de cada pico, con borde irregular.
const nevado = (pico: Pico, x: number, y: number, cuanto: number) => {
  const alto = pico.alto * 0.22 * cuanto;
  const cx = x + pico.x;
  const cy = y - pico.alto;
  const ancho = alto * 0.95;
  return `M ${cx} ${cy} L ${cx + ancho} ${cy + alto} L ${cx + ancho * 0.45} ${cy + alto * 0.78} L ${cx + ancho * 0.1} ${cy + alto * 1.05} L ${cx - ancho * 0.3} ${cy + alto * 0.8} L ${cx - ancho} ${cy + alto} Z`;
};

// Cadena montañosa en dos planos, con cumbres nevadas. Para la cordillera, la
// precordillera o cerros lejanos (sin nieve y en tono bajo).
export const Cordillera: React.FC<CordilleraProps> = ({
  x = 0,
  y = 0,
  ancho = 1080,
  alto = 500,
  picos = 5,
  nieve = 1,
  color = "#2E3138",
  colorFondo = "#3C4049",
  pendiente = 0,
  semilla = "cordillera",
  opacidad = 1,
}) => {
  const fondo = crearPicos(
    picos + 2,
    ancho,
    alto * 0.92,
    pendiente,
    `${semilla}-f`,
  );
  const frente = crearPicos(
    picos,
    ancho,
    alto * 0.72,
    pendiente,
    `${semilla}-c`,
  );
  const altos = fondo.filter((pico) => pico.alto > alto * 0.62);

  return (
    <g opacity={opacidad}>
      <path d={silueta(fondo, x, y)} fill={colorFondo} />
      {nieve > 0
        ? altos.map((pico, i) => (
            <path
              key={i}
              d={nevado(pico, x, y, nieve)}
              fill="#E9ECEF"
              opacity={0.85}
            />
          ))
        : null}
      <path d={silueta(frente, x, y)} fill={color} />
      {/* Cara en sombra de cada pico del frente */}
      {frente.map((pico, i) => {
        const siguiente = frente[i + 1];
        if (!siguiente) {
          return null;
        }
        const valle = Math.min(pico.alto, siguiente.alto) * 0.5;
        return (
          <path
            key={i}
            d={`M ${x + pico.x} ${y - pico.alto} L ${x + (pico.x + siguiente.x) / 2} ${y - valle} L ${x + (pico.x + siguiente.x) / 2} ${y} L ${x + pico.x} ${y} Z`}
            fill="#000000"
            opacity={0.18}
          />
        );
      })}
    </g>
  );
};
