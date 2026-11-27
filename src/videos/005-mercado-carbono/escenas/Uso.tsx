import { useCurrentFrame, useVideoConfig } from "remotion";
import { Fondo, Titulo, Certificado, Etiqueta, Nota } from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("uso").segundos / 5.9;
export const Uso = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Fondo color={C.rosa} numero="09">
      <Titulo lineas={["SE USA", "UNA SOLA VEZ"]} size={110} />
      <Certificado
        x={250}
        y={650}
        ancho={550}
        desde={0.2 * k}
        usado={f / fps > 2.1 * k}
      />
      <Etiqueta
        texto="NO PUEDE VOLVER A CONTARSE"
        x={85}
        y={1350}
        ancho={870}
        size={42}
        desde={3.1 * k}
        fondo={C.bordo}
      />
      <Nota y={1450}>Al utilizarse, el crédito queda marcado como usado.</Nota>
    </Fondo>
  );
};
