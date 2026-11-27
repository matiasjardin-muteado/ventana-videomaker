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
import { Documento } from "../../../ilustraciones/simbolos/Documento";
import { giroPorAvance } from "../../../ilustraciones/vehiculos/Rueda";
import { RADIO_RUEDA_TREN, Tren } from "../../../ilustraciones/vehiculos/Tren";
import { INDUSTRIA, LOCOMOTORA, MAIZ } from "../colores";
import { T } from "../tiempos";

type ConcesionProps = {
  readonly style?: React.CSSProperties;
};

// Línea de tiempo: una vía con 50 durmientes, uno por año.
const VIA = { desde: 110, hasta: 970, y: 1560 };
const ANOS = 50;
const ESCALA_TREN = 0.3;
const anchoAno = (VIA.hasta - VIA.desde) / ANOS;

// Narración: "El Gobierno nacional está avanzando con la concesión del
// Belgrano Cargas por los proximos 50 AÑOS. Si, escuchaste bien 50 AÑOS."
//
// Sube el contrato del Gobierno nacional; con "concesión" se firma y se sella.
// Abajo, un tren recorre una vía de 50 durmientes mientras el contador llega a
// 50. Con "escuchaste bien", el 50 salta al frente.
const ConcesionInner: React.FC<ConcesionProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("concesion", fps);

  const documento = tramo(frame, 0, 0.9 * fps);
  const achica = tramo(frame, m.cincuenta - 0.6 * fps, 0.7 * fps, VAIVEN);
  const anos = interpolate(
    frame,
    [m.cincuenta - 0.2 * fps, m.escuchaste - 0.2 * fps],
    [0, ANOS],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: VAIVEN,
    },
  );
  const linea = tramo(frame, m.cincuenta - 0.6 * fps, 0.5 * fps);
  const frenteTren =
    VIA.desde + 40 + (anos / ANOS) * (VIA.hasta - VIA.desde - 40);
  const enfasis = rebote(frame, fps, m.otra - 0.15 * fps);
  const enfasisSuave = tramo(frame, m.escuchaste, 0.4 * fps);

  return (
    <EscenaIlustrada style={style} entra="abajo" sale="izquierda">
      <Lienzo>
        {/* El contrato */}
        <g
          transform={`translate(540 ${mezclar(1900, 1420, documento) - 470 * achica}) scale(${mezclar(1.35, 0.78, achica)}) translate(-540 0)`}
          opacity={mezclar(1, 0.5, enfasisSuave)}
        >
          <Rotulo
            x={540}
            y={-770}
            tamano={40}
            peso={700}
            color={COLOR.tintaSuave}
            aparece={tramo(frame, m.gobierno, 0.4 * fps)}
          >
            Gobierno nacional
          </Rotulo>
          <Documento
            x={540}
            y={0}
            ancho={600}
            alto={700}
            titulo={["Concesión del", "Belgrano Cargas"]}
            firma={tramo(frame, m.concesion - 0.4 * fps, 0.9 * fps, VAIVEN)}
            sello={tramo(frame, m.concesion, 0.3 * fps, SUAVE)}
            textoSello="Concesión"
          />
        </g>

        {/* Los años */}
        <g opacity={linea}>
          {new Array(ANOS).fill(null).map((_, i) => {
            const x = VIA.desde + (i + 0.5) * anchoAno;
            const pasado = anos > i;
            return (
              <rect
                key={i}
                x={x - anchoAno * 0.32}
                y={VIA.y - 2}
                width={anchoAno * 0.64}
                height={i % 10 === 9 ? 44 : 30}
                rx={3}
                fill={pasado ? COLOR.tinta : COLOR.neutro}
                opacity={pasado ? 1 : 0.6}
              />
            );
          })}
          <rect
            x={-40}
            y={VIA.y - 12}
            width={VIA.hasta + 40}
            height={9}
            rx={3}
            fill="#CDD3DA"
          />
          <Tren
            x={frenteTren - 260 * ESCALA_TREN}
            y={VIA.y - 12}
            escala={ESCALA_TREN}
            giro={giroPorAvance(frenteTren / ESCALA_TREN, RADIO_RUEDA_TREN)}
            color={LOCOMOTORA}
            luces={false}
            vagones={[
              { tipo: "tolva", carga: MAIZ },
              { tipo: "contenedor", color: INDUSTRIA },
            ]}
          />
          {[0, 10, 20, 30, 40, 50].map((ano) => (
            <Rotulo
              key={ano}
              x={VIA.desde + ano * anchoAno}
              y={VIA.y + 90}
              tamano={30}
              peso={700}
              color={anos >= ano ? COLOR.tinta : COLOR.tintaSuave}
            >
              {String(ano)}
            </Rotulo>
          ))}
          <Rotulo
            x={VIA.desde}
            y={VIA.y + 136}
            tamano={26}
            peso={600}
            color={COLOR.tintaSuave}
          >
            Hoy
          </Rotulo>
        </g>

        {/* El contador */}
        <g
          transform={`translate(540 1300) scale(${1 + enfasis * 0.25}) translate(-540 -1300)`}
          opacity={linea}
        >
          <Rotulo
            x={600}
            y={1360}
            tamano={230}
            peso={800}
            ancla="end"
            espaciado={-6}
          >
            {formatear(Math.round(anos))}
          </Rotulo>
          <Rotulo
            x={630}
            y={1360}
            tamano={92}
            peso={800}
            ancla="start"
            aparece={tramo(frame, m.anos - 0.1 * fps, 0.4 * fps)}
          >
            Años
          </Rotulo>
          <path
            d="M 330 1400 L 900 1400"
            stroke={COLOR.acento}
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={570}
            strokeDashoffset={
              570 * (1 - tramo(frame, m.otra, 0.4 * fps, VAIVEN))
            }
            opacity={enfasisSuave}
          />
        </g>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Concesion = Interactive.withSchema({
  Component: ConcesionInner,
  componentName: "<Concesion>",
  schema: {},
  wrapInSequence: true,
});
