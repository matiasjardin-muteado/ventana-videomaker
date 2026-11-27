import { evolvePath } from "@remotion/paths";
import type React from "react";
import {
  AbsoluteFill,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camara } from "../../../componentes/Camara";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Titular } from "../../../componentes/collage/Titular";
import {
  mezclar,
  rebote,
  SALIDA,
  SUAVE,
  tramo,
  VAIVEN,
} from "../../../diseno/animacion";
import {
  enDos,
  FONDO_OSCURO,
  PAPEL,
  TINTA,
  temblor,
} from "../../../diseno/collage";
import { BIO } from "../colores";
import {
  AUTO,
  RECIPIENTE,
  RECIPIENTE_APERTURA,
  SURTIDOR,
  TAPA_TANQUE,
} from "../medidas";
import { RECORTES } from "../recortes";
import { Cultivos } from "../Cultivos";
import { alturaDeLitros, Recipiente } from "../Recipiente";
import { T } from "../tiempos";

// Narración: "Vos ya usás biocombustibles todos los días. La discusión es:
// ¿cuánto lugar les vamos a dar en el futuro?"
//
// Un auto llega a un surtidor (estación YPF de fondo, como parte del lugar),
// se conecta la manguera y la cámara entra por la tapa del tanque: adentro,
// el combustible y los cultivos de los que sale una parte.
type EscenaProps = { readonly style?: React.CSSProperties };

const GanchoInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("gancho", fps);
  const p = enDos(frame);

  // El auto entra desde la izquierda y frena junto al surtidor.
  const llegada = tramo(p, 0, 24, SUAVE);
  const sacudon = temblor(frame, "auto", 1 - llegada, {
    desplazamiento: 3,
    giro: 0.5,
  });
  const autoX = mezclar(-240, AUTO.x, llegada) + sacudon.x;

  // La manguera va del surtidor a la tapa del tanque.
  const manguera = tramo(frame, 30, 14, VAIVEN);
  const recorridoManguera = `M 836 1268 C 910 1440, 770 1500, ${TAPA_TANQUE.x + 10} ${TAPA_TANQUE.y + 6}`;
  const trazo = evolvePath(manguera, recorridoManguera);

  // La cámara se acerca a la tapa y entra.
  const acerca = tramo(frame, m.discusion - 8, 30, VAIVEN);
  const zoom = mezclar(1, 3.4, acerca ** 1.3);
  const cx = mezclar(540, TAPA_TANQUE.x, acerca);
  const cy = mezclar(960, TAPA_TANQUE.y, acerca);
  const tapaEnPantalla = {
    x: 540 + (TAPA_TANQUE.x - cx) * zoom,
    y: 960 + (TAPA_TANQUE.y - cy) * zoom,
  };
  const abre = tramo(frame, m.discusion + 4, 24, SUAVE);
  const radio = abre * 1500;

  // El titular de arriba se va cuando la cámara arranca.
  const vaTitular = tramo(frame, m.discusion - 10, 8, SALIDA);

  // Adentro del tanque: cuánto biocombustible, todavía en duda.
  const duda = tramo(frame, m.cuanto, 20, SUAVE);
  // Al final se queda en 22 litros: así empieza la escena 2.
  const calma = 1 - tramo(frame, durationInFrames - 26, 22, VAIVEN);
  const bio = 22 + duda * calma * 10 * Math.sin((frame - m.cuanto) / 9);
  const latido = rebote(frame, fps, m.futuro);
  // La pregunta se va justo antes de que entre la hoja de la escena 2.
  const vaPregunta = 1 - tramo(frame, durationInFrames - 8, 7, SALIDA);

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="ninguno" sale="ninguno">
      <Camara x={cx} y={cy} zoom={zoom}>
        <FotoImpresa
          foto={RECORTES["estacion-marquesina"]}
          ancho={1400}
          alto={899}
          margen={0}
          rasgado={{ abajo: true, izquierda: true, derecha: true }}
          semilla="estacion"
          trama={0.1}
          altura={0.3}
          style={{
            left: -170,
            top: 228,
            rotate: "-1.5deg",
            scale: String(mezclar(1.04, 1, tramo(p, 0, 10))),
          }}
        />
        {/* Sombra del auto y del surtidor sobre el piso */}
        <div
          style={{
            position: "absolute",
            left: autoX - 480,
            top: AUTO.base - 26,
            width: 960,
            height: 52,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.55), transparent 70%)",
          }}
        />
        <Recorte
          foto={RECORTES.surtidor}
          ancho={SURTIDOR.ancho}
          x={SURTIDOR.x}
          y={SURTIDOR.base}
          ancla="base"
          altura={0.2}
        />
        <Recorte
          foto={RECORTES.auto}
          ancho={AUTO.ancho}
          x={autoX}
          y={AUTO.base + sacudon.y}
          ancla="base"
          giro={sacudon.giro}
          altura={0.25}
        />
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
        >
          <path
            d={recorridoManguera}
            fill="none"
            stroke={TINTA.negra}
            strokeWidth={16}
            strokeLinecap="round"
            strokeDasharray={trazo.strokeDasharray}
            strokeDashoffset={trazo.strokeDashoffset}
          />
          <path
            d={recorridoManguera}
            fill="none"
            stroke="#5a5651"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={trazo.strokeDasharray}
            strokeDashoffset={trazo.strokeDashoffset}
            transform="translate(-3 -4)"
          />
          {/* Pico de carga en la tapa */}
          <g
            opacity={manguera >= 1 ? 1 : 0}
            transform={`translate(${TAPA_TANQUE.x} ${TAPA_TANQUE.y}) rotate(-28)`}
          >
            <rect
              x={-8}
              y={-16}
              width={72}
              height={30}
              rx={8}
              fill={TINTA.negra}
            />
            <rect x={-30} y={-7} width={30} height={13} rx={4} fill="#8d8a85" />
          </g>
        </svg>
      </Camara>

      <div
        style={{
          opacity: 1 - vaTitular,
          translate: `0px ${-vaTitular * 60}px`,
        }}
      >
        <Titular
          x={70}
          y={250}
          tamano={80}
          renglones={[
            "Ya usás",
            { texto: "biocombustibles", resaltado: true },
            { texto: "todos los días", tamano: 54 },
          ]}
          aparece={[
            tramo(p, m.usas, 10),
            tramo(p, m.bio, 10),
            tramo(p, m.todos, 10),
          ]}
          resaltado={tramo(frame, m.bio + 8, 12, VAIVEN)}
          colorResaltado={BIO}
          semilla="gancho"
        />
      </div>

      {/* Interior del tanque, que se abre como un agujero en el papel */}
      {radio > 0 ? (
        <>
          <AbsoluteFill
            style={{
              clipPath: `circle(${radio.toFixed(1)}px at ${tapaEnPantalla.x.toFixed(1)}px ${tapaEnPantalla.y.toFixed(1)}px)`,
              backgroundColor: FONDO_OSCURO,
            }}
          >
            <Recipiente
              ancho={RECIPIENTE.ancho}
              alto={RECIPIENTE.alto}
              nivel={100}
              capas={[{ litros: bio }]}
              escala={0}
              ola={3}
              frame={frame}
              style={{
                left: RECIPIENTE_APERTURA.x,
                top: RECIPIENTE_APERTURA.y,
                scale: String(RECIPIENTE_APERTURA.escala),
                transformOrigin: "0 0",
              }}
            >
              <Cultivos
                ancho={RECIPIENTE.ancho}
                alto={RECIPIENTE.alto}
                frame={frame}
                aparece={tramo(p, m.discusion + 14, 16, SUAVE)}
              />
            </Recipiente>
            <div style={{ opacity: vaPregunta }}>
              <Etiqueta
                x={RECIPIENTE_APERTURA.x - 26}
                y={
                  RECIPIENTE_APERTURA.y +
                  alturaDeLitros(RECIPIENTE.alto, bio) *
                    RECIPIENTE_APERTURA.escala
                }
                tipo="titulo"
                tamano={60}
                ancla="derecha"
                aparece={tramo(p, m.cuanto + 6, 10)}
                giro={-3}
                semilla="duda"
              >
                ?
              </Etiqueta>
              <Titular
                x={70}
                y={520}
                tamano={70}
                renglones={[
                  "¿Cuánto",
                  "lugar",
                  "les vamos",
                  "a dar en",
                  { texto: "el futuro?", resaltado: true },
                ]}
                aparece={[0, 3, 6, 9, 12].map((d) =>
                  tramo(p, m.cuanto + d, 10),
                )}
                resaltado={
                  tramo(frame, m.futuro - 4, 12, VAIVEN) *
                  (0.92 + 0.08 * latido)
                }
                colorResaltado={BIO}
                semilla="pregunta"
              />
            </div>
          </AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: tapaEnPantalla.x - radio,
              top: tapaEnPantalla.y - radio,
              width: radio * 2,
              height: radio * 2,
              borderRadius: "50%",
              border: `${(14 * (1 - abre)).toFixed(1)}px solid ${PAPEL.claro}`,
              opacity: 1 - abre,
            }}
          />
        </>
      ) : null}
    </EscenaCollage>
  );
};

export const Gancho = Interactive.withSchema({
  Component: GanchoInner,
  componentName: "<Gancho>",
  schema: {},
  wrapInSequence: true,
});
