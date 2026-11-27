import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import {
  SALIDA,
  VAIVEN,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { MapaArgentina } from "../../../ilustraciones/lugares/MapaArgentina";
import { Vias } from "../../../ilustraciones/lugares/Vias";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import {
  C14,
  C15,
  INDUSTRIA,
  LOCOMOTORA,
  MAIZ,
  NOA,
  SALTA,
  TIERRA,
  TRANSPORTE,
} from "../colores";
import { enPantalla } from "../mapa";
import { LUGAR } from "../medidas";
import { T } from "../tiempos";

type ConexionProps = {
  readonly style?: React.CSSProperties;
};

const RIEL = 1150;
const MAPA = { x: -30, y: 260, alto: 3000 } as const;
/** Provincias del NOA, además de Salta. */
const NOA_RESTO = { Y: NOA, T: NOA, K: NOA, F: NOA, G: NOA } as const;
const COLUMNAS = [200, 540, 880] as const;
const ICONO_Y = 1460;

const IconoConexion: React.FC = () => (
  <g>
    <path
      d="M -70 30 L 0 -40 L 70 30 L -70 30"
      fill="none"
      stroke={COLOR.tintaSuave}
      strokeWidth={6}
    />
    {[
      [-70, 30],
      [0, -40],
      [70, 30],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={20} fill={COLOR.tinta} />
    ))}
  </g>
);

const IconoCompetitiva: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => (
      <rect
        key={i}
        x={-75 + i * 52}
        y={40 - (i + 1) * 30}
        width={40}
        height={(i + 1) * 30}
        rx={4}
        fill={COLOR.tinta}
      />
    ))}
    <path
      d="M -80 -10 L 60 -64 M 60 -64 L 30 -66 M 60 -64 L 48 -36"
      stroke={COLOR.tinta}
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
    />
  </g>
);

const IconoInfraestructura: React.FC = () => (
  <g>
    <rect x={20} y={-70} width={50} height={100} fill={COLOR.tinta} />
    <path d="M 14 -70 L 45 -96 L 76 -70 Z" fill={COLOR.tinta} />
    <rect x={-90} y={22} width={180} height={8} rx={3} fill={COLOR.tinta} />
    {[-80, -50, -20, 10, 40, 70].map((x) => (
      <rect
        key={x}
        x={x}
        y={32}
        width={14}
        height={12}
        fill={COLOR.tintaSuave}
      />
    ))}
  </g>
);

const IDEAS = [
  { Icono: IconoConexion, rotulo: ["Conexión con", "los mercados"] },
  { Icono: IconoCompetitiva, rotulo: ["Producción", "competitiva"] },
  { Icono: IconoInfraestructura, rotulo: ["Infraestructura"] },
] as const;

