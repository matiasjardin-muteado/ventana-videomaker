import type React from "react";
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camara } from "../../../componentes/Camara";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import {
  SALIDA,
  SUAVE,
  limitar,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { Vias } from "../../../ilustraciones/lugares/Vias";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import {
  INDUSTRIA,
  LOCOMOTORA,
  MAIZ,
  MINERAL,
  VAGON_MINERAL,
} from "../colores";
import { T } from "../tiempos";

type GanchoProps = {
  readonly style?: React.CSSProperties;
};

const RIEL = 1560;
const ESCALA_TREN = 1.2;

// Globos de conversación: "se habló mucho".
const GLOBOS = [
  { x: 250, y: 560, ancho: 250, espejo: false },
  { x: 800, y: 470, ancho: 220, espejo: true },
  { x: 470, y: 330, ancho: 200, espejo: false },
  { x: 860, y: 760, ancho: 190, espejo: true },
  { x: 190, y: 860, ancho: 170, espejo: false },
] as const;

const Globo: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly ancho: number;
  readonly espejo: boolean;
  readonly aparece: number;
}> = ({ x, y, ancho, espejo, aparece }) => {
  if (aparece <= 0.01) {
    return null;
  }
  const alto = ancho * 0.56;
  const pico = espejo ? ancho * 0.25 : -ancho * 0.25;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${aparece})`}
      opacity={limitar(aparece * 1.5)}
    >
      <rect
        x={-ancho / 2}
        y={-alto / 2}
        width={ancho}
        height={alto}
        rx={alto / 2}
        fill={COLOR.tarjeta}
        stroke={COLOR.linea}
        strokeWidth={4}
      />
      <path
        d={`M ${pico - 16} ${alto / 2 - 4} L ${pico * 1.5} ${alto / 2 + 34} L ${pico + 22} ${alto / 2 - 4} Z`}
        fill={COLOR.tarjeta}
      />
      {[-1, 0, 1].map((i) => (
        <circle
          key={i}
          cx={i * ancho * 0.17}
          cy={0}
          r={ancho * 0.05}
          fill={COLOR.tinta}
        />
      ))}
    </g>
  );
};

// Narración: "Estos días se habló mucho en Salta sobre el futuro del
// ferrocarril Belgrano Cargas."
//
// Un tren de carga cruza un paisaje de cerros. Mientras, brotan globos de
// conversación (se habló mucho), aparece Salta y, con el nombre del
// ferrocarril, los globos dejan lugar al título.
const GanchoInner: React.FC<GanchoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("gancho", fps);

  // El tren entra desde la izquierda, frena un poco y sigue andando.
  const recorrido = interpolate(
    frame,
    [0, 2.4 * fps, durationInFrames],
    [-120, 560, 800],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "extend",
      easing: (t) => t,
    },
  );
  const trenX = recorrido;
  const giro = giroPorAvance(trenX / ESCALA_TREN, RADIO_RUEDA_TREN);

  // Los globos se van cuando aparece el título.
  const titulo = tramo(frame, m.futuro, 0.5 * fps);
  const salidaGlobos =
    1 - tramo(frame, m.futuro - 0.1 * fps, 0.3 * fps, SALIDA);

  const zoom = mezclar(
    1,
    1.06,
    tramo(frame, 0, durationInFrames, (t) => t),
  );

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="izquierda">
      <Camara zoom={zoom} y={1000}>
        <Lienzo>
          {/* Paisaje: cordillera lejana y cerros cercanos */}
          <Cordillera
            x={-60}
            y={RIEL}
            ancho={1200}
            alto={900}
            picos={4}
            nieve={0.8}
            semilla="gancho-lejos"
          />
          <Cordillera
            x={-60}
            y={RIEL}
            ancho={1200}
            alto={400}
            picos={6}
            nieve={0}
            color="#25332B"
            colorFondo="#2C3D33"
            semilla="gancho-cerros"
          />
          <rect
            x={-100}
            y={RIEL + 20}
            width={1300}
            height={700}
            fill="#1E1B17"
          />
          <Vias x={-80} y={RIEL} ancho={1240} semilla="gancho" />
          <Tren
            x={trenX}
            y={RIEL - 8}
            escala={ESCALA_TREN}
            giro={giro}
            humo={1}
            color={LOCOMOTORA}
            vagones={[
              { tipo: "tolva", carga: MAIZ },
              { tipo: "contenedor", color: INDUSTRIA },
              { tipo: "mineral", color: VAGON_MINERAL, carga: MINERAL },
              { tipo: "tolva", carga: MAIZ },
            ]}
          />
          <Campo
            x={540}
            y={1900}
            cultivo="soja"
            ancho={1300}
            tamano={1.3}
            crecimiento={tramo(frame, 0, 1.6 * fps)}
          />
        </Lienzo>
      </Camara>
      <Lienzo>
        {GLOBOS.map((globo, i) => (
          <Globo
            key={i}
            {...globo}
            aparece={
              rebote(frame, fps, m.hablo - 0.2 * fps + i * 4) * salidaGlobos
            }
          />
        ))}
        <Pastilla
          x={540}
          y={260}
          tamano={40}
          aparece={tramo(frame, m.salta, 0.4 * fps)}
        >
          Salta
        </Pastilla>
        <Rotulo
          x={540}
          y={470}
          tamano={52}
          peso={600}
          color={COLOR.tintaSuave}
          aparece={titulo}
        >
          El futuro del ferrocarril
        </Rotulo>
        <Rotulo
          x={540}
          y={640}
          tamano={150}
          peso={800}
          espaciado={-3}
          aparece={tramo(frame, m.belgrano - 0.3 * fps, 0.5 * fps, SUAVE)}
        >
          {["Belgrano", "Cargas"]}
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Gancho = Interactive.withSchema({
  Component: GanchoInner,
  componentName: "<Gancho>",
  schema: {},
  wrapInSequence: true,
});
