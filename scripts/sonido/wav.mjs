// Utilidades para generar sonido por código: sin grabaciones ni bibliotecas
// de terceros, así que lo que sale no tiene restricciones de uso.

import { writeFileSync } from "node:fs";

export const SR = 48000;

/** Pista estéreo vacía de `segundos` de duración. */
export const pista = (segundos) => {
  const n = Math.ceil(segundos * SR);
  return { izq: new Float32Array(n), der: new Float32Array(n), n };
};

/** Suma `origen` (mono) a la pista en el segundo `inicio`, con volumen y paneo (-1 a 1). */
export const sumar = (destino, origen, inicio, volumen = 1, paneo = 0) => {
  const desde = Math.round(inicio * SR);
  const gi = volumen * Math.cos(((paneo + 1) * Math.PI) / 4);
  const gd = volumen * Math.sin(((paneo + 1) * Math.PI) / 4);
  for (let i = 0; i < origen.length; i++) {
    const j = desde + i;
    if (j < 0 || j >= destino.n) continue;
    destino.izq[j] += origen[i] * gi;
    destino.der[j] += origen[i] * gd;
  }
};

/** Generador de números al azar repetible: mismo resultado en cada corrida. */
export const azar = (semilla) => {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/** Filtro pasa-bajos simple de un polo. `corte` en Hz; puede ser función del tiempo. */
export const pasaBajos = (muestras, corte) => {
  const salida = new Float32Array(muestras.length);
  let y = 0;
  for (let i = 0; i < muestras.length; i++) {
    const fc = typeof corte === "function" ? corte(i / SR) : corte;
    const a = 1 - Math.exp((-2 * Math.PI * fc) / SR);
    y += a * (muestras[i] - y);
    salida[i] = y;
  }
  return salida;
};

/** Filtro pasa-banda (variable de estado). `centro` en Hz; puede ser función del tiempo. */
export const pasaBanda = (muestras, centro, q = 2) => {
  const salida = new Float32Array(muestras.length);
  let bajo = 0;
  let banda = 0;
  for (let i = 0; i < muestras.length; i++) {
    const fc = typeof centro === "function" ? centro(i / SR) : centro;
    const f = 2 * Math.sin((Math.PI * Math.min(fc, SR / 6)) / SR);
    bajo += f * banda;
    const alto = muestras[i] - bajo - banda / q;
    banda += f * alto;
    salida[i] = banda;
  }
  return salida;
};

/** Reverberación sencilla (peines y pasa-todo) sobre una pista estéreo. */
export const reverberar = (p, mezcla = 0.25, cola = 0.78) => {
  const procesar = (canal, corrimiento) => {
    const peines = [1557, 1617, 1491, 1422].map((d) => d + corrimiento);
    const salida = new Float32Array(canal.length);
    for (const d of peines) {
      const memoria = new Float32Array(d);
      let k = 0;
      let filtro = 0;
      for (let i = 0; i < canal.length; i++) {
        const y = memoria[k];
        filtro = y * 0.6 + filtro * 0.4;
        memoria[k] = canal[i] + filtro * cola;
        k = (k + 1) % d;
        salida[i] += y * 0.25;
      }
    }
    for (const d of [225 + corrimiento, 556 + corrimiento]) {
      const memoria = new Float32Array(d);
      let k = 0;
      for (let i = 0; i < salida.length; i++) {
        const y = memoria[k];
        const x = salida[i];
        memoria[k] = x + y * 0.5;
        salida[i] = y - x * 0.5;
        k = (k + 1) % d;
      }
    }
    for (let i = 0; i < canal.length; i++) {
      canal[i] = canal[i] * (1 - mezcla) + salida[i] * mezcla;
    }
  };
  procesar(p.izq, 0);
  procesar(p.der, 23);
};

/** Lleva el pico más alto a `picoDb` y redondea los excesos sin recortar en seco. */
export const normalizar = (p, picoDb = -3) => {
  let maximo = 0;
  for (let i = 0; i < p.n; i++) {
    maximo = Math.max(maximo, Math.abs(p.izq[i]), Math.abs(p.der[i]));
  }
  const g = maximo > 0 ? 10 ** (picoDb / 20) / maximo : 1;
  for (let i = 0; i < p.n; i++) {
    p.izq[i] *= g;
    p.der[i] *= g;
  }
};

/** Fundido de entrada y de salida, en segundos. */
export const fundir = (p, entrada, salida) => {
  const ne = Math.round(entrada * SR);
  const ns = Math.round(salida * SR);
  for (let i = 0; i < p.n; i++) {
    let g = 1;
    if (i < ne) g *= i / ne;
    if (i > p.n - ns) g *= (p.n - i) / ns;
    p.izq[i] *= g;
    p.der[i] *= g;
  }
};

/** Guarda la pista como WAV estéreo de 16 bits. */
export const guardar = (ruta, p) => {
  const datos = Buffer.alloc(44 + p.n * 4);
  datos.write("RIFF", 0);
  datos.writeUInt32LE(36 + p.n * 4, 4);
  datos.write("WAVEfmt ", 8);
  datos.writeUInt32LE(16, 16);
  datos.writeUInt16LE(1, 20);
  datos.writeUInt16LE(2, 22);
  datos.writeUInt32LE(SR, 24);
  datos.writeUInt32LE(SR * 4, 28);
  datos.writeUInt16LE(4, 32);
  datos.writeUInt16LE(16, 34);
  datos.write("data", 36);
  datos.writeUInt32LE(p.n * 4, 40);
  for (let i = 0; i < p.n; i++) {
    datos.writeInt16LE(Math.round(Math.max(-1, Math.min(1, p.izq[i])) * 32767), 44 + i * 4);
    datos.writeInt16LE(Math.round(Math.max(-1, Math.min(1, p.der[i])) * 32767), 46 + i * 4);
  }
  writeFileSync(ruta, datos);
};
