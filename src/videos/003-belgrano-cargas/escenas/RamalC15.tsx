import type React from "react";
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { Ventana } from "../../../componentes/Ventana";
import {
  SALIDA,
  VAIVEN,
  limitar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Silos } from "../../../ilustraciones/campo/Silos";
import { coordenadas } from "../../../ilustraciones/lugares/MapaArgentina";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { PasoFronterizo } from "../../../ilustraciones/lugares/PasoFronterizo";
import { Bandera } from "../../../ilustraciones/simbolos/Bandera";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import { C15, LOCOMOTORA, MAIZ } from "../colores";
import { MapaSalta } from "../MapaSalta";
import { enPantalla } from "../mapa";
import { LUGAR, MAPA_SALTA, RECORRIDO_C15, VENTANA } from "../medidas";
import { T } from "../tiempos";

type RamalC15Props = {
  readonly style?: React.CSSProperties;
};

// Vista lateral: un mundo largo que la ventana recorre siguiendo al tren.
const MUNDO = 3200;
const SUELO = 470;
const ESCALA_TREN = 0.5;
const PASO_X = 2780;

// Campos sobre el recorrido, en el mapa (ubicación ilustrativa).
const CAMPOS = [
  { lat: -24.2, lon: -64.55, cultivo: MAIZ },
  { lat: -23.65, lon: -64.05, cultivo: MAIZ },
  { lat: -23.05, lon: -64.55, cultivo: MAIZ },
  { lat: -22.75, lon: -63.45, cultivo: MAIZ },
] as const;

