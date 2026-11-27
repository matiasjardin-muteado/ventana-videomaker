import type React from "react";
import { Interactive, useVideoConfig } from "remotion";
import { Escena } from "../../../componentes/Escena";
import { Etiqueta } from "../../../componentes/Etiqueta";
import { Texto } from "../../../componentes/Texto";
import { Titulo } from "../../../componentes/Titulo";
import { IlustracionVentana } from "../IlustracionVentana";

type PortadaProps = {
  readonly style?: React.CSSProperties;
};

// Narración: "Esta es una prueba de Ventana Videomaker: videos explicativos
// animados, hechos con código."
const PortadaInner: React.FC<PortadaProps> = ({ style }) => {
  const { fps } = useVideoConfig();

  return (
    <Escena style={style}>
      <Etiqueta inicio={0.2 * fps}>Prueba técnica</Etiqueta>
      <IlustracionVentana tamano={430} />
      <Titulo inicio={1.3 * fps} resaltar={["Ventana"]}>
        Ventana Videomaker
      </Titulo>
      <Texto inicio={2.95 * fps}>
        Videos explicativos animados, hechos con código.
      </Texto>
    </Escena>
  );
};

export const Portada = Interactive.withSchema({
  Component: PortadaInner,
  componentName: "<Portada>",
  schema: {},
  wrapInSequence: true,
});
