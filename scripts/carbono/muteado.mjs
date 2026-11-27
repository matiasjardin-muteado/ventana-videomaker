// Revisión editorial: conserva el Matías aprobado hasta la escena del Senado.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {ffmpeg,medirVolumen,duracion} from '../lib/ffmpeg.mjs';
const carpeta='006-mercado-carbono-muteado';
const leer=p=>JSON.parse(readFileSync(p,'utf8'));
const guardar=(p,d)=>writeFileSync(p,JSON.stringify(d,null,2)+'\n');
const tiempos=leer('src/videos/005-mercado-carbono/tiempos.json');
const viejo=leer('src/videos/005-mercado-carbono/versiones.json').matias;
const base=tiempos.escenas.find(e=>e.id==='senado').inicio;
const recorte=.12;
const offset=base-recorte;
const finalOriginal=`audio/${carpeta}/original/cierre-matias.mp3`;
const cierre=leer(`audio/${carpeta}/original/cierre-matias.palabras.json`);
const cola=leer(`audio/${carpeta}/original/cta-verificacion.palabras.json`)
  .map(p=>({...p,startMs:p.startMs+6200,endMs:p.endMs+6200,timestampMs:p.timestampMs+6200}));
// Whisper reconoce el dominio como dos piezas; se muestra como una dirección.
cola.splice(3,2,{...cola[3],text:' muteado.com.',endMs:cola[4].endMs,timestampMs:(cola[3].startMs+cola[4].endMs)/2});
const ultimas=[...cierre,...cola].map(p=>({...p,
  startMs:p.startMs+offset*1000,endMs:p.endMs+offset*1000,
  timestampMs:p.timestampMs===null?null:p.timestampMs+offset*1000}));
const contar=tiempos.escenas.filter(e=>e.inicio<base).flatMap(e=>e.frases).reduce((n,f)=>n+f.texto.trim().split(/\s+/).length,0);
const palabras=[...viejo.palabras.slice(0,contar),...ultimas];
const fin=Math.ceil((offset+8.44+1.0)*30)/30;
const inicioCierre=base+116/30;
const senado=tiempos.escenas.find(e=>e.id==='senado');
senado.frames=116;senado.segundos=116/30;
senado.frases=[{texto:'Hoy el proyecto se debate en el Senado de la Nación Argentina.',inicio:0.10,fin:3.60}];
const ultima=tiempos.escenas.find(e=>e.id==='cierre');
ultima.inicio=inicioCierre;ultima.frames=Math.round((fin-inicioCierre)*30);ultima.segundos=ultima.frames/30;
ultima.frases=[
 {texto:'¿Vos ya sabías que existía un mercado de carbono?',inicio:.03,fin:2.25},
 {texto:'Para más info, muteado.com.',inicio:offset+6.50-inicioCierre,fin:offset+8.22-inicioCierre}
];
tiempos.duracion=fin;tiempos.voz='Matias - Argentine Customer Service · ElevenLabs';
guardar(`src/videos/${carpeta}/tiempos.json`,tiempos);
const destino=`public/${carpeta}/narracion-matias.wav`;
const colaEditada=`audio/${carpeta}/cierre-normalizado.wav`;
ffmpeg(['-y','-i',finalOriginal,'-af',
 'atrim=start=0.12:end=8.30,asetpts=PTS-STARTPTS,aformat=channel_layouts=mono,highpass=f=75,loudnorm=I=-17:TP=-3:LRA=7,aresample=48000,aformat=channel_layouts=mono,afade=t=in:d=0.003,afade=t=out:st=8.17:d=0.01',
 '-c:a','pcm_s16le',colaEditada]);
ffmpeg(['-y','-i',`public/${viejo.archivo}`,'-i',colaEditada,
 '-filter_complex',`[0:a]atrim=duration=${base},asetpts=PTS-STARTPTS[a];[1:a]asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1,apad,atrim=duration=${fin}[out]`,
 '-map','[out]','-c:a','pcm_s16le',destino]);
const version=createHash('sha256').update(readFileSync(destino)).digest('hex').slice(0,12);
guardar(`src/videos/${carpeta}/versiones.json`,{matias:{...viejo,archivo:`${carpeta}/narracion-matias.wav`,version,palabras}});
guardar(`src/videos/${carpeta}/narracion.json`,palabras);
guardar(`audio/${carpeta}/edicion.json`,{
 voz:viejo.nombre,modelo:'Eleven Multilingual v2',ajustes:{speed:1,stability:.5,similarity:.75,style:0,speakerBoost:true},
 tramos:[{original:`public/${viejo.archivo}`,desde:0,hasta:base,inicio:0,velocidad:1},
 {original:finalOriginal,desde:recorte,hasta:8.30,inicio:base,velocidad:1}],
 originalDescargado:finalOriginal,
 textoTTS:'Hoy el proyecto se debate en el Senado de la Nación Argentina. ¿Vos ya sabías que existía un mercado de carbono? Para más info, muteado punto com.',
 verificacion:'Whisper del cierre completo y del último tramo (6.2 s): coincide. Dominio unido para el subtítulo.',
 duracion:duracion(destino),volumen:medirVolumen(destino),volumenCierre:medirVolumen(colaEditada)
});
const guion=leer(`src/videos/${carpeta}/guion.json`);
for(const e of guion)e.frases=tiempos.escenas.find(t=>t.id===e.id).frases.map(f=>f.texto);
guion[0].visual=guion[0].visual.replace('Firma Flavia Royon, Senadora Nacional por Salta, visible sin locución.','Logo de Muteado destacado sin locución; presencia pequeña durante el desarrollo.');
guion[9].visual='Congreso de la Nación y foto del perfil @flaviaroyon. Flavia Royon / Senadora por Salta / AUTORA DEL PROYECTO. Información editorial indicada por el usuario.';
guion[10]={id:'cierre',titulo:'Muteado',fuentes:[],frases:ultima.frases.map(f=>f.texto),visual:'Pregunta al público. Logo Muteado destacado y dirección muteado.com.'};
guardar(`src/videos/${carpeta}/guion.json`,guion);
writeFileSync(`audio/${carpeta}/guion.txt`,guion.flatMap(e=>e.frases).join('\n\n')+'\n');
writeFileSync(`src/videos/${carpeta}/guion.md`,'# Mercado de carbono · Muteado\n\nRevisión del video 005: misma voz Matías, mismo collage y desarrollo. Muteado reemplaza la firma institucional; Flavia aparece únicamente identificada como autora en el Senado.\n\n'+guion.map(e=>`## ${e.titulo}\n\n${e.frases.join(' ')}\n\nVisual: ${e.visual}`).join('\n\n')+'\n');
console.log(JSON.stringify({duracion:fin,frames:Math.round(fin*30),palabras:palabras.length,inicioCierre,volumen:medirVolumen(destino)}));
