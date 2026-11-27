import type React from "react";
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, rebote, tramo } from "../../../diseno/animacion";
import { formatear } from "../../../diseno/numeros";
import { COLOR } from "../../../diseno/tema";
import { DepositoCien } from "../../../ilustraciones/energia/DepositoCien";
import { ABIERTO, BIODIESEL, CANA, MAIZ } from "../colores";
import { T } from "../tiempos";

type PropuestaProps = {
  readonly style?: React.CSSProperties;
};

const NAFTA = 292;
const GASOIL = 788;
const BASE = 1010;
const BIODIESEL_NUEVO = "#8CE8B5";
const BARRA = { x: 124, y: 1506, celda: 48, paso: 56 };

// Narración: "Llevar el bioetanol en naftas del 12 al 15%. Y el biodiésel en
// gasoil del 7,5 al 10%."
//
// Dos depósitos de 100 unidades: en cada uno se suman las unidades nuevas.
// Abajo, cómo se compone el nuevo 15 % de bioetanol.
const PropuestaInner: React.FC<PropuestaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("propuesta", fps);

  const bioetanol = interpolate(
    frame,
    [m.quince, m.quince + 0.8 * fps],
    [12, 15],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const biodiesel = interpolate(
    frame,
    [m.diez, m.diez + 0.8 * fps],
    [7.5, 10],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const gasoilActivo = tramo(frame, m.biodiesel - 0.3 * fps, 0.5 * fps);
  const barra = (i: number) =>
    rebote(frame, fps, m.quince + 1.1 * fps + i * 0.04 * fps);
  const leyenda = (i: number) =>
    tramo(frame, m.quince + 1.5 * fps + i * 0.2 * fps, 0.4 * fps);

  const suba = (x: number, texto: string, aparece: number) => (
    <g opacity={aparece} transform={`translate(0 ${(1 - aparece) * 20})`}>
      <path
        d={`M ${x - 150} 1362 L ${x - 128} 1326 L ${x - 106} 1362 Z`}
        fill={COLOR.tinta}
      />
      <Rotulo x={x - 88} y={1346} tamano={32} peso={800} ancla="start">
        {[texto, "porcentuales"]}
      </Rotulo>
    </g>
  );

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="arriba">
      <Lienzo>
        <Pastilla
          x={540}
          y={270}
          tamano={34}
          aparece={tramo(frame, 0.1 * fps, 0.4 * fps)}
        >
          La propuesta
        </Pastilla>

        {/* Nafta: bioetanol del 12 al 15 % */}
        <Rotulo
          x={NAFTA}
          y={556}
          tamano={50}
          peso={800}
          aparece={tramo(frame, 0.2 * fps, 0.4 * fps)}
        >
          Nafta
        </Rotulo>
        <DepositoCien
          x={NAFTA}
          y={BASE}
          escala={0.68}
          pintado={bioetanol}
          tramos={[
            { hasta: 6, color: CANA },
            { hasta: 12, color: MAIZ },
            { hasta: 15, color: ABIERTO },
          ]}
        />
        <Rotulo
          x={NAFTA}
          y={1100}
          tamano={42}
          peso={700}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.bioetanol, 0.4 * fps)}
        >
          Bioetanol
        </Rotulo>
        <Rotulo
          x={NAFTA}
          y={1226}
          tamano={128}
          peso={800}
          espaciado={-2}
          aparece={tramo(frame, m.doce, 0.4 * fps)}
        >
          {`${formatear(Math.round(bioetanol))}%`}
        </Rotulo>
        <Rotulo
          x={NAFTA}
          y={1280}
          tamano={30}
          peso={600}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.quince + 0.5 * fps, 0.4 * fps)}
        >
          Hoy: 12%
        </Rotulo>
        {suba(
          NAFTA + 40,
          "+3 puntos",
          tramo(frame, m.quince + 0.6 * fps, 0.4 * fps),
        )}

        {/* Gasoil: biodiésel del 7,5 al 10 % */}
        <g opacity={mezclar(0.35, 1, gasoilActivo)}>
          <Rotulo
            x={GASOIL}
            y={556}
            tamano={50}
            peso={800}
            aparece={tramo(frame, 0.3 * fps, 0.4 * fps)}
          >
            Gasoil
          </Rotulo>
          <DepositoCien
            x={GASOIL}
            y={BASE}
            escala={0.68}
            pintado={biodiesel}
            tramos={[
              { hasta: 7.5, color: BIODIESEL },
              { hasta: 10, color: BIODIESEL_NUEVO },
            ]}
          />
          <Rotulo
            x={GASOIL}
            y={1100}
            tamano={42}
            peso={700}
            color={COLOR.tintaSuave}
            aparece={tramo(frame, m.biodiesel, 0.4 * fps)}
          >
            Biodiésel
          </Rotulo>
          <Rotulo
            x={GASOIL}
            y={1226}
            tamano={128}
            peso={800}
            espaciado={-2}
            aparece={tramo(frame, m.siete, 0.4 * fps)}
          >
            {`${formatear(biodiesel, biodiesel > 7.5 && biodiesel < 10 ? 1 : biodiesel === 7.5 ? 1 : 0)}%`}
          </Rotulo>
          <Rotulo
            x={GASOIL}
            y={1280}
            tamano={30}
            peso={600}
            color={COLOR.tintaSuave}
            aparece={tramo(frame, m.diez + 0.5 * fps, 0.4 * fps)}
          >
            Hoy: 7,5%
          </Rotulo>
          {suba(
            GASOIL + 40,
            "+2,5 puntos",
            tramo(frame, m.diez + 0.6 * fps, 0.4 * fps),
          )}
        </g>

        {/* Cómo se compone el nuevo 15 % de bioetanol */}
        <Rotulo
          x={BARRA.x}
          y={1476}
          tamano={30}
          peso={700}
          color={COLOR.tintaSuave}
          ancla="start"
          aparece={tramo(frame, m.quince + 1 * fps, 0.4 * fps)}
        >
          El nuevo 15% de bioetanol
        </Rotulo>
        {new Array(15).fill(null).map((_, i) => (
          <rect
            key={i}
            x={BARRA.x + i * BARRA.paso + (BARRA.celda * (1 - barra(i))) / 2}
            y={BARRA.y + (BARRA.celda * (1 - barra(i))) / 2}
            width={BARRA.celda * barra(i)}
            height={BARRA.celda * barra(i)}
            rx={10}
            fill={i < 6 ? CANA : i < 12 ? MAIZ : ABIERTO}
          />
        ))}
        <rect
          x={BARRA.x}
          y={1578}
          width={30}
          height={30}
          rx={7}
          fill={CANA}
          opacity={leyenda(0)}
        />
        <Rotulo
          x={BARRA.x + 42}
          y={1604}
          tamano={30}
          ancla="start"
          aparece={leyenda(0)}
        >
          6% caña
        </Rotulo>
        <rect
          x={BARRA.x + 6 * BARRA.paso}
          y={1578}
          width={30}
          height={30}
          rx={7}
          fill={MAIZ}
          opacity={leyenda(1)}
        />
        <Rotulo
          x={BARRA.x + 6 * BARRA.paso + 42}
          y={1604}
          tamano={30}
          ancla="start"
          aparece={leyenda(1)}
        >
          6% maíz
        </Rotulo>
        <rect
          x={BARRA.x}
          y={1622}
          width={30}
          height={30}
          rx={7}
          fill={ABIERTO}
          opacity={leyenda(2)}
        />
        <Rotulo
          x={BARRA.x + 42}
          y={1648}
          tamano={30}
          ancla="start"
          aparece={leyenda(2)}
        >
          3% abierto a competencia
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Propuesta = Interactive.withSchema({
  Component: PropuestaInner,
  componentName: "<Propuesta>",
  schema: {},
  wrapInSequence: true,
});
