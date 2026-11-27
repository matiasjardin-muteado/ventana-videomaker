import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Papel } from "../../../componentes/collage/Papel";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { limitar, mezclar, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { Bandera, type Pais } from "../../../ilustraciones/simbolos/Bandera";
import { BIO } from "../colores";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

/** Una sola escala para los dos gráficos: 13 píxeles por punto porcentual. */
const PX_POR_PUNTO = 13;
const FILA = 74;
const INICIO_BARRA = 372;

type Fila = {
  readonly pais: Pais;
  readonly nombre: string;
  readonly aclaracion?: string;
  readonly valor: number;
  readonly texto: string;
  readonly propuesta?: boolean;
  /** Frame (de la escena) en que aparece. */
  readonly aparece: number;
};

const Grafico: React.FC<{
  readonly titulo: string;
  readonly filas: readonly Fila[];
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly entra: number;
  readonly semilla: string;
}> = ({ titulo, filas, frame, x, y, entra, semilla }) => {
  const p = enDos(frame);
  const llega = tramo(p, entra, 12, SUAVE);
  const sacudon = temblor(frame, semilla, 1 - llega, { desplazamiento: 4, giro: 0.8 });
  if (llega <= 0) {
    return null;
  }
  const alto = 96 + filas.length * FILA + 20;
  return (
    <Papel
      ancho={900}
      alto={alto}
      color={PAPEL.blanco}
      semilla={semilla}
      rasgado={{ izquierda: true, derecha: true }}
      altura={0.3 + (1 - llega) * 0.5}
      style={{
        left: x + sacudon.x,
        top: mezclar(y + 120, y, llega) + sacudon.y,
        opacity: limitar(llega * 1.6),
        rotate: `${sacudon.giro + (semilla === "bioetanol" ? -0.8 : 0.8)}deg`,
      }}
    >
      <Texto x={34} y={26} tamano={36} peso={800}>
        {titulo}
      </Texto>
      <Texto x={36} y={70} tamano={18} mono color={TINTA.suave}>
        Porcentaje de la mezcla · misma escala
      </Texto>
      {filas.map((f, i) => {
        const top = 104 + i * FILA;
        const crece = tramo(frame, f.aparece, 16, VAIVEN);
        const visible = tramo(p, f.aparece - 6, 8);
        if (visible <= 0) {
          return null;
        }
        const ancho = f.valor * PX_POR_PUNTO * crece;
        return (
          <div key={`${f.nombre}-${f.texto}`} style={{ opacity: visible }}>
            <svg width={64} height={44} style={{ position: "absolute", left: 34, top: top + 6 }}>
              <Bandera pais={f.pais} x={32} y={22} ancho={62} />
            </svg>
            <Texto x={112} y={top + (f.aclaracion ? 2 : 12)} tamano={28} peso={800}>
              {f.nombre}
            </Texto>
            {f.aclaracion ? (
              <Texto x={113} y={top + 36} tamano={17} mono color={TINTA.suave}>
                {f.aclaracion}
              </Texto>
            ) : null}
            <div
              style={{
                position: "absolute",
                left: INICIO_BARRA,
                top: top + 8,
                width: Math.max(0, ancho),
                height: 42,
                backgroundColor: BIO,
                border: `4px ${f.propuesta ? "dashed" : "solid"} ${TINTA.negra}`,
                borderLeftWidth: 4,
                opacity: f.propuesta ? 0.85 : 1,
              }}
            />
            <Texto
              x={INICIO_BARRA + f.valor * PX_POR_PUNTO + 14}
              y={top + 4}
              tamano={40}
              peso={800}
              aparece={tramo(p, f.aparece + 12, 8)}
            >
              {f.texto}
            </Texto>
          </div>
        );
      })}
      {/* Eje: el cero de las barras */}
      <div style={{ position: "absolute", left: INICIO_BARRA - 2, top: 100, width: 4, height: filas.length * FILA + 6, backgroundColor: TINTA.negra }} />
    </Papel>
  );
};

// Narración: "Esto no es algo que Argentina está inventando. India ya usa 20%
// de bioetanol en sus naftas, y Brasil y Paraguay llegan al 30%."
//
// Dos recortes de diario con barras a una sola escala: si un valor es el
// doble, la barra mide el doble. Están todos los países y valores de la
// versión anterior (dato del documento del pedido); la propuesta argentina va
// con borde punteado. El gráfico del biodiésel no lo nombra la voz: entra
// cuando la voz termina con India, para que quede tiempo de leerlo.
const MundoInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("mundo", fps);
  const p = enDos(frame);

  const bioetanol: Fila[] = [
    { pais: "uruguay", nombre: "Uruguay", aclaracion: "MÍNIMO", valor: 8.5, texto: "8,5%", aparece: m.argentina + 14 },
    { pais: "argentina", nombre: "Argentina", aclaracion: "HOY", valor: 12, texto: "12%", aparece: m.argentina },
    { pais: "argentina", nombre: "Argentina", aclaracion: "PROPUESTA", valor: 15, texto: "15%", propuesta: true, aparece: m.argentina + 8 },
    { pais: "india", nombre: "India", valor: 20, texto: "20%", aparece: m.india },
    { pais: "paraguay", nombre: "Paraguay", valor: 30, texto: "30%", aparece: m.paraguay },
    { pais: "brasil", nombre: "Brasil", valor: 30, texto: "30%", aparece: m.brasil },
  ];
  const entraBiodiesel = m.bioetanol + 6;
  const biodiesel: Fila[] = [
    { pais: "paraguay", nombre: "Paraguay", valor: 7, texto: "7%", aparece: entraBiodiesel + 10 },
    { pais: "argentina", nombre: "Argentina", aclaracion: "HOY", valor: 7.5, texto: "7,5%", aparece: entraBiodiesel + 14 },
    { pais: "argentina", nombre: "Argentina", aclaracion: "PROPUESTA", valor: 10, texto: "10%", propuesta: true, aparece: entraBiodiesel + 18 },
    { pais: "brasil", nombre: "Brasil", valor: 15, texto: "15%", aparece: entraBiodiesel + 22 },
  ];

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="derecha" sale="izquierda">
      <Titular
        x={70}
        y={236}
        tamano={60}
        renglones={["Argentina no lo", { texto: "está inventando", resaltado: true }]}
        aparece={[tramo(p, m.esto, 10), tramo(p, m.argentina + 6, 10)]}
        resaltado={tramo(frame, m.argentina + 12, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="inventando"
      />
      <Grafico titulo="Bioetanol en nafta" filas={bioetanol} frame={frame} x={60} y={400} entra={m.esto + 8} semilla="bioetanol" />
      <Grafico titulo="Biodiésel en gasoil" filas={biodiesel} frame={frame} x={60} y={1000} entra={entraBiodiesel} semilla="biodiesel" />
    </EscenaCollage>
  );
};

export const Mundo = Interactive.withSchema({
  Component: MundoInner,
  componentName: "<Mundo>",
  schema: {},
  wrapInSequence: true,
});
