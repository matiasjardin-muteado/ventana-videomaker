import type React from "react";
import { Img, staticFile } from "remotion";
import { sombraPapel } from "../../diseno/collage";

export type Foto = {
  /** Ruta dentro de `public/`. */
  readonly archivo: string;
  readonly ancho: number;
  readonly alto: number;
};

export type Ancla = "centro" | "base" | "arriba" | "izquierda" | "derecha";

const DESPLAZAMIENTO: Record<Ancla, string> = {
  centro: "-50% -50%",
  base: "-50% -100%",
  arriba: "-50% 0%",
  izquierda: "0% -50%",
  derecha: "-100% -50%",
};

/** Alto en pantalla de una foto mostrada con cierto ancho. */
export const altoDe = (foto: Foto, ancho: number) =>
  (ancho * foto.alto) / foto.ancho;

type RecorteProps = {
  readonly foto: Foto;
  /** Ancho en pantalla. El alto sale de la proporción de la foto. */
  readonly ancho: number;
  /** Punto de apoyo en la pantalla (según `ancla`). */
  readonly x: number;
  readonly y: number;
  readonly ancla?: Ancla;
  readonly giro?: number;
  readonly escala?: number;
  readonly opacidad?: number;
  /** Altura sobre la mesa, de 0 a 1, para la sombra. `null`: sin sombra. */
  readonly altura?: number | null;
  readonly espejo?: boolean;
  /** Filtro de color extra (por ejemplo, para apagar un recorte de fondo). */
  readonly filtro?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

// Recorte de una foto (con su borde de papel ya incluido en el archivo),
// apoyado sobre la escena con su sombra.
export const Recorte: React.FC<RecorteProps> = ({
  foto,
  ancho,
  x,
  y,
  ancla = "centro",
  giro = 0,
  escala = 1,
  opacidad = 1,
  altura = 0,
  espejo = false,
  filtro,
  style,
  children,
}) => {
  if (opacidad <= 0) {
    return null;
  }
  const sombra = altura === null ? "" : sombraPapel(altura);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: ancho,
        height: altoDe(foto, ancho),
        translate: DESPLAZAMIENTO[ancla],
        rotate: `${giro}deg`,
        scale: espejo ? `${-escala} ${escala}` : String(escala),
        transformOrigin: ancla === "base" ? "50% 100%" : "50% 50%",
        opacity: opacidad,
        ...style,
      }}
    >
      <Img
        src={staticFile(foto.archivo)}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          filter: [sombra, filtro].filter(Boolean).join(" ") || undefined,
        }}
      />
      {children}
    </div>
  );
};
