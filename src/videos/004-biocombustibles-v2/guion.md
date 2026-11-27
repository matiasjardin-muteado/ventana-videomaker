# 004 · Biocombustibles (versión 2, collage editorial)

Segunda versión del explicativo de Muteado sobre el proyecto que sube el corte
de biocombustibles. Misma locución, mismo guion y mismos datos que el 001
(`src/videos/001-biocombustibles/`, que queda intacto), con una dirección de
arte nueva: **collage editorial animado** con fotos reales recortadas, papel,
trama de impresión, cintas y tinta.

- **Composición:** `BiocombustiblesV2` (1080 × 1920, 9:16, 30 fps, 1:42,5)
- **Exportado:** `out/BiocombustiblesV2.mp4` (H.264 + AAC)
- **Tiempos:** `tiempos.ts` (único lugar donde se ajusta la sincronización)
- **Sonido:** `Sonido.tsx` · **Logo chico:** `PresenciaMuteado.tsx`
- **Pedido:** mensaje del usuario del 2026-10-15 ("versión 2, collage editorial").

## Narración (tal como quedó grabada)

Vos ya usás biocombustibles todos los días. La discusión es: ¿cuánto lugar les
vamos a dar en el futuro?

Cada vez que cargás nafta, de cada 100 litros, 12 son de bioetanol, producido a
partir de caña de azúcar y maíz.

Y cuando cargás gasoil, 7 litros y medio de cada 100 son de biodiésel, elaborado
principalmente a partir de soja.

Es decir, el combustible que mueve a la Argentina ya no sale sólo del subsuelo.
Una parte nace en nuestros campos, se transforma en nuestras industrias y llega
al tanque de tu auto todos los días.

Eso importa un montón, porque detrás de los biocombustibles hay 53 plantas en 10
provincias y más de 50.000 puestos de trabajo.

¿Qué propone el proyecto, que ya tuvo media sanción en Senado y ahora debe
tratar Diputados?

Llevar el bioetanol en naftas del 12 al 15%. Y el biodiésel en gasoil del 7,5 al
10%.

Esto no es algo que Argentina está inventando. India ya usa 20% de bioetanol en
sus naftas, y Brasil y Paraguay llegan al 30%.

Cada litro de biocombustible que producimos acá es un litro menos de combustible
que tenemos que comprar afuera.

Se trata de producir más energía argentina, generar más trabajo en las
provincias y depender menos de los combustibles importados.

Lo que parece una discusión técnica también define dónde se genera trabajo, qué
producimos y cuánta energía podemos hacer acá.

Más información en muteado.com.

### Diferencias con el guion escrito

La sincronización sigue a la voz grabada. Frente al guion de la ficha
(`presets/muteado/explicativo-ley/ejemplo/ficha.md`), la grabación dice:

| Guion escrito | Grabado |
|---------------|---------|
| 12 son bioetanol | 12 son **de** bioetanol |
| 7 litros y medio de cada 100 son biodiésel | … son **de** biodiésel |
| llega al tanque de tu auto. | llega al tanque de tu auto **todos los días**. |
| Y eso importa. Porque detrás… | **Eso importa un montón,** porque detrás… |
| ya obtuvo media sanción en el Senado | ya **tuvo** media sanción en Senado |
| No es algo que Argentina esté inventando | **Esto** no es algo que Argentina **está** inventando |
| India ya usa un 20% | India ya usa 20% |

Whisper oye "¿cuánto lugar **le** vamos a dar…"; en pantalla va "les", como en
el guion. Los textos en pantalla son frases breves tomadas de la voz.

### Voz

`public/004-biocombustibles-v2/narracion.wav` es una copia de
`audio/001-biocombustibles/narracion-editada.wav`: la última edición aprobada,
con las "s" suavizadas. (La copia de `public/001-biocombustibles/` es anterior
a ese suavizado; los tiempos y el volumen son los mismos.)

## Escenas

| # | Escena | Empieza | Fondo | Qué pasa |
|---|--------|---------|-------|----------|
| 1 | `Gancho` | 0,0 s | oscuro | Un Fiat Cronos llega a un surtidor (estación YPF de fondo), se conecta la manguera y la cámara entra por la tapa: adentro, el tanque con caña, maíz y soja; el nivel de bio "en duda" |
| 2 | `Nafta` | 8,45 s | papel | El mismo tanque se corre, se vacía y se carga hasta 100 L; se pintan 12 L de bioetanol y se amplían: 6 L de caña, 6 L de maíz |
| 3 | `Gasoil` | 16,3 s | papel | Paneo al recipiente del gasoil; llega un camión, se carga, 7,5 L de biodiésel, principalmente soja |
| 4 | `Cadena` | 24,1 s | oscuro | Recorrido de cámara: pozo y subsuelo (fósil) → campo → transporte → industria (Ingenio San Isidro, Salta, y una planta de biodiésel) → surtidor y auto. Una manguera bio une las etapas |
| 5 | `Plantas` | 38,2 s | papel | Mapa de Argentina (Natural Earth) con un solo punto verificado (Ingenio San Isidro, Campo Santo); 53 sellos de planta contables, 10 provincias; hoja con trabajadores y "más de 50.000" |
| 6 | `Congreso` | 48,6 s | oscuro | Palacio del Congreso; sello "media sanción" en el Senado; Diputados en recuadro punteado "pendiente" |
| 7 | `Propuesta` | 53,9 s | papel | Los mismos recipientes: 12 → 15 y 7,5 → 10, con la línea de hoy punteada; composición del nuevo 15 % |
| 8 | `Mundo` | 62,7 s | oscuro | Dos recortes de diario con barras a la misma escala, banderas y valores |
| 9 | `Importar` | 71,95 s | papel | Cada litro que sale de la planta tacha un litro del buque (esquema conceptual) |
| 10 | `Tres` | 79,25 s | oscuro | Tres recortes: energía argentina, trabajo en las provincias, menos importados |
| 11 | `Define` | 87,6 s | papel | La ficha técnica del proyecto se rasga y deja ver las tres preguntas; vuelve el tanque con cultivos de la apertura |
| 12 | `Muteado` | 97,5 s | oscuro | Imagotipo de Muteado y muteado.com subrayado en rojo |

