# Biblioteca de ilustraciones

Dibujos vectoriales hechos por código, pensados para fondo oscuro y para
reutilizarse en cualquier video. Para verlos todos: `npm run dev` y abrir la
carpeta **Biblioteca** en la barra izquierda.

## Cómo se usan

Todas van adentro de un `<Lienzo>` (superficie de 1080 × 1920) y se ubican con
`x`, `y` y `escala`. El punto (x, y) es el **centro de la base** del dibujo
(donde apoya en el piso), salvo en el mapa y la bandera.

```tsx
<Lienzo>
  <Camion
    x={540}
    y={1200}
    escala={1.1}
    giro={giroPorAvance(avance, 32 * 1.1)}
    carga={COLOR.amarillo}
  />
  <Surtidor
    x={880}
    y={1200}
    rotulo="GASOIL"
    lado="izquierda"
    pico={{ x: -300, y: -40 }}
    flujo={1}
  />
</Lienzo>
```

Las ilustraciones no deciden cuándo moverse: reciben números (`crecimiento`,
`lleno`, `giro`, `revelado`…) y la escena los calcula con `tramo()` a partir
del frame. Las que tienen vida propia (humo, olas, cigüeña) leen el frame
solas.

## Catálogo

| Categoría    | Ilustración                    | Qué se puede cambiar                                                                                          |
| ------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `vehiculos/` | `Auto`                         | color, giro de ruedas, luces                                                                                  |
|              | `Camion`                       | color de cabina y caja, carga a granel, giro                                                                  |
|              | `CamionCisterna`               | color de franja, rótulo, giro                                                                                 |
|              | `Cosechadora`                  | color, giro de ruedas y del molinete                                                                          |
|              | `Barco`                        | color de chimenea                                                                                             |
|              | `Tren`                         | vagones (tolva, contenedor, mineral) con su color y carga, color y franja de la locomotora, giro, humo, luces |
| `energia/`   | `Surtidor`                     | rótulo, color, litros en pantalla, manguera (lado, posición del pico, flujo)                                  |
|              | `DepositoCien`                 | 100 unidades: cuántas hay, tramos de color (acepta medios), cuántas están pintadas                            |
|              | `Deposito`                     | líquidos apilados por porcentaje, tamaño, borde destacado, halo                                               |
|              | `TanqueIndustrial`             | tamaño, color, nivel, rótulo                                                                                  |
|              | `PlantaIndustrial`             | color del producto, rótulo, actividad, nivel de tanques                                                       |
|              | `Ciguena`                      | velocidad, color                                                                                              |
|              | `Barril`                       | color                                                                                                         |
| `campo/`     | `CanaDeAzucar`, `Maiz`, `Soja` | crecimiento de 0 a 1                                                                                          |
|              | `Silos`                        | cantidad, color del grano, nivel                                                                              |
|              | `Campo`                        | cultivo, ancho, tamaño de plantas, crecimiento                                                                |
| `lugares/`   | `MapaArgentina`                | tamaño, revelado, límites provinciales, provincias pintadas, colores                                          |
|              | `Congreso`                     | luz                                                                                                           |
|              | `EstacionServicio`, `Ciudad`   | color, ancho, silueta                                                                                         |
|              | `Puerto`, `Agua`               | ancho, color                                                                                                  |
|              | `Vias`                         | ancho, deterioro (óxido, yuyos, durmientes que faltan), tendido                                               |
|              | `Cordillera`                   | ancho, alto, picos, nieve, colores, pendiente                                                                 |
|              | `PasoFronterizo`               | bandera, cartel, barrera abierta                                                                              |
| `personas/`  | `Trabajador`                   | rol (rural, operario, conductor, técnico), brazo, tono de piel                                                |
| `simbolos/`  | `Bandera`                      | país (Argentina, Uruguay, India, Paraguay, Brasil, Bolivia, Chile)                                            |
|              | `Documento`                    | título, renglones con casillero (sí, no, duda), firma, sello                                                  |
|              | `Medidor`                      | valor de la aguja, zonas de color                                                                             |
|              | `Cronometro`                   | avance de la aguja, color                                                                                     |
|              | `LineaFlujo`                   | recorrido, color, avance, grosor, velocidad                                                                   |
|              | `MiniPlanta`                   | color, tamaño                                                                                                 |

## Para sumar una ilustración

- Un archivo por dibujo, en la categoría que corresponda, con `PropsIlustracion`
  (de `estilo.ts`) y `ubicar()` para la posición.
- Colores de materiales desde `estilo.ts` (acero, vidrio, tierra, hojas), para
  que se vea de la misma familia. Los colores con significado (qué producto,
  qué dato) entran por props; nada del tema de un video va fijo acá adentro.
- Degradados y recortes con `useIdSvg()` para que no choquen entre copias.
- Sumarla a `Galeria.tsx` y mirarla en la Biblioteca antes de usarla.

## El mapa

`lugares/argentina.datos.ts` se generó a partir de Natural Earth (dominio
público): contorno, las 24 jurisdicciones y Malvinas. `puntoDelMapa()`
convierte un punto de esos datos a coordenadas de pantalla; cada provincia
trae su `centro`. `coordenadas(latitud, longitud)` ubica un lugar real en esos
datos (error de unos 3 km).
