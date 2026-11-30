# Criterio y técnicas de producción

Proyecto de Remotion para producir videos explicativos animados. El usuario
pide los videos y los cambios en lenguaje natural, en español, y los revisa en
la vista previa del navegador. Responder siempre en español.

## Reglas

- Pedí autorización antes de contratar servicios o generar gastos. Whisper
  procesa el audio en la computadora después de descargar el modelo.
- Formato fijo: 1080 × 1920, 30 fps, MP4.
- Empezá con la skill `remotion-best-practices` y sus referencias pertinentes
  antes de escribir o cambiar composiciones de Remotion.
- Textos, nombres de carpetas, componentes y props en español.

## Estructura

- `src/videos/<NNN-tema>/`: un video por carpeta, numerado. Contiene
  `guion.md`, `tiempos.ts`, `Video.tsx`, `Sonido.tsx`, `index.tsx`, `escenas/`
  y lo propio de ese video (`colores.ts`, `medidas.ts`).
- `public/<NNN-tema>/`: recursos de ese video (narración, música, logo).
  `public/sonidos/`: efectos de sonido compartidos.
- `src/ilustraciones/`: biblioteca de dibujos vectoriales por categoría
  (vehículos, energía, campo, lugares, personas, símbolos). Catálogo y reglas
  en `src/ilustraciones/README.md`; se ven en la carpeta "Biblioteca" de la
  vista previa.
- `src/componentes/`: piezas de escena. `src/diseno/`: tema, fuentes,
  animación, tiempos y números.
- `audio/<NNN-tema>/`: grabación original y `edicion.json` (qué se conserva).
- `fotos/<NNN-tema>/`: fotos reales de un video: `fuentes.json` (de dónde sale
  cada una), `originales/`, `recortes.json` (qué parte se usa y si se le quita
  el fondo) y `CREDITOS.md`. Los recortes van a `public/<NNN-tema>/recortes/`.
- `public/marca/muteado/`: logo de Muteado (imagotipo e isotipo, negro y
  blanco) y los archivos originales en `originales/`. No redibujar ni filtrar.
- `presets/`: el libro de presets. Cómo se hace cada tipo de video, por cuenta,
  y cómo trabaja la estación de pedidos (`presets/_sistema/`).
- `scripts/`: `transcribir.mjs`, `capturas.mjs`, `voz/`, `sonido/`, `pedidos/`,
  `fotos/` (bajar de Commons con créditos, recortar con BiRefNet local,
  texturas de papel).
- `src/Root.tsx`: no se toca. Cada video se registra solo con el
  `export default` de su `index.tsx`.

## Crear un video nuevo

1. Copiar la estructura de `src/videos/001-biocombustibles/` con el número y
   tema nuevos. (`000-prueba` es anterior a este esquema: no usarlo de modelo.)
2. Escribir `guion.md` con las escenas y el texto de la narración.
3. Una escena por archivo en `escenas/`. Si falta un dibujo, sumarlo a
   `src/ilustraciones/` de forma genérica, sin datos del video adentro.
4. Registrar el video y cada escena en su `index.tsx` como `<Id>-NN-Nombre`,
   con `export default` del componente que los registra. Aparece solo en la
   vista previa.

## Criterios y estilos de referencia

Elegí el tratamiento visual según la historia. Las reglas de logo se describen
en [Marca Muteado](../presets/muteado/marca.md). Los ejemplos de abajo enseñan
cómo resolver infografía documental y collage. Aplicá las técnicas que ayuden
al formato elegido.

- Objetos reconocibles y detallados (una planta industrial tiene silos,
  torres, chimeneas, cañerías, tanques), no tres rectángulos y dos círculos.
- Cada escena tiene una acción desde el primer segundo y la animación aporta
  información: datos de contexto, comparaciones completas, procesos, aunque la
  voz no los nombre. Los datos los da el usuario; no inventar cifras ni
  ubicaciones, y aclarar en pantalla lo que sea ilustrativo o conceptual.
- Variar cómo entran las cosas: vehículos que llegan, cultivos que crecen,
  depósitos que se llenan, mapas que se revelan, líneas que conectan, cámara
  que se acerca o recorre. No todo con fundido.
- Los objetos llenan el cuadro. Si una ilustración queda como una franja chica
  en el medio, está mal.
