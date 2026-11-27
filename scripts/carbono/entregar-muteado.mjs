import {mkdirSync,writeFileSync} from 'node:fs';
import {ffmpeg,medirVolumen,duracion} from '../lib/ffmpeg.mjs';
const render='out/MuteadoCarbono-Matias.mp4';
const carpeta='out/mercado-de-carbono-versiones';
const archivo=`${carpeta}/00-Muteado-Matias-FINAL.mp4`;
mkdirSync(carpeta,{recursive:true});
const antes=medirVolumen(render),ganancia=-14-antes.lufs;
ffmpeg(['-y','-i',render,'-c:v','copy','-af',`volume=${ganancia}dB${antes.pico+ganancia>-1?',alimiter=limit=0.891251:level=false':''}`,'-c:a','aac','-b:a','320k','-movflags','+faststart',archivo]);
const verificacion={archivo,duracion:duracion(archivo),...medirVolumen(archivo),ganancia};
if(Math.abs(verificacion.lufs+14)>.5||verificacion.pico>-.8||Math.abs(verificacion.duracion-62.4)>.05)throw Error(JSON.stringify(verificacion));
writeFileSync('audio/006-mercado-carbono-muteado/verificacion/entrega.json',JSON.stringify(verificacion,null,2)+'\n');
writeFileSync(`${carpeta}/LEEME.txt`,[
'MERCADO DE CARBONO — VERSIÓN ELEGIDA: MUTEADO / MATÍAS',
'',
'ACTUAL: 00-Muteado-Matias-FINAL.mp4',
'1080 × 1920 · 30 fps · 1:02,4 · MP4 · mezcla aproximadamente −14 LUFS.',
'Logo Muteado permanente y destacado en el inicio y cierre.',
'Sin contador de escenas: eliminado en toda la versión actual.',
'Flavia Royon aparece solamente en la escena del Senado, identificada como autora.',
'El nuevo cierre incluye la pregunta al público y muteado.com.',
'Conserva el estilo collage y la voz Matías elegida; las primeras nueve escenas mantienen la narración aprobada.',
'',
'ARCHIVO DE COMPARACIONES ANTERIORES (con marca Flavia Royon):',
'01-Agustin-ElevenLabs.mp4',
'02-Matias-ElevenLabs.mp4',
'03-Barbie-ElevenLabs.mp4',
'04-Valentino-CapCut.mp4',
'',
'La referencia editorial «Hoy» corresponde al 29 de octubre de 2026.',
'Escuchar el nuevo cierre antes de publicar.'
].join('\n')+'\n');
const qa='out/capturas/MuteadoCarbono';mkdirSync(qa,{recursive:true});
for(const [nombre,frames] of Object.entries({inicio:[0,25,75,130,240],medio:[400,615,810,950,1150],final:[1360,1510,1650,1740,1840]})){
 ffmpeg(['-y','-i',archivo,'-vf',`select='${frames.map(f=>`eq(n,${f})`).join('+')}',scale=324:576,tile=5x1`,'-frames:v','1',`${qa}/${nombre}.jpg`]);
}
for(const [nombre,frame] of [['senado',1650],['cierre',1810]])ffmpeg(['-y','-i',archivo,'-vf',`select='eq(n,${frame})'`,'-frames:v','1',`${qa}/${nombre}.png`]);
console.log(JSON.stringify(verificacion));
