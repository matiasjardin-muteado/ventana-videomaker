import type React from "react";
import { Interactive, useVideoConfig } from "remotion";
import { DiagramaFlujo } from "../../../componentes/DiagramaFlujo";
import { Escena } from "../../../componentes/Escena";
import { Etiqueta } from "../../../componentes/Etiqueta";
import { Titulo } from "../../../componentes/Titulo";
import { COLOR, TAMANO } from "../../../diseno/tema";

type FlujoProps = {
  readonly style?: React.CSSProperties;
};

// Narración: "Así trabajamos. Partimos del guion, sumamos la narración,
// animamos las escenas, y exportamos el video final."
// Cada paso entra cuando la voz lo nombra.
const FlujoInner: React.FC<FlujoProps> = ({ style }) => {
  const { fps } = useVideoConfig();

  return (
    <Escena style={style}>
      <Etiqueta inicio={0.2 * fps} color={COLOR.azul}>
        Cómo trabajamos
      </Etiqueta>
      <Titulo inicio={0.5 * fps} tamano={TAMANO.tituloChico}>
        Del guion al video
      </Titulo>
      <DiagramaFlujo
        inicios={[1.8 * fps, 3.1 * fps, 4.75 * fps, 6.65 * fps]}
        pasos={[
          { titulo: "Guion", detalle: "El tema y el texto de cada escena" },
          { titulo: "Narración", detalle: "La voz grabada marca los tiempos" },
          {
            titulo: "Escenas animadas",
            detalle: "Textos, ilustraciones y diagramas",
          },
          { titulo: "Video final", detalle: "MP4 vertical de 1080 × 1920" },
        ]}
      />
    </Escena>
  );
};

export const Flujo = Interactive.withSchema({
  Component: FlujoInner,
  componentName: "<Flujo>",
  schema: {},
  wrapInSequence: true,
});
