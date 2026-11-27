import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  Fondo,
  Titulo,
  Certificado,
  Etiqueta,
  Nota,
  Gas,
  Flecha,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("credito").segundos / 12.5333333;
export const Credito = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const equivalente = f / fps > 6.39 * k;
  return (
    <Fondo color={C.amarillo} numero="06">
      <Titulo lineas={["1 CRÉDITO =", "1 TONELADA"]} size={116} />
      <Certificado x={320} y={600} ancho={440} desde={0.3 * k} />
      {equivalente && (
        <>
          <Gas texto="CO₂" x={80} y={690} />
          <Gas texto="CH₄" x={795} y={850} />
          <Flecha x={110} y={845} ancho={190} giro={20} />
          <Flecha x={750} y={1000} ancho={160} giro={160} />
        </>
      )}
      <Etiqueta
        texto="EVITADA · REDUCIDA · RETIRADA"
        x={85}
        y={1210}
        ancho={870}
        size={40}
        desde={1.2 * k}
      />
      <Etiqueta
        texto="CO₂e: UNA MEDIDA COMÚN"
        x={85}
        y={1310}
        ancho={870}
        size={43}
        desde={6.39 * k}
        fondo={C.azul}
      />
      <Nota y={1410} size={32}>
        Se los conoce como bonos.
        <br />
        Técnicamente son créditos de carbono.
      </Nota>
    </Fondo>
  );
};
