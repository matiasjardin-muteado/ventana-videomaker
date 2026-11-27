import type React from "react";
import { Recorte } from "../../componentes/collage/Recorte";
import { enDos } from "../../diseno/collage";
import { RECORTES } from "./recortes";

type CultivosProps = {
  /** Medidas del recipiente donde flotan. */
  readonly ancho: number;
  readonly alto: number;
  readonly frame: number;
  readonly aparece: number;
};

// Caña, maíz y soja flotando en el fondo del tanque: de ahí sale una parte
// del combustible. Se mecen "en dos", como recortes movidos a mano.
export const Cultivos: React.FC<CultivosProps> = ({ ancho, alto, frame, aparece }) => {
  if (aparece <= 0) {
    return null;
  }
  const f = enDos(frame);
  const mecer = (fase: number, amplitud: number) => Math.sin(f / 14 + fase) * amplitud;
  const subir = (1 - aparece) * 220;
  return (
    <div
      style={{
        position: "absolute",
        left: 12,
        top: 38,
        width: ancho - 24,
        height: alto - 50,
        overflow: "hidden",
        borderRadius: 18,
      }}
    >
      <Recorte
        foto={RECORTES["cana-planta"]}
        ancho={190}
        x={ancho * 0.22 + mecer(0, 6)}
        y={alto - 60 + subir}
        ancla="base"
        giro={-8 + mecer(1, 3)}
        altura={null}
      />
      <Recorte
        foto={RECORTES.choclos}
        ancho={300}
        x={ancho * 0.56 + mecer(2, 8)}
        y={alto - 140 + subir + mecer(3, 6)}
        giro={14 + mecer(4, 4)}
        altura={null}
      />
      <Recorte
        foto={RECORTES["soja-vainas"]}
        ancho={150}
        x={ancho * 0.74 + mecer(5, 6)}
        y={alto - 270 + subir + mecer(6, 8)}
        giro={-18 + mecer(7, 4)}
        altura={null}
      />
    </div>
  );
};
