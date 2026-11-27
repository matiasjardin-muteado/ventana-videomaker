import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { Vias } from "../../../ilustraciones/lugares/Vias";
import { Trabajador } from "../../../ilustraciones/personas/Trabajador";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import { LOCOMOTORA, MAIZ } from "../colores";
import { T } from "../tiempos";

type GestionProps = {
  readonly style?: React.CSSProperties;
};

const RIEL = 1480;
const ESCALA_TREN = 0.95;
const TREN_X = 300;

// Narración: "La discusión es cómo se va a gestionar y quién va a invertir
// para mejorar su funcionamiento."
//
// Un tren espera frente a una vía gastada. Una pregunta señala la locomotora
// (quién lo gestiona) y otra la vía (quién invierte). Con "mejorar", la vía se
// renueva de izquierda a derecha y el tren arranca.
const GestionInner: React.FC<GestionProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("gestion", fps);

  const renovacion = tramo(frame, m.mejorar - 0.3 * fps, 1.1 * fps, VAIVEN);
  const frente = mezclar(-40, 1120, renovacion);
  const arranque = tramo(
    frame,
    m.mejorar + 0.4 * fps,
    durationInFrames - m.mejorar,
    (t) => t * t,
  );
  const trenX = TREN_X + arranque * 260;
  const preguntas = 1 - tramo(frame, m.mejorar + 0.3 * fps, 0.4 * fps);

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="arriba">
      <Lienzo>
        <defs>
          <clipPath id="gestion-nueva">
            <rect x={-100} y={0} width={frente + 100} height={1920} />
          </clipPath>
          <clipPath id="gestion-vieja">
            <rect x={frente} y={0} width={1300} height={1920} />
          </clipPath>
        </defs>
        <Cordillera
          x={-60}
          y={RIEL}
          ancho={1200}
          alto={640}
          picos={4}
          nieve={0.8}
          semilla="gestion"
        />
        <rect x={-100} y={RIEL + 20} width={1300} height={700} fill="#1E1B17" />
        <g clipPath="url(#gestion-vieja)">
          <Vias
            x={-80}
            y={RIEL}
            ancho={1240}
            deterioro={0.85}
            semilla="gestion-v"
          />
        </g>
        <g clipPath="url(#gestion-nueva)">
          <Vias x={-80} y={RIEL} ancho={1240} semilla="gestion-n" />
        </g>
        {/* Cuadrilla que avanza con la renovación */}
        {renovacion > 0 && renovacion < 1 ? (
          <g>
            <Trabajador
              x={frente - 30}
              y={RIEL + 40}
              rol="operario"
              brazo={40 + Math.sin(frame / 3) * 30}
              escala={1.2}
            />
            <Trabajador
              x={frente + 50}
              y={RIEL + 46}
              rol="tecnico"
              tono={1}
              brazo={60}
              escala={1.2}
              espejo
            />
          </g>
        ) : null}
        <Tren
          x={trenX}
          y={RIEL - 8}
          escala={ESCALA_TREN}
          giro={giroPorAvance(trenX / ESCALA_TREN, RADIO_RUEDA_TREN)}
          humo={mezclar(0.25, 1, arranque)}
          luces={arranque > 0}
          color={LOCOMOTORA}
          vagones={[{ tipo: "tolva", carga: MAIZ }]}
        />

        <Rotulo
          x={80}
          y={300}
          tamano={60}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.discusion - 0.1 * fps, 0.4 * fps)}
        >
          La discusión
        </Rotulo>

        {/* Quién lo gestiona */}
        <g opacity={preguntas}>
          <path
            d={`M ${TREN_X + 170} ${RIEL - 250} L ${TREN_X + 170} 590`}
            stroke={COLOR.tinta}
            strokeWidth={4}
            strokeDasharray="8 10"
            opacity={tramo(frame, m.gestionar, 0.3 * fps)}
          />
          <Rotulo
            x={80}
            y={480}
            tamano={66}
            peso={800}
            ancla="start"
            aparece={tramo(frame, m.gestionar - 0.15 * fps, 0.4 * fps)}
          >
            {["¿Cómo se", "va a gestionar?"]}
          </Rotulo>
        </g>
        {/* Quién invierte */}
        <g opacity={preguntas}>
          <path
            d={`M 860 ${RIEL - 20} L 860 800`}
            stroke={COLOR.tinta}
            strokeWidth={4}
            strokeDasharray="8 10"
            opacity={tramo(frame, m.invertir, 0.3 * fps)}
          />
          <Rotulo
            x={1000}
            y={700}
            tamano={66}
            peso={800}
            ancla="end"
            aparece={tramo(frame, m.invertir - 0.15 * fps, 0.4 * fps)}
          >
            {["¿Quién va", "a invertir?"]}
          </Rotulo>
        </g>

        <Pastilla
          x={540}
          y={1640}
          tamano={40}
          aparece={tramo(frame, m.mejorar, 0.4 * fps)}
        >
          Mejorar el funcionamiento
        </Pastilla>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Gestion = Interactive.withSchema({
  Component: GestionInner,
  componentName: "<Gestion>",
  schema: {},
  wrapInSequence: true,
});
