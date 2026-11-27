import { Series, useVideoConfig } from "remotion";
import { Cadena } from "./escenas/Cadena";
import { Congreso } from "./escenas/Congreso";
import { Define } from "./escenas/Define";
import { Gancho } from "./escenas/Gancho";
import { Gasoil } from "./escenas/Gasoil";
import { Importar } from "./escenas/Importar";
import { Mundo } from "./escenas/Mundo";
import { Muteado } from "./escenas/Muteado";
import { Nafta } from "./escenas/Nafta";
import { Plantas } from "./escenas/Plantas";
import { Propuesta } from "./escenas/Propuesta";
import { Tres } from "./escenas/Tres";
import { Sonido } from "./Sonido";
import { T } from "./tiempos";

// Video completo: el sonido más las escenas, una detrás de otra.
// Las duraciones salen de tiempos.ts.
export const Biocombustibles: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Sonido />
      <Series>
        <Series.Sequence
          name="01 · Ya usás biocombustibles"
          durationInFrames={T.duracion("gancho", fps)}
          premountFor={fps}
        >
          <Gancho />
        </Series.Sequence>
        <Series.Sequence
          name="02 · Nafta"
          durationInFrames={T.duracion("nafta", fps)}
          premountFor={fps}
        >
          <Nafta />
        </Series.Sequence>
        <Series.Sequence
          name="03 · Gasoil"
          durationInFrames={T.duracion("gasoil", fps)}
          premountFor={fps}
        >
          <Gasoil />
        </Series.Sequence>
        <Series.Sequence
          name="04 · Del campo al tanque"
          durationInFrames={T.duracion("cadena", fps)}
          premountFor={fps}
        >
          <Cadena />
        </Series.Sequence>
        <Series.Sequence
          name="05 · Plantas y empleo"
          durationInFrames={T.duracion("plantas", fps)}
          premountFor={fps}
        >
          <Plantas />
        </Series.Sequence>
        <Series.Sequence
          name="06 · Congreso"
          durationInFrames={T.duracion("congreso", fps)}
          premountFor={fps}
        >
          <Congreso />
        </Series.Sequence>
        <Series.Sequence
          name="07 · La propuesta"
          durationInFrames={T.duracion("propuesta", fps)}
          premountFor={fps}
        >
          <Propuesta />
        </Series.Sequence>
        <Series.Sequence
          name="08 · Comparación internacional"
          durationInFrames={T.duracion("mundo", fps)}
          premountFor={fps}
        >
          <Mundo />
        </Series.Sequence>
        <Series.Sequence
          name="09 · Producir acá"
          durationInFrames={T.duracion("importar", fps)}
          premountFor={fps}
        >
          <Importar />
        </Series.Sequence>
        <Series.Sequence
          name="10 · De qué se trata"
          durationInFrames={T.duracion("tres", fps)}
          premountFor={fps}
        >
          <Tres />
        </Series.Sequence>
        <Series.Sequence
          name="11 · Qué define"
          durationInFrames={T.duracion("define", fps)}
          premountFor={fps}
        >
          <Define />
        </Series.Sequence>
        <Series.Sequence
          name="12 · Más información"
          durationInFrames={T.duracion("muteado", fps)}
          premountFor={fps}
        >
          <Muteado />
        </Series.Sequence>
      </Series>
    </>
  );
};
