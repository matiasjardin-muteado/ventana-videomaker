// Compone por código una base musical para un video: colchón de acordes,
// pulso de notas cortas, bajo y percusión muy suave. Está pensada para ir
// debajo de una narración, no para escucharse sola.
//
// Uso:  node scripts/sonido/musica.mjs <salida.wav> <duración en s> [cambios de intensidad]
// Ej.:  node scripts/sonido/musica.mjs public/001/musica.wav 102.5 "0:1,8.4:2,24.1:3"
//
// Intensidad: 0 = solo colchón · 1 = + pulso · 2 = + bajo · 3 = + percusión.
// Cada cambio es "segundo:nivel" y vale hasta el cambio siguiente.

import { SR, azar, fundir, guardar, normalizar, pasaBajos, pista, reverberar, sumar } from "./wav.mjs";

const [salida, duracionTexto, cambiosTexto = "0:2"] = process.argv.slice(2);
if (!salida || !duracionTexto) {
  console.error('Uso: node scripts/sonido/musica.mjs <salida.wav> <duración> ["0:1,8.4:2"]');
  process.exit(1);
}
const duracion = Number(duracionTexto);
const cambios = cambiosTexto.split(",").map((c) => c.split(":").map(Number));

const TEMPO = 92;
const NEGRA = 60 / TEMPO;
const COMPAS = NEGRA * 4;
const nota = (semitonosDesdeLa) => 220 * 2 ** (semitonosDesdeLa / 12);
// Si menor · Sol · Re · La, dos compases cada uno.
const ACORDES = [
  { bajo: 2, notas: [2, 5, 9, 14] },
  { bajo: -2, notas: [-2, 2, 5, 10] },
  { bajo: 5, notas: [5, 9, 12, 17] },
  { bajo: 0, notas: [0, 4, 7, 12] },
];
const DURACION_ACORDE = COMPAS * 2;

// Intensidad en el segundo `t`, con transición suave de medio compás.
const intensidad = (t, capa) => {
  let nivel = 0;
  for (const [desde, n] of cambios) {
    const avance = Math.min(1, Math.max(0, (t - desde) / (COMPAS / 2) + 1));
    nivel += (n - nivel) * avance;
  }
  return Math.min(1, Math.max(0, nivel - capa + 1));
};

const mezcla = pista(duracion);
const seca = pista(duracion);
const r = azar(7);
const acordes = Math.ceil(duracion / DURACION_ACORDE) + 1;

const tono = (frecuencia, segundos, envolvente, armonicos = [1]) => {
  const n = Math.ceil(segundos * SR);
  const m = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let s = 0;
    armonicos.forEach((a, h) => {
      s += a * Math.sin(2 * Math.PI * frecuencia * (h + 1) * t);
    });
    m[i] = s * envolvente(t, segundos);
  }
  return m;
};

for (let a = 0; a < acordes; a++) {
  const inicio = a * DURACION_ACORDE;
  const acorde = ACORDES[a % ACORDES.length];

  // Colchón: notas largas que entran y salen despacio, apenas desafinadas
  // entre un lado y el otro para que suene ancho.
  for (const semitono of acorde.notas) {
    for (const [desafinacion, paneo] of [
      [-0.035, -0.6],
      [0.035, 0.6],
    ]) {
      const muestras = tono(
        nota(semitono - 12 + desafinacion),
        DURACION_ACORDE + 1.6,
        (t, d) => Math.min(1, t / 1.2) * Math.min(1, (d - t) / 1.5),
        [1, 0.35, 0.16, 0.06],
      );
      sumar(mezcla, pasaBajos(muestras, 1300), inicio, 0.05, paneo);
    }
  }

  // Pulso: arpegio de corcheas con notas cortas, tipo marimba.
  for (let c = 0; c < 16; c++) {
    const t0 = inicio + c * (NEGRA / 2);
    const fuerza = intensidad(t0, 1);
    if (fuerza <= 0.02 || t0 >= duracion) continue;
    const patron = [0, 2, 1, 3, 2, 1, 3, 2];
    const semitono = acorde.notas[patron[c % 8]];
    const acento = c % 4 === 0 ? 1 : 0.62;
    const muestras = tono(nota(semitono), 0.5, (t) => Math.exp(-t * 9) * Math.min(1, t * 300), [1, 0.28, 0.08]);
    sumar(mezcla, muestras, t0, 0.19 * fuerza * acento, c % 2 === 0 ? -0.25 : 0.25);
    // Eco del pulso, tres corcheas después.
    sumar(mezcla, muestras, t0 + (NEGRA / 2) * 3, 0.06 * fuerza * acento, c % 2 === 0 ? 0.5 : -0.5);
  }

  // Bajo: la nota grave del acorde en negras, redonda.
  for (let n = 0; n < 8; n++) {
    const t0 = inicio + n * NEGRA;
    const fuerza = intensidad(t0, 2);
    if (fuerza <= 0.02 || t0 >= duracion) continue;
    const muestras = tono(nota(acorde.bajo - 24), NEGRA * 0.95, (t, d) => Math.min(1, t * 60) * Math.exp(-t * 2.2) * Math.min(1, (d - t) * 30), [1, 0.3]);
    sumar(seca, muestras, t0, 0.2 * fuerza * (n % 4 === 0 ? 1 : 0.7));
  }

  // Percusión: bombo muy blando en los tiempos 1 y 3 y un roce en los contratiempos.
  for (let n = 0; n < 16; n++) {
    const t0 = inicio + n * (NEGRA / 2);
    const fuerza = intensidad(t0, 3);
    if (fuerza <= 0.02 || t0 >= duracion) continue;
    if (n % 4 === 0) {
      const bombo = new Float32Array(Math.ceil(0.22 * SR));
      for (let i = 0; i < bombo.length; i++) {
        const t = i / SR;
        bombo[i] = Math.sin(2 * Math.PI * (46 + 60 * Math.exp(-t * 28)) * t) * Math.exp(-t * 16);
      }
      sumar(seca, bombo, t0, 0.2 * fuerza);
    }
    if (n % 2 === 1) {
      const roce = new Float32Array(Math.ceil(0.05 * SR));
      let previo = 0;
      for (let i = 0; i < roce.length; i++) {
        const blanco = r() * 2 - 1;
        roce[i] = (blanco - previo) * Math.exp((-i / SR) * 70);
        previo = blanco;
      }
      sumar(mezcla, roce, t0, 0.022 * fuerza, n % 4 === 1 ? 0.35 : -0.35);
    }
  }
}

reverberar(mezcla, 0.3, 0.8);
for (let i = 0; i < mezcla.n; i++) {
  mezcla.izq[i] = Math.tanh((mezcla.izq[i] + seca.izq[i]) * 1.3);
  mezcla.der[i] = Math.tanh((mezcla.der[i] + seca.der[i]) * 1.3);
}
normalizar(mezcla, -4);
fundir(mezcla, 0.6, 3);
guardar(salida, mezcla);
console.log(`${salida}  (${duracion} s, ${TEMPO} pulsos por minuto)`);
