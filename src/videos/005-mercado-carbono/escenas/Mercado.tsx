import { useCurrentFrame, useVideoConfig } from "remotion";
import { tramo } from "../../../diseno/animacion";
import {
  Fondo,
  Titulo,
  Foto,
  Postal,
  Certificado,
  Etiqueta,
  Nota,
  Flecha,
  Huella,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("mercado").segundos / 15.3;
export const Mercado = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const compra = f / fps > 2.83 * k;
  const intercambio = f / fps > 9.14 * k;
  const viaje = tramo(f, 3 * k * fps, 4 * k * fps);
  return (
    <Fondo color={C.azul} numero="08">
      <Titulo
        lineas={
          intercambio
            ? ["ESO ES EL", "MERCADO DE CARBONO"]
            : ["REDUCIR PRIMERO.", "COMPENSAR DESPUÉS."]
        }
        size={intercambio ? 83 : 85}
        fondo={C.amarillo}
      />
      <Postal
        archivo="005-mercado-carbono/fotos/bosque.jpg"
        x={75}
        y={680}
        ancho={430}
        alto={350}
        desde={0.4 * k}
      />
      <Foto
        nombre="planta-biodiesel"
        x={570}
        y={790}
        ancho={470}
        gris
        desde={0.5 * k}
      />
      <Etiqueta
        texto="PROYECTO"
        x={90}
        y={1030}
        ancho={350}
        desde={0.5 * k}
        size={42}
      />
      <Etiqueta
        texto="COMPRADOR"
        x={595}
        y={1030}
        ancho={350}
        desde={0.5 * k}
        size={42}
      />
      <Huella x={790} y={1140} alto={200} color={C.bordo} desde={0.5 * k} />
      {compra && (
        <>
          <Certificado
            x={200 + 460 * viaje}
            y={690 - 100 * Math.sin(viaje * Math.PI)}
            ancho={240}
            desde={2.83 * k}
            giro={-6 + viaje * 12}
          />
          <Flecha
            x={440}
            y={1115}
            ancho={280}
            color={C.crema}
            desde={3.3 * k}
          />
          <Etiqueta
            texto="CRÉDITO VERIFICADO"
            x={200}
            y={1205}
            ancho={580}
            desde={3.8 * k}
            size={37}
            fondo={C.crema}
            color={C.tinta}
          />
        </>
      )}
      {intercambio && (
        <>
          <Flecha
            x={400}
            y={1310}
            ancho={300}
            giro={180}
            color={C.amarillo}
            desde={9.2 * k}
          />
          <Etiqueta
            texto="PAGO AL PROYECTO"
            x={90}
            y={1335}
            ancho={500}
            desde={9.4 * k}
            size={36}
            fondo={C.amarillo}
            color={C.tinta}
          />
        </>
      )}
      <Nota y={1440} color={C.crema}>
        Se compensa parte de las emisiones restantes.
        <br />
        Fotos ilustrativas. Esquema del intercambio.
      </Nota>
    </Fondo>
  );
};
