import { Easing, interpolate, spring } from "remotion";

// Curvas de movimiento del proyecto.
/** Frena al llegar. Para entradas. */
export const SUAVE = Easing.bezier(0.16, 1, 0.3, 1);
/** Arranca y frena. Para desplazamientos y movimientos de cámara. */
export const VAIVEN = Easing.bezier(0.65, 0, 0.35, 1);
/** Acelera. Para salidas. */
export const SALIDA = Easing.bezier(0.5, 0, 0.9, 0.4);

/**
 * Avance de 0 a 1 entre `inicio` e `inicio + duracion` (en frames).
 * Antes vale 0 y después 1.
 */
export const tramo = (
  frame: number,
  inicio: number,
  duracion: number,
  curva: (t: number) => number = SUAVE,
) =>
  interpolate(frame, [inicio, inicio + Math.max(1, duracion)], [0, 1], {
    easing: curva,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Aparición con un pequeño rebote, de 0 a 1. Para cosas que "saltan" a la vista. */
export const rebote = (frame: number, fps: number, inicio: number) =>
  spring({
    frame: frame - inicio,
    fps,
    config: { damping: 13, stiffness: 170, mass: 0.7 },
  });

/** Valor intermedio entre `a` y `b` según `t` (0 a 1). */
export const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;

/** Limita `valor` entre `minimo` y `maximo`. */
export const limitar = (valor: number, minimo = 0, maximo = 1) =>
  Math.min(maximo, Math.max(minimo, valor));
