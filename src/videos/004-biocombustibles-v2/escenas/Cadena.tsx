import { evolvePath } from "@remotion/paths";
import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Camara } from "../../../componentes/Camara";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { mezclar, rebote, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { BIO } from "../colores";
import { RECORTES } from "../recortes";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

/** Cada etapa ocupa una pantalla de ancho; la cámara las recorre de izquierda a derecha. */
const PANTALLA = 1180;
const X = (etapa: number, x: number) => etapa * PANTALLA + x;

/** Altura de la manguera que une las etapas. */
const LINEA_Y = 1318;

/** Auto de la última etapa y su tapa de tanque. */
const AUTO_FINAL = { x: X(4, 560), base: 1268, ancho: 760 } as const;
const TAPA_FINAL = { x: AUTO_FINAL.x - 380 + 0.8 * 760, y: 1268 - 314 + 0.38 * 314 } as const;

const RECORRIDO = [
  `M ${X(1, 120)} ${LINEA_Y}`,
  `C ${X(1, 500)} ${LINEA_Y + 30}, ${X(1, 800)} ${LINEA_Y - 30}, ${X(2, 60)} ${LINEA_Y}`,
  `S ${X(2, 700)} ${LINEA_Y + 20}, ${X(3, 60)} ${LINEA_Y}`,
  `S ${X(3, 700)} ${LINEA_Y - 20}, ${X(4, 60)} ${LINEA_Y}`,
  `C ${X(4, 380)} ${LINEA_Y + 40}, ${TAPA_FINAL.x + 80} ${LINEA_Y - 40}, ${TAPA_FINAL.x} ${TAPA_FINAL.y}`,
].join(" ");

/** Caja de cada etapa: número, nombre y qué pasa ahí. */
const Etapa: React.FC<{
  readonly etapa: number;
  readonly nombre: string;
  readonly que: readonly string[];
  readonly aparece: number;
}> = ({ etapa, nombre, que, aparece }) => {
  if (aparece <= 0) {
    return null;
  }
  return (
    <Papel
      ancho={760}
      alto={168}
      color={PAPEL.blanco}
      semilla={`etapa-${etapa}`}
      rasgado={{ derecha: true, izquierda: true }}
      altura={0.2}
      style={{
        left: X(etapa, 80),
        top: 1350 + (1 - aparece) * 40,
        opacity: Math.min(1, aparece * 1.6),
        rotate: `${etapa % 2 === 0 ? -1 : 1}deg`,
      }}
    >
      <Etiqueta x={30} y={46} tipo="rotuladora" tamano={30} ancla="izquierda" semilla={`n-${etapa}`}>
        {`${etapa} · ${nombre}`}
      </Etiqueta>
      <Texto x={34} y={86} tamano={34} peso={700} interlinea={1.12}>
        {que}
      </Texto>
    </Papel>
  );
};

// Narración: "Es decir, el combustible que mueve a la Argentina ya no sale
// sólo del subsuelo. Una parte nace en nuestros campos, se transforma en
// nuestras industrias y llega al tanque de tu auto todos los días."
//
// Recorrido de cámara por la cadena: el pozo y el subsuelo (lo fósil), y
// después la parte bio, unida por una manguera que se va dibujando: campo,
// transporte, industria (Ingenio San Isidro, Salta) y surtidor.
const CadenaInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("cadena", fps);
  const p = enDos(frame);

  // Paradas de la cámara: [frame en que llega, etapa].
  // [frame en que arranca, frame en que llega, etapa]. Del campo a la
  // industria la cámara no para: pasa por el transporte sin frenar.
  const paradas: readonly [number, number, number][] = [
    [m.parte - 6, m.parte + 14, 1],
    [m.campos + 2, m.transforma + 16, 3],
    [m.llega - 2, m.llega + 18, 4],
  ];
  let camX = 540;
  for (const [desde, llega, etapa] of paradas) {
    camX = mezclar(camX, X(etapa, 540), tramo(frame, desde, llega - desde, VAIVEN));
  }
  const zoom = 1;
  const camY = 960;
  const latidoTapa = rebote(frame, fps, m.todos);

  // La manguera se dibuja hasta el borde derecho de lo que se ve.
  const largoVisible = tramo(camX, X(0, 540), X(4, 540) - X(0, 540), (t) => t);
  const manguera = evolvePath(Math.min(1, largoVisible * 0.92 + tramo(frame, m.tanque, 24) * 0.08), RECORRIDO);

  // Etapa 0: el pozo.
  const balancin = Math.sin(frame / 9) * 4;
  const petroleo = rebote(frame, fps, m.subsuelo);

  // Etapa 1: los cultivos crecen.
  const crece = tramo(p, m.parte + 6, 26, SUAVE);
  const cosecha = tramo(frame, m.parte, 120, (t) => t);

  // Etapa 2: el camión.
  const camion = tramo(p, m.transforma - 24, 22, SUAVE);
  const motor = temblor(frame, "camion-cadena", 0.4, { desplazamiento: 1.5, giro: 0.2 });

  // Etapa 4: el auto.
  const auto = tramo(p, m.llega + 2, 20, SUAVE);

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="abajo" sale="fundido">
      <Camara x={camX} y={camY} zoom={zoom}>
        {/* ── Etapa 0: el subsuelo ─────────────────────────────── */}
        <Papel
          ancho={1240}
          alto={240}
          color={PAPEL.kraft}
          semilla="tierra"
          rasgado={{ arriba: true }}
          profundidad={14}
          style={{ left: -80, top: 1060 }}
        />
        <Papel
          ancho={1240}
          alto={420}
          color="#3B2E22"
          semilla="roca"
          rasgado={{ arriba: true }}
          profundidad={16}
          style={{ left: -80, top: 1250 }}
        />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <line x1={540} x2={540} y1={1070} y2={1380} stroke={TINTA.negra} strokeWidth={10} />
          <path
            d="M 300 1420 C 330 1340, 520 1320, 700 1360 C 820 1390, 820 1480, 660 1500 C 470 1525, 280 1500, 300 1420 Z"
            fill="#0C0B0A"
            stroke="#000"
            strokeWidth={4}
            transform={`translate(540 1420) scale(${0.92 + 0.08 * petroleo}) translate(-540 -1420)`}
          />
        </svg>
        <Etiqueta x={720} y={1440} tipo="papel" tamano={30} aparece={tramo(p, m.subsuelo - 4, 8)} semilla="petroleo">
          Subsuelo · petróleo
        </Etiqueta>
        <Recorte
          foto={RECORTES.pozo}
          ancho={600}
          x={540}
          y={1092}
          ancla="base"
          giro={balancin * 0.15}
          altura={0.2}
        />
        <Titular
          x={70}
          y={250}
          tamano={66}
          renglones={["El combustible que", "mueve a la Argentina"]}
          aparece={[tramo(p, m.combustible, 10), tramo(p, m.argentina, 10)]}
          semilla="cadena-0"
        />
        <Titular
          x={70}
          y={1112}
          tamano={60}
          renglones={[{ texto: "ya no sale sólo", resaltado: true }, "del subsuelo"]}
          aparece={[tramo(p, m.yaNo, 10), tramo(p, m.subsuelo - 6, 10)]}
          resaltado={tramo(frame, m.yaNo + 6, 12, VAIVEN)}
          colorResaltado={BIO}
          semilla="cadena-0b"
        />

        {/* ── Etapa 1: el campo ─────────────────────────────────── */}
        <Titular
          x={X(1, 70)}
          y={250}
          tamano={66}
          renglones={["Una parte nace", { texto: "en nuestros campos", resaltado: true }]}
          aparece={[tramo(p, m.parte, 10), tramo(p, m.campos - 24, 10)]}
          resaltado={tramo(frame, m.campos, 12, VAIVEN)}
          colorResaltado={BIO}
          semilla="cadena-1"
        />
        <FotoImpresa
          foto={RECORTES["soja-campo"]}
          ancho={1180}
          alto={520}
          margen={0}
          semilla="campo"
          rasgado={{ arriba: true, abajo: true }}
          trama={0.12}
          altura={0.3}
          style={{ left: X(1, -50), top: 640, rotate: "1deg" }}
        />
        <Recorte
          foto={RECORTES.cosechadora}
          ancho={720}
          x={X(1, 470 + cosecha * 120)}
          y={1060}
          ancla="base"
          altura={0.25}
        />
        <Recorte
          foto={RECORTES["cana-planta"]}
          ancho={210}
          x={X(1, 150)}
          y={1300}
          ancla="base"
          escala={1}
          altura={0.3}
          style={{ scale: `1 ${crece}`, transformOrigin: "50% 100%" }}
        />
        <Recorte
          foto={RECORTES["maiz-planta"]}
          ancho={300}
          x={X(1, 920)}
          y={1300}
          ancla="base"
          altura={0.3}
          style={{ scale: `1 ${crece}`, transformOrigin: "50% 100%" }}
        />
        <Etapa etapa={1} nombre="Campo" que={["Se cultivan caña de azúcar,", "maíz y soja"]} aparece={tramo(p, m.parte + 14, 10)} />

        {/* ── Etapa 2: el transporte ───────────────────────────── */}
        <Papel
          ancho={1300}
          alto={150}
          color="#2E2C2A"
          semilla="ruta"
          rasgado={{ arriba: true, abajo: true }}
          style={{ left: X(2, -110), top: 1110 }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 70,
              height: 8,
              backgroundImage: `repeating-linear-gradient(90deg, ${PAPEL.claro} 0 60px, transparent 60px 110px)`,
            }}
          />
        </Papel>
        <Recorte
          foto={RECORTES.camion}
          ancho={640}
          x={X(2, mezclar(820, 540, camion)) + motor.x}
          y={1210 + motor.y}
          ancla="base"
          giro={motor.giro}
          altura={0.3}
        />
        <Etapa etapa={2} nombre="Transporte" que={["La cosecha viaja", "a las plantas"]} aparece={tramo(p, m.transforma - 14, 10)} />

        {/* ── Etapa 3: la industria ────────────────────────────── */}
        <Titular
          x={X(3, 70)}
          y={250}
          tamano={66}
          renglones={["Se transforma en", { texto: "nuestras industrias", resaltado: true }]}
          aparece={[tramo(p, m.transforma, 10), tramo(p, m.industrias - 8, 10)]}
          resaltado={tramo(frame, m.industrias, 12, VAIVEN)}
          colorResaltado={BIO}
          semilla="cadena-3"
        />
        <FotoImpresa
          foto={RECORTES["ingenio-san-isidro"]}
          ancho={800}
          alto={430}
          margen={16}
          semilla="san-isidro"
          trama={0.16}
          altura={0.35}
          pie="Ingenio San Isidro (Campo Santo, Salta) · foto de archivo"
          style={{ left: X(3, 50), top: 470, rotate: "-2deg" }}
        />
        <Recorte
          foto={RECORTES["planta-biodiesel"]}
          ancho={540}
          x={X(3, 740)}
          y={1290}
          ancla="base"
          giro={1.5}
          altura={0.35}
        />
        <Etiqueta x={X(3, 290)} y={1110} tamano={24} giro={-2} semilla="e-planta" aparece={tramo(p, m.industrias, 8)}>
          Planta de biodiésel →
        </Etiqueta>
        <Etapa
          etapa={3}
          nombre="Industria"
          que={["Se transforma en", "bioetanol y biodiésel"]}
          aparece={tramo(p, m.industrias - 6, 10)}
        />

        {/* ── Etapa 4: el surtidor y el auto ───────────────────── */}
        <Titular
          x={X(4, 70)}
          y={250}
          tamano={66}
          renglones={["Y llega al tanque", "de tu auto", { texto: "todos los días", resaltado: true }]}
          aparece={[tramo(p, m.llega, 10), tramo(p, m.auto - 6, 10), tramo(p, m.todos, 10)]}
          resaltado={tramo(frame, m.todos + 6, 12, VAIVEN)}
          colorResaltado={BIO}
          semilla="cadena-4"
        />
        <FotoImpresa
          foto={RECORTES["estacion-caballito"]}
          ancho={1000}
          alto={417}
          margen={0}
          semilla="caballito"
          rasgado={{ abajo: true, izquierda: true, derecha: true }}
          trama={0.12}
          altura={0.3}
          style={{ left: X(4, 40), top: 560, rotate: "-1deg" }}
        />
        <Recorte
          foto={RECORTES.auto}
          ancho={AUTO_FINAL.ancho}
          x={mezclar(X(4, 1500), AUTO_FINAL.x, auto)}
          y={AUTO_FINAL.base}
          ancla="base"
          altura={0.3}
        />
        <Etapa
          etapa={4}
          nombre="Surtidor"
          que={["Llega mezclado con", "la nafta y el gasoil"]}
          aparece={tramo(p, m.llega + 6, 10)}
        />

        {/* La tapa del tanque late cuando llega la manguera */}
        <div
          style={{
            position: "absolute",
            left: TAPA_FINAL.x - 46,
            top: TAPA_FINAL.y - 46,
            width: 92,
            height: 92,
            borderRadius: "50%",
            border: `8px solid ${BIO}`,
            scale: String(0.6 + 0.6 * latidoTapa),
            opacity: latidoTapa > 0.02 ? Math.max(0, 1.3 - latidoTapa) : 0,
          }}
        />

        {/* La manguera bio que une el campo con el tanque */}
        <svg width={5 * PANTALLA} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path
            d={RECORRIDO}
            fill="none"
            stroke={TINTA.negra}
            strokeWidth={26}
            strokeLinecap="round"
            strokeDasharray={manguera.strokeDasharray}
            strokeDashoffset={manguera.strokeDashoffset}
          />
          <path
            d={RECORRIDO}
            fill="none"
            stroke={BIO}
            strokeWidth={16}
            strokeLinecap="round"
            strokeDasharray={manguera.strokeDasharray}
            strokeDashoffset={manguera.strokeDashoffset}
          />
        </svg>
      </Camara>
    </EscenaCollage>
  );
};

export const Cadena = Interactive.withSchema({
  Component: CadenaInner,
  componentName: "<Cadena>",
  schema: {},
  wrapInSequence: true,
});
