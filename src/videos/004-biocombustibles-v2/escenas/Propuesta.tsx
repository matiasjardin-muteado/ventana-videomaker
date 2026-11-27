import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Cifra } from "../../../componentes/collage/Cifra";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { Etiqueta } from "../../../componentes/collage/Etiqueta";
import { Texto } from "../../../componentes/collage/Texto";
import { mezclar, rebote, SUAVE, tramo } from "../../../diseno/animacion";
import { enDos, TINTA } from "../../../diseno/collage";
import { BIO, FOSIL, FOSIL_OSCURO } from "../colores";
import { RAYAS_ABIERTO, RAYAS_BIO } from "../estilo";
import { RECIPIENTES_PROPUESTA } from "../medidas";
import { alturaDeLitros, Recipiente } from "../Recipiente";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const R = RECIPIENTES_PROPUESTA;
const BARRA = { x: 100, y: 1352, ancho: 880, alto: 70 } as const;

const llegadaY = (llegan: number) => (1 - llegan) * 80;

/** Columna de un combustible: hoy → propuesta, sobre su recipiente. */
const Encabezado: React.FC<{
  readonly x: number;
  readonly que: string;
  readonly hoy: string;
  readonly propuesta: string;
  readonly apareceHoy: number;
  readonly apareceNuevo: number;
  readonly activo: number;
}> = ({ x, que, hoy, propuesta, apareceHoy, apareceNuevo, activo }) => (
  <div style={{ position: "absolute", left: 0, top: 0, opacity: 0.35 + 0.65 * activo }}>
    <Texto x={x} y={252} tamano={26} mono color={TINTA.suave}>
      {que}
    </Texto>
    <Texto x={x} y={300} tamano={70} peso={800} aparece={apareceHoy} color={TINTA.suave}>
      {hoy}
    </Texto>
    <Texto x={x + (hoy.length > 3 ? 152 : 128)} y={300} tamano={70} peso={800} aparece={apareceNuevo}>
      →
    </Texto>
    <Cifra x={x + (hoy.length > 3 ? 218 : 194)} y={286} tamano={110} fondo={BIO} aparece={apareceNuevo}>
      {propuesta}
    </Cifra>
  </div>
);

