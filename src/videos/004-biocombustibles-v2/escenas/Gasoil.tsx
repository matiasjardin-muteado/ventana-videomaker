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
import { mezclar, rebote, SALIDA, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import { BIO, FOSIL_OSCURO } from "../colores";
import { RECIPIENTE } from "../medidas";
import { Parche } from "../Parche";
import { Pico } from "../Pico";
import { RECORTES } from "../recortes";
import { alturaDeLitros, Recipiente } from "../Recipiente";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const AMPLIADO = { x: 590, y: 950, ancho: 420, alto: 540 } as const;

// Narración: "Y cuando cargás gasoil, 7 litros y medio de cada 100 son de
// biodiésel, elaborado principalmente a partir de soja."
//
// La cámara pasa al recipiente del gasoil: llega un camión, se carga y se
// pintan 7 litros y medio. La ampliación muestra de dónde sale: la soja.
const GasoilInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("gasoil", fps);
  const p = enDos(frame);

  // Llega el camión y se va cuando aparece la soja.
  const llega = tramo(p, 6, 22, SUAVE);
  const seVa = tramo(p, m.elaborado - 12, 16, SALIDA);
  const sacudon = temblor(frame, "camion", (1 - llega) + seVa, { desplazamiento: 3, giro: 0.6 });
  const camionX = mezclar(1500, 850, llega) + seVa * 900 + sacudon.x;

  // Carga del gasoil.
  const llena = tramo(frame, m.cargas, m.siete - m.cargas - 4, (t) => t);
  const nivel = 100 * llena;
  const pinta = tramo(frame, m.siete, 14, SUAVE);
  const boca = { x: RECIPIENTE.x + RECIPIENTE.ancho / 2, y: RECIPIENTE.y - 44 };
  const superficie = RECIPIENTE.y + alturaDeLitros(RECIPIENTE.alto, Math.max(nivel, 1));
  const pico = tramo(p, m.cargas - 6, 8) * (1 - tramo(p, m.siete, 8));

  const ficha = tramo(p, m.siete - 6, 10, SUAVE);
  const sacudonFicha = temblor(frame, "ficha-g", 1 - ficha);

  // Ampliación de los 7,5 litros.
  const banda = {
    x: RECIPIENTE.x + RECIPIENTE.ancho,
    arriba: RECIPIENTE.y + alturaDeLitros(RECIPIENTE.alto, 7.5),
    abajo: RECIPIENTE.y + alturaDeLitros(RECIPIENTE.alto, 0),
  };
  const guias = tramo(frame, m.elaborado, 14, VAIVEN);
  const guia1 = `M ${banda.x} ${banda.arriba} L ${AMPLIADO.x} ${AMPLIADO.y}`;
  const guia2 = `M ${banda.x} ${banda.abajo} L ${AMPLIADO.x} ${AMPLIADO.y + AMPLIADO.alto}`;
  const bloque = tramo(p, m.elaborado + 4, 10, SUAVE);
  const soja = tramo(p, m.soja - 8, 10, SUAVE);

  return (
    <EscenaCollage style={style} fondo="papel" entra="derecha" sale="arriba" fondoSale="arriba">
      <Recipiente
        ancho={RECIPIENTE.ancho}
        alto={RECIPIENTE.alto}
        nivel={nivel}
        capas={[{ litros: 7.5 * pinta }]}
        colorResto={FOSIL_OSCURO}
        escala={1}
        ola={frame < m.siete ? 4 : 2}
        frame={frame}
        style={{ left: RECIPIENTE.x, top: RECIPIENTE.y }}
      />
      <Pico
        x={boca.x}
        y={boca.y}
        hasta={superficie}
        caudal={frame >= m.cargas && llena < 1 ? 1 : 0}
        color={FOSIL_OSCURO}
        opacidad={pico}
        frame={frame}
      />
      <Etiqueta
        x={RECIPIENTE.x + RECIPIENTE.ancho / 2}
        y={RECIPIENTE.y + 110}
        tipo="rotuladora"
        tamano={40}
        aparece={tramo(p, m.cargas, 8)}
        giro={2}
        semilla="gasoil"
      >
        Gasoil
      </Etiqueta>

      <Recorte
        foto={RECORTES.camion}
        ancho={600}
        x={camionX}
        y={1500 + sacudon.y}
        ancla="base"
        giro={sacudon.giro}
        altura={0.3}
        opacidad={seVa < 1 ? 1 : 0}
      />

      {/* Ficha con el dato */}
      <Papel
        ancho={420}
        alto={600}
        color={PAPEL.blanco}
        semilla="ficha-gasoil"
        rasgado={{ abajo: true }}
        altura={0.25 + (1 - ficha) * 0.6}
        style={{
          left: 590 + sacudonFicha.x,
          top: mezclar(-640, 300, ficha) + sacudonFicha.y,
          rotate: `${-1.5 + sacudonFicha.giro}deg`,
        }}
      >
        <Texto x={34} y={34} tamano={30} mono color={TINTA.suave}>
          De cada
        </Texto>
        <Texto x={32} y={74} tamano={70} peso={800}>
          100 litros
        </Texto>
        <div style={{ position: "absolute", left: 34, top: 168, width: 352, height: 4, backgroundColor: TINTA.negra }} />
        <Cifra x={22} y={190} tamano={240} fondo={BIO} aparece={rebote(frame, fps, m.siete)}>
          7,5
        </Cifra>
        <Texto x={34} y={444} tamano={30} mono color={TINTA.suave} aparece={tramo(p, m.siete + 4, 8)}>
          son de
        </Texto>
        <Titular
          x={20}
          y={482}
          tamano={64}
          papel={null}
          renglones={[{ texto: "biodiésel", resaltado: true }]}
          aparece={[tramo(p, m.biodiesel, 8)]}
          resaltado={tramo(frame, m.biodiesel + 4, 10, VAIVEN)}
          colorResaltado={BIO}
          semilla="ficha-biodiesel"
        />
      </Papel>

      {/* Ampliación: de dónde sale el biodiésel */}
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
              strokeDasharray={guias >= 1 ? "10 8" : e.strokeDasharray}
              strokeDashoffset={guias >= 1 ? 0 : e.strokeDashoffset}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: AMPLIADO.x,
          top: AMPLIADO.y,
          width: AMPLIADO.ancho,
          height: AMPLIADO.alto,
          backgroundColor: BIO,
          border: `4px solid ${TINTA.negra}`,
          transformOrigin: "0% 50%",
          scale: `${bloque} 1`,
        }}
      />
      <FotoImpresa
        foto={RECORTES["soja-campo"]}
        ancho={400}
        alto={190}
        margen={10}
        semilla="soja-campo"
        rasgado={{ arriba: true, izquierda: true }}
        altura={0.3}
        style={{
          left: AMPLIADO.x + 20,
          top: AMPLIADO.y + AMPLIADO.alto - 214 + (1 - soja) * 40,
          rotate: "-3deg",
          opacity: soja,
        }}
      />
      <Recorte
        foto={RECORTES["soja-vainas"]}
        ancho={190}
        x={AMPLIADO.x + 360}
        y={AMPLIADO.y + 150 + (1 - soja) * 50}
        giro={8}
        opacidad={soja}
        altura={0.35}
      />
      <Recorte
        foto={RECORTES["soja-vainas-2"]}
        ancho={150}
        x={AMPLIADO.x + 300}
        y={AMPLIADO.y + 300 + (1 - soja) * 50}
        giro={-14}
        opacidad={soja}
        altura={0.35}
      />
      <Parche x={AMPLIADO.x + 22} y={AMPLIADO.y + 30} aparece={bloque} semilla="p-biodiesel" ancho={330}>
        {["7,5 litros", "de biodiésel,", "principalmente", "de soja"]}
      </Parche>
    </EscenaCollage>
  );
};

export const Gasoil = Interactive.withSchema({
  Component: GasoilInner,
  componentName: "<Gasoil>",
  schema: {},
  wrapInSequence: true,
});
