import type React from "react";
import { COLOR } from "../diseno/tema";
import { useIdSvg } from "../ilustraciones/ids";

type VentanaProps = {
  /** Esquina superior izquierda. */
  readonly x: number;
  readonly y: number;
  readonly ancho: number;
  readonly alto: number;
  /** Lo de adentro se dibuja en coordenadas propias: (0, 0) es la esquina. */
  readonly children: React.ReactNode;
  /** Cuánto apareció, de 0 a 1: se abre de arriba hacia abajo. */
  readonly aparece?: number;
  readonly colorBorde?: string;
  readonly fondo?: string;
};

// Recuadro con bordes redondeados que recorta lo que tiene adentro. Para
// mostrar una vista de cerca al lado de un mapa (va dentro de un Lienzo).
export const Ventana: React.FC<VentanaProps> = ({
  x,
  y,
  ancho,
  alto,
  children,
  aparece = 1,
  colorBorde = COLOR.linea,
  fondo = COLOR.fondoAlto,
}) => {
  const id = useIdSvg();
  if (aparece <= 0) {
    return null;
  }
  const visible = alto * Math.min(1, aparece);

  return (
    <g transform={`translate(${x} ${y})`} opacity={Math.min(1, aparece * 2)}>
      <defs>
        <clipPath id={`${id}-recorte`}>
          <rect width={ancho} height={visible} rx={28} />
        </clipPath>
      </defs>
      <rect width={ancho} height={visible} rx={28} fill={fondo} />
      <g clipPath={`url(#${id}-recorte)`}>{children}</g>
      <rect
        width={ancho}
        height={visible}
        rx={28}
        fill="none"
        stroke={colorBorde}
        strokeWidth={3}
      />
    </g>
  );
};
