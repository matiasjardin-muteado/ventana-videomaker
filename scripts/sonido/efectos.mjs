// Genera la biblioteca de efectos de sonido en public/sonidos/.
// Son sonidos sintetizados: suaves, cortos y sin restricciones de uso.
//
// Uso:  npm run sonidos

import { mkdirSync } from "node:fs";
import { SR, azar, guardar, normalizar, pasaBajos, pasaBanda, pista, reverberar, sumar } from "./wav.mjs";

const carpeta = "public/sonidos";
mkdirSync(carpeta, { recursive: true });

const mono = (segundos, funcion) => {
  const n = Math.ceil(segundos * SR);
  const m = new Float32Array(n);
  for (let i = 0; i < n; i++) m[i] = funcion(i / SR, i);
  return m;
};

const exportar = (nombre, muestras, { cola = 0.3, eco = 0.12, pico = -6 } = {}) => {
  const p = pista(muestras.length / SR + cola);
  sumar(p, muestras, 0);
  if (eco > 0) reverberar(p, eco, 0.7);
  normalizar(p, pico);
  guardar(`${carpeta}/${nombre}.wav`, p);
  console.log(`${carpeta}/${nombre}.wav`);
};

// Barrido de aire: para cambios de escena y cosas que pasan rápido.
{
  const r = azar(1);
  const ruido = mono(0.55, () => r() * 2 - 1);
  const filtrado = pasaBanda(ruido, (t) => 350 + 2600 * Math.sin((Math.PI * t) / 0.55) ** 2, 1.4);
  const sonido = filtrado.map((x, i) => x * Math.sin((Math.PI * i) / filtrado.length) ** 2);
  exportar("barrido", sonido, { eco: 0.2 });
}

// Pop: algo aparece.
exportar(
  "pop",
  mono(0.12, (t) => {
    const f = 520 * Math.exp(-t * 9) + 190;
    return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 34) * Math.min(1, t * 900);
  }),
  { cola: 0.15 },
);

// Tic: una unidad que se suma, un paso de contador.
{
  const r = azar(2);
  exportar(
    "tic",
    mono(0.05, (t) => (Math.sin(2 * Math.PI * 1500 * t) * 0.7 + (r() * 2 - 1) * 0.3) * Math.exp(-t * 110)),
    { cola: 0.08, eco: 0.05 },
  );
}

// Campanita: algo se confirma o se completa.
exportar(
  "campana",
  mono(1.1, (t) => {
    const parciales = [
      [880, 1, 5],
      [1762, 0.45, 7],
      [2640, 0.22, 10],
      [3530, 0.1, 14],
    ];
    return parciales.reduce((s, [f, a, d]) => s + a * Math.sin(2 * Math.PI * f * t) * Math.exp(-t * d), 0) * Math.min(1, t * 400);
  }),
  { cola: 0.6, eco: 0.3 },
);

// Subida: algo crece o se llena hasta un valor.
{
  const r = azar(3);
  let fase = 0;
  const tono = mono(0.85, (t) => {
    const f = 220 * 2 ** ((t / 0.85) * 1.6);
    fase += (2 * Math.PI * f) / SR;
    return (Math.sin(fase) + 0.3 * Math.sin(2 * fase)) * (t / 0.85) ** 1.5 * (1 - Math.max(0, (t - 0.78) / 0.07));
  });
  const aire = pasaBanda(mono(0.85, () => r() * 2 - 1), (t) => 600 + 2400 * (t / 0.85), 2);
  exportar("subida", tono.map((x, i) => x * 0.7 + aire[i] * 0.25 * (i / tono.length)), { cola: 0.4, eco: 0.25 });
}

// Golpe grave: aparece una cifra importante.
exportar(
  "golpe",
  mono(0.4, (t) => Math.sin(2 * Math.PI * (48 + 70 * Math.exp(-t * 22)) * t) * Math.exp(-t * 9) * Math.min(1, t * 500)),
  { cola: 0.3, eco: 0.15, pico: -4 },
);

// Líquido: burbujeo de algo que se carga.
{
  const r = azar(4);
  const p = new Float32Array(Math.ceil(1.1 * SR));
  for (let b = 0; b < 16; b++) {
    const inicio = r() * 0.95;
    const f0 = 280 + r() * 520;
    const burbuja = mono(0.07, (t) => Math.sin(2 * Math.PI * (f0 + f0 * 1.6 * (t / 0.07)) * t) * Math.sin((Math.PI * t) / 0.07) ** 2);
    const desde = Math.round(inicio * SR);
    for (let i = 0; i < burbuja.length && desde + i < p.length; i++) p[desde + i] += burbuja[i] * (0.4 + r() * 0.6);
  }
  exportar("liquido", pasaBajos(p, 2600), { cola: 0.3, eco: 0.2 });
}

