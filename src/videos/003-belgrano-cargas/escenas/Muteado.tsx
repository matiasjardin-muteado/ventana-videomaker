import { evolvePath } from "@remotion/paths";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  Interactive,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { T } from "../tiempos";

type MuteadoProps = {
  readonly style?: React.CSSProperties;
};

const SUBRAYADO = "M 190 1200 L 890 1200";

// Narración: "Para más información, buscanos en muteado.com."
const MuteadoInner: React.FC<MuteadoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("muteado", fps);

  const logo = tramo(frame, 0.1 * fps, 0.7 * fps);
  const raya = evolvePath(
    tramo(frame, m.sitio + 0.2 * fps, 0.5 * fps, VAIVEN),
    SUBRAYADO,
  );

  return (
    <EscenaIlustrada style={style} entra="fundido" sale="ninguno">
      <AbsoluteFill
        style={{
          alignItems: "center",
          paddingTop: 640,
          opacity: logo,
          scale: String(mezclar(0.86, 1, logo)),
        }}
      >
        {/* El logo original es negro: se invierte para el fondo oscuro. */}
        <Img
          src={staticFile("001-biocombustibles/muteado-logo.png")}
          style={{ width: 700, filter: "invert(1)" }}
        />
      </AbsoluteFill>
      <Lienzo>
        <Rotulo
          x={540}
          y={1010}
          tamano={46}
          peso={600}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.logo, 0.4 * fps)}
        >
          Más información en
        </Rotulo>
        <Rotulo
          x={540}
          y={1150}
          tamano={108}
          peso={800}
          mayusculas={false}
          espaciado={-2}
          aparece={tramo(frame, m.sitio, 0.45 * fps)}
        >
          muteado.com
        </Rotulo>
        <path
          d={SUBRAYADO}
          fill="none"
          stroke={COLOR.acento}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={raya.strokeDasharray}
          strokeDashoffset={raya.strokeDashoffset}
          opacity={frame > m.sitio + 0.2 * fps ? 1 : 0}
        />
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Muteado = Interactive.withSchema({
  Component: MuteadoInner,
  componentName: "<Muteado>",
  schema: {},
  wrapInSequence: true,
});
