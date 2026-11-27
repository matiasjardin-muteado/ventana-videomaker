import { useCurrentFrame, useVideoConfig } from "remotion";
import { tramo } from "../../../diseno/animacion";
import {
  Fondo,
  Titulo,
  Huella,
  Foto,
  Etiqueta,
  Nota,
  Flecha,
  Molino,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("reducir").segundos / 14.46666667;
export const Reducir = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const compensar = escena("reducir").frases[1].inicio;
  const restante = f / fps >= compensar;
  const escala = 1 - 0.55 * tramo(f, 0.5 * fps, 1.6 * fps);
  return (
    <Fondo color={C.amarillo} numero="03">
      <Titulo
        lineas={
          restante ? ["COMPENSAR", "LO QUE QUEDA"] : ["PRIMERO,", "REDUCIR"]
        }
        size={106}
      />
      <Huella x={90} y={635} alto={690} escala={escala} color={C.bordo} />
      <Foto
        nombre="planta-biodiesel"
        x={32}
        y={1120}
        ancho={480}
        gris
        desde={0.3 * k}
      />
      <Molino x={560} y={680} alto={410} desde={1.3 * k} />
      <Etiqueta
        texto="ENERGÍA LIMPIA"
        x={500}
        y={1060}
        ancho={420}
        desde={1.7 * k}
        size={38}
      />
      <Etiqueta
        texto="MEJOR TRANSPORTE"
        x={410}
        y={1150}
        ancho={510}
        desde={3.4 * k}
        size={38}
        fondo={C.azul}
      />
      <Etiqueta
        texto="MEJORES PROCESOS"
        x={430}
        y={1240}
        ancho={490}
        desde={5.1 * k}
        size={38}
        fondo={C.verde}
      />
      {restante && (
        <>
          <Flecha x={160} y={930} ancho={260} giro={90} desde={compensar} />
          <Etiqueta
            texto="EMISIONES RESTANTES"
            x={82}
            y={580}
            ancho={800}
            desde={compensar}
            size={47}
            fondo={C.rosa}
            color={C.tinta}
          />
        </>
      )}
      <Nota>
        Primero reducir todo lo posible.
        <br />
        Esquema conceptual. Foto ilustrativa.
      </Nota>
    </Fondo>
  );
};
