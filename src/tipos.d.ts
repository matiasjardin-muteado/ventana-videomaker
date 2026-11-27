// `require.context` lo resuelve el empaquetador (Rspack o Webpack): junta
// todos los archivos de una carpeta que cumplen un patrón.
declare const require: {
  context: (
    carpeta: string,
    incluirSubcarpetas: boolean,
    patron: RegExp,
  ) => {
    keys: () => string[];
    (ruta: string): { default: import("react").FC };
  };
};
