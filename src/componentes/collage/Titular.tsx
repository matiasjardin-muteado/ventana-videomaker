import type React from "react";
import { random } from "remotion";
import { limitar } from "../../diseno/animacion";
import { PAPEL, TINTA } from "../../diseno/collage";
import { fuenteTitulos } from "../../diseno/fuentes";
import { anchoTexto, useFuentesListas } from "./medir";
import { Papel } from "./Papel";

export type Renglon =
  | string
  | {
      readonly texto: string;
      /** Pinta un resaltador detrás del renglón. */
      readonly resaltado?: boolean;
      /** Tamaño propio del renglón (si no, el del titular). */
      readonly tamano?: number;
    };

type TitularProps = {
  readonly renglones: readonly Renglon[];
  /** Esquina superior izquierda (o centro superior si `centrado`). */
  readonly x: number;
  readonly y: number;
  readonly tamano?: number;
  readonly color?: string;
  /** Color de las tiras de papel detrás de cada renglón. `null`: sin tiras. */
  readonly papel?: string | null;
  readonly colorResaltado?: string;
  /** Cuánto apareció cada renglón, de 0 a 1 (uno por renglón). */
  readonly aparece?: readonly number[];
  /** Cuánto se pintó el resaltador, de 0 a 1. */
  readonly resaltado?: number;
  readonly centrado?: boolean;
  readonly semilla?: string;
  readonly giro?: number;
};

const renglon = (r: Renglon) => (typeof r === "string" ? { texto: r } : r);

// Titular de collage: cada renglón en su propia tira de papel, levemente
// torcida, como recortado de un diario. El resaltador marca la palabra clave.
export const Titular: React.FC<TitularProps> = ({
  renglones,
  x,
  y,
  tamano = 84,
  color = TINTA.negra,
  papel = PAPEL.blanco,
  colorResaltado = "#C6EE2F",
  aparece,
  resaltado = 1,
  centrado = false,
  semilla = "titular",
  giro = 0,
}) => {
  const listas = useFuentesListas();
  let arriba = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        rotate: `${giro}deg`,
        transformOrigin: "0 0",
      }}
    >
      {renglones.map((r, i) => {
        const { texto, resaltado: marcado, tamano: propio } = renglon(r);
        const t = propio ?? tamano;
        const avance = limitar(aparece?.[i] ?? 1);
        const relleno = t * 0.22;
        const alto = t * 1.12 + relleno * 0.6;
        const ancho = listas
          ? anchoTexto(texto.toUpperCase(), t, { espaciado: -t * 0.02 }) + relleno * 2
          : texto.length * t * 0.7;
        const top = arriba;
        arriba += alto + t * 0.06;
        if (avance <= 0) {
          return null;
        }
        const torcido = (random(`${semilla}-${i}`) - 0.5) * 2.4;
        const izquierda = centrado ? -ancho / 2 : (random(`${semilla}-x${i}`) - 0.3) * t * 0.25;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: izquierda,
              top,
              width: ancho,
              height: alto,
              rotate: `${torcido}deg`,
              translate: `0px ${(1 - avance) * 30}px`,
              scale: String(0.9 + 0.1 * avance),
              opacity: limitar(avance * 1.6),
            }}
          >
            {papel ? (
              <Papel
                ancho={ancho}
                alto={alto}
                color={papel}
                semilla={`${semilla}-p${i}`}
                rasgado={{ izquierda: true, derecha: true }}
                profundidad={6}
              />
            ) : null}
            {marcado ? (
              <div
                style={{
                  position: "absolute",
                  left: relleno * 0.5,
                  top: alto * 0.2,
                  height: alto * 0.62,
                  width: (ancho - relleno) * limitar(resaltado),
                  backgroundColor: colorResaltado,
                  rotate: "-1deg",
                  borderRadius: 3,
                }}
              />
            ) : null}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fuenteTitulos,
                fontWeight: 800,
                fontSize: t,
                lineHeight: 1,
                letterSpacing: -t * 0.02,
                color,
                whiteSpace: "nowrap",
                textTransform: "uppercase",
                paddingTop: t * 0.08,
              }}
            >
              {texto}
            </div>
          </div>
        );
      })}
    </div>
  );
};
