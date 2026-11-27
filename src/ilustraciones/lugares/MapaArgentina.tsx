import { limitar } from "../../diseno/animacion";
import { useIdSvg } from "../ids";
import {
  CONTORNO_ARGENTINA,
  CONTORNO_MALVINAS,
  MAPA_ALTO,
  MAPA_ANCHO,
  PROVINCIAS,
} from "./argentina.datos";

type MapaArgentinaProps = {
  /** Esquina superior izquierda. */
  readonly x?: number;
  readonly y?: number;
  /** Alto en pantalla. El ancho sale solo: es 0,47 veces el alto. */
  readonly alto?: number;
  /** Cuánto del mapa está a la vista, de 0 a 1. Se descubre de norte a sur. */
  readonly revelado?: number;
  /** Opacidad de los límites entre provincias, de 0 a 1. */
  readonly provincias?: number;
  /** Provincias pintadas de otro color: código de provincia → color. */
  readonly resaltadas?: Readonly<Record<string, string>>;
  readonly colorTierra?: string;
  readonly colorBorde?: string;
  readonly opacidad?: number;
};

/** Ancho que ocupa el mapa para un alto dado. */
export const anchoDelMapa = (alto: number) => (alto * MAPA_ANCHO) / MAPA_ALTO;

/**
 * Convierte un punto de la geografía (en la caja de `argentina.datos`) a
 * coordenadas de pantalla, para un mapa ubicado en (x, y) con ese alto.
 */
export const puntoDelMapa = (
  punto: readonly [number, number],
  x: number,
  y: number,
  alto: number,
) => ({
  x: x + (punto[0] * alto) / MAPA_ALTO,
  y: y + (punto[1] * alto) / MAPA_ALTO,
});

// Proyección de `argentina.datos`, ajustada contra el contorno: el error es de
// una o dos unidades de la caja (unos 3 km).
const OESTE = -73.58;
const NORTE = -21.78;
const UNIDADES_POR_GRADO = 1000 / 33.3;
const COS_PARALELO = Math.cos((38 * Math.PI) / 180);

/**
 * Convierte una latitud y longitud (en grados, negativas al sur y al oeste)
 * a un punto de la caja de `argentina.datos`, para usar con `puntoDelMapa`.
 */
export const coordenadas = (
  latitud: number,
  longitud: number,
): readonly [number, number] => [
  (longitud - OESTE) * COS_PARALELO * UNIDADES_POR_GRADO,
  (NORTE - latitud) * UNIDADES_POR_GRADO,
];

// Mapa de Argentina con sus provincias, a partir de datos geográficos reales.
export const MapaArgentina: React.FC<MapaArgentinaProps> = ({
  x = 0,
  y = 0,
  alto = 1000,
  revelado = 1,
  provincias = 0.6,
  resaltadas = {},
  colorTierra = "#2C2F35",
  colorBorde = "#F2F0EC",
  opacidad = 1,
}) => {
  const id = useIdSvg();
  const escala = alto / MAPA_ALTO;

  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`} opacity={opacidad}>
      <defs>
        <clipPath id={`${id}-revelado`}>
          <rect
            x={-20}
            y={-20}
            width={MAPA_ANCHO + 40}
            height={(MAPA_ALTO + 40) * limitar(revelado)}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-revelado)`}>
        <path d={CONTORNO_ARGENTINA} fill={colorTierra} />
        <path d={CONTORNO_MALVINAS} fill={colorTierra} />
        {PROVINCIAS.map((provincia) => (
          <path
            key={provincia.id}
            d={provincia.d}
            fill={resaltadas[provincia.id] ?? "none"}
            stroke={colorBorde}
            strokeOpacity={provincias * 0.5}
            strokeWidth={1.2 / escala}
            strokeLinejoin="round"
          />
        ))}
        <path
          d={CONTORNO_ARGENTINA}
          fill="none"
          stroke={colorBorde}
          strokeWidth={3 / escala}
          strokeLinejoin="round"
        />
        <path
          d={CONTORNO_MALVINAS}
          fill="none"
          stroke={colorBorde}
          strokeWidth={2.2 / escala}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};
