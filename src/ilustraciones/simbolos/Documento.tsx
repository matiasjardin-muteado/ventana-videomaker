import { evolvePath } from "@remotion/paths";
import { limitar } from "../../diseno/animacion";
import { fuenteTitulos } from "../../diseno/fuentes";
import { type PropsIlustracion, ubicar } from "../estilo";

export type EstadoPunto = "si" | "no" | "duda";

export type PuntoDocumento = {
  readonly texto: string;
  /** Marca del casillero. Sin valor, queda vacío. */
  readonly estado?: EstadoPunto;
  /** Cuánto apareció el renglón, de 0 a 1. */
  readonly aparece?: number;
  /** Cuánto apareció la marca, de 0 a 1. */
  readonly marca?: number;
  /** Renglón resaltado, de 0 a 1. */
  readonly resalte?: number;
};

type DocumentoProps = PropsIlustracion & {
  readonly ancho?: number;
  readonly alto?: number;
  /** Título, en uno o más renglones. */
  readonly titulo?: readonly string[];
  /** Renglones con casillero. Si no hay, se dibujan líneas de texto genéricas. */
  readonly puntos?: readonly PuntoDocumento[];
  /** Firma al pie, de 0 (sin firmar) a 1 (firmada). */
  readonly firma?: number;
  /** Sello, de 0 a 1: cae desde arriba y se apoya. */
  readonly sello?: number;
  readonly textoSello?: string;
  readonly colorSello?: string;
  /** Color de cada marca. */
  readonly colores?: {
    readonly si: string;
    readonly no: string;
    readonly duda: string;
  };
};

const FIRMA =
  "M 0 0 C 14 -34 30 -40 26 -8 C 22 22 44 -30 58 -18 C 70 -8 62 10 80 -4 C 96 -18 104 -26 112 -6 C 118 8 132 -10 150 -12 L 190 -14";
const PAPEL = "#F2F0EC";
const TINTA = "#2B2A28";

const Marca: React.FC<{
  readonly estado: EstadoPunto;
  readonly avance: number;
  readonly color: string;
}> = ({ estado, avance, color }) => {
  const trazo = (d: string) => {
    const { strokeDasharray, strokeDashoffset } = evolvePath(
      limitar(avance),
      d,
    );
    return (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
      />
    );
  };
  if (avance <= 0) {
    return null;
  }
  if (estado === "si") {
    return trazo("M 8 22 L 18 32 L 36 8");
  }
  if (estado === "no") {
    return trazo("M 8 8 L 34 34 M 34 8 L 8 34");
  }
  return (
    <text
      x={21}
      y={34}
      fontFamily={fuenteTitulos}
      fontSize={38}
      fontWeight={800}
      fill={color}
      textAnchor="middle"
      opacity={limitar(avance * 2)}
      transform={`translate(21 21) scale(${0.6 + 0.4 * limitar(avance)}) translate(-21 -21)`}
    >
      ?
    </text>
  );
};

