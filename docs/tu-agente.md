# Personalizar tu agente y actualizar la base

## Preferencias, aprendizajes y skills

Decile al agente qué querés que recuerde entre conversaciones. Por ejemplo:

> Creá `personal/instrucciones.md` con mis preferencias para los videos:
> gancho visual en el primer segundo, rótulos cortos y vista previa antes de
> exportar. Cuando validemos una técnica nueva, guardala en
> `personal/aprendizajes.md` con un ejemplo que pueda volver a probar.

Las instrucciones comunes del proyecto indican a ambos agentes que lean esos
dos archivos si existen. Podés guardar material de apoyo en `personal/` y
referenciarlo desde esas notas. Todo queda en este clon de tu computadora.
Guardá una copia privada si querés llevártelo a otra máquina.

Cuando puedas describir una técnica como pasos repetibles, pedile:

> Convertí el procedimiento de transiciones de collage que acabamos de
> probar en la skill personal `local-transiciones-collage`. Escribí cuándo
> se usa, los pasos, un ejemplo y cómo revisar el resultado. Probala con
> una escena aparte de los ejemplos del equipo.

| Agente | Carpeta donde crear la skill |
| --- | --- |
| Codex | `.agents/skills/local-transiciones-collage/` |
| Claude Code | `.claude/skills/local-transiciones-collage/` |

Cada skill lleva un `SKILL.md` con `name` y `description` y puede incluir
referencias, ejemplos o scripts. Pedile al agente que use la skill por nombre en
una conversación nueva para verificar la carga. Si usás los dos agentes, podés
pedirle que copie la carpeta completa a la ruta del otro. Git ignora
`personal/` y las skills que empiezan con `local-` en ambas rutas.

## Editar videos y traer cambios de GitHub

Cada video o estilo experimental puede vivir en una rama local propia.
Pedile al agente que cree la rama desde `main` antes de editar y guardá
los archivos del experimento con un commit, incluyendo los medios necesarios
para abrirlo. Esto aplica a cambios de código y a videos en `src/videos/`.
Las preferencias y skills ignoradas están disponibles en todas las ramas
del mismo clon.

Para actualizar una rama con el trabajo ya guardado, podés pedirle:

> Mostrame qué cambios tengo pendientes. Cuando mi trabajo esté guardado,
> traé los cambios de `origin/main` e integralos en esta rama. Si hay un
> conflicto, mostrame los archivos y ayudame a resolverlo. Si cambió
> `package-lock.json`, ejecutá `npm ci`.

En terminal, desde tu rama de trabajo:

```sh
git fetch origin
git merge origin/main
```

Si estás en `main`, usá `git pull --ff-only`. Si una prueba toca los mismos
archivos que la base, Git puede pedirte resolver un conflicto. Los commits
previos quedan en tu rama. Evitá `git clean -fdx`, que borra también los
archivos ignorados.

## Compartir una mejora con el equipo

Cuando una técnica ya funciona en una pieza, abrí una rama nueva desde
`origin/main`, copiá solo los cambios que querés compartir y proponelos en
GitHub con un pull request. Agregá el caso de uso y cómo revisarlo. Un criterio
de marca o estructura repetible va en [presets](../presets/README.md);
una pieza de escena reusable va en `src/componentes/` o `src/ilustraciones/`.
Si partís de una skill personal, copiá solo lo que querés compartir a la
carpeta de skills del equipo, con un nombre sin el prefijo `local-`.

Los cambios a las skills comunes parten de `.claude/skills/`. Ejecutá
`npm run skills:sincronizar` y subí también su copia en `.agents/skills/`.
Estas carpetas mantienen las skills y referencias de
[Remotion Agent Skills](https://github.com/remotion-dev/skills) con la
procedencia registrada en `skills-lock.json`. El comando actualiza los nombres
presentes en la fuente. Para retirar una skill compartida, borrala de ambas
carpetas en el mismo pull request.
