
import shutil
import sys
from pathlib import Path

try:
    import yt_dlp
except ImportError:
    print("Falta instalar yt-dlp. Ejecuta en la terminal:  pip install yt-dlp")
    sys.exit(1)

# Carpeta donde se guardan los MP3 (se crea sola si no existe)
CARPETA_SALIDA = Path("descargas_mp3")


def descargar_mp3(url):
    """Descarga el audio del video de la URL y lo convierte a MP3."""
    opciones = {
        "format": "bestaudio/best",                          # mejor audio disponible
        "outtmpl": str(CARPETA_SALIDA / "%(title)s.%(ext)s"),  # nombre = título del video
        "noplaylist": True,                                  # solo el video, no toda la lista
        "postprocessors": [
            {
                "key": "FFmpegExtractAudio",                 # extrae el audio con ffmpeg
                "preferredcodec": "mp3",
                "preferredquality": "192",                   # calidad en kbps
            }
        ],
    }

    with yt_dlp.YoutubeDL(opciones) as ydl:
        ydl.download([url])


def main():
    # ffmpeg es necesario para convertir a MP3
    if shutil.which("ffmpeg") is None:
        print("No encontré ffmpeg. Instálalo (mira las instrucciones arriba) y vuelve a intentar.")
        sys.exit(1)

    CARPETA_SALIDA.mkdir(exist_ok=True)

    print("=== Descargador de YouTube a MP3 ===")
    while True:
        url = input("\nPega el enlace del video (o escribe 'salir'): ").strip()

        if url.lower() == "salir":
            print("¡Hasta luego!")
            break

        if not url.startswith("http"):
            print("Eso no parece un enlace válido, intenta de nuevo.")
            continue

        try:
            descargar_mp3(url)
            print(f"\nListo. Tu MP3 está en la carpeta: {CARPETA_SALIDA.resolve()}")
        except Exception as error:
            print(f"\nNo se pudo descargar: {error}")


if __name__ == "__main__":
    main()