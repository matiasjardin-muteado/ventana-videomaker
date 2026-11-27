import { fitText } from "@remotion/layout-utils";
import type React from "react";
import { useEffect, useState } from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import { fuenteTitulos, fuentesListas } from "../diseno/fuentes";
import { ANCHO_UTIL, COLOR, TAMANO } from "../diseno/tema";

const ESPACIADO = "-0.02em";

type TituloProps = {
  readonly children: string;
  /** Frame de la escena en que aparece la primera palabra. */
  readonly inicio?: number;
  /** Tamaño máximo. Se achica solo si una palabra no entra en el ancho. */
  readonly tamano?: number;
  /** Ancho disponible. Por defecto, el de la zona segura. */
  readonly ancho?: number;
  readonly color?: string;
  /** Palabras que van en el color de acento, tal como están escritas. */
  readonly resaltar?: readonly string[];
  readonly alinear?: "center" | "left";
  readonly style?: React.CSSProperties;
};

// Título grande que entra palabra por palabra. Nunca se sale del ancho: si
// una palabra larga no entra, baja el tamaño de todo el título.
export const Titulo: React.FC<TituloProps> = ({
  children,
  inicio = 0,
  tamano = TAMANO.titulo,
  ancho = ANCHO_UTIL,
  color = COLOR.tinta,
  resaltar = [],
  alinear = "center",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { delayRender, continueRender } = useDelayRender();
  const [espera] = useState(() => delayRender("Midiendo el título"));
  const [fuentesCargadas, setFuentesCargadas] = useState(false);

  useEffect(() => {
    fuentesListas.then(() => setFuentesCargadas(true));
  }, []);

  useEffect(() => {
    if (fuentesCargadas) {
      continueRender(espera);
    }
  }, [fuentesCargadas, continueRender, espera]);

  const palabras = children.split(/\s+/).filter(Boolean);
  const tamanoFinal = fuentesCargadas
    ? Math.min(
        tamano,
        ...palabras.map(
          (palabra) =>
            fitText({
              text: palabra,
              withinWidth: ancho,
              fontFamily: fuenteTitulos,
              fontWeight: 800,
              letterSpacing: ESPACIADO,
            }).fontSize * 0.98,
        ),
      )
    : tamano;

  return (
    <div
      style={{
        fontFamily: fuenteTitulos,
        fontSize: tamanoFinal,
        fontWeight: 800,
        lineHeight: 1.12,
        letterSpacing: ESPACIADO,
        textAlign: alinear,
        textWrap: "balance",
        maxWidth: ancho,
        color,
        ...style,
      }}
    >
      {palabras.map((palabra, i) => {
        const entra = inicio + i * 0.1 * fps;
        const avance = interpolate(frame, [entra, entra + 0.5 * fps], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span key={i}>
            <span
              style={{
                display: "inline-block",
                opacity: interpolate(
                  frame,
                  [entra, entra + 0.25 * fps],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: `0px ${(1 - avance) * 0.4}em`,
                color:
                  resaltar.indexOf(palabra) === -1 ? undefined : COLOR.acento,
              }}
            >
              {palabra}
            </span>
            {i < palabras.length - 1 ? " " : null}
          </span>
        );
      })}
    </div>
  );
};
