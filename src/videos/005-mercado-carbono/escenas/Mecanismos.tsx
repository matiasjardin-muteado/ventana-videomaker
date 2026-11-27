import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  Fondo,
  Titulo,
  Arbol,
  Suelo,
  TanqueMetano,
  Molino,
  Gas,
  Flecha,
  Etiqueta,
  Nota,
  Postal,
} from "../Piezas";
import { C } from "../estilo";
export const Mecanismos = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f / fps;
  const n = s < 3.62 ? 0 : s < 5.27 ? 1 : s < 8.46 ? 2 : 3;
  const titulos = [
    ["CAPTURAR", "MIENTRAS CRECE"],
    ["ALMACENAR", "EN EL SUELO"],
    ["ATRAPAR", "ANTES DEL AIRE"],
    ["EVITAR", "EMISIONES"],
  ];
  const textos = [
    "Un árbol absorbe CO₂",
    "El suelo conserva carbono",
    "Capturar metano",
    "Reemplazar una fuente contaminante",
  ];
  return (
    <Fondo color={n % 2 ? C.azul : C.amarillo} numero="05">
      <Titulo key={n} lineas={titulos[n]} size={92} desde={0} />
      {n === 0 && (
        <>
          <Arbol x={300} y={650} alto={720} />
          <Gas texto="CO₂" x={90} y={680} />
          <Flecha x={100} y={810} ancho={230} giro={45} />
          <Gas texto="CO₂" x={750} y={790} />
          <Flecha x={680} y={940} ancho={210} giro={145} />
        </>
      )}
      {n === 1 && (
        <>
          <Suelo x={95} y={895} ancho={860} />
          <Gas texto="CARBONO" x={290} y={670} ancho={390} />
          <Flecha x={370} y={795} ancho={260} giro={90} color={C.crema} />
        </>
      )}
      {n === 2 && (
        <>
          <TanqueMetano x={80} y={900} ancho={880} />
          <Gas texto="CH₄" x={270} y={650} />
          <Flecha x={280} y={790} ancho={270} giro={90} />
          <Etiqueta
            texto="METANO"
            x={500}
            y={680}
            ancho={340}
            fondo={C.rosa}
            color={C.tinta}
          />
        </>
      )}
      {n === 3 && (
        <>
          <Postal
            archivo="005-mercado-carbono/fotos/renovables.jpg"
            x={410}
            y={730}
            ancho={540}
            alto={470}
            giro={5}
          />
          <Molino x={80} y={650} alto={660} />
          <Etiqueta
            texto="EÓLICA + SOLAR"
            x={520}
            y={1190}
            ancho={415}
            size={40}
            fondo={C.amarillo}
            color={C.tinta}
          />
        </>
      )}
      <Etiqueta
        texto={textos[n]}
        x={85}
        y={1310}
        ancho={870}
        size={n === 3 ? 39 : 46}
        fondo={C.crema}
        color={C.tinta}
        giro={-1}
      />
      <Nota color={n % 2 ? C.crema : C.tinta} y={1420}>
        Distintos proyectos. Menos gases en la atmósfera.
        {n === 3 && (
          <>
            <br />
            Foto ilustrativa.
          </>
        )}
      </Nota>
    </Fondo>
  );
};
