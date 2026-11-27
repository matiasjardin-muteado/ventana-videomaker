# Marca: Muteado

Medio digital de Salta. Videos verticales para redes que explican temas de
actualidad con datos.

## Voz del guion

- De vos y en presente: "Vos ya usás biocombustibles todos los días."
- Frases cortas, una idea por frase. Sin tecnicismos; si hace falta uno, se
  explica en la misma frase.
- Arranca por algo de la vida de quien mira, no por la noticia.
- Las cifras, redondas y dichas como se hablan: "7 litros y medio de cada 100".
- Explica y deja que el dato hable. No editorializa ni adjetiva.
- Cierra con "Más información en muteado.com."

## Estilo visual

- Fondo casi negro, textos blancos, tipografía Poppins. Está en
  `src/diseno/tema.ts`.
- Rótulos en mayúsculas y cortos. Los números, grandes.
- Ilustraciones vectoriales detalladas de `src/ilustraciones/`.
- Colores con significado, iguales durante todo el video. Los habituales:
  verde para lo renovable o lo nacional, gris para lo fósil o lo que se
  reemplaza, amarillo y bordó para distinguir productos. Cada video anota los
  suyos en su `colores.ts`.
- El rojo de Muteado (`COLOR.acento`) se usa poco: el subrayado del cierre y
  algún llamado de atención.

## Cierre

Última escena: logo de Muteado (`public/001-biocombustibles/muteado-logo.png`,
invertido a blanco), "Más información en" y "muteado.com" subrayado. Modelo:
`src/videos/001-biocombustibles/escenas/Muteado.tsx`.

## Sonido

Narración al frente, música propia generada por código unos 17 dB más abajo y
efectos suaves atados a lo que se ve. Modelo: `Sonido.tsx` del 001.

## Formato

1080 × 1920, 30 fps. Zona segura: 180 px arriba, 260 abajo y 80 a los lados
para los textos; las ilustraciones pueden salirse.
