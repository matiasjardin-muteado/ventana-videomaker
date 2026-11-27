import type React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camara } from "../../../componentes/Camara";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import {
  SUAVE,
  VAIVEN,
  limitar,
  mezclar,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Deposito } from "../../../ilustraciones/energia/Deposito";
import { medidasDepositoCien } from "../../../ilustraciones/energia/DepositoCien";
import { Surtidor } from "../../../ilustraciones/energia/Surtidor";
import {
  Ciudad,
  EstacionServicio,
} from "../../../ilustraciones/lugares/EstacionServicio";
import { Auto, TAPA_TANQUE_AUTO } from "../../../ilustraciones/vehiculos/Auto";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { BIO, FOSIL } from "../colores";
import { TANQUE } from "../medidas";
import { T } from "../tiempos";

type GanchoProps = {
  readonly style?: React.CSSProperties;
};

const SUELO = 1430;
const AUTO = { x: 400, escala: 1.5 };
const SURTIDOR = { x: 890, escala: 1.3 };

// Narración: "Vos ya usás biocombustibles todos los días. La discusión es:
// ¿cuánto lugar les vamos a dar en el futuro?"
//
// Un auto llega a la estación y carga. La cámara entra al tanque, que resulta
// tener dos combustibles; la parte de biocombustible sube y baja como pregunta.
const GanchoInner: React.FC<GanchoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("gancho", fps);

  // El auto entra desde la derecha y frena.
  const llegada = tramo(frame, 0, 1.2 * fps, SUAVE);
  const autoX = mezclar(1700, AUTO.x, llegada);
  // Tapa del tanque en pantalla (el auto mira a la izquierda: está espejado).
  const tapa = {
    x: AUTO.x - TAPA_TANQUE_AUTO.x * AUTO.escala,
    y: SUELO + TAPA_TANQUE_AUTO.y * AUTO.escala,
  };

  // La manguera va del surtidor a la tapa.
  const conexion = tramo(frame, 1.05 * fps, 0.7 * fps, VAIVEN);
  const descanso = { x: -74, y: -150 };
  const destino = {
    x: (tapa.x - SURTIDOR.x) / SURTIDOR.escala,
    y: (tapa.y - SUELO) / SURTIDOR.escala,
  };
  const pico = {
    x: mezclar(descanso.x, destino.x, conexion),
    y: mezclar(descanso.y, destino.y, conexion),
  };
  const cargando = tramo(frame, 1.7 * fps, 0.3 * fps);

  // La cámara entra al tanque.
  const entrada = tramo(frame, m.discusion - 0.45 * fps, 0.8 * fps, VAIVEN);
  const adentro = tramo(frame, m.discusion - 0.05 * fps, 0.45 * fps);

  // Adentro del tanque: la parte bio se mueve, como preguntando cuánto.
  const nivelGeneral = tramo(frame, m.discusion, 0.7 * fps);
  const vaciado =
    1 - tramo(frame, durationInFrames - 0.45 * fps, 0.4 * fps, VAIVEN);
  const bio = interpolate(
    frame,
    [
      m.cuanto,
      m.cuanto + 0.6 * fps,
      m.cuanto + 1.2 * fps,
      m.futuro,
      m.futuro + 0.7 * fps,
    ],
    [10, 34, 18, 26, 30],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VAIVEN },
  );
  const total = 84 * nivelGeneral * vaciado;
  const capaBio = Math.min(bio, total) * vaciado;
  const medidas = medidasDepositoCien();
  const superficieBio = TANQUE.y - (capaBio / 100) * medidas.alto;

  return (
    <EscenaIlustrada style={style} entra="fundido" sale="ninguno">
      {/* Estación de servicio */}
      <AbsoluteFill style={{ opacity: 1 - adentro }}>
        <Camara
          x={mezclar(540, tapa.x, entrada)}
          y={mezclar(960, tapa.y, entrada)}
          zoom={mezclar(1, 7, entrada)}
        >
          <Lienzo>
            <Ciudad x={540} y={SUELO} ancho={1400} alto={760} opacidad={0.8} />
            <rect x={-200} y={SUELO} width={1500} height={700} fill="#141518" />
            <rect x={-200} y={SUELO} width={1500} height={6} fill="#2B2E34" />
            <path
              d={`M -200 ${SUELO + 150} L 1300 ${SUELO + 150}`}
              stroke="#F2B632"
              strokeOpacity={0.35}
              strokeWidth={8}
              strokeDasharray="90 60"
            />
            <EstacionServicio x={600} y={SUELO} color={BIO} escala={1.4} />
            <Surtidor
              x={SURTIDOR.x}
              y={SUELO}
              escala={SURTIDOR.escala}
              rotulo="NAFTA"
              color={BIO}
              lado="izquierda"
              pico={pico}
              flujo={cargando}
              litros={limitar((frame - 1.7 * fps) / fps, 0, 9) * 4.6}
            />
            <Auto
              x={autoX}
              y={SUELO}
              escala={AUTO.escala}
              espejo
              giro={giroPorAvance(autoX - AUTO.x, 34 * AUTO.escala)}
              luces={false}
            />
          </Lienzo>
        </Camara>
        <Lienzo>
          <Rotulo
            x={540}
            y={360}
            tamano={104}
            peso={800}
            aparece={tramo(frame, m.usas, 0.5 * fps) * (1 - entrada)}
          >
            Ya usás
          </Rotulo>
          <Rotulo
            x={540}
            y={470}
            tamano={88}
            peso={800}
            color={BIO}
            espaciado={-1}
            aparece={tramo(frame, m.bio, 0.5 * fps) * (1 - entrada)}
          >
            Biocombustibles
          </Rotulo>
          <Rotulo
            x={540}
            y={548}
            tamano={46}
            peso={600}
            color={COLOR.tintaSuave}
            aparece={tramo(frame, m.todos, 0.5 * fps) * (1 - entrada)}
          >
            Todos los días
          </Rotulo>
        </Lienzo>
      </AbsoluteFill>

      {/* Adentro del tanque */}
      <AbsoluteFill
        style={{ opacity: adentro, scale: String(mezclar(1.5, 1, adentro)) }}
      >
        <Lienzo>
          <Deposito
            x={TANQUE.x}
            y={TANQUE.y}
            ancho={medidas.ancho}
            alto={medidas.alto}
            radio={30}
            marcas
            capas={[
              { porcentaje: capaBio, color: BIO },
              { porcentaje: Math.max(0, total - capaBio), color: FOSIL },
            ]}
          />
          <Rotulo
            x={TANQUE.x}
            y={TANQUE.y - medidas.alto * 0.58}
            tamano={40}
            aparece={tramo(frame, m.discusion + 0.5 * fps, 0.4 * fps) * vaciado}
          >
            Combustible fósil
          </Rotulo>
          <Rotulo
            x={TANQUE.x}
            y={Math.min(TANQUE.y - 26, superficieBio + 58)}
            tamano={36}
            color={COLOR.fondo}
            recorrido={0}
            aparece={tramo(frame, m.cuanto - 0.2 * fps, 0.3 * fps) * vaciado}
          >
            Biocombustible
          </Rotulo>
          {/* Nivel en duda */}
          <g opacity={tramo(frame, m.cuanto, 0.3 * fps) * vaciado}>
            <path
              d={`M ${TANQUE.x - medidas.ancho / 2 - 50} ${superficieBio} L ${TANQUE.x + medidas.ancho / 2 + 50} ${superficieBio}`}
              stroke={COLOR.tinta}
              strokeWidth={4}
              strokeDasharray="14 12"
              strokeLinecap="round"
            />
            <circle
              cx={TANQUE.x + medidas.ancho / 2 + 96}
              cy={superficieBio}
              r={38}
              fill={BIO}
            />
            <Rotulo
              x={TANQUE.x + medidas.ancho / 2 + 96}
              y={superficieBio + 19}
              tamano={54}
              peso={800}
              color={COLOR.fondo}
            >
              ?
            </Rotulo>
          </g>
          <Rotulo
            x={540}
            y={330}
            tamano={68}
            peso={800}
            aparece={tramo(frame, m.cuanto - 0.25 * fps, 0.5 * fps) * vaciado}
          >
            {["¿Cuánto lugar", "tendrán en el futuro?"]}
          </Rotulo>
        </Lienzo>
      </AbsoluteFill>
    </EscenaIlustrada>
  );
};

export const Gancho = Interactive.withSchema({
  Component: GanchoInner,
  componentName: "<Gancho>",
  schema: {},
  wrapInSequence: true,
});
