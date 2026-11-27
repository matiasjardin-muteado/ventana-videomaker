import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { limitar, mezclar, rebote, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { fuenteMono, fuenteTitulos } from "../../../diseno/fuentes";
import { BIO } from "../colores";
import { RECORTES } from "../recortes";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const HOJA = { x: 100, y: 1010, ancho: 880, alto: 500 } as const;

// Narración: "¿Qué propone el proyecto, que ya tuvo media sanción en Senado y
// ahora debe tratar Diputados?"
//
// El Congreso recortado y el proyecto de ley: un sello de tinta marca la
// media sanción del Senado; Diputados queda en un recuadro punteado, sin
// sello ni tilde, para que no parezca aprobado.
const CongresoInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("congreso", fps);
  const p = enDos(frame);

  const edificio = tramo(p, 0, 16, SUAVE);
  const hoja = tramo(p, m.proyecto - 4, 12, SUAVE);
  const sacudon = temblor(frame, "hoja-ley", 1 - hoja, { desplazamiento: 4, giro: 0.8 });

  // El sello cae con un golpe: grande y transparente, después firme.
  const golpe = tramo(frame, m.media - 2, 5, (t) => t);
  const sello = rebote(frame, fps, m.media + 3);
  const pendiente = tramo(p, m.diputados - 2, 10, SUAVE);
  const titilar = 0.75 + 0.25 * Math.cos((frame - m.diputados) / 6);

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="fundido" sale="arriba">
      <Titular
        x={70}
        y={244}
        tamano={80}
        renglones={["¿Qué propone", { texto: "el proyecto?", resaltado: true }]}
        aparece={[tramo(p, m.propone, 10), tramo(p, m.proyecto, 10)]}
        resaltado={tramo(frame, m.proyecto + 6, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="propone"
      />
      <Recorte
        foto={RECORTES.congreso}
        ancho={1060}
        x={mezclar(620, 540, edificio)}
        y={980}
        ancla="base"
        giro={-1}
        altura={0.3}
        opacidad={limitar(edificio * 1.5)}
      />
      <Texto x={986} y={430} tamano={20} mono color={TINTA.claraSuave} alinear="right" aparece={edificio}>
        Congreso de la Nación
      </Texto>

      <Papel
        ancho={HOJA.ancho}
        alto={HOJA.alto}
        color={PAPEL.blanco}
        semilla="ley"
        rasgado={{ abajo: true }}
        altura={0.3 + (1 - hoja) * 0.5}
        style={{
          left: HOJA.x + sacudon.x,
          top: mezclar(1950, HOJA.y, hoja) + sacudon.y,
          rotate: `${1 + sacudon.giro}deg`,
        }}
      >
        <Texto x={40} y={30} tamano={24} mono color={TINTA.suave}>
          Proyecto de ley · biocombustibles
        </Texto>
        <div style={{ position: "absolute", left: 40, top: 74, width: 800, height: 3, backgroundColor: TINTA.negra }} />

        {/* Senado: con sello */}
        <Texto x={40} y={110} tamano={60} peso={800}>
          Senado
        </Texto>
        <Texto x={42} y={182} tamano={26} mono color={TINTA.suave} aparece={tramo(p, m.senado, 8)}>
          Ya lo aprobó
        </Texto>
        {golpe > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 400,
              top: 92,
              width: 420,
              height: 150,
              rotate: "-7deg",
              scale: String(mezclar(1.6, 1, Math.min(golpe, 1)) * (0.96 + 0.04 * Math.min(sello, 1.1))),
              opacity: limitar(golpe * 1.3),
              border: `8px solid ${TINTA.negra}`,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: BIO,
              boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.35)",
            }}
          >
            <div
              style={{
                fontFamily: fuenteTitulos,
                fontWeight: 800,
                fontSize: 50,
                lineHeight: 1,
                color: TINTA.negra,
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              MEDIA
              <br />
              SANCIÓN
            </div>
          </div>
        ) : null}

        <div style={{ position: "absolute", left: 40, top: 272, width: 800, height: 3, backgroundColor: TINTA.negra, opacity: 0.25 }} />

        {/* Diputados: pendiente */}
        <Texto x={40} y={300} tamano={60} peso={800} color={TINTA.negra} aparece={tramo(p, m.ahora, 8)}>
          Diputados
        </Texto>
        <Texto x={42} y={372} tamano={26} mono color={TINTA.suave} aparece={tramo(p, m.ahora + 4, 8)}>
          Lo tiene que tratar
        </Texto>
        {pendiente > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 440,
              top: 300,
              width: 380,
              height: 130,
              border: `5px dashed ${TINTA.gris}`,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: pendiente * titilar,
              scale: String(0.9 + 0.1 * pendiente),
              fontFamily: fuenteMono,
              fontWeight: 600,
              fontSize: 36,
              letterSpacing: 4,
              color: TINTA.gris,
            }}
          >
            PENDIENTE
          </div>
        ) : null}
      </Papel>
    </EscenaCollage>
  );
};

export const Congreso = Interactive.withSchema({
  Component: CongresoInner,
  componentName: "<Congreso>",
  schema: {},
  wrapInSequence: true,
});
