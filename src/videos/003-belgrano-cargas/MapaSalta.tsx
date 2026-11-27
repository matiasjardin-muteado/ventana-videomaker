import { evolvePath } from "@remotion/paths";
import { Pastilla, Rotulo } from "../../componentes/Rotulo";
import { limitar } from "../../diseno/animacion";
import { COLOR } from "../../diseno/tema";
import {
  coordenadas,
  MapaArgentina,
} from "../../ilustraciones/lugares/MapaArgentina";
import { C14, C15, SALTA, TIERRA } from "./colores";
import { curva, enPantalla, puntoDelRecorrido, type Ubicacion } from "./mapa";
import { LUGAR, MAPA_SALTA, RECORRIDO_C14, RECORRIDO_C15 } from "./medidas";

export type EstadoRamal = {
  /** Cuánto del recorrido está dibujado, de 0 a 1. */
  readonly trazado?: number;
  /** Cuánto se pintó de su color, de 0 (vía gris) a 1. */
  readonly color?: number;
  /** Rótulo con el nombre del ramal, de 0 a 1. */
  readonly rotulo?: number;
  /** Opacidad general: baja cuando la escena habla del otro ramal. */
  readonly opacidad?: number;
  /** Tren que recorre el ramal: posición de 0 a 1. Negativo, no hay tren. */
  readonly tren?: number;
};

type MapaSaltaProps = {
  readonly mapa?: Ubicacion;
  /** Rótulos de los países vecinos, de 0 a 1. */
  readonly paises?: number;
  /** Punto y nombre de la ciudad de Salta, de 0 a 1. */
  readonly capital?: number;
  readonly c14?: EstadoRamal;
  readonly c15?: EstadoRamal;
  /** Aclaración "Trazado esquemático", de 0 a 1. */
  readonly nota?: number;
};

const SIN_RAMAL: EstadoRamal = { trazado: 0 };

// Un ramal: vía gris punteada que se pinta del color del ramal, con su rótulo
// y, si corresponde, un tren que la recorre.
const Ramal: React.FC<{
  readonly d: string;
  readonly estado: EstadoRamal;
  readonly color: string;
  readonly nombre: string;
  readonly rotulo: { readonly x: number; readonly y: number };
}> = ({ d, estado, color, nombre, rotulo }) => {
  const trazado = limitar(estado.trazado ?? 0);
  if (trazado <= 0) {
    return null;
  }
  const dibujo = evolvePath(trazado, d);
  const pintado = limitar(estado.color ?? 0);
  const tren = estado.tren ?? -1;
  const punto = tren >= 0 ? puntoDelRecorrido(d, tren) : null;

  return (
    <g opacity={estado.opacidad ?? 1}>
      <path
        d={d}
        fill="none"
        stroke="#000000"
        strokeOpacity={0.5}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dibujo.strokeDasharray}
        strokeDashoffset={dibujo.strokeDashoffset}
      />
      <path
        d={d}
        fill="none"
        stroke={COLOR.neutro}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dibujo.strokeDasharray}
        strokeDashoffset={dibujo.strokeDashoffset}
      />
      {/* Durmientes: la vía punteada encima */}
      {trazado >= 0.999 ? (
        <path
          d={d}
          fill="none"
          stroke={TIERRA}
          strokeWidth={12}
          strokeDasharray="6 18"
        />
      ) : null}
      {pintado > 0 ? (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          {...evolvePath(pintado, d)}
        />
      ) : null}
      {punto ? (
        <g>
          <circle
            cx={punto.x}
            cy={punto.y}
            r={30}
            fill={color}
            opacity={0.25}
          />
          <circle
            cx={punto.x}
            cy={punto.y}
            r={15}
            fill={COLOR.tinta}
            stroke={color}
            strokeWidth={6}
          />
        </g>
      ) : null}
      <Pastilla
        x={rotulo.x}
        y={rotulo.y}
        tamano={40}
        color={color}
        colorTexto={COLOR.fondo}
        aparece={estado.rotulo ?? 0}
        ancho={150}
      >
        {nombre}
      </Pastilla>
    </g>
  );
};

// Salta acercada, con sus vecinos nombrados y los dos ramales en discusión.
// Lo usan varias escenas seguidas, siempre en el mismo lugar (MAPA_SALTA).
export const MapaSalta: React.FC<MapaSaltaProps> = ({
  mapa = MAPA_SALTA,
  paises = 1,
  capital = 1,
  c14 = SIN_RAMAL,
  c15 = SIN_RAMAL,
  nota = 0,
}) => {
  const enMapa = (punto: readonly [number, number]) => enPantalla(punto, mapa);
  const dC14 = curva(RECORRIDO_C14.map(enMapa));
  const dC15 = curva(RECORRIDO_C15.map(enMapa));
  const salta = enMapa(LUGAR.salta);
  const bolivia = enMapa(coordenadas(-21.55, -64.6));
  const chile = enMapa(coordenadas(-24.1, -68.75));
  const rotuloC14 = enMapa(coordenadas(-23.75, -67.1));
  const rotuloC15 = enMapa(coordenadas(-23.35, -63.35));

  return (
    <g>
      <MapaArgentina
        x={mapa.x}
        y={mapa.y}
        alto={mapa.alto}
        provincias={0.9}
        resaltadas={{ A: SALTA }}
        colorTierra={TIERRA}
      />
      <Ramal
        d={dC14}
        estado={c14}
        color={C14}
        nombre="C14"
        rotulo={rotuloC14}
      />
      <Ramal
        d={dC15}
        estado={c15}
        color={C15}
        nombre="C15"
        rotulo={rotuloC15}
      />
      {capital > 0 ? (
        <g opacity={capital}>
          <circle
            cx={salta.x}
            cy={salta.y}
            r={16}
            fill={COLOR.tinta}
            stroke={COLOR.fondo}
            strokeWidth={6}
          />
          <Rotulo
            x={salta.x + 30}
            y={salta.y + 50}
            tamano={34}
            ancla="start"
            aparece={capital}
          >
            Salta
          </Rotulo>
        </g>
      ) : null}
      <Rotulo
        x={bolivia.x}
        y={bolivia.y}
        tamano={40}
        peso={700}
        espaciado={10}
        color={COLOR.tintaSuave}
        aparece={paises}
        recorrido={0}
      >
        Bolivia
      </Rotulo>
      <g transform={`rotate(-90 ${chile.x} ${chile.y})`}>
        <Rotulo
          x={chile.x}
          y={chile.y}
          tamano={40}
          peso={700}
          espaciado={10}
          color={COLOR.tintaSuave}
          aparece={paises}
          recorrido={0}
        >
          Chile
        </Rotulo>
      </g>
      <Rotulo
        x={980}
        y={1060}
        tamano={24}
        peso={600}
        ancla="end"
        color={COLOR.tintaSuave}
        aparece={nota}
        recorrido={0}
      >
        Trazado esquemático
      </Rotulo>
    </g>
  );
};
