import { evolvePath, getLength } from "@remotion/paths";
import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import {
  SALIDA,
  VAIVEN,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import {
  coordenadas,
  MapaArgentina,
} from "../../../ilustraciones/lugares/MapaArgentina";
import { Barco } from "../../../ilustraciones/vehiculos/Barco";
import {
  PRODUCIR,
  RENTABILIDAD,
  RIESGO,
  SALTA,
  TIERRA,
  TRANSPORTE,
} from "../colores";
import { curva, enPantalla, puntoDelRecorrido } from "../mapa";
import { LUGAR } from "../medidas";
import { T } from "../tiempos";

type LejosProps = {
  readonly style?: React.CSSProperties;
};

const MAPA = { x: -150, y: 170, alto: 2700 } as const;
const PANEL = { y: 1170, alto: 520 } as const;
const BARRA = { x: 100, ancho: 880, y: 1410, alto: 96 } as const;
const HUECO = 6;

// Recorrido esquemático por ruta, de Salta a los puertos.
const RECORRIDO = [
  LUGAR.salta,
  coordenadas(-26.83, -65.2),
  coordenadas(-27.79, -64.26),
  coordenadas(-29.88, -61.95),
  coordenadas(-31.25, -61.49),
  LUGAR.puertos,
] as const;

// Narración: "Y Salta está lejos de los principales puertos de exportación.
// Eso significa recorrer cientos de kilómetros y afrontar costos de
// transporte y logística que afectan la rentabilidad."
//
// En el mapa, Salta y los puertos del Gran Rosario. Un camión hace el
// recorrido y va dejando marcas de kilómetros. Abajo, un esquema conceptual
// del precio del maíz: a medida que crece la parte del transporte y la
// logística, se achica lo que le queda al productor.
const LejosInner: React.FC<LejosProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("lejos", fps);

  const enMapa = (punto: readonly [number, number]) => enPantalla(punto, MAPA);
  const salta = enMapa(LUGAR.salta);
  const puertos = enMapa(LUGAR.puertos);
  const d = curva(RECORRIDO.map(enMapa));
  const largo = getLength(d);

  const viaje = tramo(frame, m.lejos, m.cientos - m.lejos + 1.2 * fps, VAIVEN);
  const dibujo = evolvePath(viaje, d);
  const camion = puntoDelRecorrido(d, viaje);
  const marcas = Math.floor(largo / 46);

  // Primero el texto del panel, después el esquema del precio.
  const texto =
    tramo(frame, m.salta - 0.1 * fps, 0.4 * fps) *
    (1 - tramo(frame, m.costos - 0.6 * fps, 0.4 * fps, SALIDA));
  const esquema = tramo(frame, m.costos - 0.2 * fps, 0.5 * fps);
  const encarece = tramo(
    frame,
    m.costos + 0.2 * fps,
    m.rentabilidad - m.costos,
    VAIVEN,
  );
  const partes = [
    { nombre: ["Producir"], valor: 45, color: PRODUCIR, arriba: false },
    {
      nombre: ["Transporte", "y logística"],
      valor: mezclar(14, 36, encarece),
      color: TRANSPORTE,
      arriba: true,
    },
    {
      nombre: ["Rentabilidad"],
      valor: mezclar(41, 19, encarece),
      color: RENTABILIDAD,
      arriba: false,
    },
  ];
  const escala = (BARRA.ancho - HUECO * (partes.length - 1)) / 100;
  let cursor = BARRA.x;
  const segmentos = partes.map((parte) => {
    const ancho = parte.valor * escala;
    const segmento = { ...parte, x: cursor, ancho };
    cursor += ancho + HUECO;
    return segmento;
  });
  const alerta = tramo(frame, m.rentabilidad - 0.1 * fps, 0.4 * fps);

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="izquierda">
      <Lienzo>
        <MapaArgentina
          x={MAPA.x}
          y={MAPA.y}
          alto={MAPA.alto}
          provincias={0.7}
          resaltadas={{ A: SALTA }}
          colorTierra={TIERRA}
          revelado={tramo(frame, 0, 0.9 * fps, VAIVEN)}
        />
        {/* Recorrido con marcas de kilómetros */}
        <path
          d={d}
          fill="none"
          stroke={TRANSPORTE}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={dibujo.strokeDasharray}
          strokeDashoffset={dibujo.strokeDashoffset}
          opacity={viaje > 0 ? 1 : 0}
        />
        {new Array(marcas).fill(null).map((_, i) => {
          const t = (i + 1) / (marcas + 1);
          if (t > viaje) {
            return null;
          }
          const p = puntoDelRecorrido(d, t);
          const q = puntoDelRecorrido(d, Math.min(1, t + 2 / largo));
          const angulo = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
          return (
            <rect
              key={i}
              x={-2.5}
              y={-16}
              width={5}
              height={32}
              rx={2}
              fill={COLOR.tinta}
              opacity={0.8}
              transform={`translate(${p.x} ${p.y}) rotate(${angulo})`}
            />
          );
        })}
        {viaje > 0 && viaje < 1 ? (
          <g>
            <circle
              cx={camion.x}
              cy={camion.y}
              r={28}
              fill={TRANSPORTE}
              opacity={0.3}
            />
            <circle
              cx={camion.x}
              cy={camion.y}
              r={14}
              fill={COLOR.tinta}
              stroke={TRANSPORTE}
              strokeWidth={6}
            />
          </g>
        ) : null}

        {/* Salta */}
        <g opacity={tramo(frame, m.salta - 0.2 * fps, 0.4 * fps)}>
          <circle
            cx={salta.x}
            cy={salta.y}
            r={16}
            fill={COLOR.tinta}
            stroke={COLOR.fondo}
            strokeWidth={6}
          />
          <Rotulo x={salta.x + 34} y={salta.y + 12} tamano={40} ancla="start">
            Salta
          </Rotulo>
        </g>
        {/* Puertos */}
        <g opacity={tramo(frame, m.puertos - 0.1 * fps, 0.4 * fps)}>
          <g
            transform={`translate(${puertos.x} ${puertos.y}) scale(${rebote(frame, fps, m.puertos - 0.1 * fps)})`}
          >
            <circle
              r={52}
              fill={COLOR.fondoAlto}
              stroke={COLOR.tinta}
              strokeWidth={5}
            />
            <Barco x={0} y={22} escala={0.2} />
          </g>
          <Rotulo x={puertos.x - 70} y={puertos.y - 20} tamano={36} ancla="end">
            {["Puertos de", "exportación"]}
          </Rotulo>
          <Rotulo
            x={puertos.x - 70}
            y={puertos.y + 64}
            tamano={22}
            peso={600}
            ancla="end"
            color={COLOR.tintaSuave}
          >
            Ubicación ilustrativa
          </Rotulo>
        </g>

        {/* Panel de abajo */}
        <rect
          x={40}
          y={PANEL.y}
          width={1000}
          height={PANEL.alto}
          rx={28}
          fill={COLOR.fondoAlto}
          stroke={COLOR.linea}
          strokeWidth={3}
          opacity={0.96}
        />
        <Rotulo
          x={540}
          y={1360}
          tamano={64}
          peso={800}
          aparece={texto}
          opacidad={texto}
        >
          {["Lejos de los", "puertos"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={1560}
          tamano={48}
          peso={700}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.cientos - 0.1 * fps, 0.4 * fps)}
          opacidad={texto}
        >
          Cientos de kilómetros
        </Rotulo>

        {/* Esquema del precio */}
        <g opacity={esquema}>
          <Rotulo x={100} y={1260} tamano={38} peso={800} ancla="start">
            Lo que cobra por su maíz
          </Rotulo>
          <Rotulo
            x={100}
            y={1300}
            tamano={24}
            peso={600}
            ancla="start"
            color={COLOR.tintaSuave}
          >
            Esquema conceptual
          </Rotulo>
          {segmentos.map((s, i) => (
            <g key={i}>
              <rect
                x={s.x}
                y={BARRA.y}
                width={s.ancho}
                height={BARRA.alto}
                rx={4}
                fill={s.color}
              />
              <Rotulo
                x={s.x + s.ancho / 2}
                y={
                  s.arriba
                    ? BARRA.y - (s.nombre.length === 2 ? 52 : 18)
                    : BARRA.y + BARRA.alto + 44
                }
                tamano={28}
                peso={700}
              >
                {s.nombre}
              </Rotulo>
            </g>
          ))}
          {/* La rentabilidad se achica */}
          <g opacity={alerta}>
            <rect
              x={segmentos[2].x - 4}
              y={BARRA.y - 4}
              width={segmentos[2].ancho + 8}
              height={BARRA.alto + 8}
              rx={8}
              fill="none"
              stroke={RIESGO}
              strokeWidth={5}
            />
            <path
              d={`M ${segmentos[2].x + segmentos[2].ancho / 2 - 18} ${BARRA.y + BARRA.alto + 70} l 36 0 l -18 26 Z`}
              fill={RIESGO}
            />
          </g>
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Lejos = Interactive.withSchema({
  Component: LejosInner,
  componentName: "<Lejos>",
  schema: {},
  wrapInSequence: true,
});