// ── Sonidos de collage (papel, tinta, mecanismos) ──────────────────────────

// Papel: una hoja que se desliza o se apoya. Ruido con muchas crepitaciones
// cortas, filtrado en los agudos de un papel de diario.
{
  const r = azar(11);
  const largo = 0.32;
  const base = mono(largo, (t) => (r() * 2 - 1) * Math.sin((Math.PI * t) / largo) ** 1.5);
  const roce = pasaBanda(base, (t) => 2200 + 1800 * (t / largo), 1.1);
  const crujidos = mono(largo, () => (r() < 0.012 ? (r() * 2 - 1) * 3 : 0));
  const sonido = roce.map((x, i) => x * 0.8 + pasaBajos([crujidos[i]], 6000)[0] * 0.5);
  exportar("papel", sonido, { cola: 0.12, eco: 0.06, pico: -8 });
}

// Rasgado: una hoja que se rompe en dos. Crepitaciones densas que se abren.
{
  const r = azar(12);
  const largo = 0.55;
  const p = new Float32Array(Math.ceil(largo * SR));
  for (let i = 0; i < p.length; i++) {
    const t = i / SR;
    const densidad = 0.05 + 0.25 * Math.sin((Math.PI * t) / largo);
    p[i] = r() < densidad ? (r() * 2 - 1) * (1 - t / largo) : 0;
  }
  const filtrado = pasaBanda(p, (t) => 1500 + 2500 * (t / largo), 0.9);
  exportar("rasgado", filtrado, { cola: 0.15, eco: 0.08, pico: -8 });
}

// Sello: un sello de goma que golpea el papel. Golpe sordo y un chasquido.
{
  const r = azar(13);
  const golpe = mono(0.18, (t) => Math.sin(2 * Math.PI * (95 + 140 * Math.exp(-t * 40)) * t) * Math.exp(-t * 26));
  const chasquido = pasaBanda(mono(0.05, () => r() * 2 - 1), 2600, 1.4).map((x, i) => x * Math.exp(-i / (SR * 0.01)));
  const p = new Float32Array(Math.ceil(0.2 * SR));
  for (let i = 0; i < p.length; i++) p[i] = (golpe[i] ?? 0) + (chasquido[i] ?? 0) * 0.7;
  exportar("sello", p, { cola: 0.2, eco: 0.1, pico: -5 });
}

// Clic: un mecanismo que encaja (el pico en la tapa, una pieza que calza).
{
  const r = azar(14);
  const golpecito = (t0, f) => mono(0.03, (t) => (Math.sin(2 * Math.PI * f * t) * 0.6 + (r() * 2 - 1) * 0.4) * Math.exp(-t * 260));
  const p = new Float32Array(Math.ceil(0.12 * SR));
  const a = golpecito(0, 2400);
  const b = golpecito(0, 1700);
  for (let i = 0; i < a.length; i++) p[i] += a[i];
  const desde = Math.round(0.055 * SR);
  for (let i = 0; i < b.length && desde + i < p.length; i++) p[desde + i] += b[i] * 0.8;
  exportar("clic", p, { cola: 0.08, eco: 0.04, pico: -7 });
}

// Chorro: líquido que cae en un recipiente. Ruido grave y movido, con
// burbujas, que sube de tono a medida que se llena.
{
  const r = azar(15);
  const largo = 1.4;
  const ruido = mono(largo, () => r() * 2 - 1);
  const caida = pasaBanda(ruido, (t) => 500 + 700 * (t / largo) + 120 * Math.sin(t * 37), 1.3);
  const p = new Float32Array(Math.ceil(largo * SR));
  for (let b = 0; b < 30; b++) {
    const inicio = r() * (largo - 0.1);
    const f0 = 350 + r() * 400 + 500 * (inicio / largo);
    const burbuja = mono(0.06, (t) => Math.sin(2 * Math.PI * (f0 + f0 * 1.4 * (t / 0.06)) * t) * Math.sin((Math.PI * t) / 0.06) ** 2);
    const desde = Math.round(inicio * SR);
    for (let i = 0; i < burbuja.length && desde + i < p.length; i++) p[desde + i] += burbuja[i] * 0.35;
  }
  const envolvente = (i) => Math.min(1, i / (0.06 * SR)) * Math.min(1, (p.length - i) / (0.25 * SR));
  exportar("chorro", caida.map((x, i) => (x * 0.9 + p[i]) * envolvente(i)), { cola: 0.25, eco: 0.15, pico: -8 });
}
