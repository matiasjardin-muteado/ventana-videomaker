import { Fondo, Titulo, Foto, Etiqueta, Nota } from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("senado").segundos / 7.9666667;
export const Senado = () => (
  <Fondo color={C.amarillo} numero="10">
    <Titulo lineas={["HOY SE DEBATE", "EN EL SENADO"]} size={103} />
    <Etiqueta
      texto="29 DE OCTUBRE DE 2026"
      x={100}
      y={570}
      ancho={730}
      size={43}
      fondo={C.bordo}
      desde={0.3 * k}
    />
    <Foto nombre="congreso" x={-80} y={760} ancho={1210} desde={0.5 * k} />
    <Etiqueta
      texto="PROYECTO DE LEY"
      x={90}
      y={1280}
      ancho={700}
      size={58}
      fondo={C.azul}
      desde={2.4 * k}
    />
    <Nota y={1390}>
      Marco regulatorio del mercado de carbono.
      <br />
      Senado de la Nación Argentina.
    </Nota>
  </Fondo>
);
