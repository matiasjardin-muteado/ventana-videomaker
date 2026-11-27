// Base original de teclado eléctrico, bajo sincopado y batería. 108 BPM.
import { readFileSync } from "node:fs";
import {
  SR,
  azar,
  pista,
  sumar,
  pasaBajos,
  normalizar,
  fundir,
  guardar,
  reverberar,
} from "../sonido/wav.mjs";
import { ffmpeg } from "../lib/ffmpeg.mjs";
const datos = JSON.parse(
  readFileSync("src/videos/006-mercado-carbono-muteado/tiempos.json", "utf8"),
);
const dur = datos.duracion;
const p = pista(dur);
const rnd = azar(294);
const beat = 60 / 108;
const compas = beat * 4;
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const notas = [
  [48, 60, 63, 67, 70],
  [41, 60, 65, 68, 72],
  [44, 60, 63, 67, 70],
  [43, 59, 62, 65, 69],
];
function tono(n, d, tipo) {
  const a = new Float32Array(Math.ceil(d * SR));
  const freq = hz(n);
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    const env =
      Math.min(1, t * 250) *
      Math.exp(-t * (tipo === "bajo" ? 5 : 4)) *
      Math.min(1, (d - t) * 35);
    a[i] =
      env *
      (tipo === "bajo"
        ? Math.sin(2 * Math.PI * freq * t) +
          0.22 * Math.sin(4 * Math.PI * freq * t)
        : Math.sin(
            2 * Math.PI * freq * t +
              1.4 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 9),
          ) +
          0.1 * Math.sin(6 * Math.PI * freq * t));
  }
  return a;
}
function golpe(tipo) {
  const d = tipo === "bombo" ? 0.32 : tipo === "caja" ? 0.15 : 0.055;
  const a = new Float32Array(Math.ceil(d * SR));
  let previo = 0;
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    const n = rnd() * 2 - 1;
    if (tipo === "bombo")
      a[i] =
        Math.sin(2 * Math.PI * (45 * t + 1.8 * (1 - Math.exp(-t * 35)))) *
        Math.exp(-t * 20);
    else {
      a[i] = (n - previo) * Math.exp(-t * (tipo === "caja" ? 28 : 85));
      previo = n;
    }
  }
  return tipo === "caja" ? pasaBajos(a, 7000) : a;
}
const bombo = golpe("bombo"),
  caja = golpe("caja"),
  hat = golpe("hat");
for (let m = 0; m * compas < dur; m++) {
  const acorde = notas[Math.floor(m / 2) % 4];
  const at = m * compas;
  const voz = at > 3.5 && at < 125.2;
  const g = voz ? 0.75 : 1;
  for (const [b, n] of [
    [0, acorde[0]],
    [0.75, acorde[0] + 12],
    [1.5, acorde[0]],
    [2.5, acorde[0] + 7],
    [3.25, acorde[0] + 10],
  ])
    sumar(p, tono(n, 0.3, "bajo"), at + b * beat, 0.21 * g);
  for (const b of [0.5, 1.75, 2.5, 3.5])
    for (const [i, n] of acorde.slice(1).entries())
      sumar(
        p,
        tono(n, 0.42, "teclado"),
        at + b * beat,
        0.035 * g,
        (i - 1.5) * 0.25,
      );
  for (const b of [0, 2, 3.5]) sumar(p, bombo, at + b * beat, 0.16 * g);
  for (const b of [1, 3]) sumar(p, caja, at + b * beat, 0.035 * g, -0.13);
  for (let b = 0; b < 8; b++)
    sumar(
      p,
      hat,
      at + b * 0.5 * beat + (b % 2 ? 0.025 : 0),
      0.018 * g * (b % 2 ? 0.7 : 1),
      0.28,
    );
  // Una respuesta de teclado breve cada cuatro compases, lejos del registro de la voz.
  if (m % 4 === 3)
    for (const [i, n] of [acorde[3], acorde[2], acorde[1]].entries())
      sumar(
        p,
        tono(n + 12, 0.23, "teclado"),
        at + (2.75 + i * 0.25) * beat,
        0.025 * g,
        -0.3,
      );
}
reverberar(p, 0.06, 0.38);
normalizar(p, -5);
fundir(p, 0.25, 1.4);
const raw = "audio/006-mercado-carbono-muteado/musica-original.wav";
guardar(raw, p);
ffmpeg([
  "-y",
  "-i",
  raw,
  "-af",
  "loudnorm=I=-31:TP=-9:LRA=5,aresample=48000,aformat=channel_layouts=stereo",
  "-c:a",
  "pcm_s16le",
  "public/006-mercado-carbono-muteado/musica.wav",
]);
console.log("Música original: 108 BPM, mezcla objetivo -31 LUFS estéreo.");
