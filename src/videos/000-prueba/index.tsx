import { Composition, Folder } from "remotion";
import { Cierre } from "./escenas/Cierre";
import { Flujo } from "./escenas/Flujo";
import { Portada } from "./escenas/Portada";
import { Prueba } from "./Video";

// Registro del video y de cada escena por separado, para poder abrirlas
// sueltas en la vista previa.
export const Video000Prueba: React.FC = () => {
  return (
    <Folder name="000-prueba">
      <Composition
        id="Prueba"
        component={Prueba}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Prueba-escenas">
        <Composition
          id="Prueba-Portada"
          component={Portada}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Prueba-Flujo"
          component={Flujo}
          durationInFrames={260}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Prueba-Cierre"
          component={Cierre}
          durationInFrames={130}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
  );
};

export default Video000Prueba;
