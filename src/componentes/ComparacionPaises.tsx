import { useCurrentFrame, useVideoConfig } from "remotion";
import { VAIVEN, mezclar, rebote, tramo } from "../diseno/animacion";
import { formatear } from "../diseno/numeros";
import { COLOR } from "../diseno/tema";
import { Deposito } from "../ilustraciones/energia/Deposito";
import { Bandera, type Pais } from "../ilustraciones/simbolos/Bandera";
import { Rotulo } from "./Rotulo";

export type PaisComparado = {
  readonly pais: Pais;
  readonly nombre: string;
  /** Aclaración debajo del nombre: "hoy", "propuesta"… */
  readonly aclaracion?: string;
  readonly porcentaje: number;
  /** Si se indica, el depósito arranca en este valor y sube al porcentaje. */
  readonly desde?: number;
  /** Texto chico debajo de la cifra: "mínimo"… */
  readonly nota?: string;
  /** Frame de la escena en que aparece y se llena. */
  readonly inicio: number;
  /** Lo destaca de forma permanente (borde y halo de color). */
  readonly destacado?: boolean;
  /** Frame de la escena en que la voz lo nombra: hace un pulso. */
  readonly nombrado?: number;
};

type ComparacionPaisesProps = {
  readonly titulo: string;
  readonly paises: readonly PaisComparado[];
  /** Color del líquido que se compara. */
  readonly color: string;
  /** Borde superior del bloque. */
  readonly y: number;
  /** Frame de la escena en que aparece el título. */
  readonly inicio?: number;
  readonly x?: number;
  readonly ancho?: number;
  /** Alto de cada depósito. Es la escala común: equivale al 100 %. */
  readonly altoDeposito?: number;
  readonly colorDestacado?: string;
};

// Comparación entre países con depósitos a la misma escala: cada uno muestra
// qué parte del combustible es el líquido comparado. Ocupa unos 630 px de alto
// con los valores por defecto.
export const ComparacionPaises: React.FC<ComparacionPaisesProps> = ({
  titulo,
  paises,
  color,
  y,
  inicio = 0,
  x = 540,
  ancho = 960,
  altoDeposito = 300,
  colorDestacado = COLOR.tinta,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const columna = Math.min(190, ancho / paises.length);
  const primera = x - (columna * (paises.length - 1)) / 2;
  const base = y + 222 + altoDeposito;

  return (
    <g>
      <rect
        x={x - 460}
        y={y + 6}
        width={30}
        height={30}
        rx={7}
        fill={color}
        opacity={tramo(frame, inicio, 0.3 * fps)}
      />
      <Rotulo
        x={x - 460 + 46}
        y={y + 34}
        tamano={38}
        peso={800}
        ancla="start"
        aparece={tramo(frame, inicio, 0.4 * fps)}
      >
        {titulo}
      </Rotulo>
      {paises.map((pais, i) => {
        const cx = primera + i * columna;
        const entra = tramo(frame, pais.inicio, 0.35 * fps);
        const llenado = tramo(
          frame,
          pais.inicio + 0.1 * fps,
          0.9 * fps,
          VAIVEN,
        );
        const valor = mezclar(pais.desde ?? 0, pais.porcentaje, llenado);
        const pulso =
          pais.nombrado === undefined
            ? 0
            : Math.sin(
                Math.PI * tramo(frame, pais.nombrado, 0.7 * fps, (t) => t),
              );
        // Un decimal solo cuando hace falta: "7,5" sí, "10,0" no.
        const redondeado = Math.round(valor * 10) / 10;
        const decimales = Number.isInteger(redondeado) ? 0 : 1;

        return (
          <g key={`${pais.nombre}-${i}`} opacity={entra}>
            <g
              transform={`translate(${cx} ${y + 96}) scale(${rebote(frame, fps, pais.inicio) * (1 + 0.18 * pulso)})`}
            >
              <Bandera pais={pais.pais} ancho={columna * 0.58} />
            </g>
            <Rotulo
              x={cx}
              y={y + 172}
              tamano={22}
              peso={pais.destacado ? 800 : 700}
            >
              {pais.nombre}
            </Rotulo>
            {pais.aclaracion ? (
              <Rotulo
                x={cx}
                y={y + 199}
                tamano={20}
                peso={700}
                color={pais.destacado ? colorDestacado : COLOR.tintaSuave}
              >
                {pais.aclaracion}
              </Rotulo>
            ) : null}
            <Deposito
              x={cx}
              y={base}
              ancho={columna * 0.7}
              alto={altoDeposito}
              radio={16}
              capas={[
                { porcentaje: valor, color },
                { porcentaje: 100 - valor, color: "#33312E" },
              ]}
              colorBorde={pais.destacado ? colorDestacado : "#FFFFFF"}
              halo={Math.max(pais.destacado ? 0.8 : 0, pulso)}
            />
            <Rotulo
              x={cx}
              y={base + 64}
              tamano={mezclar(42, 50, pulso)}
              peso={800}
            >
              {`${formatear(redondeado, decimales)}%`}
            </Rotulo>
            {pais.nota ? (
              <Rotulo
                x={cx}
                y={base + 94}
                tamano={21}
                peso={700}
                color={COLOR.tintaSuave}
              >
                {pais.nota}
              </Rotulo>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};
