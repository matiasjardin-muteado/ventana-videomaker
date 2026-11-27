import { evolvePath } from "@remotion/paths";
import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Congreso as PalacioDelCongreso } from "../../../ilustraciones/lugares/Congreso";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { T } from "../tiempos";

type CongresoProps = {
  readonly style?: React.CSSProperties;
};

const TILDE = "M -34 2 L -10 26 L 36 -24";
const TARJETA = { y: 1250, ancho: 430, alto: 370 };

// Narración: "¿Qué propone el proyecto, que ya tuvo media sanción en Senado y
// ahora debe tratar Diputados?"
//
// El Congreso y las dos cámaras: el Senado ya aprobó; Diputados todavía no.
// Tiene que quedar claro que el proyecto no es ley.
const CongresoInner: React.FC<CongresoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("congreso", fps);

  const edificio = tramo(frame, 0.1 * fps, 0.8 * fps);
  const aprobado = tramo(frame, m.sancion, 0.5 * fps, VAIVEN);
  const tilde = evolvePath(aprobado, TILDE);
  const pendiente = tramo(frame, m.ahora + 0.3 * fps, 0.4 * fps);
  const pulso = 0.5 + 0.5 * Math.sin(frame / 4);
  const reloj = frame * 5;

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="izquierda">
      <Lienzo>
        <Rotulo
          x={540}
          y={300}
          tamano={80}
          peso={800}
          aparece={tramo(frame, m.propone - 0.1 * fps, 0.45 * fps)}
        >
          {["¿Qué propone", "el proyecto?"]}
        </Rotulo>

        <g
          transform={`translate(0 ${(1 - edificio) * 160})`}
          opacity={edificio}
        >
          <PalacioDelCongreso x={540} y={1150} escala={0.94} />
        </g>

        {/* Senado */}
        <g opacity={tramo(frame, 0.5 * fps, 0.4 * fps)}>
          <rect
            x={80}
            y={TARJETA.y}
            width={TARJETA.ancho}
            height={TARJETA.alto}
            rx={36}
            fill={COLOR.tarjeta}
            stroke={aprobado > 0 ? COLOR.verde : COLOR.linea}
            strokeWidth={mezclar(3, 7, aprobado)}
          />
          <Rotulo x={295} y={TARJETA.y + 84} tamano={60} peso={800}>
            Senado
          </Rotulo>
          <circle
            cx={295}
            cy={TARJETA.y + 186}
            r={58}
            fill={COLOR.verde}
            opacity={aprobado}
          />
          <path
            d={TILDE}
            transform={`translate(295 ${TARJETA.y + 186})`}
            fill="none"
            stroke={COLOR.fondo}
            strokeWidth={13}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={tilde.strokeDasharray}
            strokeDashoffset={tilde.strokeDashoffset}
            opacity={aprobado > 0 ? 1 : 0}
          />
          <Rotulo
            x={295}
            y={TARJETA.y + 316}
            tamano={40}
            peso={800}
            color={COLOR.verde}
            aparece={tramo(frame, m.sancion + 0.25 * fps, 0.4 * fps)}
          >
            Media sanción
          </Rotulo>
        </g>

        {/* Paso de una cámara a la otra */}
        <LineaFlujo
          d={`M 510 ${TARJETA.y + 186} L 570 ${TARJETA.y + 186}`}
          color={COLOR.amarillo}
          grosor={14}
          avance={tramo(frame, m.ahora, 0.35 * fps)}
        />

        {/* Diputados */}
        <g opacity={tramo(frame, 0.65 * fps, 0.4 * fps)}>
          <rect
            x={570}
            y={TARJETA.y}
            width={TARJETA.ancho}
            height={TARJETA.alto}
            rx={36}
            fill={COLOR.tarjeta}
            stroke={pendiente > 0 ? COLOR.amarillo : COLOR.linea}
            strokeWidth={mezclar(3, 5 + 3 * pulso, pendiente)}
          />
          <Rotulo x={785} y={TARJETA.y + 84} tamano={60} peso={800}>
            Diputados
          </Rotulo>
          <g
            transform={`translate(785 ${TARJETA.y + 186})`}
            opacity={pendiente}
          >
            <circle
              r={58}
              fill="none"
              stroke={COLOR.amarillo}
              strokeWidth={10}
            />
            <path
              d="M 0 0 L 0 -36"
              stroke={COLOR.amarillo}
              strokeWidth={9}
              strokeLinecap="round"
              transform={`rotate(${reloj})`}
            />
            <path
              d="M 0 0 L 22 0"
              stroke={COLOR.amarillo}
              strokeWidth={9}
              strokeLinecap="round"
              transform={`rotate(${reloj / 12})`}
            />
            <circle r={7} fill={COLOR.amarillo} />
          </g>
          <Rotulo
            x={785}
            y={TARJETA.y + 296}
            tamano={34}
            peso={800}
            color={COLOR.amarillo}
            aparece={pendiente}
          >
            {["Pendiente de", "tratamiento"]}
          </Rotulo>
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Congreso = Interactive.withSchema({
  Component: CongresoInner,
  componentName: "<Congreso>",
  schema: {},
  wrapInSequence: true,
});