// Narración: "Por eso, la discusión no es solamente sobre trenes. Es sobre
// cómo se conecta a Salta y el NOA con los mercados, cómo se hace más
// competitiva la producción del Norte y qué infraestructura se necesita para
// crecer."
//
// Un tren pasa de costado; con "no es solamente sobre trenes" la escena se
// achica hasta volverse un punto sobre Salta, en el mapa del NOA. Desde ahí
// salen tres conexiones: a Bolivia, al Pacífico y a los puertos. Abajo
// aparecen las tres cosas que están en juego.
const ConexionInner: React.FC<ConexionProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("conexion", fps);

  const enMapa = (punto: readonly [number, number]) => enPantalla(punto, MAPA);
  const salta = enMapa(LUGAR.salta);

  // Del tren al mapa.
  const alejar = tramo(frame, m.trenes + 0.3 * fps, 1.1 * fps, VAIVEN);
  const trenX = mezclar(
    -300,
    1500,
    tramo(frame, 0, m.trenes + 1.5 * fps, (t) => t),
  );
  const mapa = tramo(frame, m.trenes + 0.6 * fps, 0.8 * fps);

  const noa = tramo(frame, m.noa - 0.1 * fps, 0.6 * fps);
  const salidas = [
    {
      d: `M ${salta.x} ${salta.y} Q ${salta.x + 30} 380 680 230`,
      color: C15,
      rotulo: { x: 720, y: 250, texto: "Bolivia", ancla: "start" as const },
    },
    {
      d: `M ${salta.x} ${salta.y} Q 360 420 120 470`,
      color: C14,
      rotulo: { x: 90, y: 420, texto: "Pacífico", ancla: "start" as const },
    },
    {
      d: `M ${salta.x} ${salta.y} Q 640 900 840 1110`,
      color: TRANSPORTE,
      rotulo: { x: 860, y: 1180, texto: "Puertos", ancla: "middle" as const },
    },
  ];
  const marcasIdeas = [m.mercados, m.competitiva, m.infraestructura];
  const crecer = rebote(frame, fps, m.crecer - 0.1 * fps);

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="fundido">
      <Lienzo>
        {/* Mapa del NOA */}
        <g opacity={mapa}>
          <MapaArgentina
            x={MAPA.x}
            y={MAPA.y}
            alto={MAPA.alto}
            provincias={0.8}
            resaltadas={{ A: SALTA }}
            colorTierra={TIERRA}
          />
          <g opacity={noa}>
            <MapaArgentina
              x={MAPA.x}
              y={MAPA.y}
              alto={MAPA.alto}
              provincias={0.8}
              resaltadas={NOA_RESTO}
              colorTierra="none"
            />
          </g>
          {salidas.map((salida, i) => (
            <g key={i}>
              <LineaFlujo
                d={salida.d}
                color={salida.color}
                grosor={14}
                avance={tramo(
                  frame,
                  m.mercados - 0.3 * fps + i * 0.15 * fps,
                  0.7 * fps,
                  VAIVEN,
                )}
              />
              <Rotulo
                x={salida.rotulo.x}
                y={salida.rotulo.y}
                tamano={40}
                ancla={salida.rotulo.ancla}
                aparece={tramo(
                  frame,
                  m.mercados + 0.2 * fps + i * 0.15 * fps,
                  0.4 * fps,
                )}
              >
                {salida.rotulo.texto}
              </Rotulo>
            </g>
          ))}
          <circle
            cx={salta.x}
            cy={salta.y}
            r={20}
            fill={COLOR.tinta}
            stroke={COLOR.fondo}
            strokeWidth={6}
          />
          <Rotulo
            x={salta.x - 30}
            y={salta.y + 60}
            tamano={40}
            ancla="end"
            aparece={tramo(frame, m.conecta, 0.4 * fps)}
          >
            Salta
          </Rotulo>
          <Pastilla x={430} y={880} tamano={40} aparece={noa}>
            NOA
          </Pastilla>
        </g>

        {/* El tren, que se achica hasta Salta */}
        {alejar < 1 ? (
          <g
            transform={`translate(${mezclar(540, salta.x, alejar)} ${mezclar(960, salta.y, alejar)}) scale(${mezclar(1, 0.04, alejar)}) translate(-540 -960)`}
            opacity={1 - tramo(frame, m.trenes + 0.9 * fps, 0.5 * fps)}
          >
            <rect
              x={-200}
              y={0}
              width={1480}
              height={1920}
              fill={COLOR.fondo}
            />
            <Cordillera
              x={-60}
              y={RIEL}
              ancho={1200}
              alto={720}
              picos={4}
              nieve={0.8}
              semilla="conexion"
            />
            <rect
              x={-100}
              y={RIEL + 20}
              width={1300}
              height={800}
              fill="#1E1B17"
            />
            <Vias x={-80} y={RIEL} ancho={1240} semilla="conexion" />
            <Tren
              x={trenX}
              y={RIEL - 8}
              giro={giroPorAvance(trenX, RADIO_RUEDA_TREN)}
              humo={1}
              color={LOCOMOTORA}
              vagones={[
                { tipo: "tolva", carga: MAIZ },
                { tipo: "contenedor", color: INDUSTRIA },
              ]}
            />
          </g>
        ) : null}
        <Rotulo
          x={80}
          y={300}
          tamano={84}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.no - 0.2 * fps, 0.5 * fps)}
          opacidad={1 - tramo(frame, m.trenes + 0.3 * fps, 0.4 * fps, SALIDA)}
        >
          {["No es solo", "sobre trenes"]}
        </Rotulo>

        {/* Lo que está en juego */}
        <g opacity={tramo(frame, m.mercados - 0.2 * fps, 0.4 * fps)}>
          <rect
            x={40}
            y={1330}
            width={1000}
            height={360}
            rx={28}
            fill={COLOR.fondoAlto}
            stroke={COLOR.linea}
            strokeWidth={3}
          />
          {IDEAS.map(({ Icono, rotulo }, i) => {
            const encendida = tramo(
              frame,
              marcasIdeas[i] - 0.15 * fps,
              0.4 * fps,
            );
            return (
              <g key={i} opacity={mezclar(0.15, 1, encendida)}>
                <g
                  transform={`translate(${COLUMNAS[i]} ${ICONO_Y}) scale(${(0.8 + 0.2 * rebote(frame, fps, marcasIdeas[i] - 0.15 * fps)) * (1 + 0.12 * crecer * Math.max(0, Math.sin((frame - m.crecer + i * 4) / 4)))})`}
                >
                  <Icono />
                </g>
                <Rotulo
                  x={COLUMNAS[i]}
                  y={ICONO_Y + 120}
                  tamano={32}
                  peso={800}
                >
                  {rotulo}
                </Rotulo>
              </g>
            );
          })}
        </g>
        <Pastilla x={540} y={1330} tamano={36} aparece={crecer}>
          Para crecer
        </Pastilla>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Conexion = Interactive.withSchema({
  Component: ConexionInner,
  componentName: "<Conexion>",
  schema: {},
  wrapInSequence: true,
});
