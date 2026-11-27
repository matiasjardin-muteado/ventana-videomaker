import { Composition, Folder } from "remotion";
import { MercadoCarbono } from "./Video";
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
import { duracion, TOTAL } from "./estilo";
import datosVersiones from "./versiones.json";
import type { VersionesVoz } from "./voces";
const versiones = datosVersiones as VersionesVoz;
export default function Video005MercadoCarbono() {
  return (
    <Folder name="005-Mercado-de-carbono">
      <Composition
        id="MercadoCarbono"
        component={MercadoCarbono}
        durationInFrames={TOTAL}
        fps={30}
        width={1080}
        height={1920}
      />
      {versiones.valentino && (
        <Composition
          id="MercadoCarbono-Valentino"
          component={MercadoCarbono}
          defaultProps={{ voz: versiones.valentino }}
          durationInFrames={TOTAL}
          fps={30}
          width={1080}
          height={1920}
        />
      )}
      {versiones.warm && (
        <Composition
          id="MercadoCarbono-Warm"
          component={MercadoCarbono}
          defaultProps={{ voz: versiones.warm }}
          durationInFrames={TOTAL}
          fps={30}
          width={1080}
          height={1920}
        />
      )}
      {versiones.elevenlabs && (
        <Composition
          id="MercadoCarbono-ElevenLabs"
          component={MercadoCarbono}
          defaultProps={{ voz: versiones.elevenlabs }}
          durationInFrames={TOTAL}
          fps={30}
          width={1080}
          height={1920}
        />
      )}
      {versiones.matias && (
        <Composition
          id="MercadoCarbono-Matias"
          component={MercadoCarbono}
          defaultProps={{ voz: versiones.matias }}
          durationInFrames={TOTAL}
          fps={30}
          width={1080}
          height={1920}
        />
      )}
      {versiones.barbie && (
        <Composition
          id="MercadoCarbono-Barbie"
          component={MercadoCarbono}
          defaultProps={{ voz: versiones.barbie }}
          durationInFrames={TOTAL}
          fps={30}
          width={1080}
          height={1920}
        />
      )}
      <Folder name="Escenas-carbono">
        <Composition
          id="MercadoCarbono-01-Gancho"
          component={Gancho}
          durationInFrames={duracion("gancho")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-02-Huella"
          component={Huella}
          durationInFrames={duracion("huella")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-03-Reducir"
          component={Reducir}
          durationInFrames={duracion("reducir")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-04-Proyectos"
          component={Proyectos}
          durationInFrames={duracion("proyectos")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-05-Verificar"
          component={Verificar}
          durationInFrames={duracion("verificar")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-06-Credito"
          component={Credito}
          durationInFrames={duracion("credito")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-07-Compradores"
          component={Compradores}
          durationInFrames={duracion("compradores")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-08-Mercado"
          component={Mercado}
          durationInFrames={duracion("mercado")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-09-Uso"
          component={Uso}
          durationInFrames={duracion("uso")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-10-Senado"
          component={Senado}
          durationInFrames={duracion("senado")}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MercadoCarbono-11-Cierre"
          component={Cierre}
          durationInFrames={duracion("cierre")}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
  );
}
