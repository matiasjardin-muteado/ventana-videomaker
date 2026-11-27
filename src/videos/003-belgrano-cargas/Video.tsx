import { Series, useVideoConfig } from "remotion";
import { Cargas } from "./escenas/Cargas";
import { Concesion } from "./escenas/Concesion";
import { Conexion } from "./escenas/Conexion";
import { Gancho } from "./escenas/Gancho";
import { Gestion } from "./escenas/Gestion";
import { Lejos } from "./escenas/Lejos";
import { Muteado } from "./escenas/Muteado";
import { Preguntas } from "./escenas/Preguntas";
import { Productor } from "./escenas/Productor";
import { RamalC14 } from "./escenas/RamalC14";
import { RamalC15 } from "./escenas/RamalC15";
import { Ramales } from "./escenas/Ramales";
import { Riesgo } from "./escenas/Riesgo";
import { Sonido } from "./Sonido";
import { T } from "./tiempos";

// Video completo: el sonido más las escenas, una detrás de otra.
// Las duraciones salen de tiempos.ts.
export const BelgranoCargas: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Sonido />
      <Series>
        <Series.Sequence
          name="01 · Se habló mucho"
          durationInFrames={T.duracion("gancho", fps)}
          premountFor={fps}
        >
          <Gancho />
        </Series.Sequence>
        <Series.Sequence
          name="02 · Las preguntas"
          durationInFrames={T.duracion("preguntas", fps)}
          premountFor={fps}
        >
          <Preguntas />
        </Series.Sequence>
        <Series.Sequence
          name="03 · Concesión por 50 años"
          durationInFrames={T.duracion("concesion", fps)}
          premountFor={fps}
        >
          <Concesion />
        </Series.Sequence>
        <Series.Sequence
          name="04 · Gestión e inversión"
          durationInFrames={T.duracion("gestion", fps)}
          premountFor={fps}
        >
          <Gestion />
        </Series.Sequence>
        <Series.Sequence
          name="05 · Los ramales C14 y C15"
          durationInFrames={T.duracion("ramales", fps)}
          premountFor={fps}
        >
          <Ramales />
        </Series.Sequence>
        <Series.Sequence
          name="06 · El C15, hacia Bolivia"
          durationInFrames={T.duracion("c15", fps)}
          premountFor={fps}
        >
          <RamalC15 />
        </Series.Sequence>
        <Series.Sequence
          name="07 · El C14, hacia Chile"
          durationInFrames={T.duracion("c14", fps)}
          premountFor={fps}
        >
          <RamalC14 />
        </Series.Sequence>
        <Series.Sequence
          name="08 · Qué se transporta"
          durationInFrames={T.duracion("cargas", fps)}
          premountFor={fps}
        >
          <Cargas />
        </Series.Sequence>
        <Series.Sequence
          name="09 · Si no se recuperan"
          durationInFrames={T.duracion("riesgo", fps)}
          premountFor={fps}
        >
          <Riesgo />
        </Series.Sequence>
        <Series.Sequence
          name="10 · Un productor de maíz"
          durationInFrames={T.duracion("productor", fps)}
          premountFor={fps}
        >
          <Productor />
        </Series.Sequence>
        <Series.Sequence
          name="11 · Lejos de los puertos"
          durationInFrames={T.duracion("lejos", fps)}
          premountFor={fps}
        >
          <Lejos />
        </Series.Sequence>
        <Series.Sequence
          name="12 · No es solo sobre trenes"
          durationInFrames={T.duracion("conexion", fps)}
          premountFor={fps}
        >
          <Conexion />
        </Series.Sequence>
        <Series.Sequence
          name="13 · Más información"
          durationInFrames={T.duracion("muteado", fps)}
          premountFor={fps}
        >
          <Muteado />
        </Series.Sequence>
      </Series>
    </>
  );
};