// Parcela vista desde arriba, para el mapa.
const Parcela: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly aparece: number;
}> = ({ x, y, color, aparece }) => {
  if (aparece <= 0) {
    return null;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(-12) scale(${aparece})`}>
      <rect
        x={-34}
        y={-26}
        width={68}
        height={52}
        rx={8}
        fill={color}
        opacity={0.85}
      />
      {[-14, 0, 14].map((dy) => (
        <path
          key={dy}
          d={`M -26 ${dy} L 26 ${dy}`}
          stroke={COLOR.fondo}
          strokeWidth={4}
          opacity={0.35}
        />
      ))}
    </g>
  );
};

// Narración: "¿Y por qué esto deberia preocuparnos? Porque el C15 atraviesa
// zonas productivas del norte salteño y es estratégico para conectar esa
// producción con los mercados y la frontera con Bolivia."
//
// Primero la pregunta, abajo del mapa. Después se abre una vista lateral: un
// tren cargado de maíz cruza campos sembrados y llega a la frontera con
// Bolivia, mientras en el mapa el mismo tren recorre el C15. Aparecen las
// zonas productivas y las dos salidas: hacia los mercados y hacia Bolivia.
const RamalC15Inner: React.FC<RamalC15Props> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("c15", fps);

  const pregunta =
    tramo(frame, 0, 0.5 * fps) *
    (1 - tramo(frame, m.c15 - 0.5 * fps, 0.35 * fps, SALIDA));
  const ventana = tramo(frame, m.c15 - 0.2 * fps, 0.6 * fps, VAIVEN);

  // Avance del tren por el ramal, de 0 a 1 (igual en el mapa y en la vista).
  const avance = interpolate(frame, [m.c15, m.bolivia + 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VAIVEN,
  });
  const trenX = interpolate(avance, [0, 1], [700, PASO_X + 520]);
  const camara = limitar(trenX - 600, 0, MUNDO - VENTANA.ancho);
  const giro = giroPorAvance(trenX / ESCALA_TREN, RADIO_RUEDA_TREN);
  const barrera = tramo(frame, m.frontera, 0.6 * fps, VAIVEN);

  const enMapa = (punto: readonly [number, number]) =>
    enPantalla(punto, MAPA_SALTA);
  // La flecha sale un poco a la derecha del arranque, para no tapar "Salta".
  const arranque = enMapa(RECORRIDO_C15[0]);
  const inicio = { x: arranque.x + 170, y: arranque.y + 20 };
  const frontera = enMapa(LUGAR.bolivia);
  const mercados = tramo(frame, m.mercados - 0.1 * fps, 0.6 * fps, VAIVEN);

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="ninguno">
      <Lienzo>
        <MapaSalta
          paises={1}
          capital={1}
          nota={1}
          c14={{ trazado: 1, color: 1, rotulo: 1, opacidad: 0.3 }}
          c15={{
            trazado: 1,
            color: 1,
            rotulo: 1,
            opacidad: 1,
            tren: frame >= m.c15 ? avance : -1,
          }}
        />
        {/* Zonas productivas */}
        {CAMPOS.map((campo, i) => {
          const p = enMapa(coordenadas(campo.lat, campo.lon));
          return (
            <Parcela
              key={i}
              x={p.x}
              y={p.y}
              color={campo.cultivo}
              aparece={rebote(frame, fps, m.zonas + i * 3)}
            />
          );
        })}
        <Rotulo
          x={1000}
          y={600}
          tamano={36}
          peso={800}
          ancla="end"
          aparece={tramo(frame, m.zonas, 0.4 * fps)}
        >
          {["Zonas", "productivas"]}
        </Rotulo>
        {/* Salida hacia los mercados */}
        <path
          d={`M ${inicio.x} ${inicio.y} L ${inicio.x - 10} ${inicio.y + 250 * mercados}`}
          stroke={COLOR.tinta}
          strokeWidth={8}
          strokeLinecap="round"
          opacity={mercados > 0 ? 1 : 0}
        />
        <path
          d={`M ${inicio.x - 34} ${inicio.y + 220} L ${inicio.x - 10} ${inicio.y + 258} L ${inicio.x + 14} ${inicio.y + 220}`}
          stroke={COLOR.tinta}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={tramo(frame, m.mercados + 0.4 * fps, 0.2 * fps)}
        />
        <Rotulo
          x={inicio.x + 30}
          y={inicio.y + 200}
          tamano={36}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.mercados + 0.2 * fps, 0.4 * fps)}
        >
          {["Hacia los", "mercados"]}
        </Rotulo>
        {/* Frontera con Bolivia */}
        <g opacity={tramo(frame, m.frontera, 0.4 * fps)}>
          <circle
            cx={frontera.x}
            cy={frontera.y}
            r={22}
            fill="none"
            stroke={C15}
            strokeWidth={6}
          />
          <Bandera
            x={frontera.x + 110}
            y={frontera.y - 10}
            pais="bolivia"
            ancho={110}
            escala={rebote(frame, fps, m.frontera)}
          />
        </g>

        {/* La pregunta */}
        <Rotulo
          x={540}
          y={1320}
          tamano={76}
          peso={800}
          aparece={pregunta}
          recorrido={40}
        >
          {["¿Y por qué esto", "debería", "preocuparnos?"]}
        </Rotulo>

        {/* Vista lateral */}
        <Ventana {...VENTANA} aparece={ventana}>
          <g transform={`translate(${-camara} 0)`}>
            <Cordillera
              x={-100}
              y={SUELO}
              ancho={MUNDO + 200}
              alto={300}
              picos={12}
              nieve={0}
              color="#25332B"
              colorFondo="#2C3D33"
              semilla="c15-cerros"
            />
            <rect
              x={-100}
              y={SUELO}
              width={MUNDO + 200}
              height={200}
              fill="#1E1B17"
            />
            <Campo
              x={350}
              y={SUELO - 20}
              cultivo="maiz"
              ancho={620}
              tamano={0.62}
            />
            <Campo
              x={1000}
              y={SUELO - 20}
              cultivo="soja"
              ancho={620}
              tamano={0.9}
            />
            <Silos
              x={1520}
              y={SUELO - 14}
              escala={0.62}
              nivel={0.8}
              carga={MAIZ}
            />
            <Campo
              x={2080}
              y={SUELO - 20}
              cultivo="maiz"
              ancho={620}
              tamano={0.62}
            />
            <PasoFronterizo
              x={PASO_X}
              y={SUELO - 6}
              escala={0.95}
              pais="bolivia"
              cartel="BOLIVIA"
              abierta={barrera}
            />
            <rect
              x={-100}
              y={SUELO - 8}
              width={MUNDO + 200}
              height={8}
              fill="#CDD3DA"
            />
            <rect
              x={-100}
              y={SUELO}
              width={MUNDO + 200}
              height={14}
              fill="#3E3128"
            />
            <Tren
              x={trenX}
              y={SUELO - 8}
              escala={ESCALA_TREN}
              giro={giro}
              humo={1}
              color={LOCOMOTORA}
              vagones={[
                { tipo: "tolva", carga: MAIZ },
                { tipo: "tolva", carga: MAIZ },
                { tipo: "tolva", carga: MAIZ },
              ]}
            />
          </g>
          <rect
            x={0}
            y={0}
            width={VENTANA.ancho}
            height={70}
            fill={COLOR.fondoAlto}
            opacity={0.85}
          />
          <rect x={30} y={22} width={14} height={32} rx={7} fill={C15} />
          <Rotulo x={58} y={48} tamano={30} peso={800} ancla="start">
            Ramal C15
          </Rotulo>
          <Rotulo
            x={VENTANA.ancho - 36}
            y={48}
            tamano={26}
            peso={600}
            ancla="end"
            color={COLOR.tintaSuave}
          >
            Norte salteño → Bolivia
          </Rotulo>
        </Ventana>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const RamalC15 = Interactive.withSchema({
  Component: RamalC15Inner,
  componentName: "<RamalC15>",
  schema: {},
  wrapInSequence: true,
});
