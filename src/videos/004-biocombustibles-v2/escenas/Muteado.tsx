import { evolvePath } from "@remotion/paths";
import type React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Papel } from "../../../componentes/collage/Papel";
import { Texto } from "../../../componentes/collage/Texto";
import { LogoMuteado } from "../../../componentes/MarcaMuteado";
import { mezclar, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA } from "../../../diseno/collage";
import { fuenteTitulos } from "../../../diseno/fuentes";
import { MUTEADO } from "../colores";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const ALTO_LOGO = 150;
const SITIO = { y: 1090, ancho: 720, alto: 150 } as const;

// Narración: "Más información en muteado.com."
//
// Placa final, solo de Muteado: el imagotipo original en blanco, sin filtros,
// y la dirección en una tira de papel con el subrayado rojo de la marca.
const MuteadoInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("muteado", fps);
  const p = enDos(frame);

  const logo = tramo(frame, 4, 18, SUAVE);
  const tira = tramo(p, m.sitio - 6, 10, SUAVE);
  const subrayado = `M ${540 - SITIO.ancho / 2 + 50} ${SITIO.y + SITIO.alto - 22} L ${540 + SITIO.ancho / 2 - 50} ${SITIO.y + SITIO.alto - 22}`;
  const raya = evolvePath(tramo(frame, m.sitio + 6, 12, VAIVEN), subrayado);

  return (
    <EscenaCollage style={style} fondo="oscuro" entra="fundido" sale="ninguno">
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 640 }}>
        <div style={{ opacity: logo, scale: String(mezclar(0.92, 1, logo)) }}>
          <LogoMuteado variante="imagotipo" tono="blanco" alto={ALTO_LOGO} />
        </div>
      </AbsoluteFill>
      <Texto x={540} y={940} tamano={34} mono color={TINTA.claraSuave} alinear="center" aparece={tramo(p, m.mas, 10)}>
        Más información en
      </Texto>
      <Papel
        ancho={SITIO.ancho}
        alto={SITIO.alto}
        color={PAPEL.blanco}
        semilla="sitio"
        rasgado={{ izquierda: true, derecha: true }}
        altura={0.3 + (1 - tira) * 0.4}
        style={{
          left: 540 - SITIO.ancho / 2,
          top: SITIO.y + (1 - tira) * 40,
          opacity: Math.min(1, tira * 1.6),
          rotate: "-1.5deg",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fuenteTitulos,
            fontWeight: 800,
            fontSize: 96,
            letterSpacing: -2,
            color: TINTA.negra,
            paddingBottom: 14,
          }}
        >
          muteado.com
        </div>
      </Papel>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, rotate: "-1.5deg" }}>
        <path
          d={subrayado}
          fill="none"
          stroke={MUTEADO}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={raya.strokeDasharray}
          strokeDashoffset={raya.strokeDashoffset}
          opacity={frame > m.sitio + 6 ? 1 : 0}
        />
      </svg>
    </EscenaCollage>
  );
};

export const Muteado = Interactive.withSchema({
  Component: MuteadoInner,
  componentName: "<Muteado>",
  schema: {},
  wrapInSequence: true,
});
