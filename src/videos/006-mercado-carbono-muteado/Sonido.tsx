import { Audio } from "@remotion/media";
import { staticFile, useVideoConfig } from "remotion";
import datos from "./tiempos.json";
import { inicio, escena } from "./estilo";
import type { VersionVoz } from "./voces";
export const Sonido = ({ voz }: { voz?: VersionVoz }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Audio
        name={voz?.nombre ?? "Narración provisoria · Paulina"}
        src={
          staticFile(voz?.archivo ?? "005-mercado-carbono/narracion.wav") +
          `?v=${voz?.version ?? "hook2"}`
        }
        premountFor={fps}
      />
      <Audio
        name="Música original · collage retro"
        src={staticFile("006-mercado-carbono-muteado/musica.wav") + "?v=muteado1"}
        premountFor={fps}
      />
      <Audio
        name="Hook · impacto inicial"
        src={staticFile("sonidos/golpe.wav")}
        volume={0.075}
        premountFor={fps}
      />
      <Audio
        name="Hook · palabra invisible"
        src={staticFile("sonidos/papel.wav")}
        from={Math.round(0.55 * fps)}
        volume={0.08}
        premountFor={fps}
      />
      <Audio
        name="Hook · desaparece la tonelada"
        src={staticFile("sonidos/barrido.wav")}
        from={Math.round(1.32 * fps)}
        volume={0.07}
        premountFor={fps}
      />
      <Audio
        name="Hook · en un minuto"
        src={staticFile("sonidos/pop.wav")}
        from={Math.round(2.07 * fps)}
        volume={0.09}
        premountFor={fps}
      />
      <Audio
        name="Hook · entra el tema"
        src={staticFile("sonidos/rasgado.wav")}
        from={Math.round(3.55 * fps)}
        volume={0.08}
        premountFor={fps}
      />
      {datos.escenas.slice(1).map((e) => (
        <Audio
          key={e.id}
          name={`Papel · ${e.id}`}
          src={staticFile("sonidos/papel.wav")}
          from={Math.round(e.inicio * fps)}
          volume={0.085}
          premountFor={fps}
        />
      ))}
      <Audio
        name="Sello de crédito"
        src={staticFile("sonidos/sello.wav")}
        from={
          inicio("verificar") +
          Math.round(((escena("verificar").segundos * 9.6) / 12.6666667) * fps)
        }
        volume={0.14}
        premountFor={fps}
      />
      <Audio
        name="Crédito utilizado"
        src={staticFile("sonidos/sello.wav")}
        from={
          inicio("uso") +
          Math.round(((escena("uso").segundos * 2.1) / 5.9) * fps)
        }
        volume={0.16}
        premountFor={fps}
      />
    </>
  );
};
