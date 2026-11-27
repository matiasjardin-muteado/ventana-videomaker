import { Series, useVideoConfig } from "remotion";
import { Gancho } from "./escenas/Gancho";
import { Huella } from "./escenas/Huella";
import { Reducir } from "./escenas/Reducir";
import { Proyectos } from "./escenas/Proyectos";
import { Verificar } from "./escenas/Verificar";
import { Credito } from "./escenas/Credito";
import { Compradores } from "./escenas/Compradores";
import { Mercado } from "./escenas/Mercado";
import { Uso } from "./escenas/Uso";
import { Senado } from "./escenas/Senado";
import { Cierre } from "./escenas/Cierre";
import { duracion } from "./estilo";
import { Sonido } from "./Sonido";
import { Subtitulos } from "./Subtitulos";
import { PresenciaMuteado } from "./PresenciaMuteado";
import type { VersionVoz } from "./voces";
export const MercadoCarbono = ({ voz }: { voz?: VersionVoz }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Series>
        <Series.Sequence
          name="01 · La tonelada invisible"
          durationInFrames={duracion("gancho")}
          premountFor={fps}
        >
          <Gancho />
        </Series.Sequence>
        <Series.Sequence
          name="02 · La huella"
          durationInFrames={duracion("huella")}
          premountFor={fps}
        >
          <Huella />
        </Series.Sequence>
        <Series.Sequence
          name="03 · Reducir primero"
          durationInFrames={duracion("reducir")}
          premountFor={fps}
        >
          <Reducir />
        </Series.Sequence>
        <Series.Sequence
          name="04 · Los proyectos"
          durationInFrames={duracion("proyectos")}
          premountFor={fps}
        >
          <Proyectos />
        </Series.Sequence>
        <Series.Sequence
          name="05 · Verificación"
          durationInFrames={duracion("verificar")}
          premountFor={fps}
        >
          <Verificar />
        </Series.Sequence>
        <Series.Sequence
          name="06 · Un crédito una tonelada"
          durationInFrames={duracion("credito")}
          premountFor={fps}
        >
          <Credito />
        </Series.Sequence>
        <Series.Sequence
          name="07 · Los compradores"
          durationInFrames={duracion("compradores")}
          premountFor={fps}
        >
          <Compradores />
        </Series.Sequence>
        <Series.Sequence
          name="08 · El mercado"
          durationInFrames={duracion("mercado")}
          premountFor={fps}
        >
          <Mercado />
        </Series.Sequence>
        <Series.Sequence
          name="09 · Uso único"
          durationInFrames={duracion("uso")}
          premountFor={fps}
        >
          <Uso />
        </Series.Sequence>
        <Series.Sequence
          name="10 · Hoy en el Senado"
          durationInFrames={duracion("senado")}
          premountFor={fps}
        >
          <Senado />
        </Series.Sequence>
        <Series.Sequence
          name="11 · Pregunta y Muteado"
          durationInFrames={duracion("cierre")}
          premountFor={fps}
        >
          <Cierre />
        </Series.Sequence>
      </Series>
      <PresenciaMuteado />
      <Subtitulos palabras={voz?.palabras} />
      <Sonido voz={voz} />
    </>
  );
};
