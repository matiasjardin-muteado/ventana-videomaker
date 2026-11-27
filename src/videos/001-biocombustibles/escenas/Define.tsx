import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, rebote, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Maiz } from "../../../ilustraciones/campo/Cultivos";
import { MapaArgentina } from "../../../ilustraciones/lugares/MapaArgentina";
import { Trabajador } from "../../../ilustraciones/personas/Trabajador";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { BIO } from "../colores";
import { LLEGADAS, MAPA_TRES } from "../medidas";
import { T } from "../tiempos";

type DefineProps = {
  readonly style?: React.CSSProperties;
};

const MAPA = { x: 60, y: 520, alto: 1110 };
// Puntos del mapa y renglones de la derecha que se unen.
const PUNTOS = [
  { x: 400, y: 820 },
  { x: 330, y: 1040 },
  { x: 236, y: 1290 },
] as const;
const RENGLONES = [760, 1070, 1380] as const;

// Narración: "Lo que parece una discusión técnica también define dónde se
// genera trabajo, qué producimos y cuánta energía podemos hacer acá."
//
// El mapa de la escena anterior se corre a la izquierda y de él salen las
// tres cosas que se definen.
const DefineInner: React.FC<DefineProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("define", fps);

  const corrida = tramo(frame, 0.1 * fps, 1 * fps, VAIVEN);
  const mapa = {
    x: mezclar(MAPA_TRES.x, MAPA.x, corrida),
    y: mezclar(MAPA_TRES.y, MAPA.y, corrida),
    alto: mezclar(MAPA_TRES.alto, MAPA.alto, corrida),
  };
  const inicios = [m.donde, m.que, m.cuanta];
  const aca = Math.sin(
    Math.PI * tramo(frame, m.aca - 0.1 * fps, 1 * fps, (t) => t),
  );
  const brazo = 60 + Math.sin(frame / 5) * 35;

  const icono = (i: number, contenido: React.ReactNode) => (
    <g
      transform={`translate(700 ${RENGLONES[i]}) scale(${rebote(frame, fps, inicios[i])})`}
      opacity={tramo(frame, inicios[i], 0.2 * fps)}
    >
      <circle r={74} fill={COLOR.tarjeta} stroke={BIO} strokeWidth={5} />
      {contenido}
    </g>
  );

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="fundido">
      <Lienzo>
        <MapaArgentina
          x={mapa.x}
          y={mapa.y}
          alto={mapa.alto}
          provincias={0.45}
          colorTierra={aca > 0.05 ? "#24402F" : "#2C2F35"}
          colorBorde={aca > 0.05 ? BIO : COLOR.tinta}
        />
        {/* Los puntos que dejó la escena anterior viajan a su nuevo lugar */}
        {PUNTOS.map((punto, i) => (
          <g key={i}>
            <circle
              cx={mezclar(LLEGADAS[i].x, punto.x, corrida)}
              cy={mezclar(LLEGADAS[i].y, punto.y, corrida)}
              r={20 + 10 * Math.sin(frame / 6 + i)}
              fill={BIO}
              opacity={0.25}
            />
            <circle
              cx={mezclar(LLEGADAS[i].x, punto.x, corrida)}
              cy={mezclar(LLEGADAS[i].y, punto.y, corrida)}
              r={14}
              fill={BIO}
            />
          </g>
        ))}

        <Rotulo
          x={80}
          y={262}
          tamano={46}
          peso={600}
          color={COLOR.tintaSuave}
          ancla="start"
          aparece={tramo(frame, m.parece - 0.1 * fps, 0.45 * fps)}
        >
          {["Lo que parece una", "discusión técnica"]}
        </Rotulo>
        <Rotulo
          x={76}
          y={452}
          tamano={96}
          peso={800}
          ancla="start"
          espaciado={-2}
          aparece={tramo(frame, m.tambien, 0.45 * fps)}
        >
          También define
        </Rotulo>

        {PUNTOS.map((punto, i) => (
          <LineaFlujo
            key={i}
            d={`M ${punto.x} ${punto.y} C ${punto.x + 170} ${punto.y} 500 ${RENGLONES[i]} 626 ${RENGLONES[i]}`}
            color={BIO}
            grosor={8}
            avance={tramo(frame, inicios[i] - 0.25 * fps, 0.45 * fps, VAIVEN)}
          />
        ))}

        {/* Dónde se genera trabajo */}
        {icono(
          0,
          <Trabajador
            x={0}
            y={60}
            rol="operario"
            escala={0.56}
            brazo={brazo}
          />,
        )}
        <Rotulo
          x={800}
          y={RENGLONES[0] - 8}
          tamano={38}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.donde, 0.4 * fps)}
        >
          {["Dónde se", "genera", "trabajo"]}
        </Rotulo>

        {/* Qué producimos */}
        {icono(1, <Maiz x={0} y={58} escala={0.42} />)}
        <Rotulo
          x={800}
          y={RENGLONES[1] + 2}
          tamano={38}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.que, 0.4 * fps)}
        >
          {["Qué", "producimos"]}
        </Rotulo>

        {/* Cuánta energía podemos hacer acá */}
        {icono(
          2,
          <path
            d="M 10 -52 L -30 6 L -4 6 L -12 52 L 30 -10 L 4 -10 Z"
            fill={COLOR.amarillo}
          />,
        )}
        <Rotulo
          x={800}
          y={RENGLONES[2] - 28}
          tamano={38}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.cuanta, 0.4 * fps)}
        >
          {["Cuánta", "energía", "podemos", "hacer acá"]}
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Define = Interactive.withSchema({
  Component: DefineInner,
  componentName: "<Define>",
  schema: {},
  wrapInSequence: true,
});
