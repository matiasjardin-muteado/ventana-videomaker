import { crearTiempos } from "../../diseno/tiempos";

// Tiempos de la narración, en segundos, tomados de la transcripción de
// `public/004-biocombustibles-v2/narracion.wav` (la misma voz del 001, en su
// última edición) con `npm run transcribir -- 004-biocombustibles-v2
// large-v3-turbo`. El cierre ("Más información en muteado.com") se transcribió
// aparte con --desde 96.4, porque Whisper lo salteaba.
//
// Si cambia la grabación, este es el único archivo que hay que actualizar:
// las escenas, los sonidos y la duración del video se acomodan solos.
export const T = crearTiempos({
  // Cada escena empieza un poco antes de su primera palabra.
  escenas: {
    gancho: 0,
    nafta: 8.45,
    gasoil: 16.3,
    cadena: 24.1,
    plantas: 38.2,
    congreso: 48.6,
    propuesta: 53.9,
    mundo: 62.7,
    importar: 71.95,
    tres: 79.25,
    define: 87.6,
    muteado: 97.5,
  },
  fin: 102.5,
  // Momento en que la voz dice cada palabra (o la primera palabra del
  // renglón que se muestra), según narracion.json.
  marcas: {
    // "Vos ya usás biocombustibles todos los días. La discusión es: ¿cuánto
    // lugar les vamos a dar en el futuro?"
    gancho: {
      usas: 1.12,
      bio: 2.12,
      todos: 3.42,
      discusion: 4.56,
      cuanto: 5.68,
      futuro: 7.36,
    },
    // "Cada vez que cargás nafta, de cada 100 litros, 12 son de bioetanol,
    // producido a partir de caña de azúcar y maíz."
    nafta: {
      cada: 8.76,
      cargas: 9.24,
      cien: 10.72,
      doce: 11.8,
      bioetanol: 12.66,
      producido: 13.56,
      cana: 14.68,
      maiz: 15.76,
    },
    // "Y cuando cargás gasoil, 7 litros y medio de cada 100 son de biodiésel,
    // elaborado principalmente a partir de soja."
    gasoil: {
      cargas: 16.96,
      siete: 18.22,
      cien: 19.82,
      biodiesel: 20.72,
      elaborado: 21.42,
      soja: 23.32,
    },
    // "Es decir, el combustible que mueve a la Argentina ya no sale sólo del
    // subsuelo. Una parte nace en nuestros campos, se transforma en nuestras
    // industrias y llega al tanque de tu auto todos los días."
    cadena: {
      /** "el combustible que" */
      combustible: 25.24,
      /** "mueve a la Argentina" */
      argentina: 26.02,
      yaNo: 27.3,
      subsuelo: 28.96,
      /** "Una parte nace" */
      parte: 29.9,
      campos: 32.0,
      /** "se transforma" */
      transforma: 32.58,
      /** "nuestras industrias" */
      industrias: 33.76,
      /** "y llega al tanque" */
      llega: 34.84,
      tanque: 35.54,
      auto: 36.4,
      todos: 36.78,
    },
    // "Eso importa un montón, porque detrás de los biocombustibles hay 53
    // plantas en 10 provincias y más de 50.000 puestos de trabajo."
    plantas: {
      eso: 38.44,
      porque: 40.6,
      hay: 42.82,
      cincuentaYTres: 43.54,
      plantas: 43.88,
      diez: 44.48,
      provincias: 44.78,
      mas: 45.72,
      cincuenta: 46.32,
      puestos: 46.88,
      trabajo: 47.56,
    },
    // "¿Qué propone el proyecto, que ya tuvo media sanción en Senado y ahora
    // debe tratar Diputados?"
    congreso: {
      /** "¿Qué propone" */
      propone: 48.82,
      /** "el proyecto" */
      proyecto: 49.4,
      media: 50.6,
      senado: 51.32,
      ahora: 51.86,
      diputados: 52.64,
    },
    // "Llevar el bioetanol en naftas del 12 al 15%. Y el biodiésel en gasoil
    // del 7,5 al 10%."
    propuesta: {
      bioetanol: 54.62,
      doce: 56.26,
      quince: 56.9,
      biodiesel: 58.38,
      siete: 60.14,
      diez: 61.3,
    },
    // "Esto no es algo que Argentina está inventando. India ya usa 20% de
    // bioetanol en sus naftas, y Brasil y Paraguay llegan al 30%."
    mundo: {
      esto: 62.9,
      argentina: 64.14,
      india: 65.74,
      veinte: 66.6,
      bioetanol: 67.46,
      brasil: 69.1,
      paraguay: 69.48,
      treinta: 70.66,
    },
    // "Cada litro de biocombustible que producimos acá es un litro menos de
    // combustible que tenemos que comprar afuera."
    importar: {
      cada: 72.16,
      producimos: 73.78,
      aca: 74.34,
      /** "es un litro menos" */
      litroMenos: 75.18,
      menos: 76.16,
      comprar: 78.0,
      afuera: 78.24,
    },
    // "Se trata de producir más energía argentina, generar más trabajo en las
    // provincias y depender menos de los combustibles importados."
    tres: {
      trata: 79.46,
      /** "más energía argentina" */
      energia: 80.64,
      generar: 82.36,
      /** "más trabajo en las provincias" */
      trabajo: 82.94,
      /** "y depender menos" */
      depender: 84.44,
      importados: 86.52,
    },
    // "Lo que parece una discusión técnica también define dónde se genera
    // trabajo, qué producimos y cuánta energía podemos hacer acá."
    define: {
      parece: 87.8,
      tecnica: 89.28,
      tambien: 90.02,
      donde: 91.42,
      que: 93.34,
      cuanta: 94.66,
      energia: 95.16,
      aca: 96.7,
    },
    // "Más información en muteado.com."
    muteado: { mas: 97.72, sitio: 99.18 },
  },
});
