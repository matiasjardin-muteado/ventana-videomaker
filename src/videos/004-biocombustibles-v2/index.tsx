import { Composition, Folder } from "remotion";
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
import { T } from "./tiempos";
import { BiocombustiblesV2 } from "./Video";

// Registro del video y de cada escena por separado, para poder abrirlas
// sueltas en la vista previa. Las duraciones salen de tiempos.ts.
export const Video004BiocombustiblesV2: React.FC = () => {
  return (
    <Folder name="004-biocombustibles-v2">
      <Composition
        id="BiocombustiblesV2"
        component={BiocombustiblesV2}
        durationInFrames={T.total(30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="BiocombustiblesV2-escenas">
        <Composition
          id="BiocombustiblesV2-01-Gancho"
          component={Gancho}
          durationInFrames={T.duracion("gancho", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-02-Nafta"
          component={Nafta}
          durationInFrames={T.duracion("nafta", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-03-Gasoil"
          component={Gasoil}
          durationInFrames={T.duracion("gasoil", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-04-Cadena"
          component={Cadena}
          durationInFrames={T.duracion("cadena", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-05-Plantas"
          component={Plantas}
          durationInFrames={T.duracion("plantas", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-06-Congreso"
          component={Congreso}
          durationInFrames={T.duracion("congreso", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-07-Propuesta"
          component={Propuesta}
          durationInFrames={T.duracion("propuesta", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-08-Mundo"
          component={Mundo}
          durationInFrames={T.duracion("mundo", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-09-Importar"
          component={Importar}
          durationInFrames={T.duracion("importar", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-10-Tres"
          component={Tres}
          durationInFrames={T.duracion("tres", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-11-Define"
          component={Define}
          durationInFrames={T.duracion("define", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BiocombustiblesV2-12-Muteado"
          component={Muteado}
          durationInFrames={T.duracion("muteado", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
  );
};

export default Video004BiocombustiblesV2;
