import type React from "react";
import { Interactive, random, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { limitar, mezclar, rebote, SALIDA, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { MapaArgentina } from "../../../ilustraciones/lugares/MapaArgentina";
import { BIO, FOSIL } from "../colores";
import { Cultivos } from "../Cultivos";
import { RECIPIENTE } from "../medidas";
import { RECORTES } from "../recortes";
import { Recipiente } from "../Recipiente";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const DOC = { x: 110, y: 450, ancho: 860, alto: 640 } as const;

/** Borde del rasgón, de arriba abajo, en el medio de la hoja. */
const RASGON = new Array(14).fill(null).map((_, i) => ({
  x: DOC.ancho / 2 + (random(`rasgon-${i}`) - 0.5) * 60,
  y: (DOC.alto * i) / 13,
}));
const mitad = (lado: "izquierda" | "derecha") => {
  const borde = RASGON.map((q) => `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`);
  return lado === "izquierda"
    ? `polygon(0px 0px, ${borde.join(", ")}, 0px ${DOC.alto}px)`
    : `polygon(${DOC.ancho}px 0px, ${borde.join(", ")}, ${DOC.ancho}px ${DOC.alto}px)`;
};

const Renglon: React.FC<{ readonly y: number; readonly que: string; readonly valor: string }> = ({ y, que, valor }) => (
  <>
    <Texto x={40} y={y} tamano={30} mono>
      {que}
    </Texto>
    <Texto x={820} y={y} tamano={30} mono alinear="right">
      {valor}
    </Texto>
    <div style={{ position: "absolute", left: 40, right: 40, top: y + 44, borderBottom: `2px dotted ${TINTA.gris}` }} />
  </>
);

/** El documento técnico: los datos del proyecto, como una ficha. */
const Documento: React.FC = () => (
  <Papel ancho={DOC.ancho} alto={DOC.alto} color={PAPEL.blanco} semilla="doc" rasgado={{}} altura={null}>
    <Texto x={40} y={36} tamano={26} mono color={TINTA.suave}>
      Proyecto de ley · biocombustibles
    </Texto>
    <div style={{ position: "absolute", left: 40, top: 82, width: 780, height: 4, backgroundColor: TINTA.negra }} />
    <Renglon y={120} que="Bioetanol en naftas" valor="12% → 15%" />
    <Renglon y={190} que="Biodiésel en gasoil" valor="7,5% → 10%" />
    <Renglon y={260} que="Senado" valor="media sanción" />
    <Renglon y={330} que="Diputados" valor="pendiente" />
    {new Array(5).fill(null).map((_, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 40,
          top: 420 + i * 38,
          width: 780 * (0.55 + random(`linea-${i}`) * 0.45),
          height: 14,
          borderRadius: 7,
          backgroundColor: PAPEL.gris,
        }}
      />
    ))}
  </Papel>
);

/** Franja de una de las tres preguntas. */
const Pregunta: React.FC<{
  readonly y: number;
  readonly alto: number;
  readonly aparece: number;
  readonly frame: number;
  readonly semilla: string;
  readonly renglones: readonly string[];
  readonly children?: React.ReactNode;
}> = ({ y, alto, aparece, frame, semilla, renglones, children }) => {
  if (aparece <= 0) {
    return null;
  }
  const sacudon = temblor(frame, semilla, 1 - aparece, { desplazamiento: 4, giro: 1 });
  return (
    <Papel
      ancho={980}
      alto={alto}
      color={PAPEL.blanco}
      semilla={semilla}
      rasgado={{ izquierda: true, derecha: true }}
      altura={0.3 + (1 - aparece) * 0.4}
      style={{
        left: 50 + sacudon.x + (1 - aparece) * 80,
        top: y + sacudon.y,
        opacity: limitar(aparece * 2),
        rotate: `${sacudon.giro + (semilla === "que" ? 0.8 : -0.8)}deg`,
      }}
    >
      <Titular x={34} y={alto / 2 - renglones.length * 36} tamano={56} papel={null} renglones={renglones} semilla={`${semilla}-t`} />
      {children}
    </Papel>
  );
};

