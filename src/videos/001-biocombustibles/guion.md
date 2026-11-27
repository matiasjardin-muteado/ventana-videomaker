# 001 · Biocombustibles

Explicativo para Muteado sobre el proyecto que sube el corte de biocombustibles
en naftas y gasoil. Infografía documental animada, fondo oscuro.

- **Composición:** `Biocombustibles` (1080 × 1920, 30 fps, 1:42)
- **Exportado:** `out/Biocombustibles.mp4`
- **Tiempos:** `tiempos.ts` (único lugar donde se ajusta la sincronización)
- **Sonido:** `Sonido.tsx` (narración, música y efectos)
- **Dirección visual:** documento del usuario del 2026-10-10 ("Remotion V2").
  Reglas: todo por código, la locución no se toca, las animaciones aportan
  información además de ilustrar.

## Sonido

| Capa | Archivo | Origen |
|------|---------|--------|
| Narración | `public/001-biocombustibles/narracion.wav` | Voz del usuario, editada con `npm run voz -- audio/001-biocombustibles` (ver abajo) |
| Música | `public/001-biocombustibles/musica.wav` | Compuesta por código con `scripts/sonido/musica.mjs` |
| Efectos | `public/sonidos/*.wav` | Sintetizados con `npm run sonidos` |

Mezcla final: −14 LUFS, pico −3 dB. La música queda unos 17 dB debajo de la voz.

Para regenerar la música (los números son los segundos donde cambia la
intensidad: 0 = solo colchón, 3 = todo):

```
node scripts/sonido/musica.mjs public/001-biocombustibles/musica.wav 102.5 "0:1,8.45:2,24.1:3,48.6:1,53.9:2,62.7:3,87.6:2,97.5:0"
```

## Narración (tal como quedó grabada)

Vos ya usás biocombustibles todos los días. La discusión es: ¿cuánto lugar les vamos a dar en el futuro?

Cada vez que cargás nafta, de cada 100 litros, 12 son de bioetanol, producido a partir de caña de azúcar y maíz.

Y cuando cargás gasoil, 7 litros y medio de cada 100 son de biodiésel, elaborado principalmente a partir de soja.

Es decir, el combustible que mueve a la Argentina ya no sale sólo del subsuelo. Una parte nace en nuestros campos, se transforma en nuestras industrias y llega al tanque de tu auto todos los días.

Eso importa un montón, porque detrás de los biocombustibles hay 53 plantas en 10 provincias y más de 50.000 puestos de trabajo.

¿Qué propone el proyecto, que ya tuvo media sanción en Senado y ahora debe tratar Diputados?

Llevar el bioetanol en naftas del 12 al 15%. Y el biodiésel en gasoil del 7,5 al 10%.

Esto no es algo que Argentina está inventando. India ya usa 20% de bioetanol en sus naftas, y Brasil y Paraguay llegan al 30%.

Cada litro de biocombustible que producimos acá es un litro menos de combustible que tenemos que comprar afuera.

Se trata de producir más energía argentina, generar más trabajo en las provincias y depender menos de los combustibles importados.

Lo que parece una discusión técnica también define dónde se genera trabajo, qué producimos y cuánta energía podemos hacer acá.

Más información en muteado.com.

## Escenas

