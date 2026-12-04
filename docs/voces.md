# Voces para Ventana Video Maker

Para una pieza final, elegí primero una voz real, propia o de alguien del equipo. Si necesitás síntesis, probá una voz de IA paga autorizada para la pieza. Las voces gratuitas locales son la tercera opción. Compará una frase con nombres y cifras antes de montar.

## Voces locales

| Preset | Voz | Fuente y licencia documentada |
| --- | --- | --- |
| `daniela` | Daniela, español de Argentina | [Ficha de Daniela](https://huggingface.co/rhasspy/piper-voices/blob/670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05/es/es_AR/daniela/high/MODEL_CARD), CC BY-SA 4.0 |
| `narrador` | DaveFX, español de España | [Ficha de DaveFX](https://huggingface.co/rhasspy/piper-voices/blob/670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05/es/es_ES/davefx/medium/MODEL_CARD), CC0 |
| `ald` | Ald, español de México | [Ficha de Ald](https://huggingface.co/rhasspy/piper-voices/blob/670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05/es/es_MX/ald/medium/MODEL_CARD), Unlicense |
| `dora` | Dora, español (Kokoro) | [Catálogo de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md#spanish), modelo Apache 2.0 |
| `alex` | Alex, español (Kokoro) | [Catálogo de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md#spanish), modelo Apache 2.0 |
| `santa` | Santa, español (Kokoro) | [Catálogo de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md#spanish), modelo Apache 2.0 |
| `carlfm` | CarlFM, español de España | [Ficha de CarlFM](https://huggingface.co/rhasspy/piper-voices/blob/670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05/es/es_ES/carlfm/x_low/MODEL_CARD), conjunto de entrenamiento de dominio público |

El preset `narrador` usa DaveFX de Piper. Las tres voces de Kokoro comparten una descarga inicial de unos 120 MB. Las voces de TikTok y CapCut se eligen en la app que las ofrece. Si tenés un audio exportado que podés usar en tu pieza, pasale la ruta al agente para que lo incorpore.

## Desde el chat del proyecto

Pedile al agente «Generá la locución de mi guion aprobado con Daniela del catálogo local. Prepará el motor de voz si hace falta y pasame el WAV para escuchar antes de animar». Cambiá Daniela por cualquiera de los nombres del catálogo para comparar.

## Desde la terminal

Creá un entorno con Python 3, activalo e instalá las dependencias. En macOS o Linux, activalo con `source out/venv-voces/bin/activate`. En Windows, usá `out\venv-voces\Scripts\python.exe` en lugar de `python` en los comandos posteriores a la creación.

```sh
python -m venv out/venv-voces
python -m pip install -r scripts/voz/requisitos.txt
python scripts/voz/narrar.py --lista
python scripts/voz/narrar.py --voz daniela --archivo locucion.txt --salida out/locucion-daniela.wav
```

El archivo de texto va en UTF-8. También podés usar `--texto "Una frase para probar."` para una prueba breve. El primer uso descarga la voz y guarda el modelo en `out/.voces/`. A partir de ahí, el motor genera audio en la computadora, sin cuenta de voz ni cobro por locución.