// Narración: "Llevar el bioetanol en naftas del 12 al 15%. Y el biodiésel en
// gasoil del 7,5 al 10%."
//
// Los mismos recipientes de las escenas 2 y 3, lado a lado: el bioetanol
// sube de 12 a 15 litros de cada 100 y el biodiésel de 7,5 a 10. La línea
// punteada marca el nivel de hoy. Abajo, de qué se compondría el nuevo 15 %
// (dato del documento del pedido): 6 de caña, 6 de maíz y 3 abiertos a
// competencia.
const PropuestaInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("propuesta", fps);
  const p = enDos(frame);

  const llegan = tramo(p, 0, 14, SUAVE);

  // Nafta: 12 → 15.
  const hoyNafta = tramo(p, m.doce - 2, 8);
  const subeNafta = tramo(frame, m.quince, 20, SUAVE);
  const abierto = 3 * subeNafta;
  // Gasoil: 7,5 → 10.
  const gasoilActivo = tramo(frame, m.biodiesel - 6, 10);
  const hoyGasoil = tramo(p, m.siete - 2, 8);
  const subeGasoil = tramo(frame, m.diez, 20, SUAVE);
  const biodiesel = mezclar(7.5, 10, subeGasoil);

  const barra = tramo(p, m.quince + 22, 14, SUAVE);
  const partes = [
    { litros: 6, nombre: ["6 de caña", "de azúcar"], fondo: BIO },
    { litros: 6, nombre: ["6 de maíz"], fondo: RAYAS_BIO },
    { litros: 3, nombre: ["3 abiertos a", "competencia"], fondo: RAYAS_ABIERTO },
  ] as const;

  return (
    <EscenaCollage style={style} fondo="papel" fondoEntra="abajo" entra="abajo" sale="izquierda" fondoSale="izquierda">
      <Encabezado
        x={R.nafta.x - 20}
        que="Bioetanol en naftas"
        hoy="12%"
        propuesta="15%"
        apareceHoy={hoyNafta}
        apareceNuevo={rebote(frame, fps, m.quince)}
        activo={1 - 0.5 * gasoilActivo}
      />
      <Encabezado
        x={R.gasoil.x - 60}
        que="Biodiésel en gasoil"
        hoy="7,5%"
        propuesta="10%"
        apareceHoy={hoyGasoil}
        apareceNuevo={rebote(frame, fps, m.diez)}
        activo={gasoilActivo}
      />

      <Recipiente
        ancho={R.nafta.ancho}
        alto={R.nafta.alto}
        nivel={100}
        capas={[{ litros: 6 }, { litros: 6, patron: "rayas" }, { litros: abierto, patron: "abierto" }]}
        colorResto={FOSIL}
        referencia={{ litros: 12, opacidad: hoyNafta }}
        ola={1.5}
        frame={frame}
        style={{ left: R.nafta.x, top: R.nafta.y + (1 - llegan) * 80, opacity: llegan }}
      />
      <Recipiente
        ancho={R.gasoil.ancho}
        alto={R.gasoil.alto}
        nivel={100}
        capas={[{ litros: biodiesel }]}
        colorResto={FOSIL_OSCURO}
        referencia={{ litros: 7.5, opacidad: hoyGasoil }}
        ola={1.5}
        frame={frame}
        style={{
          left: R.gasoil.x,
          top: R.gasoil.y + (1 - llegan) * 80,
          opacity: llegan * (0.35 + 0.65 * gasoilActivo),
        }}
      />
      <Etiqueta x={R.nafta.x + R.nafta.ancho / 2} y={R.nafta.y + 100} tipo="rotuladora" tamano={36} aparece={llegan} giro={-2} semilla="p-nafta">
        Nafta
      </Etiqueta>
      <Etiqueta x={R.gasoil.x + R.gasoil.ancho / 2} y={R.gasoil.y + 100} tipo="rotuladora" tamano={36} aparece={llegan} giro={2} semilla="p-gasoil">
        Gasoil
      </Etiqueta>
      {/* Rótulos de la línea de hoy, adentro de cada franja */}
      <Etiqueta
        x={R.nafta.x + R.nafta.ancho / 2}
        y={R.nafta.y + llegadaY(llegan) + alturaDeLitros(R.nafta.alto, 6)}
        tamano={24}
        aparece={hoyNafta}
        semilla="hoy-n"
      >
        Hoy: 12
      </Etiqueta>
      <Etiqueta
        x={R.gasoil.x + R.gasoil.ancho / 2}
        y={R.gasoil.y + llegadaY(llegan) + alturaDeLitros(R.gasoil.alto, 3.75)}
        tamano={24}
        aparece={hoyGasoil}
        semilla="hoy-g"
      >
        Hoy: 7,5
      </Etiqueta>

      {/* El nuevo 15 % */}
      <Texto x={BARRA.x} y={BARRA.y - 46} tamano={26} mono color={TINTA.suave} aparece={barra}>
        El nuevo 15% de bioetanol sería:
      </Texto>
      {partes.map((parte, i) => {
        const desde = partes.slice(0, i).reduce((s, q) => s + q.litros, 0);
        const x = BARRA.x + (BARRA.ancho * desde) / 15;
        const ancho = (BARRA.ancho * parte.litros) / 15;
        const a = tramo(p, m.quince + 24 + i * 6, 10, SUAVE);
        return (
          <div key={parte.nombre[0]}>
            <div
              style={{
                position: "absolute",
                left: x,
                top: BARRA.y,
                width: ancho - 4,
                height: BARRA.alto,
                background: parte.fondo,
                border: `4px solid ${TINTA.negra}`,
                transformOrigin: "0% 50%",
                scale: `${a} 1`,
              }}
            />
            <Texto x={x + 4} y={BARRA.y + BARRA.alto + 12} tamano={30} peso={800} aparece={a}>
              {parte.nombre}
            </Texto>
          </div>
        );
      })}
    </EscenaCollage>
  );
};

export const Propuesta = Interactive.withSchema({
  Component: PropuestaInner,
  componentName: "<Propuesta>",
  schema: {},
  wrapInSequence: true,
});
