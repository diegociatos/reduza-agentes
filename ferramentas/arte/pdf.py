"""Junta slides PNG em um PDF (carrossel para LinkedIn). Uso: python3 pdf.py saida.pdf slide-01.png slide-02.png ..."""
import sys
from PIL import Image
imgs = [Image.open(p).convert("RGB") for p in sys.argv[2:]]
imgs[0].save(sys.argv[1], save_all=True, append_images=imgs[1:], resolution=150.0)
print(sys.argv[1], len(imgs), "paginas")