- Transiciones narrativas: un objeto que sigue de una escena a la otra queda en
  el mismo lugar (`medidas.ts`, `entra="ninguno"` / `sale="ninguno"`).
- Conservá el guion y la locución aprobados salvo que la persona pida
  revisarlos.

## Cómo se arma una escena

- `EscenaIlustrada` (fondo + cómo entra y sale) → `Lienzo` (1080 × 1920) →
  ilustraciones + `Rotulo` / `Pastilla` para los textos. `Camara` para
  acercamientos y recorridos.
- Todo se anima con `tramo(frame, inicio, duracion, curva)` y `rebote()` de
  `src/diseno/animacion.ts`. Nada de animaciones CSS.
- Los momentos salen de `const m = T.marcas("escena", fps)`.
- Textos: `Rotulo` no parte renglones solo; pasar un arreglo de renglones y
  mirar las capturas. Los importantes van dentro de la zona segura (`MARGEN`);
  las ilustraciones pueden salirse.
- Colores: el tema está en `src/diseno/tema.ts` (fondo casi negro, Poppins).
  Los colores de datos van en formas, con su etiqueta al lado. Antes de un
  gráfico, definí la unidad y la escala. Usá la misma escala para comparar
  cantidades y etiquetá cada serie de forma directa. En porcentajes, indicá
  sobre qué total se calcula cada valor.
- Componentes de datos reutilizables: `DepositoCien` (porcentajes contables),
  `Deposito` (nivel continuo), `ComparacionPaises`.

## Estilo collage (004 en adelante)

- Componentes en `src/componentes/collage/` (`EscenaCollage`, `Papel`,
  `Recorte`, `FotoImpresa`, `Titular`, `Etiqueta`, `Cifra`, `Texto`, `Cinta`,
  `Trama`, `Grano`) y `src/diseno/collage.ts` (papeles, tinta, `enDos`,
  `temblor`, bordes rasgados). Modelo: `src/videos/004-biocombustibles-v2/`.
- Fotos reales con licencia libre (Wikimedia Commons), registradas en
  `fotos/<NNN>/fuentes.json`. Si una foto muestra un lugar concreto, verificar
  que lo sea y decir cuál es; si no, "foto ilustrativa".
- El papel se mueve "en dos" (`enDos`) y la cámara a 30 fps.
- Si el formato usa un sello durante el video, `SelloMuteado` permite
  elegir imagotipo o isotipo. Retiralo antes de mostrar otro logo de marca.
  Zona libre de Instagram: `ZONA` en `medidas.ts` del 004.
- Estaciones de servicio: estética YPF real y contextual, nunca como sponsor
  ni en el cierre.

## Sincronizar con la narración

1. La voz va en `public/<carpeta>/narracion.(wav|mp3|m4a)`.
2. `npm run transcribir -- <carpeta> large-v3-turbo` da el tiempo de cada
   palabra. Whisper a veces repite un tramo o se come el final: comparar con
   la duración del audio y, si falta algo, transcribir ese pedazo aparte.
3. Los tiempos se cargan en `tiempos.ts` del video, en segundos: inicio de cada
   escena (unas décimas antes de su primera palabra), marcas (palabra que
   dispara cada cosa) y `fin`. `crearTiempos` los pasa a frames, calcula
   duraciones y adelanta cada entrada 0,12 s.
4. Los efectos de sonido usan las mismas marcas (`Sonido.tsx`), así que se
   mueven junto con la animación.

## Sonido

- Música y efectos se generan por código (`scripts/sonido/`): no tienen
  licencia de terceros. Revisá volumen, picos y balance por bandas. Pedile a
  una persona que escuche la mezcla en contexto.
- Una narración mono suma 3 dB al sonar en estéreo. Medir siempre la mezcla
  del MP4 final: objetivo −14 LUFS.

## Verificar antes de entregar

- `npm run lint`.
- `npm run capturas -- <IdDelVideo>` saca una tira por escena en
  `out/capturas/<IdDelVideo>/` (3 momentos; `--momentos 5 --escena 8` para
  mirar una de cerca). Leer todas las tiras buscando: textos cortados o que se
  tocan, cosas fuera de cuadro, objetos chicos, números a medio animar que se
  ven raros, elementos sueltos durante las transiciones.
- Las escenas se registran como `<IdDelVideo>-NN-Nombre`; de ahí las toma la
  herramienta.