// Narración: "Lo que parece una discusión técnica también define dónde se
// genera trabajo, qué producimos y cuánta energía podemos hacer acá."
//
// La ficha técnica del proyecto se rasga en dos y deja ver las tres
// preguntas. En la última vuelve el tanque con cultivos de la apertura.
const DefineInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("define", fps);
  const p = enDos(frame);

  const doc = tramo(p, 4, 12, SUAVE);
  const rasga = tramo(p, m.tambien - 4, 22, SALIDA);
  const donde = tramo(p, m.donde - 22, 12, SUAVE);
  const que = tramo(p, m.que - 6, 12, SUAVE);
  const cuanta = tramo(p, m.cuanta - 6, 12, SUAVE);
  const aca = rebote(frame, fps, m.aca);

  return (
    <EscenaCollage style={style} fondo="papel" fondoEntra="abajo" entra="abajo" sale="fundido" fondoSale="abajo">
      <Titular
        x={70}
        y={236}
        tamano={64}
        renglones={["Lo que parece una", { texto: "discusión técnica", resaltado: true }]}
        aparece={[tramo(p, m.parece, 10), tramo(p, m.parece + 24, 10)]}
        resaltado={tramo(frame, m.tecnica, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="tecnica"
      />
      <Etiqueta x={70} y={430} tipo="rotuladora" tamano={34} ancla="izquierda" aparece={tramo(p, m.tambien, 8)} giro={-2} semilla="define">
        También define
      </Etiqueta>

      {/* El documento técnico, que se rasga en dos */}
      {[-1, 1].map((lado) => (
        <div
          key={lado}
          style={{
            position: "absolute",
            left: DOC.x + lado * rasga * 330,
            top: mezclar(1950, DOC.y, doc) + rasga * 180,
            width: DOC.ancho,
            height: DOC.alto,
            rotate: `${lado * rasga * 14 + (1 - doc) * 6}deg`,
            transformOrigin: lado < 0 ? "0% 100%" : "100% 100%",
            clipPath: rasga > 0 ? mitad(lado < 0 ? "izquierda" : "derecha") : undefined,
            filter: "drop-shadow(0px 14px 22px rgba(0,0,0,0.35))",
            opacity: 1 - 0.35 * rasga,
          }}
        >
          <Documento />
        </div>
      ))}
      {/* Las tres preguntas: quedan encima de las mitades del documento */}
      <Pregunta y={500} alto={300} aparece={donde} frame={frame} semilla="donde" renglones={["¿Dónde se genera", "trabajo?"]}>
        <svg width={980} height={300} style={{ position: "absolute", left: 0, top: 0 }}>
          <MapaArgentina x={600} y={20} alto={260} provincias={0.5} colorTierra="#D9D2C3" colorBorde={TINTA.negra} />
        </svg>
        <Recorte foto={RECORTES["trabajador-rural"]} ancho={260} x={830} y={300} ancla="base" altura={0.2} />
      </Pregunta>
      <Pregunta y={830} alto={300} aparece={que} frame={frame} semilla="que" renglones={["¿Qué", "producimos?"]}>
        <FotoImpresa foto={RECORTES["cana-tallos"]} ancho={200} alto={230} margen={8} altura={0.2} trama={0.1} style={{ left: 420, top: 36, rotate: "-4deg" }} />
        <Recorte foto={RECORTES.choclos} ancho={300} x={740} y={150} giro={-10} altura={0.25} />
        <Recorte foto={RECORTES["soja-vainas"]} ancho={120} x={900} y={160} giro={12} altura={0.25} />
      </Pregunta>
      <Pregunta y={1160} alto={350} aparece={cuanta} frame={frame} semilla="cuanta" renglones={["¿Cuánta energía", "podemos", "hacer acá?"]}>
        <Recipiente
          ancho={RECIPIENTE.ancho}
          alto={RECIPIENTE.alto}
          nivel={100}
          capas={[{ litros: 22 + 10 * Math.min(aca, 1.1) }]}
          colorResto={FOSIL}
          escala={0}
          ola={4}
          frame={frame}
          style={{ left: 770, top: 10, scale: "0.29", transformOrigin: "0 0" }}
        >
          <Cultivos ancho={RECIPIENTE.ancho} alto={RECIPIENTE.alto} frame={frame} aparece={1} />
        </Recipiente>
      </Pregunta>

    </EscenaCollage>
  );
};

export const Define = Interactive.withSchema({
  Component: DefineInner,
  componentName: "<Define>",
  schema: {},
  wrapInSequence: true,
});
