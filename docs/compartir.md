# Compartir con el equipo desde el chat

Abrí Ventana Videomaker en Codex o Claude Code y decile al agente qué querés
compartir. Al iniciar, aceptá tu invitación al repositorio, instalá una versión reciente de
[GitHub CLI](https://cli.github.com/) e iniciá sesión una vez con
`gh auth login`. Elegí HTTPS y aceptá autenticar también Git. Podés pedirle
al agente que te guíe.

## Mostrá un video o una idea

> Compartí este MP4 con el equipo como muestra. Contales que miren cómo uso
> los recortes en la apertura.

El agente abre una publicación en GitHub para mirar y comentar. Puede adjuntar
un MP4 desde una [versión de GitHub CLI con adjuntos](https://docs.github.com/en/github-cli/github-cli/attaching-files-with-github-cli),
o usar un enlace privado que el equipo pueda abrir. Si el adjunto requiere el navegador, el agente te
deja la publicación y el archivo listos para arrastrar. Las muestras quedan en
[Issues con la etiqueta muestra](https://github.com/matiasjardin-muteado/ventana-videomaker/issues?q=is%3Aissue+label%3Amuestra).

## Sumá un video, una técnica o una skill a la base

> Sumá este video a la base del equipo como ejemplo editable. Incluí el guion
> y los recursos que necesita, y contá cómo resolví la apertura.

> Compartí mi skill de transiciones de collage con el equipo. Incluí un ejemplo
> para que alguien más pueda probarla.

El agente arma una propuesta con los archivos elegidos en otra rama, preserva
tu trabajo local y te devuelve un enlace al pull request. Si la propuesta se
integra en `main`, la mejora llega a todos cuando actualizan el proyecto.
En el chat pueden pedir «Traé las mejoras de la base y conservá mi trabajo».

Para revisar, abrí el [pull request](https://github.com/matiasjardin-muteado/ventana-videomaker/pulls),
mirá qué aporta y cómo probarlo. Si está listo para sumarse, la opción
**Squash and merge** lo incorpora como un cambio a la base. Si necesita ajustes,
dejá la devolución en el mismo lugar.

Las muestras y propuestas se ven dentro del repositorio privado. Los MP4
exportados se comparten como adjuntos o enlaces y los medios requeridos por
una composición editable viajan con su propuesta.
