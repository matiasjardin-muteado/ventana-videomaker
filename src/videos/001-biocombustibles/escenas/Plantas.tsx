import type React from "react";
import {
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, rebote, tramo } from "../../../diseno/animacion";
import { formatear } from "../../../diseno/numeros";
import { COLOR } from "../../../diseno/tema";
import { Surtidor } from "../../../ilustraciones/energia/Surtidor";
import { TanqueIndustrial } from "../../../ilustraciones/energia/TanqueIndustrial";
import { PROVINCIAS } from "../../../ilustraciones/lugares/argentina.datos";
import {
  MapaArgentina,
  puntoDelMapa,
} from "../../../ilustraciones/lugares/MapaArgentina";
import { Trabajador } from "../../../ilustraciones/personas/Trabajador";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { MiniPlanta } from "../../../ilustraciones/simbolos/MiniPlanta";
import { Camion } from "../../../ilustraciones/vehiculos/Camiones";
import { Cosechadora } from "../../../ilustraciones/vehiculos/Cosechadora";
import { BIO } from "../colores";
import { T } from "../tiempos";

type PlantasProps = {
  readonly style?: React.CSSProperties;
};

// Los símbolos de planta se reparten de forma ilustrativa por el centro y el
// norte del país: no son las ubicaciones reales de las 53 plantas.
const REPARTO: readonly (readonly [string, number])[] = [
  ["S", 5],
  ["X", 4],
  ["B", 3],
  ["T", 2],
  ["A", 2],
  ["G", 2],
  ["Y", 1],
  ["D", 1],
  ["L", 1],
  ["E", 1],
];
const SIMBOLOS = REPARTO.flatMap(([id, cantidad]) => {
  const provincia = PROVINCIAS.find((p) => p.id === id);
  if (!provincia) {
    return [];
  }
  return new Array(cantidad).fill(null).map((_, i) => ({
    punto: [
      provincia.centro[0] + (random(`${id}-x-${i}`) - 0.5) * 44,
      provincia.centro[1] + (random(`${id}-y-${i}`) - 0.5) * 44,
    ] as const,
    orden: random(`${id}-o-${i}`),
  }));
}).sort((a, b) => a.orden - b.orden);

const MAPA_GRANDE = { x: 40, y: 400, alto: 1120 };
const MAPA_CHICO = { x: 90, y: 250, alto: 430 };
const CENTRO = { x: 540, y: 1220 };

