# Ventana Videomaker

Producí y editá videos explicativos de Muteado desde una conversación con
**Codex o Claude Code**. Remotion abre la vista previa en tu navegador y exporta
el MP4 en tu computadora.

## Primer video

1. Aceptá la invitación al repositorio en GitHub. Instalá [Git](https://git-scm.com/downloads),
   [Node.js 24 LTS](https://nodejs.org/en/download) y el agente que ya usás,
   [Codex](https://learn.chatgpt.com/docs/codex/ide) o
   [Claude Code](https://code.claude.com/docs/en/quickstart). Iniciá sesión con
   tu propia cuenta. También podés clonar el repositorio con GitHub Desktop.
2. Si usás la terminal, cloná el proyecto con tu cuenta de GitHub y entrá a la
   carpeta.

   ```sh
   git clone https://github.com/matiasjardin-muteado/ventana-videomaker.git
   cd ventana-videomaker
   npm ci
   ```

3. Abrí esa carpeta en el agente, por ejemplo con su extensión en VS Code.
   Pegá este pedido. Si quedó pendiente la instalación, el agente puede
   ejecutar `npm ci` desde la misma carpeta.

   > Abrí la composición Biocombustibles en Remotion Studio. Mostrame qué
   > hacen el guion y los tiempos de la primera escena. Ayudame a cambiar un
   > rótulo conservando la locución. Revisá la escena y exportá la prueba de
   > los primeros tres segundos a out/prueba.mp4.

   El agente puede abrir Studio con `npm run dev` y exportar la prueba con
   `npm run render -- Biocombustibles out/prueba.mp4 --frames=0-89`. Para
   exportar el video completo, se omite el rango de frames. La primera vista
   previa o exportación puede descargar el navegador de Remotion.

## Crear y aprender desde el chat

Para un video nuevo, pasale al agente un tema, material y referencias. Pedile
que use la ficha de [presets](presets/README.md), que te muestre el storyboard
antes de animar y que abra la vista previa para revisar. Hay seis videos editables,
ilustraciones, componentes, sonido, presets y herramientas en
[el catálogo](docs/herramientas.md).

Guardá tus preferencias, aprendizajes y skills personales con la
[guía de personalización y actualizaciones](docs/tu-agente.md). La guía también
explica cómo traer mejoras de GitHub sin perder tus experimentos.

¿Hiciste un video o descubriste una técnica que vale la pena compartir?
Decile al agente «Compartí esto con el equipo». Podés dejar una muestra para
mirar o proponer que se sume el material editable a la base.
[Cómo compartir y revisar aportes](docs/compartir.md).

La instalación y las descargas iniciales requieren conexión. Whisper trabaja
en tu computadora y necesita una GPU compatible cuando generás una transcripción
nueva. Los ejemplos incluyen sus tiempos. Consultá las condiciones de
[la licencia de Remotion](https://www.remotion.dev/docs/license/faq) para el uso
comercial del equipo.
