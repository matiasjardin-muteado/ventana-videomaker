# 003 · Belgrano Cargas

Explicativo para Muteado sobre la concesión del Belgrano Cargas y los ramales
C14 y C15. Infografía documental animada, fondo oscuro.

- **Composición:** `BelgranoCargas` (1080 × 1920, 30 fps, 1:41)
- **Tiempos:** `tiempos.ts` (único lugar donde se ajusta la sincronización) ·
  **Sonido:** `Sonido.tsx` · **Medidas compartidas:** `medidas.ts`
- Se animó antes de la grabación con tiempos estimados; después se cargaron
  los de la voz real.

## Sonido

| Capa | Archivo | Origen |
|------|---------|--------|
| Narración | `public/003-belgrano-cargas/narracion.wav` | Voz del usuario ("Soho Bar 5.m4a"), editada con `npm run voz -- audio/003-belgrano-cargas` |
| Efectos | `public/sonidos/*.wav` | Los compartidos |

**Sin música**, a pedido del usuario. Mezcla del MP4: −14,2 LUFS, pico −3,2 dB.
Exportado: `out/BelgranoCargas.mp4` (copia en Descargas: `belgrano-cargas.mp4`).

## Narración grabada

- **Original:** `audio/003-belgrano-cargas/original/grabacion.m4a` (3:04, sin tocar).
- **Editada:** `audio/003-belgrano-cargas/narracion-editada.wav` (1:39), −14,1 LUFS,
  pico −1,7 dB. Se transcribió entera y se lee de corrido.
- **Pausas mínimas** (pedido del usuario: "más dinámico"): `npm run pausas --
  audio/003-belgrano-cargas 0.22 --umbral -32 --margen 0.1`. Toda pausa queda
  en unos 0,2 s y se cortan las respiraciones. Los tramos elegidos a mano
  quedan en `tramosBase` de `edicion.json`.
- **Sonido "de estudio":** la grabación (teléfono) sonaba opaca y nasal, con
  algo de eco de sala. Medido contra la voz del 001: sobraba 500–800 Hz y
  faltaban graves, presencia y agudos (casi nada arriba de 12 kHz). Se
  corrigió con `ecualizacion` y `estudio` en `edicion.json` (expansor contra
  el eco y las respiraciones, compresión de radio, de-esser y agudos
  regenerados), sin reducción de ruido porque el fondo ya estaba en −70 dB.
- **Si se cambia la voz:** subir `VERSION_VOZ` en `Sonido.tsx`; si no, el
  navegador puede seguir reproduciendo la anterior y todo queda desfasado.
- **Qué se sacó** (detalle en `edicion.json`): un arranque en falso de "La
  discusión…", dos tomas de "Porque el C15…" (queda la tercera), dos tomas
  fallidas de "El C14…" (queda la tercera), dos tomas cortadas de "Si estos
  ramales…", un arranque en falso de "Pensemos en un productor…" y uno de
  "¿Cómo hace para ser más?" (queda la repetición de "Es sobre cómo se conecta…").
- **Para que lo escuche una persona:** Whisper entiende "quién va a
  **intervenir**" (0:23) donde el guion dice "invertir". En pantalla dice
  "invertir".
- La grabación termina con "Para más información, buscanos en muteado.com.",
  que va en la escena 13.
