import type React from "react";
import { Interactive, useVideoConfig } from "remotion";
import { Escena } from "../../../componentes/Escena";
import { Etiqueta } from "../../../componentes/Etiqueta";
import { ListaPuntos } from "../../../componentes/ListaPuntos";
import { Titulo } from "../../../componentes/Titulo";
import { COLOR } from "../../../diseno/tema";

type CierreProps = {
  readonly style?: React.CSSProperties;
};

// Narración: "El proyecto ya está listo para el primer video."
const CierreInner: React.FC<CierreProps> = ({ style }) => {
  const { fps } = useVideoConfig();

  return (
    <Escena style={style} separacion={64}>
      <Etiqueta inicio={0.15 * fps} color={COLOR.verde}>
        Proyecto configurado
      </Etiqueta>
      <Titulo inicio={0.35 * fps} resaltar={["primer", "video"]}>
        Listo para el primer video
      </Titulo>
      <ListaPuntos
        inicio={1.5 * fps}
        intervalo={0.5 * fps}
        items={[
          "Formato vertical de 1080 × 1920 a 30 fps",
          "Narración sincronizada con las escenas",
          "Vista previa y exportación a MP4",
        ]}
      />
    </Escena>
  );
};

export const Cierre = Interactive.withSchema({
  Component: CierreInner,
  componentName: "<Cierre>",
  schema: {},
  wrapInSequence: true,
});
