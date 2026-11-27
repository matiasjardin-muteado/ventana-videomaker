import type React from "react";
import { Img, staticFile } from "remotion";
import { limitar, mezclar } from "../diseno/animacion";
import { PAPEL, sombraPapel } from "../diseno/collage";

// Archivos originales de la marca (ver public/marca/muteado/originales). No se
// redibujan ni se filtran: solo se escalan.
const ARCHIVOS = {
  imagotipo: {
    blanco: "marca/muteado/imagotipo-blanco.svg",
    negro: "marca/muteado/imagotipo-negro.svg",
    proporcion: 1120 / 263.49,
  },
  isotipo: {
    blanco: "marca/muteado/isotipo-blanco.png",
    negro: "marca/muteado/isotipo-negro.png",
    proporcion: 709 / 1200,
  },
} as const;

export type VarianteMarca = keyof typeof ARCHIVOS;
export type TonoMarca = "blanco" | "negro";

/** Ancho del logo para un alto dado, según la variante. */
export const anchoMarca = (variante: VarianteMarca, alto: number) =>
  alto * ARCHIVOS[variante].proporcion;

type LogoMuteadoProps = {
  readonly variante?: VarianteMarca;
  readonly tono?: TonoMarca;
  /** Alto del logo en pantalla. El ancho sale de la proporción original. */
  readonly alto: number;
  readonly style?: React.CSSProperties;
};

/** El logo tal cual, sin soporte. */
export const LogoMuteado: React.FC<LogoMuteadoProps> = ({
  variante = "imagotipo",
  tono = "blanco",
  alto,
  style,
}) => (
  <Img
    src={staticFile(ARCHIVOS[variante][tono])}
    style={{
      display: "block",
      width: anchoMarca(variante, alto),
      height: alto,
      ...style,
    }}
  />
);

type SelloMuteadoProps = {
  readonly variante: VarianteMarca;
  readonly tono: TonoMarca;
  /** Centro del sello en pantalla. */
  readonly x: number;
  readonly y: number;
  readonly alto: number;
  /** Soporte detrás del logo: etiqueta de papel claro, cartón oscuro o nada. */
  readonly soporte?: "papel" | "carbon" | "ninguno";
  /** Cuánto apareció, de 0 a 1 (puede pasarse de 1 con un resorte). */
  readonly entrada?: number;
  /** Cuánto se fue, de 0 a 1. */
  readonly salida?: number;
};

// Presencia chica de Muteado dentro de una escena: el logo sobre una etiqueta.
// Entra con un saltito y después queda quieto; el logo nunca se rota ni se
// filtra, para que se vea nítido.
export const SelloMuteado: React.FC<SelloMuteadoProps> = ({
  variante,
  tono,
  x,
  y,
  alto,
  soporte = "papel",
  entrada = 1,
  salida = 0,
}) => {
  const visible = limitar(entrada) * (1 - limitar(salida));
  if (visible <= 0) {
    return null;
  }
  const ancho = anchoMarca(variante, alto);
  const rellenoX = alto * (variante === "isotipo" ? 0.42 : 0.36);
  const rellenoY = alto * 0.3;
  const salto = (1 - limitar(entrada)) * -26 + limitar(salida) * 10;
  return (
    <div
      style={{
        position: "absolute",
        left: x - ancho / 2 - rellenoX,
        top: y - alto / 2 - rellenoY,
        width: ancho + 2 * rellenoX,
        height: alto + 2 * rellenoY,
        translate: `0px ${salto.toFixed(1)}px`,
        scale: String(mezclar(0.7, 1, Math.min(entrada, 1.08)) * (1 - 0.25 * limitar(salida))),
        opacity: Math.min(1, visible * 1.5),
      }}
    >
      {soporte !== "ninguno" ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: soporte === "papel" ? PAPEL.blanco : PAPEL.carbon,
            borderRadius: 3,
            filter: sombraPapel(0, 0.8),
          }}
        />
      ) : null}
      <LogoMuteado
        variante={variante}
        tono={tono}
        alto={alto}
        style={{ position: "absolute", left: rellenoX, top: rellenoY }}
      />
    </div>
  );
};
