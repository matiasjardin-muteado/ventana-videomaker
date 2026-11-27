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
import { Rotulo } from "../../../componentes/Rotulo";
import { SALIDA, mezclar, rebote, tramo } from "../../../diseno/animacion";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { Vias } from "../../../ilustraciones/lugares/Vias";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import {
  RADIO_RUEDA_TREN,
  Tren,
  centroVagon,
} from "../../../ilustraciones/vehiculos/Tren";
import {
  INDUSTRIA,
  LOCOMOTORA,
  MAIZ,
  MINERAL,
  VAGON_MINERAL,
} from "../colores";
import { RIEL_CARGAS, TREN_CARGAS } from "../medidas";
import { T } from "../tiempos";

type CargasProps = {
  readonly style?: React.CSSProperties;
};

const ICONO_Y = 1500;
const COLUMNAS = [220, 540, 860] as const;

const Granos: React.FC = () => (
  <g>
    <path d="M -90 40 Q -60 -60 0 -66 Q 60 -60 90 40 Z" fill={MAIZ} />
    {new Array(16).fill(null).map((_, i) => (
      <ellipse
        key={i}
        cx={-60 + random(`grano-x-${i}`) * 120}
        cy={20 - random(`grano-y-${i}`) * 70}
        rx={7}
        ry={5}
        fill="#000000"
        opacity={0.16}
      />
    ))}
  </g>
);

const Caja: React.FC = () => (
  <g>
    <rect x={-100} y={-50} width={200} height={90} rx={4} fill={INDUSTRIA} />
    {new Array(10).fill(null).map((_, i) => (
      <rect
        key={i}
        x={-92 + i * 19}
        y={-44}
        width={7}
        height={78}
        fill="#000000"
        opacity={0.16}
      />
    ))}
  </g>
);

const Piedras: React.FC = () => (
  <g>
    {[
      [-60, 22, 30],
      [-10, 14, 38],
      [46, 24, 28],
      [-34, -22, 26],
      [20, -30, 30],
      [70, -4, 20],
      [-80, -6, 18],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={MINERAL} />
    ))}
    {[
      [-14, 4, 12],
      [30, -36, 9],
      [-48, 16, 8],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#000000" opacity={0.15} />
    ))}
  </g>
);

const ICONOS = [
  { Icono: Granos, rotulo: ["Granos"], color: MAIZ },
  { Icono: Caja, rotulo: ["Productos", "industriales"], color: INDUSTRIA },
  { Icono: Piedras, rotulo: ["Minerales"], color: MINERAL },
] as const;

// Narración: "Hablamos de corredores que pueden facilitar el transporte de
// granos, productos industriales y minerales."
//
// Un tren largo pasa en primer plano. Cuando la voz nombra cada carga, su
// vagón queda en el centro y una línea lo une con su ícono, abajo. El tren
// sigue andando y sale en la escena siguiente.
const CargasInner: React.FC<CargasProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("cargas", fps);
  const marcas = [m.granos, m.industriales, m.minerales];

  // Posición de la locomotora: cada vagón pasa por el centro cuando se lo nombra.
  const enCentro = (i: number) => 540 - centroVagon(i);
  const trenX = interpolate(
    frame,
    [0, ...marcas, durationInFrames],
    [-260, enCentro(0), enCentro(1), enCentro(2), TREN_CARGAS.fin],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const giro = giroPorAvance(trenX, RADIO_RUEDA_TREN);
  const salenIconos =
    1 - tramo(frame, durationInFrames - 0.4 * fps, 0.35 * fps, SALIDA);

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="ninguno">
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
        <Vias x={-80} y={RIEL_CARGAS} ancho={1240} semilla="cargas" />
        <Tren
          x={trenX}
          y={RIEL_CARGAS - 8}
          giro={giro}
          humo={1}
          color={LOCOMOTORA}
          vagones={[
            { tipo: "tolva", carga: MAIZ },
            { tipo: "contenedor", color: INDUSTRIA },
            { tipo: "mineral", color: VAGON_MINERAL, carga: MINERAL },
          ]}
        />

        <Rotulo
          x={80}
          y={300}
          tamano={84}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.corredores - 0.1 * fps, 0.5 * fps)}
          opacidad={salenIconos}
        >
          {["Corredores", "de carga"]}
        </Rotulo>

        {/* Íconos de cada carga y la línea que los une con su vagón */}
        <g opacity={salenIconos}>
          {ICONOS.map(({ Icono, rotulo, color }, i) => {
            const encendido = tramo(frame, marcas[i] - 0.15 * fps, 0.4 * fps);
            const enlace =
              tramo(frame, marcas[i] - 0.1 * fps, 0.3 * fps) *
              (1 - tramo(frame, marcas[i] + 0.7 * fps, 0.3 * fps));
            return (
              <g key={i}>
                <path
                  d={`M ${COLUMNAS[i]} ${ICONO_Y - 90} Q ${COLUMNAS[i]} ${RIEL_CARGAS + 60} 540 ${RIEL_CARGAS + 20}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={enlace}
                />
                <circle
                  cx={540}
                  cy={RIEL_CARGAS + 20}
                  r={12}
                  fill={color}
                  opacity={enlace}
                />
                <g
                  transform={`translate(${COLUMNAS[i]} ${ICONO_Y}) scale(${mezclar(0.8, 1, rebote(frame, fps, marcas[i] - 0.15 * fps))})`}
                  opacity={mezclar(0.18, 1, encendido)}
                >
                  <Icono />
                </g>
                <Rotulo
                  x={COLUMNAS[i]}
                  y={ICONO_Y + 110}
                  tamano={36}
                  peso={800}
                  opacidad={mezclar(0.3, 1, encendido)}
                >
                  {rotulo}
                </Rotulo>
              </g>
            );
          })}
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Cargas = Interactive.withSchema({
  Component: CargasInner,
  componentName: "<Cargas>",
  schema: {},
  wrapInSequence: true,
});
