import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  Fondo,
  Titulo,
  Foto,
  Huella as Pisada,
  Etiqueta,
  Nota,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("huella").segundos / 10.433333333;
export const Huella = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grande = f / fps > 7.1 * k;
  return (
    <Fondo color={C.azul} numero="02">
      <Titulo
        lineas={
          grande ? ["ALGUNAS HUELLAS", "SON GIGANTES"] : ["TODO DEJA", "HUELLA"]
        }
        size={grande ? 88 : 110}
        fondo={C.crema}
      />
      <Pisada x={365} y={575} alto={grande ? 775 : 640} color={C.bordo} />
      <Foto
        nombre={grande ? "planta-biodiesel" : "auto"}
        x={grande ? 90 : 90}
        y={grande ? 955 : 700}
        ancho={grande ? 690 : 520}
        gris
        giro={-5}
      />
      {!grande && (
        <>
          <Foto
            nombre="choclos"
            x={620}
            y={740}
            ancho={255}
            desde={1.5 * k}
            giro={8}
          />
          <Foto
            nombre="trabajador-industria"
            x={90}
            y={1020}
            ancho={370}
            desde={2 * k}
            gris
            giro={-4}
          />
        </>
      )}
      <Etiqueta
        texto={
          grande
            ? "INDUSTRIAS · TRANSPORTE"
            : "TRANSPORTAR · PRODUCIR · CONSUMIR"
        }
        x={87}
        y={1270}
        ancho={850}
        size={grande ? 42 : 37}
        desde={0.3 * k}
      />
      <Nota color={C.crema}>
        Gases de efecto invernadero. Fotos ilustrativas.
        <br />
        Tamaños de huellas conceptuales, sin escala numérica.
      </Nota>
    </Fondo>
  );
};
