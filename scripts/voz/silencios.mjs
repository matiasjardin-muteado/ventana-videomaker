// Muestra dónde hay silencios en una grabación. Sirve para encontrar
// tropiezos (un hueco raro entre dos frases) y para elegir dónde cortar: los
// cortes van siempre en un silencio.
//
// Uso:  npm run silencios -- <audio> [umbral en dB] [duración mínima en s]
// Ej.:  npm run silencios -- audio/001-biocombustibles/original/grabacion.m4a

import { duracion, silencios } from "../lib/ffmpeg.mjs";

const [audio, umbral = "-42", minimo = "0.18"] = process.argv.slice(2);
if (!audio) {
  console.error("Falta el audio. Ej.: npm run silencios -- audio/001/original/grabacion.m4a");
  process.exit(1);
}

const total = duracion(audio);
console.log(`${audio}  (${total.toFixed(2)} s)\n`);
console.log("  silencio desde    hasta     dura   |  habla desde    hasta");
let anterior = 0;
for (const s of silencios(audio, { umbralDb: Number(umbral), minimo: Number(minimo) })) {
  const habla = s.desde - anterior > 0.05 ? `${anterior.toFixed(2).padStart(8)} ${s.desde.toFixed(2).padStart(8)}` : "";
  console.log(
    `       ${s.desde.toFixed(2).padStart(8)} ${s.hasta.toFixed(2).padStart(8)} ${s.dura.toFixed(2).padStart(7)}  |  ${habla}`,
  );
  anterior = s.hasta;
}
if (total - anterior > 0.05) {
  console.log(`${" ".repeat(34)}|  ${anterior.toFixed(2).padStart(8)} ${total.toFixed(2).padStart(8)}`);
}
