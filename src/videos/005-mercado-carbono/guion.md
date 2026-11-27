# Mercado de carbono para Flavia Royon

Video vertical explicativo en collage de revista, recortes arrugados y colores pop. Versión revisada a pedido del usuario: pregunta inmediata, firma visual sin locución y una explicación de menos de un minuto.

## Apertura aprobada por el usuario

«¿Quién compra una tonelada invisible? Te explico en un minuto de qué se trata el proyecto de mercados de carbono.»

- La pregunta empieza en el primer fotograma; la voz entra a los 0,04 segundos. Se eliminó la placa de presentación inicial.
- Flavia Royon · Senadora Nacional por Salta aparece en un recorte secundario desde el fotograma cero. No se pronuncia el nombre ni el cargo.
- Tres momentos del hook: recortes con la pregunta, una tonelada que desaparece; golpe visual de un reloj y EN UN MINUTO; cambio de encuadre a MERCADOS DE CARBONO con industria, bosque y una unidad de papel en movimiento.
- Efectos breves de papel, barrido y golpe acompañan las acciones; la música original continúa por debajo de la voz.
- Firma visual final sin locución. El cierre narrado es el debate del proyecto en el Senado.

## Fuentes y fidelidad

Las infografías IMG_0196.jpg a IMG_0206.jpg son la fuente principal aprobada. `guion.json` conserva el texto y las referencias por escena. El discurso aporta contexto, sin incorporar cifras o afirmaciones técnicas adicionales.

Se mantiene la secuencia de reducir primero, compensar parte de las emisiones restantes, verificar resultados, emitir créditos y utilizarlos una sola vez. Un crédito representa una tonelada de CO₂ equivalente evitada, reducida o retirada. No se incorporan precios, porcentajes, proyectos locales ni promesas económicas.

El cierre «Hoy, el proyecto de ley se debate en el Senado de la Nación Argentina» fue solicitado expresamente por el usuario. Hoy refiere al 29 de octubre de 2026, fecha que se muestra en pantalla. Si cambia el día de publicación, revisar esta escena.

## Versión revisable

- Composición `MercadoCarbono`: 1080 × 1920, 30 fps, 1784 fotogramas (59.47 segundos), 11 escenas.
- Vista previa: http://localhost:3000/MercadoCarbono, mientras esté activo el servidor local.
- Voz provisoria Paulina de macOS, regenerada con el nuevo texto. Los archivos se identifican por texto y velocidad para evitar reutilizar una toma vieja.
- Música original instrumental, rearmada a la duración actual. Voz y música llevan una nueva versión de caché en el reproductor.
- 147 palabras cotejadas contra Whisper; puntuación restaurada desde el guion y subtítulos delimitados por escena y frase.
- Mezcla de revisión: −14,1 LUFS y pico verdadero de −2,8 dBFS. La medición y la transcripción no sustituyen la escucha de una persona.
- Capturas de las 11 escenas y ocho momentos del hook, incluido el fotograma cero. `npm run lint` verifica ESLint y TypeScript.
- Vista previa editable; no se exportó un MP4.
- La versión anterior de 2:09 se preservó en `out/revisiones/005-mercado-carbono-v1.tgz`.

## Reemplazar la voz

`guion.json` contiene las frases y `scripts/carbono/voz.mjs` genera las tomas provisionales, el audio completo y `tiempos.json`. Al cambiar de voz, volver a medir, transcribir y sincronizar las animaciones; especialmente las marcas del hook. No se presume la misma duración.

## Narración completa

### 1. La tonelada invisible

¿Quién compra una tonelada invisible? Te explico en un minuto de qué se trata el proyecto de mercados de carbono.

Fuente: infografías 1.

### 2. Todo deja huella

Producir y consumir genera gases de efecto invernadero: nuestra huella de carbono.

Fuente: infografías 2, 3.

### 3. Reducir primero

Primero, hay que reducir las emisiones. Después, compensar parte de las que todavía no podemos evitar.

Fuente: infografías 5.

### 4. Quién genera las reducciones

¿Cómo? Con proyectos que evitan emisiones o capturan gases: bosques, suelos, residuos o energía limpia.

Fuente: infografías 6.

### 5. Del resultado al crédito

Un experto verifica los resultados y un estándar emite los créditos.

Fuente: infografías 8.

### 6. Un crédito una tonelada

Cada crédito representa una tonelada de dióxido de carbono equivalente evitada, reducida o retirada.

Fuente: infografías 9.

### 7. Quién compra

Empresas o países con metas de reducción compran esos créditos. Por normas, exigencias de los mercados o compromisos ambientales.

Fuente: infografías 4, 10.

### 8. El intercambio

Los proyectos venden reducciones verificadas y reciben un pago. Ese intercambio es el mercado de carbono.

Fuente: infografías 10, 11.

### 9. Se utiliza una sola vez

Una vez usado, el crédito no puede volver a contarse.

Fuente: infografías 11.

### 10. Hoy se debate

Hoy, el proyecto de ley se debate en el Senado de la Nación Argentina.

### 11. Flavia Royon

(Firma visual, sin locución.)
