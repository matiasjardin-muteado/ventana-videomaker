"""Genera una locución con las voces locales de Ventana Video Maker."""

import argparse
import importlib.util
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
import wave

REPO = Path(__file__).resolve().parents[2]
REVISION = "670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05"
KOKORO_RELEASE = "model-files-v1.0"
CACHE = REPO / "out" / ".voces"
MODELOS = {
    "daniela": ("piper", "es_AR-daniela-high", "Español de Argentina"),
    "narrador": ("piper", "es_ES-davefx-medium", "Español de España (DaveFX)"),
    "ald": ("piper", "es_MX-ald-medium", "Español de México"),
    "dora": ("kokoro_onnx", "ef_dora", "Español (Kokoro)"),
    "alex": ("kokoro_onnx", "em_alex", "Español (Kokoro)"),
    "santa": ("kokoro_onnx", "em_santa", "Español (Kokoro)"),
    "carlfm": ("piper", "es_ES-carlfm-x_low", "Español de España"),
}


def descargar(origen, archivo, cache):
    destino = cache / archivo
    if destino.is_file():
        return destino
    curl = shutil.which("curl")
    if not curl:
        raise RuntimeError("Hace falta curl para descargar la voz por primera vez.")
    cache.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=cache) as temporal:
        copia = Path(temporal) / archivo
        print(f"Descargando {archivo}…", file=sys.stderr, flush=True)
        subprocess.run(
            [curl, "--fail", "--silent", "--show-error", "--location", "--retry", "2",
             "--connect-timeout", "20", "--max-time", "180", "--output", str(copia), origen],
            check=True,
        )
        copia.replace(destino)
    return destino


def generar_piper(modelo, contenido, wav):
    idioma, nombre, calidad = modelo.split("-")
    origen = f"https://huggingface.co/rhasspy/piper-voices/resolve/{REVISION}/es/{idioma}/{nombre}/{calidad}"
    for extension in (".onnx.json", ".onnx"):
        archivo = modelo + extension
        descargar(f"{origen}/{archivo}?download=true", archivo, CACHE / REVISION)

    guion = wav.with_name("guion.txt")
    guion.write_text(contenido, encoding="utf-8")
    subprocess.run(
        [sys.executable, "-m", "piper", "-m", str(CACHE / REVISION / (modelo + ".onnx")),
         "-i", str(guion), "-f", str(wav)],
        check=True,
    )


def generar_kokoro(voz, contenido, wav):
    from kokoro_onnx import Kokoro

    origen = f"https://github.com/thewh1teagle/kokoro-onnx/releases/download/{KOKORO_RELEASE}"
    archivos = ("kokoro-v1.0.int8.onnx", "voices-v1.0.bin")
    modelo, voces = [
        descargar(f"{origen}/{archivo}", archivo, CACHE / KOKORO_RELEASE)
        for archivo in archivos
    ]
    motor = Kokoro(str(modelo), str(voces))
    muestras, frecuencia = motor.create(contenido, voice=voz, lang="es")
    pcm = (muestras.clip(-1, 1) * 32767).astype("<i2")
    with wave.open(str(wav), "wb") as salida:
        salida.setparams((1, 2, frecuencia, 0, "NONE", "not compressed"))
        salida.writeframes(pcm.tobytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    texto = parser.add_mutually_exclusive_group()
    texto.add_argument("--texto", help="Locución en una sola línea")
    texto.add_argument("--archivo", type=Path, help="Ruta a un texto UTF-8")
    parser.add_argument("--lista", action="store_true", help="Muestra las voces disponibles")
    parser.add_argument("--voz", choices=MODELOS, default="daniela")
    parser.add_argument("--salida", type=Path, help="Ruta del WAV nuevo")
    args = parser.parse_args()

    if args.lista:
        for nombre, (_, _, descripcion) in MODELOS.items():
            print(f"{nombre} · {descripcion}")
        return
    if args.texto is None and args.archivo is None:
        parser.error("Indicá --texto o --archivo.")
    if not args.salida or args.salida.suffix.lower() != ".wav":
        parser.error("Indicá una ruta de archivo WAV con --salida.")
    if args.salida.exists():
        parser.error("La salida ya existe. Elegí otro nombre de archivo.")
    motor, modelo, _ = MODELOS[args.voz]
    if importlib.util.find_spec(motor) is None:
        parser.error("Instalá el motor de voz con python -m pip install -r scripts/voz/requisitos.txt.")

    try:
        contenido = args.archivo.read_text(encoding="utf-8-sig") if args.archivo else args.texto
        if not contenido.strip():
            parser.error("La locución está vacía.")
        args.salida.parent.mkdir(parents=True, exist_ok=True)
        generar = generar_piper if motor == "piper" else generar_kokoro
        with TemporaryDirectory(dir=args.salida.parent) as temporal:
            wav = Path(temporal) / "voz.wav"
            generar(modelo, contenido, wav)
            with wav.open("rb") as origen, args.salida.open("xb") as destino:
                shutil.copyfileobj(origen, destino)
        print(args.salida.resolve())
    except (OSError, RuntimeError, ValueError, subprocess.CalledProcessError) as error:
        parser.exit(1, f"No se pudo generar la voz. {error}\n")


if __name__ == "__main__":
    main()