| # | Escena | Empieza | Qué pasa |
|---|--------|---------|----------|
| 1 | `Gancho` | 0,0 s | Un auto llega a la estación y carga. La cámara entra al tanque: fósil y biocombustible, con el nivel en duda |
| 2 | `Nafta` | 8,45 s | El depósito se llena con 100 unidades; 12 se pintan (6 caña, 6 maíz). Crecen los cultivos y alimentan el tanque de bioetanol |
| 3 | `Gasoil` | 16,3 s | El mismo depósito: 7 unidades y media. Un camión carga; cadena soja → aceite → biodiésel → gasoil |
| 4 | `Cadena` | 24,1 s | Panorama con recorrido de cámara: pozo petrolero, campo con cosechadora, planta industrial, estación |
| 5 | `Plantas` | 38,2 s | Mapa con plantas y contadores (53, 10). Después, cuatro sectores de trabajo y el contador de 50.000 |
| 6 | `Congreso` | 48,6 s | Palacio del Congreso; Senado con media sanción, Diputados pendiente |
| 7 | `Propuesta` | 53,9 s | Dos depósitos: 12 → 15 y 7,5 → 10. Composición del nuevo 15 % |
| 8 | `Mundo` | 62,7 s | Dos comparaciones con banderas y depósitos a la misma escala |
| 9 | `Importar` | 71,95 s | Dos circuitos llenan un tanque: sube el nacional, baja el importado |
| 10 | `Tres` | 79,25 s | Tres ideas conectadas al mapa, que al final se meten en él |
| 11 | `Define` | 87,6 s | Del mapa salen las tres cosas que se definen |
| 12 | `Muteado` | 97,5 s | Logo y muteado.com |

Las escenas 11 y 12 no estaban en el storyboard del documento (su guion
terminaba antes que la grabación); se hicieron en el mismo estilo.

El paso de una escena a otra es un desplazamiento, salvo donde un objeto
continúa: el depósito (1 → 2 → 3) y el mapa (10 → 11). Esas posiciones
compartidas están en `medidas.ts`.

## Datos que no dice la voz

Vienen del documento del usuario; no los verifiqué por mi cuenta.

- El 12 % de bioetanol son 6 % de caña y 6 % de maíz. El nuevo 15 % suma un
  3 % abierto a competencia.
- Bioetanol en nafta: Uruguay 8,5 % (mínimo), Argentina 12 % (hoy) y 15 %
  (propuesta), India 20 %, Paraguay 30 %, Brasil 30 %.
- Biodiésel en gasoil: Paraguay 7 %, Argentina 7,5 % (hoy) y 10 % (propuesta),
  Brasil 15 %.

## Cosas a saber

- **Mapa de plantas:** los símbolos están repartidos de forma ilustrativa (lo
  dice en pantalla) y no se pinta ninguna provincia, porque no tenemos la lista
  de las 10 ni la ubicación de las 53 plantas. Si llega la lista, se puede
  pintar con `resaltadas` en `MapaArgentina`.
- **Escena 9:** las proporciones del tanque son conceptuales (lo dice en
  pantalla), no la participación real de las importaciones.
- **Colores:** bordó = bioetanol y caña · amarillo = maíz · verde = biodiésel,
  soja y producción nacional · gris = fósil · celeste = 3 % abierto
  (`colores.ts`).
- **Logo:** `public/001-biocombustibles/muteado-logo.png`, tomado de
  muteado.com e invertido a blanco. Uso todavía sin confirmar por el usuario.

## Narración grabada

- **Original:** `audio/001-biocombustibles/original/grabacion.m4a` (2:14, sin tocar).
- **Editada:** `audio/001-biocombustibles/narracion-editada.wav` (1:40), copiada
  a `public/001-biocombustibles/narracion.wav`. Aprobada por el usuario.
- **Cómo se edita:** `npm run voz -- audio/001-biocombustibles`. Los tramos que
  se conservan y los ajustes de sonido están en `edicion.json`.

Se sacaron cuatro errores, todos arranques en falso. Después de la aprobación
se suavizaron las "s", que el usuario notaba con ruido; no cambió ningún tiempo.

## Si cambia la grabación

1. Copiar el audio nuevo a `public/001-biocombustibles/narracion.wav`.
2. `npm run transcribir -- 001-biocombustibles large-v3-turbo`
3. Copiar los tiempos nuevos a `tiempos.ts`: inicio de cada escena, marcas y `fin`.
4. Regenerar la música con la duración y los cambios de intensidad nuevos.
5. `npm run capturas -- Biocombustibles` y revisar las tiras.
