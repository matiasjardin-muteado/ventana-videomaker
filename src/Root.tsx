import type React from "react";
import { Biblioteca } from "./ilustraciones/Galeria";

// Los videos se registran solos: cada carpeta de `src/videos/` que tenga un
// `index.tsx` con un `export default` aparece en la vista previa. Así, sumar
// un video no obliga a tocar ningún archivo compartido.
const videos = require.context("./videos", true, /^\.\/[^/]+\/index\.tsx$/);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {videos
        .keys()
        .sort()
        .reverse()
        .map((ruta) => {
          const Registro = videos(ruta).default;
          return <Registro key={ruta} />;
        })}
      <Biblioteca />
    </>
  );
};
