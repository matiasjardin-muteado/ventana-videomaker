import { getLength, getPointAtLength } from "@remotion/paths";
import { puntoDelMapa } from "../../ilustraciones/lugares/MapaArgentina";

export type Ubicacion = {
  readonly x: number;
  readonly y: number;
  readonly alto: number;
};

type Punto = { readonly x: number; readonly y: number };

/** Punto de la caja del mapa, en pantalla, para un mapa ubicado así. */
export const enPantalla = (
  punto: readonly [number, number],
  mapa: Ubicacion,
): Punto => puntoDelMapa(punto, mapa.x, mapa.y, mapa.alto);

/** Curva suave que pasa por todos los puntos (Catmull-Rom). */
export const curva = (puntos: readonly Punto[]) => {
  if (puntos.length < 2) {
    return "";
  }
  let d = `M ${puntos[0].x.toFixed(1)} ${puntos[0].y.toFixed(1)}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[Math.max(0, i - 1)];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[Math.min(puntos.length - 1, i + 2)];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
};

/** Punto de un recorrido según cuánto se avanzó, de 0 a 1. */
export const puntoDelRecorrido = (d: string, avance: number): Punto => {
  const largo = getLength(d);
  return (
    getPointAtLength(d, Math.max(0, Math.min(1, avance)) * largo) ?? {
      x: 0,
      y: 0,
    }
  );
};

/**
 * Ubicación intermedia entre dos encuadres del mapa, para un acercamiento de
 * cámara: el tamaño cambia en proporción (no en línea recta), así el
 * acercamiento se siente parejo.
 */
export const acercar = (desde: Ubicacion, hasta: Ubicacion, t: number) => {
  const alto = desde.alto * (hasta.alto / desde.alto) ** t;
  // Punto fijo del acercamiento: el que no se mueve entre los dos encuadres.
  const k = (alto - desde.alto) / (hasta.alto - desde.alto || 1);
  return {
    x: desde.x + (hasta.x - desde.x) * k,
    y: desde.y + (hasta.y - desde.y) * k,
    alto,
  };
};
