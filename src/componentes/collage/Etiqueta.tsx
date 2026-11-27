import type React from "react";
import { limitar } from "../../diseno/animacion";
import { PAPEL, TINTA } from "../../diseno/collage";
import { fuenteMono, fuenteTitulos } from "../../diseno/fuentes";
import { anchoTexto, useFuentesListas } from "./medir";
import { Papel } from "./Papel";

type EtiquetaProps = {
  readonly children: string;
  /** Punto de apoyo: centro de la etiqueta. */
  readonly x: number;
  readonly y: number;
  readonly tamano?: number;
  /**
   * "rotuladora": cinta negra con letras blancas en relieve.
   * "papel": tira de papel con letra de máquina.
   * "titulo": tira de papel con letra de título.
   */
  readonly tipo?: "rotuladora" | "papel" | "titulo";
  readonly color?: string;
  readonly colorTexto?: string;
  readonly giro?: number;
  readonly aparece?: number;
  readonly semilla?: string;
  /** Hacia dónde se ancla: centro, o un costado (para rótulos de datos). */
  readonly ancla?: "centro" | "izquierda" | "derecha";
};

// Rótulo corto pegado sobre la escena.
export const Etiqueta: React.FC<EtiquetaProps> = ({
  children,
  x,
  y,
  tamano = 30,
  tipo = "papel",
  color,
  colorTexto,
  giro = 0,
  aparece = 1,
  semilla = "etiqueta",
  ancla = "centro",
}) => {
  const listas = useFuentesListas();
  if (aparece <= 0) {
    return null;
  }
  const texto = children.toUpperCase();
  const fuente = tipo === "titulo" ? fuenteTitulos : fuenteMono;
  const peso = tipo === "titulo" ? 700 : 600;
  const espaciado = tipo === "titulo" ? tamano * 0.04 : tamano * 0.06;
  const anchoLetras = listas
    ? anchoTexto(texto, tamano, { peso, fuente, espaciado })
    : texto.length * tamano * 0.62;
  const ancho = anchoLetras + tamano * 1.3;
  const alto = tamano * 1.75;
  const fondo = color ?? (tipo === "rotuladora" ? TINTA.negra : PAPEL.blanco);
  const tinta = colorTexto ?? (tipo === "rotuladora" ? TINTA.clara : TINTA.negra);
  const desde = ancla === "izquierda" ? 0 : ancla === "derecha" ? ancho : ancho / 2;
  const a = limitar(aparece);

  return (
    <div
      style={{
        position: "absolute",
        left: x - desde,
        top: y - alto / 2,
        width: ancho,
        height: alto,
        rotate: `${giro}deg`,
        transformOrigin: `${desde}px 50%`,
        scale: String(0.75 + 0.25 * a),
        opacity: limitar(a * 1.8),
      }}
    >
      <Papel
        ancho={ancho}
        alto={alto}
        color={fondo}
        textura={tipo !== "rotuladora"}
        semilla={semilla}
        rasgado={tipo === "rotuladora" ? {} : { izquierda: true, derecha: true }}
        profundidad={5}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fuente,
          fontWeight: peso,
          fontSize: tamano,
          letterSpacing: espaciado,
          color: tinta,
          whiteSpace: "nowrap",
          paddingTop: tamano * 0.06,
          // La rotuladora deja las letras en relieve.
          textShadow:
            tipo === "rotuladora" ? "0 1px 0 rgba(255, 255, 255, 0.25), 0 -1px 0 rgba(0, 0, 0, 0.6)" : undefined,
        }}
      >
        {texto}
      </div>
    </div>
  );
};
