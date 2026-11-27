import { Composition, Folder } from "remotion";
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
import { T } from "./tiempos";
import { BelgranoCargas } from "./Video";

// Registro del video y de cada escena por separado, para poder abrirlas
// sueltas en la vista previa. Las duraciones salen de tiempos.ts.
export const Video003BelgranoCargas: React.FC = () => {
  return (
    <Folder name="003-belgrano-cargas">
      <Composition
        id="BelgranoCargas"
        component={BelgranoCargas}
        durationInFrames={T.total(30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="BelgranoCargas-escenas">
        <Composition
          id="BelgranoCargas-01-Gancho"
          component={Gancho}
          durationInFrames={T.duracion("gancho", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-02-Preguntas"
          component={Preguntas}
          durationInFrames={T.duracion("preguntas", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-03-Concesion"
          component={Concesion}
          durationInFrames={T.duracion("concesion", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-04-Gestion"
          component={Gestion}
          durationInFrames={T.duracion("gestion", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-05-Ramales"
          component={Ramales}
          durationInFrames={T.duracion("ramales", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-06-RamalC15"
          component={RamalC15}
          durationInFrames={T.duracion("c15", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-07-RamalC14"
          component={RamalC14}
          durationInFrames={T.duracion("c14", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-08-Cargas"
          component={Cargas}
          durationInFrames={T.duracion("cargas", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-09-Riesgo"
          component={Riesgo}
          durationInFrames={T.duracion("riesgo", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-10-Productor"
          component={Productor}
          durationInFrames={T.duracion("productor", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-11-Lejos"
          component={Lejos}
          durationInFrames={T.duracion("lejos", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-12-Conexion"
          component={Conexion}
          durationInFrames={T.duracion("conexion", 30)}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BelgranoCargas-13-Muteado"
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

export default Video003BelgranoCargas;
