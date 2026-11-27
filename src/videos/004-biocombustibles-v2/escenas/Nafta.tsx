import { evolvePath } from "@remotion/paths";
import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Cifra } from "../../../componentes/collage/Cifra";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { mezclar, rebote, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { BIO, FOSIL } from "../colores";
import { Cultivos } from "../Cultivos";
import { RAYAS_BIO } from "../estilo";
import { RECIPIENTE, RECIPIENTE_APERTURA } from "../medidas";
import { Parche } from "../Parche";
import { Pico } from "../Pico";
import { RECORTES } from "../recortes";
import { alturaDeLitros, type Capa, Recipiente } from "../Recipiente";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };


/** Bloque ampliado de los 12 litros: abajo la caña, arriba el maíz. */
const AMPLIADO = { x: 590, y: 950, ancho: 420, alto: 540 } as const;

// Narración: "Cada vez que cargás nafta, de cada 100 litros, 12 son de
// bioetanol, producido a partir de caña de azúcar y maíz."
//
// El tanque de la apertura se corre a su lugar, se vacía y se vuelve a cargar
// hasta 100 litros. Los 12 de abajo se pintan de bioetanol y se amplían: 6 de
// caña de azúcar y 6 de maíz (dato del documento del pedido).
const NaftaInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("nafta", fps);
  const p = enDos(frame);

  // El tanque viene de la apertura.
  const corre = tramo(frame, 0, 18, VAIVEN);
  const tx = mezclar(RECIPIENTE_APERTURA.x, RECIPIENTE.x, corre);
  const ty = mezclar(RECIPIENTE_APERTURA.y, RECIPIENTE.y, corre);
  const esc = mezclar(RECIPIENTE_APERTURA.escala, 1, corre);

  // Se vacía y se carga de nuevo.
  const vacia = tramo(frame, 4, 14, VAIVEN);
  const llena = tramo(frame, m.cargas, m.cien - m.cargas, (t) => t);
  const nivel = frame < m.cargas ? 100 * (1 - vacia) : 100 * llena;
  const pinta = tramo(frame, m.doce, 14, SUAVE);
  const separa = frame >= m.producido;
  const capas: Capa[] =
    frame < m.cargas
      ? [{ litros: Math.min(22, nivel) }]
      : separa
        ? [{ litros: 6 }, { litros: 6, patron: "rayas" }]
        : [{ litros: 12 * pinta }];

  const boca = { x: tx + (RECIPIENTE.ancho * esc) / 2, y: ty - 44 * esc };
  const superficie = ty + alturaDeLitros(RECIPIENTE.alto, Math.max(nivel, 1)) * esc;
  const pico = tramo(p, m.cada, 8) * (1 - tramo(p, m.cien + 6, 8));

  // Ampliación de los 12 litros.
  const banda = {
    x: RECIPIENTE.x + RECIPIENTE.ancho,
    arriba: RECIPIENTE.y + alturaDeLitros(RECIPIENTE.alto, 12),
    abajo: RECIPIENTE.y + alturaDeLitros(RECIPIENTE.alto, 0),
  };
  const guias = tramo(frame, m.producido, 14, VAIVEN);
  const guia1 = `M ${banda.x} ${banda.arriba} L ${AMPLIADO.x} ${AMPLIADO.y}`;
  const guia2 = `M ${banda.x} ${banda.abajo} L ${AMPLIADO.x} ${AMPLIADO.y + AMPLIADO.alto}`;
  const cana = tramo(p, m.cana - 6, 10, SUAVE);
  const maiz = tramo(p, m.maiz - 6, 10, SUAVE);
  const mitad = AMPLIADO.alto / 2;

  const ficha = tramo(p, m.cien - 8, 10, SUAVE);
  const sacudonFicha = temblor(frame, "ficha", 1 - ficha);

  return (
    <EscenaCollage style={style} fondo="papel" entra="ninguno" sale="izquierda" fondoEntra="abajo">
      <Recipiente
        ancho={RECIPIENTE.ancho}
        alto={RECIPIENTE.alto}
        nivel={nivel}
        capas={capas}
        colorResto={FOSIL}
        escala={tramo(frame, m.cien - 10, 10)}
        ola={frame < m.cien ? 4 : 2}
        frame={frame}
        style={{ left: tx, top: ty, scale: String(esc), transformOrigin: "0 0" }}
      >
        <Cultivos
          ancho={RECIPIENTE.ancho}
          alto={RECIPIENTE.alto}
          frame={frame}
          aparece={1 - tramo(frame, 0, 12)}
        />
      </Recipiente>
      <Pico
        x={boca.x}
        y={boca.y}
        hasta={superficie}
        caudal={frame >= m.cargas && frame < m.cien ? 1 : 0}
        color={FOSIL}
        opacidad={pico}
        frame={frame}
      />
      <Etiqueta
        x={RECIPIENTE.x + RECIPIENTE.ancho / 2}
        y={RECIPIENTE.y + 110}
        tipo="rotuladora"
        tamano={40}
        aparece={tramo(p, m.cargas, 8)}
        giro={-2}
        semilla="nafta"
      >
        Nafta
      </Etiqueta>

      {/* Ficha con el dato */}
      <Papel
        ancho={420}
        alto={600}
        color={PAPEL.blanco}
        semilla="ficha-nafta"
        rasgado={{ abajo: true }}
        altura={0.25 + (1 - ficha) * 0.6}
        style={{
          left: 590 + sacudonFicha.x,
          top: mezclar(-640, 300, ficha) + sacudonFicha.y,
          rotate: `${1.5 + sacudonFicha.giro}deg`,
        }}
      >
        <Texto x={34} y={34} tamano={30} mono color={TINTA.suave}>
          De cada
        </Texto>
        <Texto x={32} y={74} tamano={70} peso={800}>
          100 litros
        </Texto>
        <div style={{ position: "absolute", left: 34, top: 168, width: 352, height: 4, backgroundColor: TINTA.negra }} />
        <Cifra x={22} y={190} tamano={240} fondo={BIO} aparece={rebote(frame, fps, m.doce)}>
          12
        </Cifra>
        <Texto x={34} y={444} tamano={30} mono color={TINTA.suave} aparece={tramo(p, m.doce + 4, 8)}>
          son de
        </Texto>
        <Titular
          x={20}
          y={482}
          tamano={64}
          papel={null}
          renglones={[{ texto: "bioetanol", resaltado: true }]}
          aparece={[tramo(p, m.bioetanol, 8)]}
          resaltado={tramo(frame, m.bioetanol + 4, 10, VAIVEN)}
          colorResaltado={BIO}
          semilla="ficha-bio"
        />
      </Papel>

      {/* Ampliación: 6 litros de caña y 6 de maíz */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {[guia1, guia2].map((d) => {
          const e = evolvePath(guias, d);
          return (
            <path
              key={d}
              d={d}
              fill="none"
              stroke={TINTA.negra}
              strokeWidth={3}
              strokeDasharray={guias > 0 ? `10 8` : e.strokeDasharray}
              opacity={guias}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: AMPLIADO.x,
          top: AMPLIADO.y + mitad,
          width: AMPLIADO.ancho,
          height: mitad,
          backgroundColor: BIO,
          border: `4px solid ${TINTA.negra}`,
          transformOrigin: "0% 50%",
          scale: `${cana} 1`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: AMPLIADO.x,
          top: AMPLIADO.y,
          width: AMPLIADO.ancho,
          height: mitad + 4,
          background: RAYAS_BIO,
          border: `4px solid ${TINTA.negra}`,
          transformOrigin: "0% 50%",
          scale: `${maiz} 1`,
        }}
      />
      <FotoImpresa
        foto={RECORTES["cana-tallos"]}
        ancho={190}
        alto={236}
        margen={10}
        semilla="cana-nafta"
        rasgado={{ derecha: true, abajo: true }}
        altura={0.3}
        style={{
          left: AMPLIADO.x + 270,
          top: AMPLIADO.y + mitad + 22 + (1 - cana) * 40,
          rotate: "4deg",
          opacity: cana,
        }}
      />
      <Parche x={AMPLIADO.x + 22} y={AMPLIADO.y + mitad + 44} aparece={cana} semilla="p-cana">
        {["6 litros", "de caña", "de azúcar"]}
      </Parche>
      <Recorte
        foto={RECORTES.choclos}
        ancho={260}
        x={AMPLIADO.x + 380}
        y={AMPLIADO.y + 130 + (1 - maiz) * 40}
        giro={-70}
        opacidad={maiz}
        altura={0.35}
      />
      <Parche x={AMPLIADO.x + 22} y={AMPLIADO.y + 60} aparece={maiz} semilla="p-maiz">
        {["6 litros", "de maíz"]}
      </Parche>
    </EscenaCollage>
  );
};

export const Nafta = Interactive.withSchema({
  Component: NaftaInner,
  componentName: "<Nafta>",
  schema: {},
  wrapInSequence: true,
});
