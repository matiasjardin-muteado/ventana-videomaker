import { Fondo, Titulo, Foto, Etiqueta, Nota, Flecha } from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("compradores").segundos / 10.9333333;
export const Compradores = () => (
  <Fondo color={C.rosa} numero="07">
    <Titulo lineas={["¿QUIÉN COMPRA?", "EMPRESAS Y PAÍSES"]} size={90} />
    <Foto
      nombre="planta-biodiesel"
      x={70}
      y={655}
      ancho={760}
      desde={0.5 * k}
      gris
    />
    <Etiqueta
      texto="CON METAS DE REDUCCIÓN"
      x={85}
      y={1040}
      ancho={850}
      size={44}
      desde={1.3 * k}
    />
    <Flecha x={370} y={1120} ancho={250} giro={90} desde={3.9 * k} />
    <Etiqueta
      texto="NORMAS"
      x={80}
      y={1230}
      ancho={270}
      size={41}
      desde={4 * k}
      fondo={C.azul}
    />
    <Etiqueta
      texto="MERCADO"
      x={365}
      y={1230}
      ancho={280}
      size={41}
      desde={5.5 * k}
      fondo={C.verde}
    />
    <Etiqueta
      texto="COMPROMISO"
      x={655}
      y={1230}
      ancho={315}
      size={35}
      desde={7.6 * k}
      fondo={C.bordo}
    />
    <Nota y={1360}>
      Leyes y regulaciones · Clientes e inversores
      <br />
      Metas ambientales propias · Foto ilustrativa
    </Nota>
  </Fondo>
);
