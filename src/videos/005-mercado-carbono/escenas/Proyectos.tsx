import {
  Fondo,
  Titulo,
  Postal,
  Suelo,
  TanqueMetano,
  Molino,
  Foto,
  Etiqueta,
  Nota,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("proyectos").segundos / 11.5333333;
export const Proyectos = () => (
  <Fondo color={C.rosa} numero="04">
    <Titulo lineas={["¿QUIÉN GENERA", "LAS REDUCCIONES?"]} size={89} />
    <Postal
      archivo="005-mercado-carbono/fotos/bosque.jpg"
      x={85}
      y={580}
      ancho={390}
      alto={290}
      desde={0.4 * k}
    />
    <Etiqueta texto="BOSQUES" x={105} y={815} ancho={300} desde={0.8 * k} />
    <Suelo x={560} y={620} ancho={370} desde={1.1 * k} />
    <Etiqueta texto="SUELOS" x={575} y={815} ancho={310} desde={1.3 * k} />
    <TanqueMetano x={40} y={1010} ancho={330} desde={2 * k} />
    <Etiqueta
      texto="RESIDUOS"
      x={65}
      y={1280}
      ancho={300}
      desde={2.2 * k}
      size={37}
    />
    <Molino x={360} y={930} alto={340} desde={2.6 * k} />
    <Etiqueta
      texto="ENERGÍA"
      x={365}
      y={1280}
      ancho={270}
      desde={2.8 * k}
      size={37}
    />
    <Foto
      nombre="planta-biodiesel"
      x={655}
      y={1100}
      ancho={340}
      desde={3.1 * k}
      gris
    />
    <Etiqueta
      texto="TECNOLOGÍA"
      x={650}
      y={1280}
      ancho={310}
      desde={3.3 * k}
      size={34}
    />
    <Nota>
      Proyectos capaces de evitar, reducir o capturar gases.
      <br />
      Fotos ilustrativas.
    </Nota>
  </Fondo>
);
