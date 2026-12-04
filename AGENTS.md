# Ventana Videomaker

Editá y producí videos de Remotion en conversación con el equipo. Respondé en
español. La salida habitual es MP4 vertical de 1080 × 1920 a 30 fps.

## Al empezar

- Leé `personal/instrucciones.md` y `personal/aprendizajes.md` si existen. Usá
  ese contexto para el trabajo de esta persona y consultá sus skills locales
  cuando correspondan.
- Para editar composiciones, cargá `remotion-best-practices` y las referencias
  pertinentes. Para el criterio editorial y las técnicas del equipo, consultá
  [Producción](docs/produccion.md). Para cualquier pieza de Muteado, leé
  [sus reglas de marca](presets/muteado/marca.md). Cuando corresponda,
  aplicá el [preset y la ficha](presets/README.md) del formato elegido.
- Para usar comandos, abrir un ejemplo o recuperar un procedimiento, consultá
  [Herramientas y ejemplos](docs/herramientas.md).

## Producir un video

1. Acordá el tema, qué tiene que entender la audiencia, las fuentes, el
   formato y la voz. Proponé ganchos concretos y un cierre que cumpla la
   apertura. Si ya hay locución aprobada, conservá su texto y grabación.
   Cerrá el guion, la voz y el
   storyboard con la persona antes de animar.
   Para elegir o generar una locución, consultá [Voces](docs/voces.md). Priorizá
   una voz real, después una voz de IA paga autorizada y después el catálogo local
   gratuito. Si la persona elige un preset local, usá `scripts/voz/narrar.py`.
2. Reutilizá `src/componentes/`, `src/diseno/` y `src/ilustraciones/`.
   Poné el video en su propia carpeta de `src/videos/` y sus medios en
   `public/`. El `index.tsx` de cada video se registra automáticamente.
3. Hacé que las animaciones expliquen el dato o proceso. Usá fuentes
   comprobables, identificá recreaciones y conservá los créditos. El estilo
   puede variar según la historia. En cada video de Muteado aplicá su logo
   oficial, una sola versión visible por cuadro, incluso en transiciones.
   Pedí autorización antes de generar gastos.
4. Revisá encuadre, textos, cortes, marca y mezcla. Usá Studio o capturas
   según lo que necesites para verificar, corré `npm run lint` y entregá la
   ruta del MP4 cuando te lo pidan. Para una práctica de capacitación, hacé
   un video nuevo desde cero y guiá a la persona desde el chat.

Guardá las preferencias y técnicas personales que la persona pida recordar en
su área local. Cuando pida convertir una técnica en skill, usá el prefijo
`local-` y la carpeta del agente activo, según
[Personalización y actualizaciones](docs/tu-agente.md). Cuando te pidan compartir algo
con el equipo, cargá `compartir-ventana`. Usá la
[guía de aportes](docs/compartir.md) para orientar a quien recién empieza.
