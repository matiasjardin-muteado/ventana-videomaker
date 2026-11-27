import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Cinta } from "../../../componentes/collage/Cinta";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Titular } from "../../../componentes/collage/Titular";
import { limitar, mezclar, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, temblor } from "../../../diseno/collage";
import { MapaArgentina } from "../../../ilustraciones/lugares/MapaArgentina";
import { BIO, FOSIL_OSCURO } from "../colores";
import { RECORTES } from "../recortes";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

/** Recorte de diario que entra desde un costado y queda pegado con cinta. */
const Recorte3: React.FC<{
  readonly y: number;
  readonly alto: number;
  readonly desde: "izquierda" | "derecha";
  readonly llega: number;
  readonly frame: number;
  readonly semilla: string;
  readonly color: string;
  readonly giro: number;
  readonly children: React.ReactNode;
}> = ({ y, alto, desde, llega, frame, semilla, color, giro, children }) => {
  if (llega <= 0) {
    return null;
  }
  const sacudon = temblor(frame, semilla, 1 - llega, { desplazamiento: 4, giro: 1 });
  const fuera = desde === "izquierda" ? -1200 : 1200;
  return (
    <div
      style={{
        position: "absolute",
        left: mezclar(fuera, 0, llega) + sacudon.x,
        top: y + sacudon.y,
        width: 1080,
        height: alto,
        rotate: `${giro + sacudon.giro}deg`,
        opacity: limitar(llega * 2),
      }}
    >
      <Papel ancho={980} alto={alto} color={color} semilla={semilla} rasgado={{ izquierda: true, derecha: true }} altura={0.35 + (1 - llega) * 0.4} style={{ left: 50, top: 0 }}>
        {children}
      </Papel>
      <Cinta x={desde === "izquierda" ? 120 : 960} y={14} giro={desde === "izquierda" ? -8 : 7} semilla={`${semilla}-cinta`} opacidad={tramo(llega, 0.85, 0.15)} />
    </div>
  );
};

// Narración: "Se trata de producir más energía argentina, generar más trabajo
// en las provincias y depender menos de los combustibles importados."
//
// Tres recortes, uno por idea, que llegan con la voz y quedan pegados.
const TresInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("tres", fps);
  const p = enDos(frame);

  // El primer recorte llega con "producir", sin dejar la pantalla vacía.
  const uno = tramo(p, 10, 14, SUAVE);
  const dos = tramo(p, m.trabajo - 8, 14, SUAVE);
  const tres = tramo(p, m.depender - 8, 14, SUAVE);
  const baja = tramo(frame, m.importados - 6, 18, VAIVEN);

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="fundido" sale="arriba">
      <Etiqueta x={70} y={262} tipo="papel" tamano={32} ancla="izquierda" aparece={tramo(p, m.trata, 8)} giro={-2} semilla="trata">
        Se trata de
      </Etiqueta>

      <Recorte3 y={330} alto={370} desde="izquierda" llega={uno} frame={frame} semilla="energia" color={PAPEL.blanco} giro={-1.2}>
        <FotoImpresa
          foto={RECORTES["planta-biodiesel-foto"]}
          ancho={380}
          alto={300}
          margen={10}
          altura={0.2}
          trama={0.12}
          style={{ left: 26, top: 34, rotate: "-2deg" }}
        />
        <Titular x={440} y={92} tamano={62} papel={null} renglones={["Producir más", { texto: "energía", resaltado: true }, { texto: "argentina", resaltado: true }]} aparece={[1, 1, 1]} resaltado={tramo(frame, m.energia + 8, 12, VAIVEN)} colorResaltado={BIO} semilla="t-energia" />
      </Recorte3>

      <Recorte3 y={730} alto={370} desde="derecha" llega={dos} frame={frame} semilla="trabajo" color={PAPEL.periodico} giro={1}>
        <Titular x={190} y={70} tamano={54} papel={null} renglones={["Generar más", { texto: "trabajo en las", resaltado: true }, { texto: "provincias", resaltado: true }]} aparece={[1, 1, 1]} resaltado={tramo(frame, m.trabajo + 8, 12, VAIVEN)} colorResaltado={BIO} semilla="t-trabajo" />
        <svg width={980} height={370} style={{ position: "absolute", left: 0, top: 0 }}>
          <MapaArgentina x={30} y={40} alto={290} provincias={0.5} colorTierra="#CFC7B6" colorBorde="#171615" />
        </svg>
        <Recorte foto={RECORTES["trabajador-industria"]} ancho={300} x={850} y={372} ancla="base" altura={0.25} />
      </Recorte3>

      <Recorte3 y={1130} alto={380} desde="izquierda" llega={tres} frame={frame} semilla="importados" color={PAPEL.blanco} giro={-0.8}>
        <Titular x={40} y={44} tamano={52} papel={null} renglones={["Depender menos de los", "combustibles importados"]} aparece={[1, 1]} semilla="t-importados" />
        <Recorte
          foto={RECORTES.buque}
          ancho={620}
          x={mezclar(560, 600, baja)}
          y={mezclar(330, 360, baja)}
          ancla="base"
          altura={0.2}
          filtro={`saturate(${mezclar(0.6, 0.2, baja)})`}
          opacidad={mezclar(1, 0.55, baja)}
        />
        <svg width={980} height={380} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g transform={`translate(${130} ${230 + baja * 40})`} opacity={tramo(frame, m.importados - 6, 8)}>
            <path d="M -16 -70 L 16 -70 L 16 0 L 40 0 L 0 50 L -40 0 L -16 0 Z" fill={FOSIL_OSCURO} stroke="#171615" strokeWidth={5} strokeLinejoin="round" />
          </g>
        </svg>
      </Recorte3>
    </EscenaCollage>
  );
};

export const Tres = Interactive.withSchema({
  Component: TresInner,
  componentName: "<Tres>",
  schema: {},
  wrapInSequence: true,
});
