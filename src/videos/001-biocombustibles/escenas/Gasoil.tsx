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
import {
  SUAVE,
  VAIVEN,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { formatear } from "../../../diseno/numeros";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Barril } from "../../../ilustraciones/energia/Barril";
import { DepositoCien } from "../../../ilustraciones/energia/DepositoCien";
import { Surtidor } from "../../../ilustraciones/energia/Surtidor";
import { TanqueIndustrial } from "../../../ilustraciones/energia/TanqueIndustrial";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { Camion } from "../../../ilustraciones/vehiculos/Camiones";
import { Cosechadora } from "../../../ilustraciones/vehiculos/Cosechadora";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { BIODIESEL, CANA, MAIZ } from "../colores";
import { TANQUE_CHICO, TANQUE_GASOIL } from "../medidas";
import { T } from "../tiempos";

type GasoilProps = {
  readonly style?: React.CSSProperties;
};

const SUELO = 1300;
const CAMION = { x: 370, escala: 1.12 };
const SURTIDOR = { x: 880, escala: 1.08 };
const CADENA = 1596;

// Narración: "Y cuando cargás gasoil, 7 litros y medio de cada 100 son de
// biodiésel, elaborado principalmente a partir de soja."
//
// El mismo depósito, ahora de gasoil: se pintan 7 unidades y media. Abajo,
// un camión carga y se arma la cadena soja → aceite → biodiésel → gasoil.
const GasoilInner: React.FC<GasoilProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("gasoil", fps);

  // El depósito viene de la escena anterior: se acomoda y pierde sus colores.
  const acomodo = tramo(frame, 0, 0.6 * fps, VAIVEN);
  const despintado = tramo(frame, 0, 0.4 * fps);
  const pintado = interpolate(frame, [m.siete, m.siete + 1 * fps], [0, 7.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const esGasoil = frame >= 0.4 * fps;

  // El camión entra desde la izquierda y carga.
  const llegada = tramo(frame, 0.1 * fps, 1.2 * fps, SUAVE);
  const camionX = mezclar(-360, CAMION.x, llegada);
  const tanqueCamion = {
    x: CAMION.x + 52 * CAMION.escala,
    y: SUELO - 41 * CAMION.escala,
  };
  const conexion = tramo(frame, 1.1 * fps, 0.6 * fps, VAIVEN);
  const pico = {
    x: mezclar(-74, (tanqueCamion.x - SURTIDOR.x) / SURTIDOR.escala, conexion),
    y: mezclar(-150, (tanqueCamion.y - SUELO) / SURTIDOR.escala, conexion),
  };

  // Cadena de origen, de a un eslabón.
  const paso = (n: number) => m.elaborado - 0.25 * fps + n * 0.55 * fps;
  const soja = tramo(frame, paso(0), 0.8 * fps);
  const cosechadoraX = mezclar(
    10,
    310,
    tramo(frame, paso(0) + 0.2 * fps, 1.6 * fps, VAIVEN),
  );

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="izquierda">
      <Lienzo>
        {/* Depósito de 100 litros */}
        <DepositoCien
          x={mezclar(TANQUE_CHICO.x, TANQUE_GASOIL.x, acomodo)}
          y={mezclar(TANQUE_CHICO.y, TANQUE_GASOIL.y, acomodo)}
          escala={mezclar(TANQUE_CHICO.escala, TANQUE_GASOIL.escala, acomodo)}
          pintado={esGasoil ? pintado : 12 * (1 - despintado)}
          tramos={
            esGasoil
              ? [{ hasta: 7.5, color: BIODIESEL }]
              : [
                  { hasta: 6, color: CANA },
                  { hasta: 12, color: MAIZ },
                ]
          }
        />
        <Rotulo
          x={TANQUE_GASOIL.x}
          y={TANQUE_GASOIL.y + 66}
          tamano={34}
          color={COLOR.tintaSuave}
          aparece={tramo(frame, m.cien, 0.4 * fps)}
        >
          100 litros de gasoil
        </Rotulo>

        {/* Camión cargando */}
        <rect x={-100} y={SUELO} width={1280} height={5} fill="#2B2E34" />
        <g opacity={tramo(frame, 0.1 * fps, 0.3 * fps)}>
          <Surtidor
            x={SURTIDOR.x}
            y={SUELO}
            escala={SURTIDOR.escala}
            rotulo="GASOIL"
            color={COLOR.tinta}
            lado="izquierda"
            pico={pico}
            flujo={tramo(frame, 1.7 * fps, 0.3 * fps)}
            colorFlujo={COLOR.fosil}
            litros={Math.max(0, (frame - 1.7 * fps) / fps) * 12}
          />
        </g>
        <Camion
          x={camionX}
          y={SUELO}
          escala={CAMION.escala}
          giro={giroPorAvance(camionX - CAMION.x, 32 * CAMION.escala)}
          luces={false}
        />

        {/* Soja → aceite → biodiésel → gasoil */}
        <LineaFlujo
          d={`M 286 ${CADENA - 76} L 346 ${CADENA - 76}`}
          color={BIODIESEL}
          grosor={14}
          avance={tramo(frame, paso(1) - 0.2 * fps, 0.3 * fps)}
        />
        <LineaFlujo
          d={`M 478 ${CADENA - 76} L 566 ${CADENA - 76}`}
          color={BIODIESEL}
          grosor={14}
          avance={tramo(frame, paso(2) - 0.2 * fps, 0.3 * fps)}
        />
        <LineaFlujo
          d={`M 746 ${CADENA - 76} L 838 ${CADENA - 76}`}
          color={BIODIESEL}
          grosor={14}
          avance={tramo(frame, paso(3) - 0.2 * fps, 0.3 * fps)}
        />

        <Campo
          x={160}
          y={CADENA - 8}
          cultivo="soja"
          ancho={250}
          tamano={0.74}
          crecimiento={soja}
          opacidad={Math.min(1, soja * 4)}
        />
        <Cosechadora
          x={cosechadoraX}
          y={CADENA}
          escala={0.36}
          giro={giroPorAvance(cosechadoraX, 58 * 0.36)}
          molinete={frame * 9}
          opacidad={
            tramo(frame, paso(0) + 0.2 * fps, 0.2 * fps) *
            (1 - tramo(frame, paso(0) + 1.6 * fps, 0.2 * fps))
          }
        />
        <Rotulo
          x={160}
          y={CADENA + 56}
          tamano={32}
          aparece={tramo(frame, paso(0), 0.4 * fps)}
        >
          Soja
        </Rotulo>

        <g
          transform={`translate(412 ${CADENA}) scale(${rebote(frame, fps, paso(1))})`}
          opacity={tramo(frame, paso(1), 0.15 * fps)}
        >
          <Barril escala={1} color="#D9A441" />
        </g>
        <Rotulo
          x={412}
          y={CADENA + 56}
          tamano={32}
          aparece={tramo(frame, paso(1), 0.4 * fps)}
        >
          Aceite
        </Rotulo>

        <g
          transform={`translate(656 ${CADENA}) scale(${rebote(frame, fps, paso(2))})`}
          opacity={tramo(frame, paso(2), 0.15 * fps)}
        >
          <TanqueIndustrial ancho={160} alto={166} color={BIODIESEL} />
        </g>
        <Rotulo
          x={656}
          y={CADENA + 56}
          tamano={32}
          aparece={tramo(frame, paso(2), 0.4 * fps)}
        >
          Biodiésel
        </Rotulo>

        <g
          transform={`translate(912 ${CADENA}) scale(${rebote(frame, fps, paso(3))})`}
          opacity={tramo(frame, paso(3), 0.15 * fps)}
        >
          <Surtidor escala={0.6} rotulo="GASOIL" color={COLOR.tinta} />
        </g>
        <Rotulo
          x={912}
          y={CADENA + 56}
          tamano={32}
          aparece={tramo(frame, paso(3), 0.4 * fps)}
        >
          Gasoil
        </Rotulo>

        {/* Títulos */}
        <Rotulo
          x={80}
          y={268}
          tamano={44}
          peso={600}
          color={COLOR.tintaSuave}
          ancla="start"
          aparece={tramo(frame, 0.15 * fps, 0.4 * fps)}
        >
          Y cuando cargás gasoil
        </Rotulo>
        <Rotulo
          x={72}
          y={478}
          tamano={200}
          peso={800}
          ancla="start"
          espaciado={-4}
          aparece={tramo(frame, m.siete, 0.4 * fps)}
        >
          {`${formatear(pintado, pintado >= 7.5 ? 1 : 0)}%`}
        </Rotulo>
        <Rotulo
          x={80}
          y={566}
          tamano={66}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.biodiesel, 0.4 * fps)}
        >
          Biodiésel
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Gasoil = Interactive.withSchema({
  Component: GasoilInner,
  componentName: "<Gasoil>",
  schema: {},
  wrapInSequence: true,
});
