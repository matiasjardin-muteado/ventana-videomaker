import type React from "react";
import { Img, staticFile } from "remotion";
import { type Lados, PAPEL, TINTA } from "../../diseno/collage";
import { fuenteMono } from "../../diseno/fuentes";
import { Papel } from "./Papel";
import type { Foto } from "./Recorte";
import { Trama } from "./Trama";

type FotoImpresaProps = {
  readonly foto: Foto;
  readonly ancho: number;
  readonly alto: number;
  /** Margen de papel alrededor de la foto. 0: la foto llega al borde. */
  readonly margen?: number;
  readonly colorPapel?: string;
  readonly rasgado?: Lados;
  readonly semilla?: string;
  readonly altura?: number | null;
  /** Qué parte de la foto queda a la vista si no entra entera. */
  readonly encuadre?: string;
  /** Acercamiento dentro del marco (1 = la foto justa). */
  readonly zoom?: number;
  /** Intensidad de la trama de impresión encima de la foto (0 = sin trama). */
  readonly trama?: number;
  readonly filtro?: string;
  /** Pie de foto, en letra de máquina, debajo de la imagen. */
  readonly pie?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

const ALTO_PIE = 46;

// Foto impresa en papel: un rectángulo con margen, borde rasgado o recto,
// trama de impresión y, si hace falta, su pie de foto.
export const FotoImpresa: React.FC<FotoImpresaProps> = ({
  foto,
  ancho,
  alto,
  margen = 14,
  colorPapel = PAPEL.blanco,
  rasgado = {},
  semilla = "foto",
  altura = 0,
  encuadre = "50% 50%",
  zoom = 1,
  trama = 0.14,
  filtro,
  pie,
  style,
  children,
}) => {
  const altoTotal = alto + (pie ? ALTO_PIE : 0);
  return (
    <Papel
      ancho={ancho}
      alto={altoTotal}
      color={colorPapel}
      rasgado={rasgado}
      semilla={semilla}
      altura={altura}
      style={style}
    >
      <div
        style={{
          position: "absolute",
          left: margen,
          top: margen,
          width: ancho - 2 * margen,
          height: alto - 2 * margen,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(foto.archivo)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: encuadre,
            scale: String(zoom),
            filter: filtro,
          }}
        />
        {trama > 0 ? <Trama opacidad={trama} /> : null}
      </div>
      {pie ? (
        <div
          style={{
            position: "absolute",
            left: margen + 2,
            top: alto - margen + 12,
            fontFamily: fuenteMono,
            fontWeight: 500,
            fontSize: 21,
            letterSpacing: 0.5,
            color: TINTA.suave,
            whiteSpace: "nowrap",
            textTransform: "uppercase",
          }}
        >
          {pie}
        </div>
      ) : null}
      {children}
    </Papel>
  );
};
