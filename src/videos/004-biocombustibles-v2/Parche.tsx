import type React from "react";
import { Papel } from "../../componentes/collage/Papel";
import { Texto } from "../../componentes/collage/Texto";
import { PAPEL } from "../../diseno/collage";

/** Parche de papel con una cantidad grande y su materia prima abajo. */
export const Parche: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly aparece: number;
  readonly semilla: string;
  readonly children: readonly string[];
  readonly ancho?: number;
}> = ({ x, y, aparece, semilla, children, ancho = 290 }) => {
  if (aparece <= 0) {
    return null;
  }
  const [cantidad, ...detalle] = children;
  return (
    <Papel
      ancho={ancho}
      alto={86 + detalle.length * 40}
      color={PAPEL.blanco}
      semilla={semilla}
      rasgado={{ derecha: true }}
      profundidad={6}
      altura={0.2}
      style={{ left: x, top: y + (1 - aparece) * 30, opacity: Math.min(1, aparece * 1.6), rotate: "-2deg" }}
    >
      <Texto x={18} y={14} tamano={52} peso={800}>
        {cantidad}
      </Texto>
      <Texto x={18} y={78} tamano={32} peso={700} interlinea={1.18}>
        {detalle}
      </Texto>
    </Papel>
  );
};