// Documento oficial (contrato, ley, decreto) con título, renglones con
// casillero, firma y sello. El punto de apoyo es el centro del borde de abajo.
export const Documento: React.FC<DocumentoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  ancho = 560,
  alto = 720,
  titulo = [],
  puntos,
  firma = 0,
  sello = 0,
  textoSello = "",
  colorSello = "#C8323F",
  colores = { si: "#2FBF71", no: "#C8323F", duda: "#C8323F" },
}) => {
  const izquierda = -ancho / 2;
  const arriba = -alto;
  const firmaTrazo = evolvePath(limitar(firma), FIRMA);
  const inicioPuntos = arriba + 70 + titulo.length * 46 + 40;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {/* Sombra y hoja */}
      <rect
        x={izquierda + 14}
        y={arriba + 18}
        width={ancho}
        height={alto}
        rx={14}
        fill="#000000"
        opacity={0.45}
      />
      <rect
        x={izquierda}
        y={arriba}
        width={ancho}
        height={alto}
        rx={14}
        fill={PAPEL}
      />
      <path
        d={`M ${-izquierda - 70} ${arriba} L ${-izquierda} ${arriba + 70} L ${-izquierda - 70} ${arriba + 70} Z`}
        fill="#D6D1C8"
      />
      {/* Escudo genérico y título */}
      <circle
        cx={0}
        cy={arriba + 52}
        r={20}
        fill="none"
        stroke={TINTA}
        strokeWidth={4}
        opacity={0.6}
      />
      <circle cx={0} cy={arriba + 52} r={8} fill={TINTA} opacity={0.6} />
      {titulo.map((renglon, i) => (
        <text
          key={i}
          x={0}
          y={arriba + 120 + i * 46}
          fontFamily={fuenteTitulos}
          fontSize={36}
          fontWeight={800}
          letterSpacing={1.5}
          fill={TINTA}
          textAnchor="middle"
        >
          {renglon.toUpperCase()}
        </text>
      ))}
      <rect
        x={izquierda + 50}
        y={inicioPuntos - 22}
        width={ancho - 100}
        height={4}
        fill={TINTA}
        opacity={0.25}
      />
      {/* Renglones */}
      {puntos
        ? puntos.map((punto, i) => {
            const py = inicioPuntos + 28 + i * 88;
            const aparece = punto.aparece ?? 1;
            if (aparece <= 0) {
              return null;
            }
            const color = punto.estado ? colores[punto.estado] : TINTA;
            return (
              <g
                key={i}
                opacity={limitar(aparece * 1.5)}
                transform={`translate(${(1 - aparece) * -20} 0)`}
              >
                {punto.resalte ? (
                  <rect
                    x={izquierda + 30}
                    y={py - 10}
                    width={ancho - 60}
                    height={64}
                    rx={10}
                    fill={color}
                    opacity={0.14 * punto.resalte}
                  />
                ) : null}
                <rect
                  x={izquierda + 48}
                  y={py}
                  width={42}
                  height={42}
                  rx={6}
                  fill="none"
                  stroke={TINTA}
                  strokeWidth={4}
                />
                <g transform={`translate(${izquierda + 48} ${py})`}>
                  {punto.estado ? (
                    <Marca
                      estado={punto.estado}
                      avance={punto.marca ?? 1}
                      color={color}
                    />
                  ) : null}
                </g>
                <text
                  x={izquierda + 112}
                  y={py + 32}
                  fontFamily={fuenteTitulos}
                  fontSize={30}
                  fontWeight={700}
                  fill={TINTA}
                >
                  {punto.texto}
                </text>
              </g>
            );
          })
        : new Array(Math.floor((alto - 330 - titulo.length * 46) / 44))
            .fill(null)
            .map((_, i) => (
              <rect
                key={i}
                x={izquierda + 50}
                y={inicioPuntos + 10 + i * 44}
                width={(ancho - 100) * (i % 4 === 3 ? 0.6 : 1)}
                height={12}
                rx={6}
                fill={TINTA}
                opacity={0.16}
              />
            ))}
      {/* Firma */}
      <rect
        x={-izquierda - 280}
        y={-80}
        width={230}
        height={3}
        fill={TINTA}
        opacity={0.4}
      />
      <path
        d={FIRMA}
        transform={`translate(${-izquierda - 270} -100)`}
        fill="none"
        stroke="#1D3E8A"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={firmaTrazo.strokeDasharray}
        strokeDashoffset={firmaTrazo.strokeDashoffset}
        opacity={firma > 0 ? 1 : 0}
      />
      {/* Sello */}
      {sello > 0 ? (
        <g
          transform={`translate(${izquierda + 150} -120) rotate(-12) scale(${1 + (1 - limitar(sello)) * 0.8})`}
          opacity={limitar(sello * 1.6)}
        >
          <rect
            x={-120}
            y={-44}
            width={240}
            height={88}
            rx={12}
            fill="none"
            stroke={colorSello}
            strokeWidth={6}
          />
          <rect
            x={-110}
            y={-34}
            width={220}
            height={68}
            rx={8}
            fill="none"
            stroke={colorSello}
            strokeWidth={2.5}
          />
          <text
            y={13}
            fontFamily={fuenteTitulos}
            fontSize={textoSello.length > 8 ? 30 : 36}
            fontWeight={800}
            letterSpacing={2}
            fill={colorSello}
            textAnchor="middle"
          >
            {textoSello.toUpperCase()}
          </text>
        </g>
      ) : null}
    </g>
  );
};
