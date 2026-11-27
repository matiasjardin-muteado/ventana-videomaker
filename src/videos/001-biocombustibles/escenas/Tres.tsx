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
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { PlantaIndustrial } from "../../../ilustraciones/energia/PlantaIndustrial";
import { TanqueIndustrial } from "../../../ilustraciones/energia/TanqueIndustrial";
import { MapaArgentina } from "../../../ilustraciones/lugares/MapaArgentina";
import { Agua } from "../../../ilustraciones/lugares/Puerto";
import { Trabajador } from "../../../ilustraciones/personas/Trabajador";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { Barco } from "../../../ilustraciones/vehiculos/Barco";
import { Camion } from "../../../ilustraciones/vehiculos/Camiones";
import { BIO } from "../colores";
import { LLEGADAS, MAPA_TRES } from "../medidas";
import { T } from "../tiempos";

type TresProps = {
  readonly style?: React.CSSProperties;
};

// Centro de cada una de las tres ideas, a la izquierda del mapa.
const IDEAS = [
  { x: 290, y: 590 },
  { x: 290, y: 1000 },
  { x: 290, y: 1390 },
] as const;

// Narración: "Se trata de producir más energía argentina, generar más trabajo
// en las provincias y depender menos de los combustibles importados."
//
// Tres ideas que se conectan con el mapa. Al final se meten en el mapa, que
// queda solo para la escena siguiente.
const TresInner: React.FC<TresProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("tres", fps);

  const inicios = [m.trata + 0.35 * fps, m.trabajo, m.importados];
  const converge = tramo(
    frame,
    durationInFrames - 0.5 * fps,
    0.45 * fps,
    SALIDA,
  );
  const brazo = 55 + Math.sin(frame / 5) * 35;
  const menos = tramo(frame, m.importados + 0.9 * fps, 1 * fps, VAIVEN);

  // Cada idea aparece en su lugar y al final viaja hasta su punto del mapa.
  const idea = (i: number, contenido: React.ReactNode) => {
    const aparece = rebote(frame, fps, inicios[i]);
    const px = mezclar(IDEAS[i].x, LLEGADAS[i].x, converge);
    const py = mezclar(IDEAS[i].y, LLEGADAS[i].y, converge);
    return (
      <g
        transform={`translate(${px} ${py}) scale(${aparece * (1 - converge)})`}
        opacity={tramo(frame, inicios[i], 0.2 * fps) * (1 - converge)}
      >
        {contenido}
      </g>
    );
  };

  return (
    <EscenaIlustrada style={style} entra="abajo" sale="ninguno">
      <Lienzo>
        <MapaArgentina
          x={MAPA_TRES.x}
          y={MAPA_TRES.y}
          alto={MAPA_TRES.alto}
          revelado={tramo(frame, 0.1 * fps, 1.2 * fps, VAIVEN)}
          provincias={0.45}
        />

        <Rotulo
          x={80}
          y={300}
          tamano={76}
          peso={800}
          ancla="start"
          aparece={
            tramo(frame, m.trata - 0.1 * fps, 0.4 * fps) * (1 - converge)
          }
        >
          Se trata de
        </Rotulo>

        {IDEAS.map((centro, i) => (
          <g key={i} opacity={1 - converge}>
            <LineaFlujo
              d={`M ${centro.x + 240} ${centro.y - 40} C ${centro.x + 340} ${centro.y - 40} ${LLEGADAS[i].x - 120} ${LLEGADAS[i].y} ${LLEGADAS[i].x} ${LLEGADAS[i].y}`}
              color={BIO}
              grosor={8}
              avance={tramo(frame, inicios[i] + 0.4 * fps, 0.5 * fps, VAIVEN)}
            />
          </g>
        ))}
        {LLEGADAS.map((punto, i) => {
          const llega = tramo(frame, inicios[i] + 0.8 * fps, 0.3 * fps);
          return (
            <g key={i} opacity={llega}>
              <circle
                cx={punto.x}
                cy={punto.y}
                r={20 + 10 * Math.sin(frame / 6 + i)}
                fill={BIO}
                opacity={0.25}
              />
              <circle
                cx={punto.x}
                cy={punto.y}
                r={mezclar(12, 16, converge)}
                fill={BIO}
              />
            </g>
          );
        })}

        {/* 1. Más energía argentina */}
        {idea(
          0,
          <>
            <PlantaIndustrial
              x={40}
              y={60}
              escala={0.5}
              color={BIO}
              actividad={tramo(frame, inicios[0] + 0.3 * fps, 0.6 * fps)}
            />
            <Campo x={-160} y={64} cultivo="maiz" ancho={170} tamano={0.55} />
          </>,
        )}
        <Rotulo
          x={IDEAS[0].x}
          y={IDEAS[0].y + 128}
          tamano={40}
          peso={800}
          aparece={tramo(frame, m.energia, 0.4 * fps) * (1 - converge)}
        >
          {["Más energía", "argentina"]}
        </Rotulo>

        {/* 2. Más trabajo en las provincias */}
        {idea(
          1,
          <>
            <Camion
              x={-80}
              y={70}
              escala={0.5}
              luces={false}
              giro={frame * 6}
            />
            <Trabajador
              x={110}
              y={74}
              rol="rural"
              tono={1}
              brazo={brazo}
              escala={0.98}
            />
            <Trabajador
              x={196}
              y={74}
              rol="operario"
              brazo={14}
              escala={0.98}
            />
          </>,
        )}
        <Rotulo
          x={IDEAS[1].x}
          y={IDEAS[1].y + 136}
          tamano={40}
          peso={800}
          aparece={
            tramo(frame, m.trabajo + 0.5 * fps, 0.4 * fps) * (1 - converge)
          }
        >
          {["Más trabajo en", "las provincias"]}
        </Rotulo>

        {/* 3. Menos combustibles importados */}
        {idea(
          2,
          <>
            <g
              opacity={mezclar(1, 0.4, menos)}
              transform={`translate(${-menos * 24} 0)`}
            >
              <Agua x={-250} y={56} ancho={330} alto={44} />
              <Barco x={-90} y={60} escala={mezclar(0.46, 0.4, menos)} />
            </g>
            <circle
              cx={170}
              cy={-10}
              r={110 * menos}
              fill={BIO}
              opacity={0.16}
            />
            <TanqueIndustrial
              x={170}
              y={64}
              ancho={120}
              alto={150}
              color={BIO}
              nivel={mezclar(0.35, 0.95, menos)}
            />
          </>,
        )}
        <Rotulo
          x={IDEAS[2].x}
          y={IDEAS[2].y + 128}
          tamano={40}
          peso={800}
          aparece={
            tramo(frame, m.importados + 0.6 * fps, 0.4 * fps) * (1 - converge)
          }
        >
          {["Menos combustibles", "importados"]}
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Tres = Interactive.withSchema({
  Component: TresInner,
  componentName: "<Tres>",
  schema: {},
  wrapInSequence: true,
});
