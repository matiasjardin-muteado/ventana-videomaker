import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { mezclar, rebote, SALIDA, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, TINTA } from "../../../diseno/collage";
import { Bidon } from "../Bidon";
import { BIO, FOSIL } from "../colores";
import { RECORTES } from "../recortes";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

/** Dónde salen los litros producidos acá. */
const PLANTA = { x: 330, y: 600 } as const;
const PRODUCIDOS = [
  { x: 720, y: 520 },
  { x: 830, y: 520 },
  { x: 940, y: 520 },
] as const;
/** Litros sobre la cubierta del buque. */
const IMPORTADOS = [300, 400, 500, 600, 700, 800] as const;

// Narración: "Cada litro de biocombustible que producimos acá es un litro menos
// de combustible que tenemos que comprar afuera."
//
// Arriba, lo que se produce acá (planta y cultivos) suelta litros; abajo, el
// buque con el combustible comprado afuera. Cada litro que sale de acá tacha
// uno del buque. Es un esquema: no hay más cifras que "un litro por litro".
const ImportarInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("importar", fps);
  const p = enDos(frame);

  // Cada litro de acá sale de la planta y, enseguida, uno del buque se tacha.
  const momentos = [m.aca - 6, m.menos - 8, m.comprar - 10];
  const buque = tramo(p, 4, 18, SUAVE);
  const olas = Math.sin(frame / 12) * 3;

  return (
    <EscenaCollage style={style} fondo="papel" fondoEntra="derecha" entra="derecha" sale="fundido" fondoSale="arriba">
      <Titular
        x={70}
        y={236}
        tamano={64}
        renglones={["Cada litro que", { texto: "producimos acá", resaltado: true }]}
        aparece={[tramo(p, m.cada, 10), tramo(p, m.producimos - 4, 10)]}
        resaltado={tramo(frame, m.producimos + 4, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="litro"
      />

      {/* Lo que se produce acá */}
      <FotoImpresa
        foto={RECORTES["planta-biodiesel-foto"]}
        ancho={560}
        alto={315}
        margen={12}
        semilla="planta-aca"
        rasgado={{ derecha: true }}
        trama={0.12}
        altura={0.3}
        style={{ left: 60, top: 432, rotate: "-2deg" }}
      />
      <Etiqueta x={70} y={432} tipo="rotuladora" tamano={28} ancla="izquierda" giro={-3} semilla="aca">
        Producido acá
      </Etiqueta>
      <Recorte foto={RECORTES["cana-planta"]} ancho={130} x={640} y={800} ancla="base" giro={-4} altura={0.3} />
      <Recorte foto={RECORTES.choclos} ancho={200} x={560} y={740} giro={-18} altura={0.3} />
      {PRODUCIDOS.map((destino, i) => {
        const viaje = tramo(p, momentos[i], 14, VAIVEN);
        if (viaje <= 0) {
          return null;
        }
        const arco = Math.sin(viaje * Math.PI) * -120;
        return (
          <Bidon
            key={i}
            x={mezclar(PLANTA.x, destino.x, viaje)}
            y={mezclar(PLANTA.y, destino.y, viaje) + arco}
            color={BIO}
            escala={0.6 + 0.4 * viaje}
            giro={(1 - viaje) * -30}
          />
        );
      })}

      <Titular
        x={70}
        y={846}
        tamano={64}
        renglones={[{ texto: "es un litro menos", resaltado: true }, "que comprar afuera"]}
        aparece={[tramo(p, m.litroMenos, 10), tramo(p, m.comprar - 6, 10)]}
        resaltado={tramo(frame, m.menos, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="menos"
      />

      {/* Lo que se compra afuera */}
      <Papel
        ancho={1200}
        alto={330}
        color="#1E3141"
        semilla="mar"
        rasgado={{ arriba: true }}
        profundidad={12}
        altura={0.3}
        style={{ left: -60, top: 1250 }}
      />
      <Recorte
        foto={RECORTES.buque}
        ancho={980}
        x={mezclar(1300, 560, buque)}
        y={1330 + olas}
        ancla="base"
        giro={olas * 0.12}
        altura={0.25}
        filtro="saturate(0.6)"
      />
      {IMPORTADOS.map((x, i) => {
        // Se tachan de derecha a izquierda, uno por cada litro producido acá.
        const orden = IMPORTADOS.length - 1 - i;
        const tacha = orden < momentos.length ? tramo(frame, momentos[orden] + 10, 10, (t) => t) : 0;
        const vuela = orden < momentos.length ? tramo(p, momentos[orden] + 22, 12, SALIDA) : 0;
        return (
          <Bidon
            key={x}
            x={mezclar(1300, 560, buque) - 560 + x + vuela * 40}
            y={1066 + olas - vuela * 140}
            color={FOSIL}
            escala={0.78}
            tachado={tacha}
            opacidad={buque * (1 - vuela)}
          />
        );
      })}
      <Etiqueta x={70} y={1440} tipo="rotuladora" tamano={28} ancla="izquierda" giro={2} semilla="afuera" aparece={buque}>
        Comprado afuera
      </Etiqueta>
      <Texto x={900} y={1452} tamano={20} mono color={TINTA.claraSuave} alinear="right" aparece={rebote(frame, fps, m.aca)}>
        Esquema conceptual
      </Texto>
    </EscenaCollage>
  );
};

export const Importar = Interactive.withSchema({
  Component: ImportarInner,
  componentName: "<Importar>",
  schema: {},
  wrapInSequence: true,
});
