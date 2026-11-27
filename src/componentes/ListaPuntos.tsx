import type React from "react";
import { useVideoConfig } from "remotion";
import { COLOR, TAMANO } from "../diseno/tema";
import { Entrada } from "./Entrada";
import { Trazo } from "./Trazo";

type ListaPuntosProps = {
  readonly items: readonly string[];
  /** Frame de la escena en que aparece el primer punto. */
  readonly inicio?: number;
  /** Frames entre un punto y el siguiente. */
  readonly intervalo?: number;
  /** Frame exacto de cada punto, para seguir la narración. Reemplaza a `inicio` e `intervalo`. */
  readonly inicios?: readonly number[];
  readonly color?: string;
  readonly style?: React.CSSProperties;
};

// Lista de puntos con tilde, que aparecen de a uno.
export const ListaPuntos: React.FC<ListaPuntosProps> = ({
  items,
  inicio = 0,
  intervalo,
  inicios,
  color = COLOR.verde,
  style,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 40,
        alignSelf: "stretch",
        ...style,
      }}
    >
      {items.map((item, i) => {
        const entra = inicios?.[i] ?? inicio + i * (intervalo ?? 0.5 * fps);

        return (
          <Entrada
            key={i}
            inicio={entra}
            style={{ display: "flex", alignItems: "center", gap: 32 }}
          >
            <svg
              width={76}
              height={76}
              viewBox="0 0 76 76"
              style={{ flexShrink: 0 }}
            >
              <circle cx={38} cy={38} r={38} fill={color} />
              <Trazo
                d="M 22 39 L 33 50 L 54 27"
                inicio={entra + 0.2 * fps}
                duracion={0.35 * fps}
                color="white"
                grosor={8}
              />
            </svg>
            <div
              style={{
                fontSize: TAMANO.texto,
                fontWeight: 600,
                lineHeight: 1.25,
                textWrap: "balance",
              }}
            >
              {item}
            </div>
          </Entrada>
        );
      })}
    </div>
  );
};
