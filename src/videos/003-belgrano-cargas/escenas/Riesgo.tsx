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
import { VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { Vias } from "../../../ilustraciones/lugares/Vias";
import { Medidor } from "../../../ilustraciones/simbolos/Medidor";
import { Camion } from "../../../ilustraciones/vehiculos/Camiones";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import {
  INDUSTRIA,
  LOCOMOTORA,
  MAIZ,
  MINERAL,
  RIESGO,
  VAGON_MINERAL,
} from "../colores";
import { RIEL_CARGAS, TREN_CARGAS } from "../medidas";
import { T } from "../tiempos";

type RiesgoProps = {
  readonly style?: React.CSSProperties;
};

const RUTA = 1780;
const ESCALA_CAMION = 0.55;
const CAMIONES = [
  { desfase: 0, cabina: "#D9482F", caja: "#C7CCD3", carga: MAIZ },
  { desfase: 520, cabina: "#E4E0D8", caja: "#8A9099", carga: MINERAL },
  { desfase: 1040, cabina: "#3987E5", caja: "#C7CCD3", carga: MAIZ },
] as const;

// Narración: "Si estos ramales no se recuperan, Salta corre el riesgo de
// seguir dependiendo de una logística más cara y de perder oportunidades para
// desarrollar su producción."
//
// El tren de la escena anterior termina de irse y la vía queda abandonada: se
// oxida, se llena de yuyos y pierde durmientes. Abajo, la carga pasa a la
// ruta en camiones, y un medidor de costo logístico sube hasta el rojo.
const RiesgoInner: React.FC<RiesgoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("riesgo", fps);

  // El tren sigue a la misma velocidad con la que terminó la escena anterior.
  const trenX = interpolate(
    frame,
    [0, 2 * fps],
    [TREN_CARGAS.fin, TREN_CARGAS.fin + 1500],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: (t) => t * t * 0.5 + t * 0.5,
    },
  );
  const deterioro = tramo(frame, m.no - 0.2 * fps, 1.8 * fps, VAIVEN);
  const ruta = tramo(frame, m.dependiendo - 0.6 * fps, 0.6 * fps);
  const medidor = tramo(frame, m.dependiendo, 0.5 * fps);
  const costo = mezclar(
    0.18,
    0.88,
    tramo(
      frame,
      m.dependiendo + 0.3 * fps,
      m.cara - m.dependiendo + 0.3 * fps,
      VAIVEN,
    ),
  );
  const marcha = Math.max(0, frame - (m.dependiendo - 0.6 * fps)) * 7;

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="izquierda">
      <Lienzo>
        <Cordillera
          x={-60}
          y={RIEL_CARGAS}
          ancho={1200}
          alto={560}
          picos={4}
          nieve={0.8}
          semilla="cargas"
        />
        <rect
          x={-100}
          y={RIEL_CARGAS + 20}
          width={1300}
          height={700}
          fill="#1E1B17"
        />
        <Vias
          x={-80}
          y={RIEL_CARGAS}
          ancho={1240}
          deterioro={deterioro}
          semilla="cargas"
        />
        <Tren
          x={trenX}
          y={RIEL_CARGAS - 8}
          giro={giroPorAvance(trenX, RADIO_RUEDA_TREN)}
          humo={1}
          color={LOCOMOTORA}
          vagones={[
            { tipo: "tolva", carga: MAIZ },
            { tipo: "contenedor", color: INDUSTRIA },
            { tipo: "mineral", color: VAGON_MINERAL, carga: MINERAL },
          ]}
        />

        {/* La ruta con camiones */}
        <g opacity={ruta}>
          <rect
            x={-40}
            y={RUTA - 70}
            width={1160}
            height={120}
            fill="#2B2D31"
          />
          <path
            d={`M -40 ${RUTA - 10} L 1120 ${RUTA - 10}`}
            stroke="#E0D9C8"
            strokeWidth={6}
            strokeDasharray="50 40"
            strokeDashoffset={-marcha * 0.3}
            opacity={0.6}
          />
          {CAMIONES.map((camion, i) => {
            const x = ((marcha + camion.desfase) % 1560) - 300;
            return (
              <Camion
                key={i}
                x={x}
                y={RUTA + 20}
                escala={ESCALA_CAMION}
                giro={giroPorAvance(x / ESCALA_CAMION, 32)}
                colorCabina={camion.cabina}
                colorCaja={camion.caja}
                carga={camion.carga}
                luces={false}
              />
            );
          })}
        </g>

        <Rotulo
          x={80}
          y={300}
          tamano={84}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.no - 0.5 * fps, 0.5 * fps)}
        >
          {["Si no se", "recuperan"]}
        </Rotulo>

        {/* Costo logístico */}
        <g opacity={medidor}>
          <Medidor
            x={790}
            y={1530}
            radio={170}
            valor={costo}
            zonas={[COLOR.verde, COLOR.amarillo, RIESGO]}
            escala={mezclar(0.8, 1, medidor)}
          />
          <Rotulo
            x={790}
            y={1600}
            tamano={30}
            peso={700}
            color={COLOR.tintaSuave}
          >
            Costo logístico
          </Rotulo>
          <Rotulo
            x={790}
            y={1636}
            tamano={22}
            peso={600}
            color={COLOR.tintaSuave}
          >
            Esquema conceptual
          </Rotulo>
        </g>
        <Rotulo
          x={80}
          y={540}
          tamano={52}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.cara - 0.2 * fps, 0.4 * fps)}
        >
          Logística más cara
        </Rotulo>
        <Rotulo
          x={80}
          y={640}
          tamano={52}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.perder - 0.1 * fps, 0.4 * fps)}
        >
          Menos oportunidades
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Riesgo = Interactive.withSchema({
  Component: RiesgoInner,
  componentName: "<Riesgo>",
  schema: {},
  wrapInSequence: true,
});
