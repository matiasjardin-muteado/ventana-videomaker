# Ventana Video Maker

Una herramienta de Pragmato, desarrollada para Muteado. Producí y editá videos desde una conversación con
**Codex o Claude Code**. Pedile al agente que prepare el video de revisión y
te pase la ruta del MP4.

## Capacitación del equipo

[Descargá la capacitación en HTML](docs/capacitacion.html) y abrila en tu
navegador. Desde GitHub, usá el botón de descarga del archivo. Si ya clonaste
el proyecto, abrí el HTML desde la carpeta de documentación.

### Primer video

La capacitación empieza con la instalación y el uso del chat. Después
trabajás el guion, hacés un primer video desde cero, corregís el montaje y
combinás una toma a cámara con animación y gráficos.

## Preparación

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

3. Abrí esa carpeta en el agente. Si quedó pendiente la instalación, pedile
   que ejecute `npm ci` desde la carpeta. En la capacitación, completá
   la ficha y copiá el pedido de **Guion** al chat.

## Crear y aprender desde el chat

Para un video nuevo, pasale al agente el tema, fuentes, material y referencias
de estilo. Aprobá el guion, la voz y el storyboard. Después pedile un MP4 de
revisión. Podés elegir un [preset](presets/README.md) o explorar otro formato.
Cada video de Muteado lleva el logo oficial, con una sola versión visible por
cuadro. Hay seis videos editables, ilustraciones, componentes, sonido, presets
y herramientas en [el catálogo](docs/herramientas.md).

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
