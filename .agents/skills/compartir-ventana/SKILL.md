---
name: compartir-ventana
description: Comparte un video de Ventana Videomaker para que el equipo lo mire y comente, o propone incorporar un video editable, una técnica, un recurso o una skill a la base privada. Usá esta skill cuando te pidan mostrar, publicar, compartir o sumar algo para el equipo.
---

# Compartir con el equipo

Una muestra se publica en **Issues** con la etiqueta `muestra`. Una mejora
reutilizable se propone en un **pull request** hacia `main`. Reservá los cambios
de GitHub para cuando la persona pida compartir o publicar. Si pide preparar
algo, dejalo listo en local. Si el objetivo del aporte o su material es ambiguo,
resolvelo antes de subirlo.

Usá el repositorio privado `matiasjardin-muteado/ventana-videomaker`.
Antes de publicar, verificá que `origin` apunte a ese repositorio privado y
que GitHub CLI tenga una sesión activa. Si hace falta iniciar sesión, guiá
a la persona con `gh auth login` y retomá después.

## Mostrar algo

- Usá el MP4 que indique la persona, su enlace accesible para el equipo o el
  export del video que pidió mostrar. En el texto poné un título, qué vale
  la pena mirar y, si existe, el enlace al proyecto o al aporte editable.
- Creá el issue con `gh issue create --repo <dueño/repositorio> --label muestra
  --title <título> --body-file <archivo>`. Si `gh issue create --help` ofrece
  `--attach`, podés adjuntar el MP4 con esa opción. Si falta o falla el
  adjunto, revisá si ya se creó el issue antes de reintentar. Dejá el enlace
  al issue y la ruta del archivo listo para arrastrar en GitHub. Para un clip
  breve, apuntá a menos de 10 MB. Guardá las exportaciones en `out/`.
- Para una idea o técnica que solo quieren comentar, alcanza con el texto,
  el ejemplo o el enlace acordado.

## Sumar algo a la base

Si te piden ajustar un aporte ya abierto, continuá en la rama de ese pull
request. Para una propuesta nueva:

1. Identificá los archivos y medios que componen el aporte. Para un video,
   incluí su composición, guion, tiempos, medios referenciados y créditos.
   Agregá al guion una nota breve sobre qué vale la pena mirar si aporta
   contexto. Para un procedimiento, usá `docs/aprendizajes/<tema>.md` o el
   preset correspondiente. Para una skill personal, copiá la versión que se
   quiere compartir a `.claude/skills/`, quitá el prefijo `local-` también
   del nombre de la skill y corré `npm run skills:sincronizar`. Verificá qué
   referencias conviene llevar al repositorio.
2. Ejecutá `git fetch origin main` y
   `npm run aporte:preparar -- <nombre-corto> <ruta> [otra-ruta]` con la
   selección concreta de archivos o carpetas del aporte. El comando arma
   una rama desde `origin/main` en otra carpeta y aplica la selección.
   Trabajá desde la carpeta que devuelve. Revisá conflictos ahí si aparecen.
3. Revisá `git diff --cached --name-status` y el contenido a compartir. Excluí
   borradores ajenos al aporte, configuraciones personales y credenciales.
   Si el aporte usa código o medios de otro experimento, asegurate de incluir
   las dependencias acordadas. Probá la composición o herramienta cuando
   corresponda. Si solo hay documentación, comprobá los enlaces y ejemplos.
4. Creá un commit con la selección revisada y subí esa rama a `origin`.
   Abrí el pull request hacia `main` con
   `gh pr create --base main --head <rama> --title <título> --body-file <archivo>`.
   Usá el [formato del equipo](../../../.github/pull_request_template.md).
   Si ya hay una muestra, vinculala. Si ya existe un pull request con la
   misma rama, devolvé su enlace. La persona que revisa decide qué integrar.

Terminá con el enlace de GitHub y una frase sobre lo que quedó disponible.
