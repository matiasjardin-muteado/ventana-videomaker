import { Audio } from "@remotion/media";
import { Series, staticFile, useVideoConfig } from "remotion";
import { Cierre } from "./escenas/Cierre";
import { Flujo } from "./escenas/Flujo";
import { Portada } from "./escenas/Portada";

// Video completo: la narración más las escenas, una detrás de otra.
// La duración de cada escena sale de los tiempos de la narración (ver guion.md).
// Si cambia una duración, hay que actualizarla también en index.tsx.
export const Prueba: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Audio
        name="Narración"
        src={staticFile("000-prueba/narracion.wav")}
        premountFor={fps}
      />
      <Series>
        <Series.Sequence
          name="1 · Portada"
          durationInFrames={210}
          premountFor={fps}
        >
          <Portada />
        </Series.Sequence>
        <Series.Sequence
          name="2 · Flujo"
          durationInFrames={260}
          premountFor={fps}
        >
          <Flujo />
        </Series.Sequence>
        <Series.Sequence
          name="3 · Cierre"
          durationInFrames={130}
          premountFor={fps}
        >
          <Cierre />
        </Series.Sequence>
      </Series>
    </>
  );
};
