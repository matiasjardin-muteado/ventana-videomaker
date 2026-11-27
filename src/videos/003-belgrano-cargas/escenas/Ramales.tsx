import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import { SALIDA, VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Documento } from "../../../ilustraciones/simbolos/Documento";
import { C14, C15, RIESGO } from "../colores";
import { MapaSalta } from "../MapaSalta";
import { T } from "../tiempos";

type RamalesProps = {
  readonly style?: React.CSSProperties;
};

// Narración: "El problema es que la recuperación de dos ramales estratégicos
// para nuestra provincia, el C14 y el C15, no estaría garantizada como una
// obligación para el futuro concesionario."
//
// Sobre Salta se dibujan dos vías grises; cada una se pinta cuando la voz la
// nombra. Después sube el contrato del concesionario: en sus obligaciones, la
// recuperación de los dos ramales queda con un signo de pregunta, y los
// ramales del mapa se apagan. El contrato se va antes del corte, porque la
// escena siguiente sigue con el mismo mapa.
const RamalesInner: React.FC<RamalesProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("ramales", fps);

  const trazado = tramo(frame, m.ramales - 0.2 * fps, 1.4 * fps, VAIVEN);
  const apagado = tramo(frame, m.garantizada, 0.8 * fps);
  const documento =
    tramo(frame, m.garantizada - 0.5 * fps, 0.7 * fps) *
    (1 - tramo(frame, durationInFrames - 0.6 * fps, 0.45 * fps, SALIDA));
  const enDuda = (inicio: number) => tramo(frame, inicio, 0.4 * fps);

  return (
    <EscenaIlustrada style={style} entra="abajo" sale="ninguno">
      <Lienzo>
        <MapaSalta
          paises={1}
          capital={1}
          nota={tramo(frame, m.ramales, 0.5 * fps)}
          c14={{
            trazado,
            color: tramo(frame, m.c14 - 0.1 * fps, 0.6 * fps, VAIVEN),
            rotulo: tramo(frame, m.c14, 0.4 * fps),
            opacidad: mezclar(1, 0.45, apagado),
          }}
          c15={{
            trazado,
            color: tramo(frame, m.c15 - 0.1 * fps, 0.6 * fps, VAIVEN),
            rotulo: tramo(frame, m.c15, 0.4 * fps),
            opacidad: mezclar(1, 0.45, apagado),
          }}
        />
        <Rotulo
          x={80}
          y={250}
          tamano={60}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.problema - 0.1 * fps, 0.4 * fps)}
          opacidad={1 - documento * 0.6}
        >
          El problema
        </Rotulo>
        <Rotulo
          x={80}
          y={320}
          tamano={40}
          peso={700}
          ancla="start"
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.ramales, 0.4 * fps)}
          opacidad={1 - documento * 0.6}
        >
          Dos ramales estratégicos
        </Rotulo>

        {/* Las obligaciones del concesionario */}
        <g
          transform={`translate(0 ${(1 - documento) * 700})`}
          opacity={Math.min(1, documento * 2)}
        >
          <Pastilla
            x={540}
            y={1110}
            tamano={36}
            color={RIESGO}
            colorTexto={COLOR.fondo}
            aparece={tramo(frame, m.obligacion, 0.4 * fps)}
          >
            No estaría garantizada
          </Pastilla>
          <Documento
            x={540}
            y={1760}
            ancho={760}
            alto={560}
            titulo={["Obligaciones del", "concesionario"]}
            colores={{ si: COLOR.verde, no: RIESGO, duda: RIESGO }}
            puntos={[
              {
                texto: "Recuperar el ramal C14",
                estado: "duda",
                aparece: tramo(frame, m.garantizada, 0.4 * fps),
                marca: enDuda(m.obligacion),
                resalte: enDuda(m.obligacion),
              },
              {
                texto: "Recuperar el ramal C15",
                estado: "duda",
                aparece: tramo(frame, m.garantizada + 0.2 * fps, 0.4 * fps),
                marca: enDuda(m.obligacion + 0.2 * fps),
                resalte: enDuda(m.obligacion + 0.2 * fps),
              },
            ]}
          />
          {/* Color de cada ramal junto a su renglón */}
          <rect x={184} y={1430} width={12} height={42} rx={6} fill={C14} />
          <rect x={184} y={1518} width={12} height={42} rx={6} fill={C15} />
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Ramales = Interactive.withSchema({
  Component: RamalesInner,
  componentName: "<Ramales>",
  schema: {},
  wrapInSequence: true,
});
