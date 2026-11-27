# Etapa: voz y storyboard

Se corre cuando el pedido ya tiene audio. Tiene dos partes: dejar la voz lista
y proponer qué se va a ver, para que el periodista lo apruebe antes de animar.

## 1. Preparar el video

- Elegí la carpeta del video: el número que sigue al último de `src/videos/` y
  un nombre corto en minúsculas con guiones (`002-reforma-jubilatoria`).
- Copiá la grabación, sin tocarla, a `audio/<video>/original/`.

## 2. Editar la voz

Seguí "Editar una narración grabada" de `CLAUDE.md`:

1. Transcribí la grabación con el modelo preciso:
   `npm run transcribir -- <audio> large-v3-turbo`
2. Mirá el mapa de silencios: `npm run silencios -- <audio>`
3. Buscá errores: frases repetidas, arranques en falso y huecos raros entre
   dos palabras. Donde haya un hueco, transcribí ese pedazo aparte con
   `--desde` y `--hasta` para ver qué se dijo.
4. Quedate con la última toma buena de cada frase. Escribí
   `audio/<video>/edicion.json` con los tramos que se conservan y, en
   `descartado`, qué sacaste. Cada corte va adentro de un silencio. Entre
   párrafos dejá una pausa parecida a las que el locutor hace solo.
5. `npm run voz -- audio/<video>`
6. Transcribí el audio editado y comparalo con el guion: tiene que leerse de
   corrido, sin frases repetidas ni faltantes. La transcripción a veces repite
   un tramo o se come el final: si algo no cierra, transcribí ese pedazo aparte
   antes de decidir que hay un problema.
7. Copiá el resultado a `public/<video>/narracion.wav`.

Si el locutor se apartó del guion escrito, vale lo que dijo. Los textos en
pantalla siguen a la grabación.

No podés escuchar el audio. Lo que no detecta una transcripción (tono, una
palabra mal pronunciada, un ruido) lo tiene que oír el periodista: pedíselo.

## 3. Storyboard

Con la narración final y sus tiempos, armá las escenas según el preset.

Dejá en la carpeta del pedido:

- `2-voz-editada.mp3`: la narración editada, para escuchar.
- `2-storyboard.md`, pensado para leerse en el teléfono:
  - Duración total y cantidad de escenas.
  - Qué cortaste del audio y en qué segundo quedó cada unión, para que la
    escuchen.
  - Una sección por escena: el pedazo de narración, **qué se ve** contado
    como lo vería un espectador (qué aparece, qué se mueve, qué número
    cambia), y qué datos se muestran que la voz no dice.
  - Lo que vas a aclarar en pantalla como ilustrativo o conceptual.
  - Ilustraciones nuevas que hay que dibujar, si faltan en la biblioteca.
  - Dudas o datos que faltan.

Guardá también, para la etapa siguiente, `src/videos/<video>/guion.md` con la
narración tal como quedó grabada, la tabla de escenas y los datos de la ficha.
Todavía no escribas escenas.

## Mensaje

Decile que escuche la voz editada (y en qué segundos están los cortes), que
lea el storyboard y que responda "aprobado" o las correcciones.
