import { crearTiempos } from "../../diseno/tiempos";

// Tiempos de la narración, en segundos, tomados de la transcripción de
// `public/003-belgrano-cargas/narracion.wav` (voz grabada y editada).
//
// Si cambia la grabación, este es el único archivo que hay que actualizar:
// las escenas, los sonidos y la duración del video se acomodan solos.
export const T = crearTiempos({
  // Cada escena empieza un poco antes de su primera palabra.
  escenas: {
    gancho: 0,
    preguntas: 4.25,
    concesion: 12.03,
    gestion: 19.89,
    ramales: 24.47,
    c15: 35.19,
    c14: 45.21,
    cargas: 53.35,
    riesgo: 58.63,
    productor: 66.91,
    lejos: 75.35,
    conexion: 84.77,
    muteado: 96.59,
  },
  fin: 100.62,
  // Momento en que la voz dice cada palabra clave.
  marcas: {
    // "Estos días se habló mucho en Salta sobre el futuro del ferrocarril
    // Belgrano Cargas."
    gancho: { hablo: 0.88, salta: 1.56, futuro: 2.32, belgrano: 3.2 },
    // "Pero ¿qué está pasando realmente? ¿Qué se decidió? ¿Y por qué esto
    // puede afectar el futuro económico de nuestra provincia? Te lo explico
    // en un minuto."
    preguntas: {
      pasando: 5.54,
      decidio: 7.02,
      afectar: 8.6,
      provincia: 10.3,
      explico: 11.16,
      minuto: 11.68,
    },
    // "El Gobierno nacional está avanzando con la concesión del Belgrano
    // Cargas por los proximos 50 AÑOS. Si, escuchaste bien 50 AÑOS."
    concesion: {
      gobierno: 12.38,
      concesion: 13.88,
      cincuenta: 16.1,
      anos: 16.56,
      escuchaste: 17.52,
      otra: 19,
    },
    // "La discusión es cómo se va a gestionar y quién va a invertir para
    // mejorar su funcionamiento."
    gestion: {
      discusion: 20.24,
      gestionar: 21.54,
      invertir: 22.84,
      mejorar: 23.54,
    },
    // "El problema es que la recuperación de dos ramales estratégicos para
    // nuestra provincia, el C14 y el C15, no estaría garantizada como una
    // obligación para el futuro concesionario."
    ramales: {
      problema: 24.98,
      recuperacion: 26.14,
      ramales: 27.04,
      c14: 29.5,
      c15: 30.56,
      garantizada: 32.46,
      obligacion: 33.52,
      concesionario: 34.58,
    },
    // "¿Y por qué esto deberia preocuparnos? Porque el C15 atraviesa zonas
    // productivas del norte salteño y es estratégico para conectar esa
    // producción con los mercados y la frontera con Bolivia."
    c15: {
      preocupa: 36.3,
      c15: 37.42,
      zonas: 38.46,
      norte: 39.54,
      conectar: 41.76,
      mercados: 43.64,
      frontera: 44.32,
      bolivia: 44.84,
    },
    // "El C14, en cambio, conecta Salta con Chile a través del paso de
    // Socompa, una conexión fundamental para la integración comercial con el
    // Pacífico."
    c14: {
      c14: 45.48,
      conecta: 46.76,
      chile: 47.74,
      socompa: 49,
      fundamental: 50.86,
      pacifico: 52.88,
    },
    // "Hablamos de corredores que pueden facilitar el transporte de granos,
    // productos industriales y minerales."
    cargas: {
      corredores: 53.98,
      granos: 56.16,
      industriales: 57.3,
      minerales: 58.1,
    },
    // "Si estos ramales no se recuperan, Salta corre el riesgo de seguir
    // dependiendo de una logística más cara y de perder oportunidades para
    // desarrollar su producción."
    riesgo: {
      no: 59.54,
      riesgo: 61.3,
      dependiendo: 62.24,
      cara: 64.12,
      perder: 64.72,
      desarrollar: 66.06,
    },
    // "Pensemos en un productor salteño que quiere vender maíz. No alcanza
    // con producir mucho y producir bien. También tiene que trasladar ese
    // maíz hasta su comprador."
    productor: {
      productor: 67.7,
      maiz: 69.32,
      mucho: 71.16,
      bien: 72.1,
      trasladar: 73.18,
      comprador: 74.96,
    },
    // "Y Salta está lejos de los principales puertos de exportación. Eso
    // significa recorrer cientos de kilómetros y afrontar costos de
    // transporte y logística que afectan la rentabilidad."
    lejos: {
      salta: 75.68,
      lejos: 76.58,
      puertos: 77.62,
      cientos: 80.18,
      costos: 81.9,
      rentabilidad: 84.24,
    },
    // "Por eso, la discusión no es solamente sobre trenes. Es sobre cómo se
    // conecta a Salta y el NOA con los mercados, cómo se hace más competitiva
    // la producción del Norte y qué infraestructura se necesita para crecer."
    conexion: {
      no: 86.18,
      trenes: 87.18,
      conecta: 88.8,
      noa: 89.86,
      mercados: 90.54,
      competitiva: 92.24,
      infraestructura: 94.42,
      crecer: 96.22,
    },
    // "Para más información, buscanos en muteado.com." (grabado, no estaba
    // en el guion escrito)
    muteado: { logo: 96.74, sitio: 98.44 },
  },
});