// Narración: "Eso importa un montón, porque detrás de los biocombustibles hay
// 53 plantas en 10 provincias y más de 50.000 puestos de trabajo."
//
// Primero el mapa, donde brotan las plantas mientras corre el contador.
// Después el mapa se achica y aparecen los cuatro sectores que dan trabajo.
const PlantasInner: React.FC<PlantasProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("plantas", fps);

  const cambio = tramo(frame, m.mas - 0.45 * fps, 0.8 * fps, VAIVEN);
  const mapa = {
    x: mezclar(MAPA_GRANDE.x, MAPA_CHICO.x, cambio),
    y: mezclar(MAPA_GRANDE.y, MAPA_CHICO.y, cambio),
    alto: mezclar(MAPA_GRANDE.alto, MAPA_CHICO.alto, cambio),
  };

  const plantas = interpolate(
    frame,
    [m.hay - 0.6 * fps, m.plantas + 0.25 * fps],
    [0, 53],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const provincias = interpolate(
    frame,
    [m.provincias, m.provincias + 0.5 * fps],
    [0, 10],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const empleos = interpolate(
    frame,
    [m.cincuenta - 0.2 * fps, m.trabajo],
    [0, 50000],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const brazo = 55 + Math.sin(frame / 5) * 35;

  const sector = (i: number) =>
    tramo(frame, m.mas - 0.1 * fps + i * 0.22 * fps, 0.45 * fps);
  const aparicion = (i: number) =>
    rebote(frame, fps, m.mas - 0.1 * fps + i * 0.22 * fps);

  return (
    <EscenaIlustrada style={style} entra="arriba" sale="izquierda">
      <Lienzo>
        {/* Mapa con plantas */}
        <MapaArgentina
          x={mapa.x}
          y={mapa.y}
          alto={mapa.alto}
          revelado={tramo(frame, 0.3 * fps, 1.6 * fps, VAIVEN)}
          provincias={mezclar(0.25, 1, tramo(frame, m.provincias, 0.4 * fps))}
        />
        {SIMBOLOS.map((simbolo, i) => {
          const sale =
            m.porque + (i / SIMBOLOS.length) * (m.plantas - m.porque);
          const p = puntoDelMapa(simbolo.punto, mapa.x, mapa.y, mapa.alto);
          return (
            <MiniPlanta
              key={i}
              x={p.x}
              y={p.y + 14}
              color={BIO}
              tamano={mezclar(56, 22, cambio)}
              escala={rebote(frame, fps, sale)}
              opacidad={tramo(frame, sale, 0.15 * fps)}
            />
          );
        })}
        <Rotulo
          x={MAPA_GRANDE.x + 270}
          y={1590}
          tamano={26}
          peso={600}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.porque + 0.4 * fps, 0.4 * fps) * (1 - cambio)}
        >
          Ubicación ilustrativa
        </Rotulo>

        {/* Primera parte: título y contadores grandes */}
        <g opacity={Math.max(0, 1 - cambio * 2.5)}>
          <Rotulo
            x={80}
            y={310}
            tamano={92}
            peso={800}
            ancla="start"
            aparece={tramo(frame, m.eso, 0.5 * fps)}
          >
            Eso importa
          </Rotulo>
          <Rotulo
            x={620}
            y={800}
            tamano={240}
            peso={800}
            ancla="start"
            espaciado={-6}
            aparece={tramo(frame, m.hay - 0.6 * fps, 0.4 * fps)}
          >
            {formatear(plantas)}
          </Rotulo>
          <Rotulo
            x={628}
            y={880}
            tamano={62}
            peso={800}
            ancla="start"
            color={BIO}
            aparece={tramo(frame, m.plantas, 0.4 * fps)}
          >
            Plantas
          </Rotulo>
          <Rotulo
            x={620}
            y={1190}
            tamano={240}
            peso={800}
            ancla="start"
            espaciado={-6}
            aparece={tramo(frame, m.provincias, 0.4 * fps)}
          >
            {formatear(provincias)}
          </Rotulo>
          <Rotulo
            x={628}
            y={1270}
            tamano={62}
            peso={800}
            ancla="start"
            color={BIO}
            aparece={tramo(frame, m.provincias + 0.15 * fps, 0.4 * fps)}
          >
            Provincias
          </Rotulo>
        </g>

        {/* Segunda parte: resumen arriba y empleo abajo */}
        <g opacity={Math.max(0, cambio * 2 - 1)}>
          <Rotulo x={340} y={410} tamano={96} peso={800} ancla="start">
            53
          </Rotulo>
          <Rotulo
            x={484}
            y={410}
            tamano={46}
            peso={700}
            ancla="start"
            color={BIO}
          >
            Plantas
          </Rotulo>
          <Rotulo x={340} y={560} tamano={96} peso={800} ancla="start">
            10
          </Rotulo>
          <Rotulo
            x={484}
            y={560}
            tamano={46}
            peso={700}
            ancla="start"
            color={BIO}
          >
            Provincias
          </Rotulo>

          <LineaFlujo
            d={`M 300 950 L ${CENTRO.x - 110} ${CENTRO.y - 70}`}
            color={BIO}
            grosor={8}
            avance={sector(0)}
          />
          <LineaFlujo
            d={`M 780 950 L ${CENTRO.x + 110} ${CENTRO.y - 70}`}
            color={BIO}
            grosor={8}
            avance={sector(1)}
          />
          <LineaFlujo
            d={`M 300 1420 L ${CENTRO.x - 110} ${CENTRO.y + 80}`}
            color={BIO}
            grosor={8}
            avance={sector(2)}
          />
          <LineaFlujo
            d={`M 780 1420 L ${CENTRO.x + 110} ${CENTRO.y + 80}`}
            color={BIO}
            grosor={8}
            avance={sector(3)}
          />

          {/* Campo */}
          <g
            transform={`translate(220 1010) scale(${aparicion(0)})`}
            opacity={sector(0)}
          >
            <Cosechadora x={70} y={0} escala={0.44} molinete={frame * 7} />
            <Trabajador x={-105} y={4} rol="rural" tono={1} brazo={brazo} />
          </g>
          <Pastilla
            x={220}
            y={766}
            tamano={30}
            color={COLOR.tarjeta}
            colorTexto={COLOR.tinta}
            aparece={sector(0)}
          >
            Campo
          </Pastilla>
          {/* Industria */}
          <g
            transform={`translate(860 1010) scale(${aparicion(1)})`}
            opacity={sector(1)}
          >
            <TanqueIndustrial x={55} y={0} ancho={130} alto={170} color={BIO} />
            <Trabajador x={-85} y={4} rol="operario" brazo={18} />
          </g>
          <Pastilla
            x={860}
            y={766}
            tamano={30}
            color={COLOR.tarjeta}
            colorTexto={COLOR.tinta}
            aparece={sector(1)}
          >
            Industria
          </Pastilla>
          {/* Transporte */}
          <g
            transform={`translate(220 1610) scale(${aparicion(2)})`}
            opacity={sector(2)}
          >
            <Camion x={70} y={0} escala={0.46} luces={false} giro={frame * 6} />
            <Trabajador x={-125} y={4} rol="conductor" tono={2} brazo={12} />
          </g>
          <Pastilla
            x={220}
            y={1366}
            tamano={30}
            color={COLOR.tarjeta}
            colorTexto={COLOR.tinta}
            aparece={sector(2)}
          >
            Transporte
          </Pastilla>
          {/* Servicios */}
          <g
            transform={`translate(860 1610) scale(${aparicion(3)})`}
            opacity={sector(3)}
          >
            <Surtidor x={60} y={0} escala={0.62} color={BIO} rotulo="BIO" />
            <Trabajador
              x={-70}
              y={4}
              rol="tecnico"
              tono={1}
              brazo={brazo * 0.7}
            />
          </g>
          <Pastilla
            x={860}
            y={1366}
            tamano={30}
            color={COLOR.tarjeta}
            colorTexto={COLOR.tinta}
            aparece={sector(3)}
          >
            Servicios
          </Pastilla>

          {/* Contador central */}
          <g opacity={tramo(frame, m.mas, 0.4 * fps)}>
            <rect
              x={CENTRO.x - 250}
              y={CENTRO.y - 120}
              width={500}
              height={250}
              rx={40}
              fill={COLOR.tarjeta}
              stroke={BIO}
              strokeWidth={5}
            />
            <Rotulo
              x={CENTRO.x}
              y={CENTRO.y - 62}
              tamano={36}
              peso={700}
              color={COLOR.tintaSuave}
            >
              Más de
            </Rotulo>
            <Rotulo
              x={CENTRO.x}
              y={CENTRO.y + 42}
              tamano={116}
              peso={800}
              espaciado={-2}
            >
              {formatear(Math.round(empleos / 500) * 500)}
            </Rotulo>
            <Rotulo
              x={CENTRO.x}
              y={CENTRO.y + 100}
              tamano={44}
              peso={800}
              color={BIO}
            >
              Empleos
            </Rotulo>
          </g>
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Plantas = Interactive.withSchema({
  Component: PlantasInner,
  componentName: "<Plantas>",
  schema: {},
  wrapInSequence: true,
});