- Donde la grabación se aparta del guion escrito ("afectar tanto el futuro
  económico de la provincia", "El problema está en que…, como el C14 y el
  C15"), vale lo grabado.

## Narración (guion del usuario, sin tocar)

Estos días se habló mucho en Salta sobre el futuro del ferrocarril Belgrano Cargas.

Pero ¿qué está pasando realmente? ¿Qué se decidió? ¿Y por qué esto puede afectar el futuro económico de nuestra provincia?

Te lo explico en un minuto.

El Gobierno nacional está avanzando con la concesión del Belgrano Cargas por los proximos 50 AÑOS. Si, escuchaste bien 50 AÑOS.

La discusión es cómo se va a gestionar y quién va a invertir para mejorar su funcionamiento.

El problema es que la recuperación de dos ramales estratégicos para nuestra provincia, el C14 y el C15, no estaría garantizada como una obligación para el futuro concesionario.

¿Y por qué esto deberia preocuparnos?

Porque el C15 atraviesa zonas productivas del norte salteño y es estratégico para conectar esa producción con los mercados y la frontera con Bolivia.

El C14, en cambio, conecta Salta con Chile a través del paso de Socompa, una conexión fundamental para la integración comercial con el Pacífico.

Hablamos de corredores que pueden facilitar el transporte de granos, productos industriales y minerales.

Si estos ramales no se recuperan, Salta corre el riesgo de seguir dependiendo de una logística más cara y de perder oportunidades para desarrollar su producción.

Pensemos en un productor salteño que quiere vender maíz.

No alcanza con producir mucho y producir bien. También tiene que trasladar ese maíz hasta su comprador.

Y Salta está lejos de los principales puertos de exportación. Eso significa recorrer cientos de kilómetros y afrontar costos de transporte y logística que afectan la rentabilidad.

Por eso, la discusión no es solamente sobre trenes.

Es sobre cómo se conecta a Salta y el NOA con los mercados, cómo se hace más competitiva la producción del Norte y qué infraestructura se necesita para crecer.

## Escenas

| #   | Escena      | Qué pasa                                                                                                                                              |
| --- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Gancho`    | Un tren de carga cruza cerros nevados con un campo de soja adelante. Brotan globos de conversación; aparecen "Salta" y "Belgrano Cargas"              |
| 2   | `Preguntas` | Mapa del país con Salta pintada; tres preguntas tiran líneas hasta Salta. La cámara se acerca hasta la provincia; arranca un cronómetro               |
| 3   | `Concesion` | El contrato del Gobierno nacional se firma y se sella. Un tren recorre una vía de 50 durmientes (uno por año) y el contador llega a 50                |
| 4   | `Gestion`   | Tren frente a una vía gastada: "¿cómo se va a gestionar?" y "¿quién va a invertir?". La vía se renueva y el tren arranca                              |
| 5   | `Ramales`   | Sobre Salta se dibujan C14 y C15. Sube el contrato: "Recuperar el ramal C14 / C15" con signo de pregunta                                              |
| 6   | `RamalC15`  | La pregunta. Después, mapa + vista lateral: un tren con maíz recorre el C15 entre campos hasta la frontera con Bolivia; flecha "hacia los mercados"   |
| 7   | `RamalC14`  | El mismo esquema hacia el oeste: cordillera, paso de Socompa (bandera de Chile) y la vista sigue hasta el Pacífico, con un barco                      |
| 8   | `Cargas`    | El tren pasa en primer plano; cada vagón se conecta con su carga: granos, productos industriales, minerales                                           |
| 9   | `Riesgo`    | El tren se va y la vía se abandona (óxido, yuyos). La carga pasa a camiones en la ruta y un medidor de costo logístico sube al rojo                   |
| 10  | `Productor` | Un productor, su maíz que crece, la cosechadora y los silos que se llenan. Lista: producir mucho ✓, bien ✓, llevarlo al comprador ?                   |
| 11  | `Lejos`     | Mapa: recorrido de Salta a los puertos con marcas de kilómetros. Esquema del precio del maíz: crece transporte y logística, se achica la rentabilidad |
| 12  | `Conexion`  | El tren se achica hasta ser un punto sobre Salta en el mapa del NOA; salen conexiones a Bolivia, Pacífico y puertos; tres ideas abajo                 |
| 13  | `Muteado`   | Logo y muteado.com (sin narración: el guion no lo incluye)                                                                                            |

Continuidades: el mapa de Salta queda en el mismo lugar de la 5 a la 7
(`MAPA_SALTA`), y el tren y la vía siguen de la 8 a la 9 (`RIEL_CARGAS`,
`TREN_CARGAS`).

## Lo que se aclara en pantalla

- **Trazado esquemático** (escenas 5 a 7): los ramales están dibujados como
  curvas que unen puntos reales (Salta, Socompa, el límite con Bolivia en
  Salvador Mazza, y pasos intermedios como San Antonio de los Cobres, Güemes,
  Pichanal y Tartagal), no con el trazado real de la vía.
- **Zonas productivas** del C15 (escena 6): parcelas ubicadas a lo largo del
  ramal de forma ilustrativa.
- **Puertos de exportación** (escena 11): marcados en el Gran Rosario, con
  "Ubicación ilustrativa". El recorrido por ruta es esquemático y no se
  muestra ninguna distancia.
- **Esquema conceptual** (escenas 9 y 11): el medidor de costo y las
  proporciones del precio del maíz no son datos.

## Para confirmar con el usuario

- Que el C15 vaya hacia Salvador Mazza y el C14 por San Antonio de los Cobres
  hasta Socompa (los dibujé así; no son datos del guion).
- Los puertos marcados en el Gran Rosario.
- "Te lo explico en un minuto": el video dura 1:41.
- "Intervenir" o "invertir" en 0:23 (ver arriba).

## Colores

Celeste = C14 · verde = C15 · amarillo = maíz y granos · azul = productos
industriales · gris piedra = minerales · rojo Muteado = lo no garantizado y el
riesgo · naranja = transporte y logística (`colores.ts`).

## Ilustraciones nuevas en la biblioteca

`Tren` (locomotora y vagones tolva, contenedor y mineral), `Vias` (con
deterioro), `Cordillera`, `PasoFronterizo`, `Silos`, `Documento`, `Medidor`,
`Cronometro`, banderas de Bolivia y Chile, y `coordenadas()` en el mapa para
ubicar lugares por latitud y longitud. Componente nuevo: `Ventana`.
