import type React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SALIDA, SUAVE, tramo, VAIVEN } from "../../diseno/animacion";
import { FONDO_OSCURO, PAPEL, TINTA } from "../../diseno/collage";
import { fuenteTexto } from "../../diseno/fuentes";
import { ALTO, ANCHO } from "../../diseno/tema";
import { Papel } from "./Papel";

export type Paso =
  | "ninguno"
  | "fundido"
  | "izquierda"
  | "derecha"
  | "arriba"
  | "abajo";

type EscenaCollageProps = {
  readonly children: React.ReactNode;
  /** Fondo de la escena: negro o una hoja de papel claro. */
  readonly fondo?: "oscuro" | "papel";
  readonly colorPapel?: string;
  /** Desde dónde entra el contenido ("ninguno": sigue la escena anterior). */
  readonly entra?: Paso;
  /** Hacia dónde sale ("ninguno": la escena siguiente lo continúa). */
  readonly sale?: Paso;
  /** Cómo entra la hoja del fondo, si es de papel (por defecto, no se mueve). */
  readonly fondoEntra?: Paso;
  readonly fondoSale?: Paso;
  /** Cuadros que dura cada paso. */
  readonly duracionPaso?: number;
  readonly style?: React.CSSProperties;
};

const desplazar = (paso: Paso, falta: number, distancia: number) => {
  const dx = ANCHO * distancia * falta;
  const dy = ALTO * distancia * falta;
  switch (paso) {
    case "izquierda":
      return { x: -dx, y: 0 };
    case "derecha":
      return { x: dx, y: 0 };
    case "arriba":
      return { x: 0, y: -dy };
    case "abajo":
      return { x: 0, y: dy };
    default:
      return { x: 0, y: 0 };
  }
};

// Escena del collage: el fondo (negro con grano o una hoja de papel) y el
// contenido, que entra y sale como un movimiento de cámara. Con "ninguno" la
// escena empieza o termina exactamente como la vecina, para que los objetos
// que siguen de una a otra no salten.
export const EscenaCollage: React.FC<EscenaCollageProps> = ({
  children,
  fondo = "oscuro",
  colorPapel = PAPEL.claro,
  entra = "fundido",
  sale = "fundido",
  fondoEntra = "ninguno",
  fondoSale = "ninguno",
  duracionPaso = 10,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // El contenido recorre algo más de media pantalla y se funde en el extremo,
  // como un paneo rápido: así no quedan cuadros vacíos en el corte. La hoja
  // del fondo, en cambio, entra y sale entera; si el contenido va hacia el
  // mismo lado que la hoja, viaja pegado a ella.
  const direccional = (paso: Paso) => paso !== "ninguno" && paso !== "fundido";
  const conLaHoja = (paso: Paso, pasoHoja: Paso) =>
    fondo === "papel" && direccional(paso) && paso === pasoHoja;

  const posicion = (pasoEntra: Paso, pasoSale: Paso, esHoja: boolean) => {
    const enHojaEntra = esHoja || conLaHoja(pasoEntra, fondoEntra);
    const enHojaSale = esHoja || conLaHoja(pasoSale, fondoSale);
    const llegada = tramo(frame, 0, duracionPaso, pasoEntra === "fundido" ? SUAVE : VAIVEN);
    const partida = tramo(
      frame,
      durationInFrames - duracionPaso,
      duracionPaso,
      pasoSale === "fundido" ? SALIDA : VAIVEN,
    );
    const a = desplazar(pasoEntra, 1 - llegada, enHojaEntra ? 1.06 : 0.55);
    const b = desplazar(pasoSale, partida, enHojaSale ? 1.06 : 0.55);
    const fundeEntrada = pasoEntra === "fundido" || (!enHojaEntra && direccional(pasoEntra));
    const fundeSalida = pasoSale === "fundido" || (!enHojaSale && direccional(pasoSale));
    // Raíz cuadrada: se ve casi hasta el corte y desaparece recién al final.
    const opacidad =
      (fundeEntrada ? Math.sqrt(llegada) : 1) * (fundeSalida ? Math.sqrt(1 - partida) : 1);
    return { x: a.x + b.x, y: a.y + b.y, opacidad };
  };

  const contenido = posicion(entra, sale, false);
  const hoja = posicion(fondoEntra, fondoSale, true);

  return (
    <AbsoluteFill
      style={{
        fontFamily: fuenteTexto,
        color: TINTA.clara,
        backgroundColor: FONDO_OSCURO,
        overflow: "hidden",
        ...style,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 60% at 50% 45%, rgba(255, 248, 235, 0.06), transparent 70%), radial-gradient(ellipse 120% 85% at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.6) 100%)",
        }}
      />
      {fondo === "papel" ? (
        <Papel
          ancho={ANCHO + 80}
          alto={ALTO + 80}
          color={colorPapel}
          rasgado={{}}
          altura={0.6}
          style={{
            left: -40,
            top: -40,
            translate: `${hoja.x}px ${hoja.y}px`,
            opacity: hoja.opacidad,
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          translate: `${contenido.x}px ${contenido.y}px`,
          opacity: contenido.opacidad,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
