# Herramientas y ejemplos

Videos explicativos animados, verticales (1080 × 1920, 30 fps), hechos con
[Remotion](https://www.remotion.dev). Los videos se arman y se modifican
pidiéndole los cambios a Codex o Claude Code con esta carpeta abierta.

## Uso diario

| Para… | Comando | Resultado |
|-------|---------|-----------|
| Ver la vista previa | `npm run dev` | Abre el navegador en http://localhost:3000 |
| Exportar un video | `npm run render -- Biocombustibles` | Crea `out/Biocombustibles.mp4` |
| Revisar un video sin exportarlo | `npm run capturas -- Biocombustibles` | Una tira de capturas por escena en `out/capturas/Biocombustibles/` |
| Sacar los tiempos de una narración | `npm run transcribir -- 001-biocombustibles` | Crea `src/videos/001-biocombustibles/narracion.json` |
| Regenerar los efectos de sonido | `npm run sonidos` | Crea `public/sonidos/*.wav` |
| Editar una narración | `npm run voz -- audio/001-biocombustibles` | Crea `narracion-editada.wav` según `edicion.json` |
| Ver las pausas de un audio | `npm run silencios -- <audio>` | Lista de silencios y tramos hablados |
| Hacer avanzar un pedido | `npm run pedido -- pedidos/<nombre>` | Corre la etapa que toca y espera la aprobación |
| Ver y avanzar todos los pedidos | `npm run pedidos` | Recorre la carpeta de pedidos |

Seguí el [inicio rápido](../README.md) para instalar las dependencias.

En la vista previa, cada video aparece en la barra izquierda dentro de su
carpeta, junto con sus escenas sueltas. La carpeta **Biblioteca** muestra todas
las ilustraciones disponibles.

## Ejemplos editables

| Composición | Qué mirar |
|---|---|
| `Biocombustibles` | Ilustración documental, comparaciones y animación al ritmo de la voz |
| `BiocombustiblesV2` | El mismo tema llevado al collage de papel y fotos reales |
| `BelgranoCargas` | Geografía, recorridos y una locución editada sin música |
| `MercadoCarbono` | Subtítulos sincronizados y variantes de locución |
| `MuteadoCarbono` | Adaptación editorial y de marca de una pieza existente |
| `Prueba` | Primer prototipo del proyecto |

Los recursos específicos de cada pieza conservan su procedencia en `fotos/`
y `audio/`. Para reutilizar fotos, revisá los créditos del ejemplo. La
miniatura de Flavia Royon en Mercado de Carbono está incluida como referencia
de esa pieza, con su fuente de Instagram y sin licencia libre registrada.

## Cómo está organizado

```
src/
  Root.tsx                Registra solo cada video de `videos/`
  diseno/                 Colores, tamaños, tipografía, curvas de animación, tiempos
  componentes/            Piezas de escena: lienzo, cámara, rótulos, comparaciones
  ilustraciones/          Biblioteca de dibujos (ver su README)
    vehiculos/ energia/ campo/ lugares/ personas/ simbolos/
  videos/
    001-biocombustibles/  Un video = una carpeta
      guion.md            Narración, escenas, datos y pendientes
      tiempos.ts          Sincronización con la voz (segundos)
      Video.tsx           Orden de las escenas
      Sonido.tsx          Narración, música y efectos
      escenas/            Una escena por archivo
public/
  001-biocombustibles/    Narración, música y logo del video
  sonidos/                Efectos de sonido compartidos
presets/                  Libro de presets: cómo se hace cada tipo de video
  _sistema/               Cómo trabaja la estación de pedidos
  muteado/                Marca y presets de la cuenta
audio/
  001-biocombustibles/    Grabación original y edición de la voz
pedidos/                  Pedidos del equipo (en la estación, carpeta compartida)
scripts/
  transcribir.mjs         Tiempos de cada palabra de una narración
  capturas.mjs            Capturas de cada escena para revisar
  voz/                    Editor de narración y mapa de silencios
  sonido/                 Música y efectos generados por código
  pedidos/                Estación que procesa los pedidos
out/                      Videos exportados y capturas
```

## Estación de pedidos

La estación es un flujo opcional que invoca Claude Code.
Con Codex o Claude Code también podés seguir las etapas directamente en el chat.
La carpeta de pedidos se crea localmente a medida que se usa.

1. Crea una carpeta en `pedidos/` con una **ficha** (copiada de
   `presets/<cuenta>/<preset>/ficha.md`) y, si ya la tiene, la **grabación**.
2. La estación propone el guion (si no hay grabación), después edita la voz y
   propone el storyboard, y por último hace el video.
3. En cada etapa deja el resultado en la misma carpeta y un mensaje en
   `estado.json`. El periodista responde en `respuesta.txt`: "aprobado" o qué
   cambiar, con sus palabras.

Cómo se hace cada tipo de video está escrito en [el libro de presets](../presets/README.md).

## Con qué se arma una escena

| Pieza | Para qué sirve |
|-------|----------------|
| `EscenaIlustrada` | Base de la escena: fondo y cómo entra y sale |
| `Lienzo` | Superficie donde se ubican las ilustraciones |
| `Camara` | Acercamientos y recorridos |
| `Rotulo`, `Pastilla` | Textos y etiquetas junto a los dibujos |
| `ComparacionPaises` | Países con bandera y depósito, todos a la misma escala |
| `src/ilustraciones/` | Vehículos, surtidores, depósitos, planta industrial, cultivos, mapa, Congreso, trabajadores, banderas |

Los componentes más simples del primer borrador (`Escena`, `Titulo`, `Texto`,
`Etiqueta`, `ListaPuntos`, `DiagramaFlujo`) siguen disponibles para placas de
texto.

## Narración

1. Guardar la voz grabada en `audio/<carpeta>/original/`.
2. Se edita con `npm run voz`, según `audio/<carpeta>/edicion.json`: saca los
   errores y mejora el sonido.
3. `npm run transcribir -- <carpeta>` detecta en qué segundo se dice cada
   palabra. Whisper necesita GPU compatible. El modelo se descarga en el primer uso y transcribe en la computadora.
4. Esos tiempos se cargan en `tiempos.ts` del video: de ahí salen la duración
   de cada escena, el momento de cada animación y el de cada efecto de sonido.

## Música y efectos

Se generan por código (`scripts/sonido/`), así que no tienen licencias de
terceros ni costo. Para usar un tema musical propio, alcanza con reemplazar
`public/<carpeta>/musica.wav`.
