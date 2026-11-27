import { crearTiempos } from "../../diseno/tiempos";

// Tiempos de la narración, en segundos, tomados de la transcripción de
// `public/001-biocombustibles/narracion.wav` (voz grabada y editada).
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
  // Momento en que la voz dice cada palabra clave.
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
      cargas: 9.24,
      cien: 10.14,
      doce: 11.82,
      bioetanol: 12.64,
      producido: 13.54,
      cana: 14.68,
      maiz: 15.58,
    },
    // "Y cuando cargás gasoil, 7 litros y medio de cada 100 son de biodiésel,
    // elaborado principalmente a partir de soja."
    gasoil: {
      cargas: 16.96,
      siete: 18.22,
      cien: 19.32,
      biodiesel: 20.72,
      elaborado: 21.4,
      soja: 23.32,
    },
    // "Es decir, el combustible que mueve a la Argentina ya no sale sólo del
    // subsuelo. Una parte nace en nuestros campos, se transforma en nuestras
    // industrias y llega al tanque de tu auto todos los días."
    cadena: {
      combustible: 25.24,
      yaNo: 27.3,
      subsuelo: 28.96,
      parte: 29.9,
      campos: 31.18,
      transforma: 32.58,
      industrias: 34.06,
      llega: 35.2,
      auto: 36.4,
    },
    // "Eso importa un montón, porque detrás de los biocombustibles hay 53
    // plantas en 10 provincias y más de 50.000 puestos de trabajo."
    plantas: {
      eso: 38.44,
      porque: 40.6,
      hay: 42.82,
      plantas: 43.52,
      provincias: 44.28,
      mas: 45.72,
      cincuenta: 46.32,
      trabajo: 47.54,
    },
    // "¿Qué propone el proyecto, que ya tuvo media sanción en Senado y ahora
    // debe tratar Diputados?"
    congreso: {
      propone: 48.84,
      sancion: 50.58,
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
      argentina: 64.06,
      india: 65.74,
      veinte: 66.6,
      bioetanol: 67.46,
      brasil: 69.16,
      paraguay: 69.48,
      treinta: 70.66,
    },
    // "Cada litro de biocombustible que producimos acá es un litro menos de
    // combustible que tenemos que comprar afuera."
    importar: { cada: 72.14, producimos: 73.78, menos: 75.16, comprar: 78.0 },
    // "Se trata de producir más energía argentina, generar más trabajo en las
    // provincias y depender menos de los combustibles importados."
    tres: { trata: 79.46, energia: 80.68, trabajo: 82.4, importados: 84.68 },
    // "Lo que parece una discusión técnica también define dónde se genera
    // trabajo, qué producimos y cuánta energía podemos hacer acá."
    define: {
      parece: 87.8,
      tambien: 90.02,
      donde: 91.42,
      que: 93.34,
      cuanta: 94.38,
      aca: 96.7,
    },
    // "Más información en muteado.com."
    muteado: { mas: 97.74, sitio: 99.18 },
  },
});
