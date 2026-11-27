# Libro de presets

Acá está escrito cómo se hace cada tipo de video. Es lo que le permite al
equipo pedir un video sin que nadie tenga que dirigirlo escena por escena.

```
presets/
  _sistema/                  Cómo trabaja la estación (vale para todo)
    reglas.md                Reglas comunes a todas las etapas
    etapa-guion.md           Cómo se propone un guion
    etapa-storyboard.md      Cómo se edita la voz y se arma el storyboard
    etapa-video.md           Cómo se anima, se revisa y se exporta
  <cuenta>/                  Una carpeta por cuenta: muteado, senado-explicado…
    marca.md                 Voz, estilo visual y cierre de esa cuenta
    <preset>/                Un tipo de video que se repite
      preset.md              Estructura, recursos y criterios de calidad
      ficha.md               Lo que completa quien pide el video
      ejemplo/               Una ficha completa, para copiar
```

## Para sumar un preset

1. Hacer primero uno o dos videos de ese tipo a mano, dirigiéndolos.
2. Copiar la carpeta de un preset parecido y reescribir `preset.md` con lo que
   funcionó: qué bloques tiene, qué se ve en cada uno, qué no se hace.
3. Ajustar `ficha.md`: solo las preguntas que ese tipo de video necesita.
4. Dejar en `ejemplo/` la ficha del video que sirvió de modelo.

Un preset describe una estructura y un criterio, no un tema: el de proyectos de
ley sirve igual para biocombustibles que para una reforma jubilatoria.

## Para sumar una cuenta

Crear su carpeta con `marca.md`. Hoy el proyecto tiene un solo estilo visual
(el de Muteado, en `src/diseno/tema.ts`); la primera cuenta nueva obliga a
separar el estilo por cuenta.

## Quién cambia qué

Los presets, las marcas y la biblioteca de ilustraciones los cambia una sola
persona, o pasan por su revisión. Los videos los hace cualquiera.
