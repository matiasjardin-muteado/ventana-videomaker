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
import { SUAVE, VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Ciguena } from "../../../ilustraciones/energia/Ciguena";
import { PlantaIndustrial } from "../../../ilustraciones/energia/PlantaIndustrial";
import { Surtidor } from "../../../ilustraciones/energia/Surtidor";
import { EstacionServicio } from "../../../ilustraciones/lugares/EstacionServicio";
import { Auto, TAPA_TANQUE_AUTO } from "../../../ilustraciones/vehiculos/Auto";
import {
  Camion,
  CamionCisterna,
} from "../../../ilustraciones/vehiculos/Camiones";
import { Cosechadora } from "../../../ilustraciones/vehiculos/Cosechadora";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { BIO, FOSIL, MAIZ } from "../colores";
import { T } from "../tiempos";

type CadenaProps = {
  readonly style?: React.CSSProperties;
};

const SUELO = 1320;
// Centro de cada sector del panorama.
const SECTOR = { subsuelo: 540, campo: 2000, planta: 3640, estacion: 5200 };
const ETAPAS = ["Campo", "Transporte", "Industria", "Surtidor"];

// Narración: "Es decir, el combustible que mueve a la Argentina ya no sale
// sólo del subsuelo. Una parte nace en nuestros campos, se transforma en
// nuestras industrias y llega al tanque de tu auto todos los días."
//
// Un panorama ancho que la cámara recorre: pozo petrolero, campo, planta
// industrial y estación de servicio, unidos por los camiones que van de uno
// a otro.
const CadenaInner: React.FC<CadenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("cadena", fps);

  const aCampo = m.parte - 0.2 * fps;
  const aPlanta = m.transforma - 0.35 * fps;
  const aEstacion = m.llega - 0.3 * fps;
  const viaje = 1.2 * fps;

  const camara =
    mezclar(
      SECTOR.subsuelo,
      SECTOR.campo,
      tramo(frame, aCampo, viaje, VAIVEN),
    ) +
    (SECTOR.planta - SECTOR.campo) * tramo(frame, aPlanta, viaje, VAIVEN) +
    (SECTOR.estacion - SECTOR.planta) * tramo(frame, aEstacion, viaje, VAIVEN);

  // Campo
  const crecimiento = tramo(frame, aCampo + 0.3 * fps, 1.4 * fps);
  const cosechadoraX = mezclar(
    1500,
    2140,
    tramo(frame, aCampo + 0.7 * fps, 2.6 * fps, VAIVEN),
  );
  // Camión con granos: del campo a la planta.
  const camionX = mezclar(
    2620,
    3130,
    tramo(frame, aPlanta - 0.2 * fps, 1.6 * fps, VAIVEN),
  );
  // Camión cisterna: de la planta a la estación.
  const cisterna = mezclar(
    4190,
    4790,
    tramo(frame, aEstacion - 0.2 * fps, 1.6 * fps, VAIVEN),
  );
  // Estación
  const autoEstacion = { x: 5210, escala: 1.6 };
  const surtidor = { x: 5650, escala: 1.5 };
  const tapa = {
    x: autoEstacion.x - TAPA_TANQUE_AUTO.x * autoEstacion.escala,
    y: SUELO + 34 + TAPA_TANQUE_AUTO.y * autoEstacion.escala,
  };
  const conexion = tramo(frame, m.auto - 0.6 * fps, 0.6 * fps, VAIVEN);
  const pico = {
    x: mezclar(-74, (tapa.x - surtidor.x) / surtidor.escala, conexion),
    y: mezclar(-150, (tapa.y - SUELO) / surtidor.escala, conexion),
  };

  // Etapa encendida en la guía de abajo.
  const etapa =
    tramo(frame, aCampo + viaje * 0.6, 0.3 * fps) +
    tramo(frame, aPlanta, 0.3 * fps) +
    tramo(frame, aPlanta + viaje * 0.7, 0.3 * fps) +
    tramo(frame, aEstacion + viaje * 0.7, 0.3 * fps);

  const titulo = (inicio: number, fin: number) =>
    tramo(frame, inicio, 0.45 * fps) * (1 - tramo(frame, fin, 0.3 * fps));

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="abajo">
      <Lienzo>
        {/* Sierras de fondo, que se mueven más lento que el primer plano */}
        <g transform={`translate(${-camara * 0.35} 0)`} opacity={0.9}>
          <path
            d={`M -200 ${SUELO} L -200 ${SUELO - 200} Q 100 ${SUELO - 400} 380 ${SUELO - 230} T 900 ${SUELO - 280} T 1500 ${SUELO - 170} T 2100 ${SUELO - 330} T 2700 ${SUELO - 200} T 3300 ${SUELO - 260} L 3300 ${SUELO} Z`}
            fill="#15171B"
          />
          <path
            d={`M -200 ${SUELO} L -200 ${SUELO - 100} Q 200 ${SUELO - 220} 560 ${SUELO - 120} T 1300 ${SUELO - 160} T 2000 ${SUELO - 90} T 2700 ${SUELO - 150} T 3300 ${SUELO - 100} L 3300 ${SUELO} Z`}
            fill="#1B1E23"
          />
        </g>

        <g transform={`translate(${540 - camara} 0)`}>
          {/* Suelo y ruta a lo largo de todo el recorrido */}
          <rect x={-600} y={SUELO} width={7200} height={760} fill="#17181B" />
          <rect x={-600} y={SUELO} width={7200} height={7} fill="#2F3238" />
          <path
            d={`M 1300 ${SUELO + 96} L 6600 ${SUELO + 96}`}
            stroke="#F2B632"
            strokeOpacity={0.3}
            strokeWidth={8}
            strokeDasharray="90 60"
          />

          {/* 1. Subsuelo: capas de tierra, yacimiento y pozo */}
          <g>
            <rect
              x={-600}
              y={SUELO + 7}
              width={1900}
              height={110}
              fill="#3B2D20"
            />
            <rect
              x={-600}
              y={SUELO + 117}
              width={1900}
              height={110}
              fill="#30261C"
            />
            <rect
              x={-600}
              y={SUELO + 227}
              width={1900}
              height={373}
              fill="#262019"
            />
            <path
              d={`M -600 ${SUELO + 117} Q 0 ${SUELO + 92} 540 ${SUELO + 124} T 1300 ${SUELO + 110}`}
              stroke="#4B3A2A"
              strokeWidth={6}
              fill="none"
            />
            <path
              d={`M -600 ${SUELO + 227} Q 200 ${SUELO + 256} 700 ${SUELO + 220} T 1300 ${SUELO + 232}`}
              stroke="#3A2E22"
              strokeWidth={6}
              fill="none"
            />
            <path
              d={`M 330 ${SUELO + 290} Q 440 ${SUELO + 212} 640 ${SUELO + 232} Q 860 ${SUELO + 204} 990 ${SUELO + 272} Q 1070 ${SUELO + 336} 950 ${SUELO + 372} Q 690 ${SUELO + 420} 450 ${SUELO + 380} Q 270 ${SUELO + 352} 330 ${SUELO + 290} Z`}
              fill="#050505"
            />
            <path
              d={`M 430 ${SUELO + 276} Q 540 ${SUELO + 244} 670 ${SUELO + 254}`}
              stroke="#3A3A3A"
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 817 ${SUELO} L 817 ${SUELO + 260}`}
              stroke={FOSIL}
              strokeWidth={12}
            />
            <path
              d={`M 817 ${SUELO + 260} L 817 ${SUELO}`}
              stroke="#0A0A0A"
              strokeWidth={6}
              strokeDasharray="18 20"
              strokeDashoffset={frame * 2.6}
            />
            <Rotulo
              x={620}
              y={SUELO + 330}
              tamano={40}
              color={COLOR.tintaSuave}
              aparece={tramo(frame, m.yaNo + 0.5 * fps, 0.4 * fps)}
            >
              Petróleo
            </Rotulo>
            <Ciguena
              x={1010}
              y={SUELO}
              escala={1.1}
              opacidad={0.7}
              velocidad={0.8}
            />
            <Ciguena x={500} y={SUELO} escala={2.3} />
          </g>

          {/* 2. Campo */}
          <Campo
            x={1740}
            y={SUELO + 6}
            cultivo="soja"
            ancho={640}
            tamano={1.5}
            crecimiento={crecimiento}
          />
          <Campo
            x={2310}
            y={SUELO + 6}
            cultivo="maiz"
            ancho={460}
            tamano={1.35}
            crecimiento={crecimiento}
          />
          <Cosechadora
            x={cosechadoraX}
            y={SUELO + 30}
            escala={1.15}
            giro={giroPorAvance(cosechadoraX, 58 * 1.15)}
            molinete={frame * 8}
            opacidad={tramo(frame, aCampo + 0.6 * fps, 0.3 * fps)}
          />

          {/* 3. Planta industrial */}
          <PlantaIndustrial
            x={SECTOR.planta + 30}
            y={SUELO}
            escala={1.3}
            color={BIO}
            actividad={tramo(frame, aPlanta + 0.5 * fps, 0.8 * fps)}
            nivel={mezclar(
              0.3,
              0.85,
              tramo(frame, aPlanta + 0.6 * fps, 2 * fps),
            )}
          />
          <Camion
            x={camionX}
            y={SUELO + 44}
            escala={1.08}
            carga={MAIZ}
            giro={giroPorAvance(camionX, 32 * 1.08)}
            luces={false}
          />

          {/* 4. Estación de servicio */}
          <EstacionServicio
            x={SECTOR.estacion + 90}
            y={SUELO}
            escala={1.5}
            color={BIO}
            ancho={860}
          />
          <CamionCisterna
            x={cisterna}
            y={SUELO + 10}
            escala={1.05}
            color={BIO}
            giro={giroPorAvance(cisterna, 32 * 1.05)}
            luces={false}
            opacidad={tramo(frame, aPlanta + 0.9 * fps, 0.4 * fps)}
          />
          <Surtidor
            x={surtidor.x}
            y={SUELO}
            escala={surtidor.escala}
            rotulo="NAFTA"
            color={BIO}
            lado="izquierda"
            pico={pico}
            flujo={tramo(frame, m.auto, 0.3 * fps)}
            litros={Math.max(0, (frame - m.auto) / fps) * 9}
          />
          <Auto
            x={autoEstacion.x}
            y={SUELO + 34}
            escala={autoEstacion.escala}
            espejo
            luces={false}
          />
        </g>

        {/* Textos fijos en pantalla */}
        <Rotulo
          x={540}
          y={300}
          tamano={48}
          peso={600}
          color={COLOR.tintaSuave}
          aparece={titulo(m.combustible, aCampo)}
        >
          {["El combustible que", "mueve a la Argentina"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={500}
          tamano={84}
          peso={800}
          aparece={titulo(m.yaNo, aCampo)}
        >
          {["Ya no sale sólo", "del subsuelo"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={360}
          tamano={78}
          peso={800}
          aparece={titulo(aCampo + 0.6 * fps, aPlanta)}
        >
          {["Nace en", "nuestros campos"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={360}
          tamano={78}
          peso={800}
          aparece={titulo(aPlanta + 0.4 * fps, aEstacion)}
        >
          {["Se transforma en", "nuestras industrias"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={360}
          tamano={78}
          peso={800}
          aparece={titulo(aEstacion + 0.4 * fps, 9999)}
        >
          {["Llega al tanque", "de tu auto"]}
        </Rotulo>

        {/* Guía de etapas */}
        <g opacity={tramo(frame, aCampo + 0.3 * fps, 0.5 * fps)}>
          <rect
            x={60}
            y={1470}
            width={960}
            height={190}
            rx={34}
            fill={COLOR.fondo}
            opacity={0.82}
          />
          <path
            d="M 170 1530 L 910 1530"
            stroke={COLOR.linea}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d={`M 170 1530 L ${170 + 740 * interpolate(etapa, [1, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} 1530`}
            stroke={BIO}
            strokeWidth={8}
            strokeLinecap="round"
          />
          {ETAPAS.map((nombre, i) => {
            const encendida = tramo(etapa, i + 0.5, 0.5, SUAVE);
            return (
              <g key={nombre}>
                <circle
                  cx={170 + i * 246.7}
                  cy={1530}
                  r={mezclar(16, 24, encendida)}
                  fill={encendida > 0.5 ? BIO : COLOR.neutro}
                />
                <circle
                  cx={170 + i * 246.7}
                  cy={1530}
                  r={8}
                  fill={COLOR.fondo}
                  opacity={encendida}
                />
                <Rotulo
                  x={170 + i * 246.7}
                  y={1610}
                  tamano={32}
                  color={encendida > 0.5 ? COLOR.tinta : COLOR.tintaSuave}
                  opacidad={mezclar(0.55, 1, encendida)}
                >
                  {nombre}
                </Rotulo>
              </g>
            );
          })}
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Cadena = Interactive.withSchema({
  Component: CadenaInner,
  componentName: "<Cadena>",
  schema: {},
  wrapInSequence: true,
});
