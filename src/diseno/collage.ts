import { random } from "remotion";

// Estilo "collage editorial": papeles, recortes de fotos, cintas y tinta.
// Lo comparten los videos que usan los componentes de `componentes/collage`.

/** Papeles. El claro es el principal; los otros dan variedad entre capas. */
export const PAPEL = {
  claro: "#EFE9DD",
  blanco: "#F7F4EE",
  periodico: "#E2DCCF",
  gris: "#CFC9BE",
  kraft: "#C9B28C",
  /** Cartón oscuro, para papeles sobre el fondo negro que no deben brillar. */
  carbon: "#262422",
} as const;

export const TINTA = {
  negra: "#171615",
  suave: "#4B4743",
  gris: "#7A746C",
  /** Texto claro sobre el fondo oscuro. */
  clara: "#F2EFE8",
  claraSuave: "#B8B2A8",
} as const;

export const FONDO_OSCURO = "#121110";

/** Cinta de papel engomado. */
export const CINTA = "rgba(232, 222, 196, 0.82)";

/**
 * Tiempo "en dos": el papel y los recortes se mueven a 15 cuadros por
 * segundo, como en una animación cuadro a cuadro, mientras la cámara se
 * mueve a 30. Así se distingue a simple vista qué se mueve y qué es la cámara.
 */
export const enDos = (frame: number) => Math.floor(frame / 2) * 2;

/**
 * Pequeña irregularidad de mano, distinta en cada paso de la animación.
 * `intensidad` de 0 a 1: en 0 el papel queda quieto (por ejemplo, mientras se
 * lee un dato).
 */
export const temblor = (
  frame: number,
  semilla: string,
  intensidad = 1,
  { desplazamiento = 2, giro = 0.5 } = {},
) => {
  const paso = Math.floor(frame / 2);
  return {
    x: (random(`${semilla}-x-${paso}`) - 0.5) * 2 * desplazamiento * intensidad,
    y: (random(`${semilla}-y-${paso}`) - 0.5) * 2 * desplazamiento * intensidad,
    giro: (random(`${semilla}-r-${paso}`) - 0.5) * 2 * giro * intensidad,
  };
};

export type Lados = {
  readonly arriba?: boolean;
  readonly derecha?: boolean;
  readonly abajo?: boolean;
  readonly izquierda?: boolean;
};

export const TODOS_LOS_LADOS: Lados = {
  arriba: true,
  derecha: true,
  abajo: true,
  izquierda: true,
};

/**
 * Contorno de un papel rasgado, como `clip-path: polygon(...)`. Los lados que
 * no se rasgan quedan rectos (corte de tijera).
 */
export const contornoRasgado = (
  ancho: number,
  alto: number,
  semilla: string,
  lados: Lados = TODOS_LOS_LADOS,
  { profundidad = 9, paso = 16 } = {},
) => {
  const puntos: string[] = [];
  const borde = (
    desde: [number, number],
    hasta: [number, number],
    rasgado: boolean | undefined,
    clave: string,
    hacia: [number, number],
  ) => {
    const largo = Math.hypot(hasta[0] - desde[0], hasta[1] - desde[1]);
    const n = rasgado ? Math.max(2, Math.round(largo / paso)) : 1;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const x = desde[0] + (hasta[0] - desde[0]) * t;
      const y = desde[1] + (hasta[1] - desde[1]) * t;
      const hondo =
        rasgado && i > 0
          ? (random(`${semilla}-${clave}-${i}`) ** 1.6 * 0.85 + 0.15) * profundidad
          : 0;
      puntos.push(
        `${(x + hacia[0] * hondo).toFixed(1)}px ${(y + hacia[1] * hondo).toFixed(1)}px`,
      );
    }
  };
  borde([0, 0], [ancho, 0], lados.arriba, "a", [0, 1]);
  borde([ancho, 0], [ancho, alto], lados.derecha, "d", [-1, 0]);
  borde([ancho, alto], [0, alto], lados.abajo, "b", [0, -1]);
  borde([0, alto], [0, 0], lados.izquierda, "i", [1, 0]);
  return `polygon(${puntos.join(", ")})`;
};

/** Sombra de un papel apoyado (`altura` 0) o levantado (`altura` 1). */
export const sombraPapel = (altura = 0, fuerza = 1) => {
  const y = 4 + altura * 22;
  const desenfoque = 6 + altura * 26;
  const opacidad = (0.42 - altura * 0.12) * fuerza;
  return `drop-shadow(0px ${y.toFixed(1)}px ${desenfoque.toFixed(1)}px rgba(0, 0, 0, ${opacidad.toFixed(3)}))`;
};
