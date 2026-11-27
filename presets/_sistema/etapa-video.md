# Etapa: video

Se corre con el storyboard aprobado. El resultado es el video exportado y
revisado.

## Qué hacer

1. **Tiempos.** Con la transcripción del audio editado, escribí
   `src/videos/<video>/tiempos.ts`: inicio de cada escena, marcas y fin.
2. **Escenas.** Usá `src/videos/001-biocombustibles/` como modelo de
   estructura y el preset para saber qué va en cada bloque. Una escena por
   archivo. Leé "Nivel visual que se espera" y "Cómo se arma una escena" en
   `CLAUDE.md`: son el criterio de calidad.
3. **Ilustraciones.** Usá las de `src/ilustraciones/` (catálogo en su
   README). Si falta una, dibujala ahí, genérica y con el mismo estilo,
   sumala a la galería y mirala antes de usarla.
4. **Sonido.** Narración, música generada con la duración y los cambios de
   intensidad de este video, y efectos atados a las marcas. Modelo:
   `Sonido.tsx` del 001.
5. **Revisión.** Es la parte que no se puede saltear:
   - `npm run lint`
   - `npm run capturas -- <Id> --momentos 5` y mirá **todas** las tiras.
     Buscá textos cortados o que se tocan, cosas fuera de cuadro, objetos
     chicos que dejan la pantalla vacía, números raros a mitad de animación y
     elementos sueltos en los cambios de escena. Corregí y repetí hasta que
     no quede nada.
   - Compará cada cifra en pantalla con la ficha.
6. **Exportar.** `npm run render -- <Id>` y medí el audio del MP4: el objetivo
   es −14 LUFS, sin picos por encima de −1 dB.

## Qué dejar en la carpeta del pedido

- `3-video.mp4`
- `3-capturas/`: las tiras de `npm run capturas -- <Id>` (tres momentos por
  escena).
- `3-notas.md`: duración, lista de escenas con su segundo de inicio, qué se
  aclara en pantalla como ilustrativo, y qué decisiones tomaste que el
  periodista quizá quiera cambiar.

Completá `src/videos/<video>/guion.md` con el estado final.

## Mensaje

Decile que mire el video con sonido, de corrido y en el teléfono, y que
responda "aprobado" o las correcciones indicando la escena o el segundo.
Recordale que no pudiste ver el video en movimiento ni escucharlo.
