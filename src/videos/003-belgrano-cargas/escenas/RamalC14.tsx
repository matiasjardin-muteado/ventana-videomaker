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
import { Ventana } from "../../../componentes/Ventana";
import {
  VAIVEN,
  limitar,
  mezclar,
  rebote,
  tramo,
} from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Cordillera } from "../../../ilustraciones/lugares/Cordillera";
import { PasoFronterizo } from "../../../ilustraciones/lugares/PasoFronterizo";
import { Agua, Puerto } from "../../../ilustraciones/lugares/Puerto";
import { Bandera } from "../../../ilustraciones/simbolos/Bandera";
import { Barco } from "../../../ilustraciones/vehiculos/Barco";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import { C14, INDUSTRIA, LOCOMOTORA, MINERAL, VAGON_MINERAL } from "../colores";
import { MapaSalta } from "../MapaSalta";
import { enPantalla } from "../mapa";
import { LUGAR, MAPA_SALTA, VENTANA } from "../medidas";
import { T } from "../tiempos";

type RamalC14Props = {
  readonly style?: React.CSSProperties;
};

// Vista lateral hacia el oeste: el tren va de derecha a izquierda, como en el
// mapa. A la izquierda de todo, el océano.
const MUNDO = 3600;
const SUELO = 470;
const ESCALA_TREN = 0.5;
const PASO_X = 1300;
const COSTA = 760;
const SALIDA_TREN = 3100;

// Narración: "El C14, en cambio, conecta Salta con Chile a través del paso de
// Socompa, una conexión fundamental para la integración comercial con el
// Pacífico."
//
// El C15 se apaga y se enciende el C14. Un tren con minerales y contenedores
// sale de Salta hacia el oeste: en el mapa llega a Socompa y en la vista
// lateral sube a la cordillera y cruza el paso. Después la vista sigue hasta
// el océano Pacífico, donde espera un barco.
const RamalC14Inner: React.FC<RamalC14Props> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("c14", fps);

  const cambio = tramo(frame, 0, 0.6 * fps, VAIVEN);
  const avance = interpolate(
    frame,
    [m.c14 + 0.2 * fps, m.socompa + 0.5 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const trenX = interpolate(avance, [0, 1], [SALIDA_TREN, PASO_X - 380]);
  const giro = giroPorAvance(
    (SALIDA_TREN - trenX) / ESCALA_TREN,
    RADIO_RUEDA_TREN,
  );
  const barrera = tramo(frame, m.chile + 0.4 * fps, 0.6 * fps, VAIVEN);
  const siguiendo = limitar(trenX - 420, 0, MUNDO - VENTANA.ancho);
  const alOceano = tramo(frame, m.pacifico - 1.2 * fps, 1.3 * fps, VAIVEN);
  const camara = mezclar(siguiendo, 0, alOceano);

  const socompa = enPantalla(LUGAR.socompa, MAPA_SALTA);

  return (
    <EscenaIlustrada style={style} entra="ninguno" sale="izquierda">
      <Lienzo>
        <MapaSalta
          paises={1}
          capital={1}
          nota={1}
          c14={{
            trazado: 1,
            color: 1,
            rotulo: 1,
            opacidad: mezclar(0.3, 1, cambio),
            tren: frame >= m.c14 ? avance : -1,
          }}
          c15={{
            trazado: 1,
            color: 1,
            rotulo: 1,
            opacidad: mezclar(1, 0.3, cambio),
          }}
        />
        {/* Chile y Socompa */}
        <g opacity={tramo(frame, m.chile, 0.4 * fps)}>
          <circle
            cx={socompa.x}
            cy={socompa.y}
            r={22}
            fill="none"
            stroke={C14}
            strokeWidth={6}
          />
          <Bandera
            x={socompa.x + 30}
            y={socompa.y - 90}
            pais="chile"
            ancho={100}
            escala={rebote(frame, fps, m.chile)}
          />
        </g>
        <Pastilla
          x={330}
          y={socompa.y + 80}
          tamano={32}
          color={C14}
          colorTexto={COLOR.fondo}
          aparece={tramo(frame, m.socompa - 0.1 * fps, 0.4 * fps)}
        >
          Paso de Socompa
        </Pastilla>
        <Rotulo
          x={80}
          y={930}
          tamano={40}
          peso={800}
          ancla="start"
          aparece={tramo(frame, m.fundamental, 0.4 * fps)}
        >
          {["Integración comercial", "con el Pacífico"]}
        </Rotulo>

        {/* Vista lateral */}
        <Ventana {...VENTANA}>
          <g transform={`translate(${-camara} 0)`}>
            <Agua x={-100} y={SUELO + 30} ancho={COSTA + 140} alto={200} />
            <Barco x={330} y={SUELO + 34} escala={0.62} espejo />
            <Puerto x={COSTA - 90} y={SUELO + 30} escala={0.7} />
            <rect
              x={COSTA}
              y={SUELO}
              width={MUNDO}
              height={200}
              fill="#1E1B17"
            />
            <Cordillera
              x={COSTA + 300}
              y={SUELO}
              ancho={MUNDO - COSTA - 200}
              alto={440}
              picos={8}
              nieve={1}
              semilla="c14-andes"
            />
            <PasoFronterizo
              x={PASO_X}
              y={SUELO - 6}
              escala={0.95}
              pais="chile"
              cartel="SOCOMPA"
              abierta={barrera}
            />
            <rect
              x={COSTA - 40}
              y={SUELO - 8}
              width={MUNDO}
              height={8}
              fill="#CDD3DA"
            />
            <rect
              x={COSTA - 40}
              y={SUELO}
              width={MUNDO}
              height={14}
              fill="#3E3128"
            />
            <Tren
              x={trenX}
              y={SUELO - 8}
              escala={ESCALA_TREN}
              espejo
              giro={giro}
              humo={1}
              color={LOCOMOTORA}
              vagones={[
                { tipo: "mineral", color: VAGON_MINERAL, carga: MINERAL },
                { tipo: "contenedor", color: INDUSTRIA },
                { tipo: "mineral", color: VAGON_MINERAL, carga: MINERAL },
              ]}
            />
            <Rotulo
              x={COSTA / 2}
              y={SUELO + 130}
              tamano={34}
              peso={800}
              aparece={tramo(frame, m.pacifico - 0.2 * fps, 0.4 * fps)}
            >
              Océano Pacífico
            </Rotulo>
          </g>
          <rect
            x={0}
            y={0}
            width={VENTANA.ancho}
            height={70}
            fill={COLOR.fondoAlto}
            opacity={0.85}
          />
          <rect x={30} y={22} width={14} height={32} rx={7} fill={C14} />
          <Rotulo x={58} y={48} tamano={30} peso={800} ancla="start">
            Ramal C14
          </Rotulo>
          <Rotulo
            x={VENTANA.ancho - 36}
            y={48}
            tamano={26}
            peso={600}
            ancla="end"
            color={COLOR.tintaSuave}
          >
            Pacífico ← Chile ← Salta
          </Rotulo>
        </Ventana>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const RamalC14 = Interactive.withSchema({
  Component: RamalC14Inner,
  componentName: "<RamalC14>",
  schema: {},
  wrapInSequence: true,
});