- Exportar cuando lo piden: `npm run render -- <Id>` → `out/<Id>.mp4`. Medir el
  audio del MP4.

## Editar una narración grabada

- La grabación original va, sin tocar, en `audio/<carpeta>/original/`.
- Transcribirla con el modelo preciso para encontrar errores y tomas
  repetidas: `npm run transcribir -- <audio> large-v3-turbo`.
- `npm run silencios -- <audio>` muestra dónde hay pausas. Whisper se saltea
  los tropiezos: donde haya un hueco raro entre dos palabras, transcribir ese
  pedazo con `--desde` y `--hasta`.
- Los tramos que se conservan van en `audio/<carpeta>/edicion.json` y la
  edición se corre con `npm run voz -- audio/<carpeta>`. Cada corte, adentro
  de un silencio.
- El usuario quiere ritmo ágil, casi sin pausas: después de elegir las tomas,
  `npm run pausas -- audio/<carpeta> 0.22 --umbral -32 --margen 0.1` deja toda
  pausa en unos 0,2 s y saca las respiraciones.
- Si la voz suena opaca o nasal, medir su espectro contra una voz aprobada y
  corregir con `ecualizacion` en `edicion.json` (ver `scripts/voz/editar.mjs`).
  Si el fondo ya es silencioso (−65 dB o menos), `"ruido": 0`. Para que una
  grabación casera suene "de estudio", `estudio` en `edicion.json`.
- Al reemplazar una voz ya usada, cambiar su versión en `Sonido.tsx` (el
  navegador guarda el archivo viejo y el video se ve desfasado).
- Verificá el audio editado con transcripción y `npm run medir -- <archivo>`.
  Pedile a una persona que escuche el resultado.
- Todo esto usa el ffmpeg del proyecto (`scripts/lib/ffmpeg.mjs`), que se
  instala con `npm install` y es igual en Mac y Windows. No llamar a un
  `ffmpeg` del sistema ni escribir scripts de consola propios de un sistema.

## Estación de pedidos

El equipo (periodistas, no programadores) pide videos dejando una carpeta con
una ficha y el audio. Una máquina dedicada los produce con Claude Code sin
pantalla y espera una aprobación humana en cada etapa.

- `npm run pedido -- <carpeta>` hace avanzar un pedido hasta la próxima
  aprobación; `npm run pedidos` recorre todos. La carpeta de pedidos es
  `./pedidos` o la de la variable `CARPETA_PEDIDOS`.
- Etapas: `guion` (si no hay audio) → `storyboard` (voz editada y qué se va a
  ver) → `video`. La respuesta del periodista va en `respuesta.txt`:
  "aprobado" o las correcciones.
- Qué hace cada etapa está en `presets/_sistema/`. Si corrés una etapa, esas
  reglas mandan.
- `estado.json` de cada pedido lleva la situación, el mensaje para el
  periodista y cuánto trabajo costó cada etapa.
- Falta: el bot de Telegram que recibe `/video` y avisa, la instalación en la
  PC de Muteado (Windows) y separar el estilo visual por cuenta.

## Orden de trabajo

Primero se cierra la voz y se aprueba el storyboard; recién después se anima.

## Notas de los trabajos originales

- 004-biocombustibles-v2: versión collage del 001, exportada
  (`out/BiocombustiblesV2.mp4`). Falta que el usuario la vea y apruebe. La
  foto del Ingenio San Isidro es de archivo (c. 1950): si Muteado tiene una
  actual, reemplazarla (ver `guion.md` del 004). Créditos de fotos a publicar.

- 003-belgrano-cargas: voz con pausas mínimas y proceso "de estudio", sin
  música, sincronizada y exportada (1:41, `out/BelgranoCargas.mp4`). Falta
  que el usuario lo apruebe y confirmar lo que lista su `guion.md`.

- 001-biocombustibles: aprobado por el usuario ("me encanta"). Sin confirmar:
  el uso del logo, la música generada por código y la lista de las 10
  provincias.
- Estación de pedidos: funcionan el circuito y las etapas de guion y de voz y
  storyboard. La etapa de video todavía no se probó sola de punta a punta:
  hace falta un pedido real con un tema nuevo.
- Meta del usuario: 3 o 4 videos por día, varias cuentas con presets propios,
  y que el equipo los haga sin depender de él.
