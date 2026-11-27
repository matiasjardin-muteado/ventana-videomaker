import type React from "react";
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, rebote, tramo } from "../../../diseno/animacion";
import { formatear } from "../../../diseno/numeros";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import {
  DepositoCien,
  medidasDepositoCien,
} from "../../../ilustraciones/energia/DepositoCien";
import { Surtidor } from "../../../ilustraciones/energia/Surtidor";
import { TanqueIndustrial } from "../../../ilustraciones/energia/TanqueIndustrial";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { BIOETANOL, CANA, MAIZ } from "../colores";
import { TANQUE, TANQUE_CHICO } from "../medidas";
import { T } from "../tiempos";

type NaftaProps = {
  readonly style?: React.CSSProperties;
};

const SURTIDOR = { x: 900, y: 730, escala: 1 };

// Narración: "Cada vez que cargás nafta, de cada 100 litros, 12 son de
// bioetanol, producido a partir de caña de azúcar y maíz."
//
// El depósito de la escena anterior se llena con 100 unidades; 12 cambian de
// color (6 de caña, 6 de maíz). Después se corre y aparecen los cultivos.
const NaftaInner: React.FC<NaftaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = T.marcas("nafta", fps);
  const medidas = medidasDepositoCien();

  const lleno = interpolate(frame, [0.25 * fps, m.cien + 1 * fps], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pintado = interpolate(frame, [m.doce, m.doce + 1 * fps], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // El depósito se achica y se corre para dejar lugar a los cultivos.
  const mover = tramo(frame, m.producido - 0.35 * fps, 0.8 * fps, VAIVEN);
  const tanque = {
    x: mezclar(TANQUE.x, TANQUE_CHICO.x, mover),
    y: mezclar(TANQUE.y, TANQUE_CHICO.y, mover),
    escala: mezclar(TANQUE.escala, TANQUE_CHICO.escala, mover),
  };
  const boca = { x: TANQUE.x, y: TANQUE.y - medidas.alto - 24 };
  const cargando =
    tramo(frame, 0.2 * fps, 0.3 * fps) *
    (1 - tramo(frame, m.cien + 1 * fps, 0.3 * fps));

  const cana = tramo(frame, m.cana - 0.35 * fps, 0.9 * fps);
  const maiz = tramo(frame, m.cana + 0.25 * fps, 0.9 * fps);
  const fuera = 1 - tramo(frame, durationInFrames - 0.3 * fps, 0.3 * fps);

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="ninguno">
      <Lienzo>
        {/* Surtidor que llena el depósito */}
        <g
          opacity={Math.max(0, 1 - mover * 3) * tramo(frame, 0, 0.3 * fps)}
          transform={`translate(${mover * 300} 0)`}
        >
          <Surtidor
            x={SURTIDOR.x}
            y={SURTIDOR.y}
            escala={SURTIDOR.escala}
            rotulo="NAFTA"
            color={COLOR.tinta}
            lado="izquierda"
            pico={{
              x: (boca.x + 26 - SURTIDOR.x) / SURTIDOR.escala,
              y: (boca.y - SURTIDOR.y) / SURTIDOR.escala,
            }}
            flujo={cargando}
            colorFlujo={COLOR.fosil}
            litros={lleno}
          />
        </g>

        {/* Cadena de origen: cultivos → bioetanol → nafta */}
        <g opacity={fuera}>
          <LineaFlujo
            d={`M 540 1330 C 540 1210 ${TANQUE_CHICO.x} 1230 ${TANQUE_CHICO.x} ${TANQUE_CHICO.y + 26}`}
            color={BIOETANOL}
            grosor={14}
            avance={tramo(frame, m.cana + 0.5 * fps, 0.6 * fps, VAIVEN)}
          />
          <LineaFlujo
            d="M 338 1470 C 396 1470 396 1444 448 1444"
            color={CANA}
            grosor={14}
            avance={tramo(frame, m.cana + 0.3 * fps, 0.4 * fps, VAIVEN)}
          />
          <LineaFlujo
            d="M 742 1470 C 684 1470 684 1444 632 1444"
            color={MAIZ}
            grosor={14}
            avance={tramo(frame, m.cana + 0.8 * fps, 0.4 * fps, VAIVEN)}
          />
          <g
            transform={`translate(540 1560) scale(${rebote(frame, fps, m.cana - 0.1 * fps)})`}
            opacity={tramo(frame, m.cana - 0.1 * fps, 0.2 * fps)}
          >
            <TanqueIndustrial
              ancho={190}
              alto={200}
              color={BIOETANOL}
              nivel={0.3 + 0.5 * maiz}
            />
          </g>
          <Rotulo
            x={540}
            y={1628}
            tamano={34}
            aparece={tramo(frame, m.cana + 0.1 * fps, 0.4 * fps)}
          >
            Bioetanol
          </Rotulo>
          <Campo
            x={196}
            y={1596}
            cultivo="cana"
            ancho={350}
            tamano={0.92}
            crecimiento={cana}
            opacidad={Math.min(1, cana * 4)}
          />
          <Rotulo
            x={196}
            y={1250}
            tamano={34}
            aparece={tramo(frame, m.cana, 0.4 * fps)}
          >
            Caña de azúcar
          </Rotulo>
          <Campo
            x={872}
            y={1596}
            cultivo="maiz"
            ancho={372}
            tamano={0.98}
            crecimiento={maiz}
            opacidad={Math.min(1, maiz * 4)}
          />
          <Rotulo
            x={872}
            y={1250}
            tamano={34}
            aparece={tramo(frame, m.cana + 0.6 * fps, 0.4 * fps)}
          >
            Maíz
          </Rotulo>
        </g>

        <DepositoCien
          x={tanque.x}
          y={tanque.y}
          escala={tanque.escala}
          lleno={lleno}
          pintado={pintado}
          tramos={[
            { hasta: 6, color: CANA },
            { hasta: 12, color: MAIZ },
          ]}
        />
        <Rotulo
          x={TANQUE.x}
          y={TANQUE.y + 84}
          tamano={40}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.cien, 0.4 * fps) * (1 - mover)}
        >
          100 litros de nafta
        </Rotulo>

        {/* De qué está hecho el 12 % */}
        <g opacity={fuera}>
          <rect
            x={520}
            y={812}
            width={52}
            height={52}
            rx={10}
            fill={CANA}
            opacity={tramo(frame, m.cana, 0.3 * fps)}
          />
          <Rotulo
            x={594}
            y={858}
            tamano={56}
            ancla="start"
            aparece={tramo(frame, m.cana, 0.4 * fps)}
          >
            6% caña
          </Rotulo>
          <rect
            x={520}
            y={908}
            width={52}
            height={52}
            rx={10}
            fill={MAIZ}
            opacity={tramo(frame, m.cana + 0.6 * fps, 0.3 * fps)}
          />
          <Rotulo
            x={594}
            y={954}
            tamano={56}
            ancla="start"
            aparece={tramo(frame, m.cana + 0.6 * fps, 0.4 * fps)}
          >
            6% maíz
          </Rotulo>
        </g>

        {/* Títulos */}
        <g opacity={fuera}>
          <Rotulo
            x={80}
            y={268}
            tamano={44}
            peso={600}
            color={COLOR.tintaSuave}
            ancla="start"
            aparece={tramo(frame, 0.15 * fps, 0.4 * fps)}
          >
            Cada vez que cargás nafta
          </Rotulo>
          <Rotulo
            x={72}
            y={478}
            tamano={200}
            peso={800}
            ancla="start"
            espaciado={-4}
            aparece={tramo(frame, m.doce, 0.4 * fps)}
          >
            {`${formatear(pintado)}%`}
          </Rotulo>
          <Rotulo
            x={80}
            y={566}
            tamano={66}
            peso={800}
            ancla="start"
            aparece={tramo(frame, m.bioetanol, 0.4 * fps)}
          >
            Bioetanol
          </Rotulo>
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Nafta = Interactive.withSchema({
  Component: NaftaInner,
  componentName: "<Nafta>",
  schema: {},
  wrapInSequence: true,
});
