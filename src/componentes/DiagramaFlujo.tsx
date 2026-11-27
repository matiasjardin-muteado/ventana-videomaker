import type React from "react";
import { useVideoConfig } from "remotion";
import { fuenteTitulos } from "../diseno/fuentes";
import { COLOR, TAMANO } from "../diseno/tema";
import { Icono, type NombreIcono } from "./Icono";
import { Insignia } from "./Insignia";
import { Tarjeta } from "./Tarjeta";
import { Trazo } from "./Trazo";

export type PasoFlujo = {
  readonly titulo: string;
  readonly detalle?: string;
  readonly color?: string;
  /** Ícono en lugar del número de paso. */
  readonly icono?: NombreIcono;
};

type DiagramaFlujoProps = {
  readonly pasos: readonly PasoFlujo[];
  /** Frame de la escena en que aparece el primer paso. */
  readonly inicio?: number;
  /** Frames entre un paso y el siguiente. */
  readonly intervalo?: number;
  /** Frame exacto de cada paso, para seguir la narración. Reemplaza a `inicio` e `intervalo`. */
  readonly inicios?: readonly number[];
  /** Con flechas es un proceso; sin flechas, una lista de tarjetas. */
  readonly flechas?: boolean;
  readonly tamanoTitulo?: number;
  readonly style?: React.CSSProperties;
};

const COLORES = [COLOR.acento, COLOR.azul, COLOR.verde, COLOR.tinta];

// Tarjetas apiladas con número o ícono. Con flechas arma un diagrama de pasos.
export const DiagramaFlujo: React.FC<DiagramaFlujoProps> = ({
  pasos,
  inicio = 0,
  intervalo,
  inicios,
  flechas = true,
  tamanoTitulo = 54,
  style,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        alignSelf: "stretch",
        gap: flechas ? 0 : 28,
        ...style,
      }}
    >
      {pasos.map((paso, i) => {
        const entra = inicios?.[i] ?? inicio + i * (intervalo ?? 1 * fps);
        const color = paso.color ?? COLORES[i % COLORES.length];

        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            {flechas && i > 0 ? (
              <svg width={48} height={68} viewBox="0 0 48 68">
                <Trazo
                  d="M 24 6 L 24 58"
                  inicio={entra - 0.3 * fps}
                  duracion={0.3 * fps}
                  color={COLOR.tintaSuave}
                  grosor={6}
                />
                <Trazo
                  d="M 10 44 L 24 58 L 38 44"
                  inicio={entra - 0.1 * fps}
                  duracion={0.2 * fps}
                  color={COLOR.tintaSuave}
                  grosor={6}
                />
              </svg>
            ) : null}
            <Tarjeta inicio={entra}>
              <Insignia color={color}>
                {paso.icono ? <Icono nombre={paso.icono} tamano={56} /> : i + 1}
              </Insignia>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div
                  style={{
                    fontFamily: fuenteTitulos,
                    fontSize: tamanoTitulo,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  {paso.titulo}
                </div>
                {paso.detalle ? (
                  <div
                    style={{
                      fontSize: TAMANO.detalle,
                      fontWeight: 500,
                      lineHeight: 1.25,
                      color: COLOR.tintaSuave,
                    }}
                  >
                    {paso.detalle}
                  </div>
                ) : null}
              </div>
            </Tarjeta>
          </div>
        );
      })}
    </div>
  );
};
