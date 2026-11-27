import { useCurrentFrame, useVideoConfig } from "remotion";
import { Fondo, Titulo, Tira, Pieza, Tonelada } from "../Piezas";
import { C, escena } from "../estilo";
import { tramo } from "../../../diseno/animacion";

export const Cierre = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const web = escena("cierre").frases[1]?.inicio ?? 2.5;
  const entradaWeb = tramo(frame, web * fps, 0.25 * fps);
  return (
    <Fondo color={C.rosa}>
      <div
        style={{
          position: "absolute",
          left: 735,
          top: 320,
          width: 360,
          height: 1150,
          background: C.amarillo,
          rotate: "16deg",
          boxShadow: "-13px 10px 0 #171818",
        }}
      />
      <Tonelada x={850} y={1060} ancho={270} desde={0} giro={15} />
      <Titulo
        lineas={["¿VOS YA SABÍAS", "QUE EXISTÍA UN", "MERCADO DE", "CARBONO?"]}
        y={720}
        size={95}
        desde={0.08}
        ancho={880}
      />
      <Pieza
        x={100}
        y={1295}
        ancho={820}
        desde={web - 0.15}
        giro={-2}
        entrada="sello"
      >
        <Tira ancho={820} alto={155} size={112} fondo={C.azul} color={C.crema}>
          muteado.com
        </Tira>
      </Pieza>
      <div
        style={{
          position: "absolute",
          left: 105,
          top: 1235,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 4,
          opacity: entradaWeb,
        }}
      >
        PARA MÁS INFO
      </div>
    </Fondo>
  );
};
