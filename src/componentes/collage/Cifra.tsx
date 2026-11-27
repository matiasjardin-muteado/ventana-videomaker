import type React from "react";
import { limitar } from "../../diseno/animacion";
import { TINTA } from "../../diseno/collage";
import { fuenteTitulos } from "../../diseno/fuentes";
import { anchoTexto, useFuentesListas } from "./medir";

type CifraProps = {
  readonly children: string;
  /** Esquina superior izquierda (o centro, si `centrada`). */
  readonly x: number;
  readonly y: number;
  readonly tamano: number;
  readonly color?: string;
  /** Bloque de color detrás de la cifra (un recorte de papel pintado). */
  readonly fondo?: string | null;
  readonly contorno?: string | null;
  readonly aparece?: number;
  readonly centrada?: boolean;
  readonly giro?: number;
};

// Número protagonista: tipografía grande y apretada, sobre un recorte de
// color con contorno de tinta. Aparece con un pequeño golpe.
export const Cifra: React.FC<CifraProps> = ({
  children,
  x,
  y,
  tamano,
  color = TINTA.negra,
  fondo = null,
  contorno = TINTA.negra,
  aparece = 1,
  centrada = false,
  giro = 0,
}) => {
  const listas = useFuentesListas();
  if (aparece <= 0) {
    return null;
  }
  const espaciado = -tamano * 0.045;
  const ancho = listas
    ? anchoTexto(children, tamano, { espaciado })
    : children.length * tamano * 0.62;
  const relleno = tamano * 0.12;
  const alto = tamano * 0.98;
  const a = limitar(aparece);
  return (
    <div
      style={{
        position: "absolute",
        left: centrada ? x - (ancho + 2 * relleno) / 2 : x,
        top: y,
        width: ancho + 2 * relleno,
        height: alto,
        rotate: `${giro}deg`,
        scale: String(0.8 + 0.2 * Math.min(aparece, 1.1)),
        opacity: limitar(a * 2),
      }}
    >
      {fondo ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: tamano * 0.1,
            width: "100%",
            height: tamano * 0.8,
            backgroundColor: fondo,
            border: contorno ? `4px solid ${contorno}` : undefined,
            rotate: "-1.5deg",
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: relleno,
          top: 0,
          fontFamily: fuenteTitulos,
          fontWeight: 800,
          fontSize: tamano,
          lineHeight: 1,
          letterSpacing: espaciado,
          color,
          whiteSpace: "nowrap",
          paddingTop: tamano * 0.05,
        }}
      >
        {children}
      </div>
    </div>
  );
};
