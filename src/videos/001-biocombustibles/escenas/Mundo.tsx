import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { ComparacionPaises } from "../../../componentes/ComparacionPaises";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { BIODIESEL, BIOETANOL } from "../colores";
import { T } from "../tiempos";

type MundoProps = {
  readonly style?: React.CSSProperties;
};

// Narración: "Esto no es algo que Argentina está inventando. India ya usa 20%
// de bioetanol en sus naftas, y Brasil y Paraguay llegan al 30%."
//
// Dos comparaciones con depósitos a la misma escala. Arriba, bioetanol en
// nafta, siguiendo a la voz. Abajo, biodiésel en gasoil, que la voz no nombra:
// se arma en el hueco entre "India" y "Brasil".
const MundoInner: React.FC<MundoProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("mundo", fps);
  const abajo = m.veinte + 0.7 * fps;

  return (
    <EscenaIlustrada style={style} entra="abajo" sale="izquierda">
      <Lienzo>
        <Rotulo
          x={540}
          y={238}
          tamano={40}
          peso={700}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.esto, 0.4 * fps)}
        >
          Argentina no lo está inventando
        </Rotulo>
        <ComparacionPaises
          titulo="Bioetanol en nafta"
          color={BIOETANOL}
          y={290}
          altoDeposito={340}
          inicio={0.1 * fps}
          colorDestacado={COLOR.amarillo}
          paises={[
            {
              pais: "uruguay",
              nombre: "Uruguay",
              porcentaje: 8.5,
              nota: "mínimo",
              inicio: 0.25 * fps,
            },
            {
              pais: "argentina",
              nombre: "Argentina",
              aclaracion: "hoy",
              porcentaje: 12,
              inicio: m.argentina - 0.5 * fps,
            },
            {
              pais: "argentina",
              nombre: "Argentina",
              aclaracion: "propuesta",
              porcentaje: 15,
              desde: 12,
              inicio: m.argentina + 0.2 * fps,
              destacado: true,
            },
            {
              pais: "india",
              nombre: "India",
              porcentaje: 20,
              inicio: m.india,
              nombrado: m.india,
            },
            {
              pais: "paraguay",
              nombre: "Paraguay",
              porcentaje: 30,
              inicio: m.paraguay,
              nombrado: m.paraguay,
            },
            {
              pais: "brasil",
              nombre: "Brasil",
              porcentaje: 30,
              inicio: m.brasil,
              nombrado: m.brasil,
            },
          ]}
        />
        <ComparacionPaises
          titulo="Biodiésel en gasoil"
          color={BIODIESEL}
          y={1012}
          altoDeposito={340}
          inicio={abajo}
          colorDestacado={COLOR.amarillo}
          paises={[
            {
              pais: "paraguay",
              nombre: "Paraguay",
              porcentaje: 7,
              inicio: abajo + 0.15 * fps,
            },
            {
              pais: "argentina",
              nombre: "Argentina",
              aclaracion: "hoy",
              porcentaje: 7.5,
              inicio: abajo + 0.4 * fps,
            },
            {
              pais: "argentina",
              nombre: "Argentina",
              aclaracion: "propuesta",
              porcentaje: 10,
              desde: 7.5,
              inicio: abajo + 0.65 * fps,
              destacado: true,
            },
            {
              pais: "brasil",
              nombre: "Brasil",
              porcentaje: 15,
              inicio: abajo + 0.9 * fps,
            },
          ]}
        />
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Mundo = Interactive.withSchema({
  Component: MundoInner,
  componentName: "<Mundo>",
  schema: {},
  wrapInSequence: true,
});
