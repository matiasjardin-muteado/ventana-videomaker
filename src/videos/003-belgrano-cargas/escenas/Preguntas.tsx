import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { SALIDA, VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Cronometro } from "../../../ilustraciones/simbolos/Cronometro";
import { MapaSalta } from "../MapaSalta";
import { acercar, enPantalla } from "../mapa";
import { LUGAR, MAPA_PAIS, MAPA_SALTA } from "../medidas";
import { T } from "../tiempos";

type PreguntasProps = {
  readonly style?: React.CSSProperties;
};

const PREGUNTAS = [
  { renglones: ["¿Qué está", "pasando?"], y: 1130 },
  { renglones: ["¿Qué se", "decidió?"], y: 1340 },
  { renglones: ["¿Por qué", "nos afecta?"], y: 1550 },
] as const;

// Narración: "Pero ¿qué está pasando realmente? ¿Qué se decidió? ¿Y por qué
// esto puede afectar el futuro económico de nuestra provincia? Te lo explico
// en un minuto."
//
// El mapa del país se revela con Salta pintada. Cada pregunta aparece y tira
// una línea hasta Salta. Con "nuestra provincia", la cámara se acerca hasta
// que Salta llena la pantalla, y arranca un cronómetro.
const PreguntasInner: React.FC<PreguntasProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("preguntas", fps);

  const acercamiento = tramo(frame, m.provincia - 0.3 * fps, 1.4 * fps, VAIVEN);
  const mapa = acercar(MAPA_PAIS, MAPA_SALTA, acercamiento);
  const salta = enPantalla(LUGAR.salta, mapa);
  const preguntasSalen =
    1 - tramo(frame, m.provincia - 0.4 * fps, 0.4 * fps, SALIDA);
  const marcas = [m.pasando, m.decidio, m.afectar];

  const reloj = tramo(frame, m.explico, 0.5 * fps);

  return (
    <EscenaIlustrada style={style} entra="izquierda" sale="arriba">
      <Lienzo>
        <g opacity={tramo(frame, 0, 0.6 * fps)}>
          <MapaSalta
            mapa={mapa}
            paises={tramo(frame, m.provincia + 0.9 * fps, 0.5 * fps)}
            capital={tramo(frame, m.provincia + 1 * fps, 0.5 * fps)}
          />
        </g>
        {/* Salta, señalada mientras el mapa está lejos */}
        <circle
          cx={salta.x}
          cy={salta.y - 30}
          r={mezclar(70, 0, acercamiento)}
          fill="none"
          stroke={COLOR.tinta}
          strokeWidth={5}
          opacity={tramo(frame, 0.6 * fps, 0.4 * fps) * (1 - acercamiento)}
        />
        <g opacity={preguntasSalen}>
          {PREGUNTAS.map((pregunta, i) => {
            const aparece = tramo(frame, marcas[i] - 0.15 * fps, 0.5 * fps);
            const linea = tramo(frame, marcas[i], 0.5 * fps, VAIVEN);
            const desde = { x: 650, y: pregunta.y - 50 };
            return (
              <g key={i}>
                <path
                  d={`M ${desde.x} ${desde.y} Q ${desde.x - 60} ${(desde.y + salta.y) / 2} ${mezclar(desde.x, salta.x + 40, linea)} ${mezclar(desde.y, salta.y - 10, linea)}`}
                  fill="none"
                  stroke={COLOR.tintaSuave}
                  strokeWidth={3}
                  strokeDasharray="10 10"
                  opacity={linea > 0 ? 0.7 : 0}
                />
                <Rotulo
                  x={1000}
                  y={pregunta.y}
                  tamano={66}
                  peso={800}
                  ancla="end"
                  aparece={aparece}
                >
                  {pregunta.renglones}
                </Rotulo>
              </g>
            );
          })}
        </g>
        {/* Te lo explico en un minuto */}
        <g opacity={reloj}>
          <Cronometro
            x={300}
            y={1340}
            radio={120}
            escala={mezclar(0.7, 1, reloj)}
            avance={tramo(frame, m.minuto, 2 * fps, (t) => t) * 0.25}
          />
          <Rotulo
            x={480}
            y={1320}
            tamano={56}
            peso={800}
            ancla="start"
            aparece={tramo(frame, m.minuto - 0.1 * fps, 0.4 * fps)}
          >
            {["Te lo explico", "en un minuto"]}
          </Rotulo>
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Preguntas = Interactive.withSchema({
  Component: PreguntasInner,
  componentName: "<Preguntas>",
  schema: {},
  wrapInSequence: true,
});