Objetos que continúan: el tanque (1 → 2, mismo dibujo en 3, 7 y 11), el auto
(1 y 4) y el papel del fondo (2 → 3). Posiciones en `medidas.ts`.

El papel y los recortes se mueven "en dos" (15 cuadros por segundo, con una
irregularidad de mano en cada paso); la cámara y los pasos entre escenas, a 30,
suaves. Así se distingue lo que se mueve de lo que es cámara.

## Datos en pantalla que no dice la voz

Del documento del pedido (los mismos del 001; no verificados por mí):

- El 12 % de bioetanol es 6 % de caña y 6 % de maíz. El nuevo 15 % sumaría un
  3 % abierto a competencia.
- Bioetanol en nafta: Uruguay 8,5 % (mínimo), Argentina 12 % (hoy) y 15 %
  (propuesta), India 20 %, Paraguay 30 %, Brasil 30 %.
- Biodiésel en gasoil: Paraguay 7 %, Argentina 7,5 % (hoy) y 10 % (propuesta),
  Brasil 15 %.
- "Llega mezclado con la nafta y el gasoil" (etapa 4 de la cadena): de la
  ficha ("Llega al surtidor mezclado con el combustible común").

## Ingenio San Isidro

Pedido del usuario. Verificado en la web el 2026-10-15: está en Campo Santo,
departamento General Güemes, Salta (−24,68, −65,10); reabrió en 2018 y Bío San
Isidro tiene cupo de bioetanol asignado por la Secretaría de Energía. No hay
fotos actuales con licencia libre: se usa una foto de archivo de dominio
público (c. 1950) y se dice en pantalla que es de archivo. Si Muteado tiene una
foto propia, se reemplaza `fotos/004-biocombustibles-v2/originales/ingenio-san-isidro.jpg`
y se corre `node scripts/fotos/recortar.mjs 004-biocombustibles-v2 ingenio-san-isidro`.

En el mapa de la escena 5 es el único punto marcado. No se marcan las 53
plantas ni las 10 provincias porque no tenemos la lista: se cuentan aparte.

## Muteado

- Archivos originales en `public/marca/muteado/originales/` (imagotipo SVG
  negro y blanco, isotipo PNG negro y blanco, de Descargas).
- `imagotipo-negro.svg`: copia exacta. `imagotipo-blanco.svg`: el original
  blanco sin el rectángulo negro de fondo (los trazos no cambian).
  `isotipo-negro.png`: el original sin márgenes vacíos, achicado.
  `isotipo-blanco.png`: el mismo dibujo pasado al blanco autorizado.
- Durante el video: un sello chico (imagotipo de 30 px de alto o isotipo de
  46 px) que alterna variante y cambia de lugar en cada escena, con un
  saltito al aparecer y quieto mientras se leen los datos. Nunca se rota, no
  lleva filtros y queda por encima del grano. Tabla en `PresenciaMuteado.tsx`.
- El cierre es solo de Muteado; el grano se apaga en esa escena.

## YPF

Aparece solo donde se carga combustible: la estación de San Pedro (Ruta 9) y
su surtidor en la apertura, y la de Av. Avellaneda (Caballito) en la etapa
"surtidor" de la cadena. Sin primeros planos del logo, sin animaciones de su
marca y fuera del cierre.

## Colores

Un solo acento, lima (`BIO` en `colores.ts`), para biocombustibles y datos
destacados; sobre papel va siempre con contorno de tinta y su rótulo. Gris
cálido para lo fósil e importado. Maíz rayado y "abierto a competencia" con
rayas sobre papel, para no depender solo del color. El rojo de Muteado, solo en
el subrayado del cierre.

## Fotos

Fuentes, autores y licencias: `fotos/004-biocombustibles-v2/CREDITOS.md`. Las
licencias CC BY y CC BY-SA piden atribución: conviene poner los créditos en la
descripción de la publicación.

Cómo se rehacen:

```
npm run fotos -- 004-biocombustibles-v2      # originales + créditos
npm run recortes -- 004-biocombustibles-v2   # recortes + recortes.ts
npm run texturas                              # papel y grano
```

## Sonido

| Capa | Archivo | Origen |
|------|---------|--------|
| Narración | `public/004-biocombustibles-v2/narracion.wav` | Voz del usuario (ver arriba) |
| Música | `public/004-biocombustibles-v2/musica.wav` | `scripts/sonido/musica.mjs`, misma curva que el 001 (es el mismo archivo) |
| Efectos | `public/sonidos/*.wav` | `npm run sonidos`; nuevos: papel, rasgado, sello, clic, chorro |

```
node scripts/sonido/musica.mjs public/004-biocombustibles-v2/musica.wav 102.5 "0:1,8.45:2,24.1:3,48.6:1,53.9:2,62.7:3,87.6:2,97.5:0"
```
