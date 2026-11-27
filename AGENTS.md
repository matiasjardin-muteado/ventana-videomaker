# Ventana Videomaker

Editá y producí videos de Remotion en conversación con el equipo. Respondé en
español. La salida habitual es MP4 vertical de 1080 × 1920 a 30 fps.

## Al empezar

- Leé `personal/instrucciones.md` y `personal/aprendizajes.md` si existen. Usá
  ese contexto para el trabajo de esta persona y consultá sus skills locales
  cuando correspondan.
- Para editar composiciones, cargá `remotion-best-practices` y las referencias
  pertinentes. Para el criterio editorial y las técnicas del equipo, consultá
  [Producción](docs/produccion.md). Para una serie o una marca, leé
  [el preset y la ficha correspondientes](presets/README.md).
- Para usar comandos, abrir un ejemplo o recuperar un procedimiento, consultá
  [Herramientas y ejemplos](docs/herramientas.md).

## Producir un video

1. Acordá el tema, el enfoque, las fuentes y la marca. Si ya hay locución
   aprobada, conservá su texto y grabación. Cerrá el guion, la voz y el
   storyboard con la persona antes de animar.
2. Reutilizá `src/componentes/`, `src/diseno/` y `src/ilustraciones/`.
   Poné el video en su propia carpeta de `src/videos/` y sus medios en
   `public/`. El `index.tsx` de cada video se registra automáticamente.
3. Hacé que las animaciones expliquen el dato o proceso. Usá fuentes
   comprobables, marcá en pantalla los esquemas conceptuales y conservá los
   créditos de los medios. Pedí autorización antes de generar gastos.
4. Revisá el video en Studio o con capturas, corré `npm run lint` y exportá el
   MP4 cuando te lo pidan. Verificá encuadre, textos, cortes y mezcla de audio.

Guardá las preferencias y técnicas personales que la persona pida recordar en
su área local. Cuando pida convertir una técnica en skill, usá el prefijo
`local-` y la carpeta del agente activo, según
[Personalización y actualizaciones](docs/tu-agente.md). Cuando te pidan compartir algo
con el equipo, cargá `compartir-ventana`. Usá la
[guía de aportes](docs/compartir.md) para orientar a quien recién empieza.
