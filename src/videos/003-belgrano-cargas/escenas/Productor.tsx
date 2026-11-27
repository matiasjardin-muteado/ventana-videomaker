import { evolvePath } from "@remotion/paths";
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
import {
  SUAVE,
  VAIVEN,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Silos } from "../../../ilustraciones/campo/Silos";
import { Trabajador } from "../../../ilustraciones/personas/Trabajador";
import { Camion } from "../../../ilustraciones/vehiculos/Camiones";
import { Cosechadora } from "../../../ilustraciones/vehiculos/Cosechadora";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { MAIZ, RIESGO } from "../colores";
import { T } from "../tiempos";

type ProductorProps = {
  readonly style?: React.CSSProperties;
};

const SUELO = 1380;
const RUTA = 1660;
const SILOS_X = 880;
const ESCALA_CAMION = 0.72;

// Un renglón de la lista: casillero, marca y texto.
const Renglon: React.FC<{
  readonly y: number;
  readonly texto: string;
  readonly aparece: number;
  readonly marca: number;
  readonly pendiente?: boolean;
}> = ({ y, texto, aparece, marca, pendiente = false }) => {
  if (aparece <= 0) {
    return null;
  }
  const tilde = "M 94 y1 L 110 y2 L 136 y3"
    .replace("y1", String(y - 18))
    .replace("y2", String(y - 2))
    .replace("y3", String(y - 36));
  const dibujo = evolvePath(marca, tilde);
  return (
    <g
      opacity={Math.min(1, aparece * 1.5)}
      transform={`translate(${(1 - aparece) * -30} 0)`}
    >
      <rect
        x={80}
        y={y - 50}
        width={64}
        height={64}
        rx={12}
        fill="none"
        stroke={pendiente && marca > 0 ? RIESGO : COLOR.tinta}
        strokeWidth={5}
      />
      {pendiente ? (
        <Rotulo
          x={112}
          y={y + 2}
          tamano={50}
          peso={800}
          aparece={marca}
          recorrido={0}
        >
          ?
        </Rotulo>
      ) : (
        <path
          d={tilde}
          fill="none"
          stroke={COLOR.verde}
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dibujo.strokeDasharray}
          strokeDashoffset={dibujo.strokeDashoffset}
          opacity={marca > 0 ? 1 : 0}
        />
      )}
      <Rotulo x={176} y={y} tamano={50} peso={800} ancla="start">
        {texto}
      </Rotulo>
    </g>
  );
};

// Narración: "Pensemos en un productor salteño que quiere vender maíz. No
// alcanza con producir mucho y producir bien. También tiene que trasladar ese
// maíz hasta su comprador."
//
// Llega el productor y crece su maíz. Una cosechadora recorre el campo y los
// silos se llenan. Una lista va tildando "producir mucho" y "producir bien";
// el tercer punto, llevarlo al comprador, queda en duda mientras un camión
// cargado sale hacia un cartel que apunta lejos.
const ProductorInner: React.FC<ProductorProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("productor", fps);

  const llega = tramo(frame, m.productor - 0.5 * fps, 1 * fps, SUAVE);
  const productorX = mezclar(-200, 170, llega);
  const crecimiento = tramo(frame, m.maiz - 0.6 * fps, 1.6 * fps);
  const cosecha = tramo(frame, m.mucho - 0.6 * fps, 2.4 * fps, (t) => t);
  const cosechadoraX = mezclar(-300, 760, cosecha);
  const nivel = tramo(frame, m.mucho - 0.2 * fps, 2.2 * fps, VAIVEN);

  // El camión llega a los silos, carga y sale hacia el comprador.
  const camionX = interpolate(
    frame,
    [
      m.trasladar - 1 * fps,
      m.trasladar,
      m.comprador - 0.2 * fps,
      durationInFrames,
    ],
    [-400, SILOS_X - 40, SILOS_X - 40, 1500],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const cargado = frame > m.trasladar + 0.6 * fps;
  const cartel = rebote(frame, fps, m.comprador - 0.3 * fps);

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="arriba">
      <Lienzo>
        <rect x={-100} y={SUELO} width={1300} height={700} fill="#1E1B17" />
        <path
          d={`M -100 ${SUELO} L 1180 ${SUELO}`}
          stroke="#3B2D20"
          strokeWidth={8}
        />
        <Silos x={SILOS_X} y={SUELO} escala={1.0} nivel={nivel} carga={MAIZ} />
        <Campo
          x={330}
          y={SUELO}
          cultivo="maiz"
          ancho={760}
          tamano={1.1}
          crecimiento={crecimiento}
        />
        {cosecha > 0 && cosecha < 1 ? (
          <Cosechadora
            x={cosechadoraX}
            y={SUELO + 8}
            escala={0.85}
            giro={giroPorAvance(cosechadoraX / 0.85, 40)}
            molinete={frame * 8}
          />
        ) : null}

        {/* Ruta, camión y cartel */}
        <rect x={-100} y={RUTA - 80} width={1300} height={130} fill="#2B2D31" />
        <path
          d={`M -100 ${RUTA - 14} L 1180 ${RUTA - 14}`}
          stroke="#E0D9C8"
          strokeWidth={6}
          strokeDasharray="50 40"
          opacity={0.5}
        />
        <g
          transform={`translate(900 ${RUTA - 80}) scale(${cartel})`}
          opacity={Math.min(1, cartel)}
        >
          <rect x={-6} y={-200} width={12} height={200} fill="#CDD3DA" />
          <path
            d="M -150 -270 L 80 -270 L 120 -230 L 80 -190 L -150 -190 Z"
            fill="#1F5E3B"
          />
          <path
            d="M -142 -262 L 76 -262 L 108 -230 L 76 -198 L -142 -198 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3}
            opacity={0.8}
          />
          <Rotulo x={-24} y={-218} tamano={34} peso={800} recorrido={0}>
            Comprador
          </Rotulo>
        </g>
        <Camion
          x={camionX}
          y={RUTA + 30}
          escala={ESCALA_CAMION}
          giro={giroPorAvance(camionX / ESCALA_CAMION, 32)}
          carga={cargado ? MAIZ : undefined}
          luces={false}
        />

        <Trabajador
          x={productorX}
          y={SUELO + 10}
          rol="rural"
          tono={1}
          escala={2.3}
          brazo={mezclar(10, 60, tramo(frame, m.maiz, 0.5 * fps))}
        />

        {/* La lista */}
        <Rotulo
          x={80}
          y={290}
          tamano={42}
          peso={700}
          ancla="start"
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.productor, 0.4 * fps)}
        >
          Un productor salteño de maíz
        </Rotulo>
        <Renglon
          y={440}
          texto="Producir mucho"
          aparece={tramo(frame, m.mucho - 0.3 * fps, 0.4 * fps)}
          marca={tramo(frame, m.mucho + 0.2 * fps, 0.4 * fps)}
        />
        <Renglon
          y={560}
          texto="Producir bien"
          aparece={tramo(frame, m.bien - 0.3 * fps, 0.4 * fps)}
          marca={tramo(frame, m.bien + 0.2 * fps, 0.4 * fps)}
        />
        <Renglon
          y={680}
          texto="Llevarlo al comprador"
          aparece={tramo(frame, m.trasladar - 0.3 * fps, 0.4 * fps)}
          marca={tramo(frame, m.comprador, 0.4 * fps)}
          pendiente
        />
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Productor = Interactive.withSchema({
  Component: ProductorInner,
  componentName: "<Productor>",
  schema: {},
  wrapInSequence: true,
});
