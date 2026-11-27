// Convierte los tiempos de la narración (en segundos, tal como salen de
// `npm run transcribir`) en frames para las escenas.

// Cada elemento entra un instante antes de la palabra que lo nombra.
const ANTICIPO = 0.12;

type Datos<E extends string, M extends Record<E, Record<string, number>>> = {
  /** Segundo de la narración en que empieza cada escena, en orden. */
  readonly escenas: Record<E, number>;
  /** Segundo en que termina el video. */
  readonly fin: number;
  /** Segundo de la narración en que se dice cada palabra clave, por escena. */
  readonly marcas: M;
};

export const crearTiempos = <
  E extends string,
  M extends Record<E, Record<string, number>>,
>(
  datos: Datos<E, M>,
) => {
  const orden = (Object.keys(datos.escenas) as E[]).sort(
    (a, b) => datos.escenas[a] - datos.escenas[b],
  );
  const aFrame = (segundos: number, fps: number) => Math.round(segundos * fps);

  return {
    /** Duración de una escena, en frames. */
    duracion: (escena: E, fps: number) => {
      const siguiente = orden[orden.indexOf(escena) + 1];
      const termina =
        siguiente === undefined ? datos.fin : datos.escenas[siguiente];
      return aFrame(termina, fps) - aFrame(datos.escenas[escena], fps);
    },
    /** Frame del video en que empieza una escena. */
    inicio: (escena: E, fps: number) => aFrame(datos.escenas[escena], fps),
    /** Frame del video (no de la escena) de una marca. Para sonidos. */
    enVideo: <K extends E>(
      escena: K,
      marca: keyof M[K] & string,
      fps: number,
    ) => aFrame((datos.marcas[escena][marca] as number) - ANTICIPO, fps),
    /** Duración del video completo, en frames. */
    total: (fps: number) => aFrame(datos.fin, fps),
    /** Marcas de una escena, en frames contados desde que empieza la escena. */
    marcas: <K extends E>(escena: K, fps: number) => {
      const resultado = {} as Record<keyof M[K], number>;
      const deEscena = datos.marcas[escena];
      for (const nombre of Object.keys(deEscena) as (keyof M[K] & string)[]) {
        resultado[nombre] = Math.max(
          0,
          aFrame(
            (deEscena[nombre] as number) - datos.escenas[escena] - ANTICIPO,
            fps,
          ),
        );
      }
      return resultado;
    },
  };
};
