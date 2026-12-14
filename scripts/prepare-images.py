#!/usr/bin/env python3
"""
prepare-images.py — converte fotografias originais para WebP do site.

Fluxo:
  1. Coloque os arquivos originais (JPG/PNG/HEIC/WebP) em assets/originals/
     com o nome-base exato do alvo (ex.: hero.jpg, fachada.png).
  2. Rode:  python scripts/prepare-images.py
  3. O script grava assets/images/<nome>.webp (mesmo nome usado pelo site),
     preservando as proporções — NENHUM corte é feito —, aplicando a
     orientação EXIF de fotos de celular e reduzindo apenas se a largura
     passar do máximo definido por arquivo (nunca amplia).

Opções:
  --dry-run                 Apenas mostra o que seria feito.
  --input-dir <pasta>       Pasta de entrada (padrão: assets/originals).
  --output-dir <pasta>      Pasta de saída (padrão: assets/images).

Requer Pillow (pip install Pillow). HEIC exige pillow-heif (opcional).
Não há alteração em HTML/CSS/JS: o site já referencia estes nomes.
"""

import argparse
import os
import sys

# arquivo-alvo .webp -> (largura máxima px, cópia sincronizada na galeria)
TARGETS = {
    "hero.webp": (2560, None),
    "fachada.webp": (1600, None),
    "piscina-criancas.webp": (1600, "galeria-09.webp"),
    "churrasqueira.webp": (1400, None),
    "acomodacoes.webp": (1600, "galeria-10.webp"),
    "cozinha.webp": (1600, None),
    "pergolado.webp": (1920, None),
    "pergolado-detalhe.webp": (1600, None),
    "noite.webp": (1600, None),
}

EXTENSIONS = (".jpg", ".jpeg", ".png", ".heic", ".heif", ".webp")
QUALITY = 85  # WebP: boa qualidade visual sem arquivos excessivos


def find_source(stem, input_dir):
    for name in sorted(os.listdir(input_dir)):
        base, ext = os.path.splitext(name)
        if base == stem and ext.lower() in EXTENSIONS:
            return os.path.join(input_dir, name)
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--dry-run", action="store_true", help="não grava arquivos")
    parser.add_argument("--input-dir", default="assets/originals")
    parser.add_argument("--output-dir", default="assets/images")
    args = parser.parse_args()

    try:
        from PIL import Image, ImageOps
    except ImportError:
        sys.exit("Pillow não instalado. Rode: pip install Pillow")

    if not os.path.isdir(args.input_dir):
        sys.exit(f"Pasta de entrada não encontrada: {args.input_dir}")

    converted = skipped = 0
    for target, (max_w, gallery_copy) in TARGETS.items():
        stem = target.removesuffix(".webp")
        source = find_source(stem, args.input_dir)
        if not source:
            print(f"  [pendente] {target} — nenhum original ({stem}.jpg/png/heic) em {args.input_dir}")
            skipped += 1
            continue
        try:
            with Image.open(source) as im:
                im = ImageOps.exif_transpose(im).convert("RGB")
                src_size = im.size
                if im.width > max_w:
                    im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
                dests = [os.path.join(args.output_dir, target)]
                if gallery_copy:
                    dests.append(os.path.join(args.output_dir, "galeria", gallery_copy))
                print(f"  [ok] {os.path.basename(source)} {src_size[0]}x{src_size[1]}"
                      f" -> {target} {im.size[0]}x{im.size[1]} (proporção preservada)")
                if args.dry_run:
                    continue
                for dest in dests:
                    os.makedirs(os.path.dirname(dest), exist_ok=True)
                    im.save(dest, "WEBP", quality=QUALITY, method=6)
                converted += 1
        except Exception as exc:  # HEIC sem pillow-heif cai aqui
            print(f"  [erro] {source}: {exc}")
            skipped += 1

    action = "seriam convertidas" if args.dry_run else "convertidas"
    print(f"\n{converted} imagem(ns) {action}; {skipped} pendente(s)/erro(s).")
    if not args.dry_run and converted:
        print("Substituição concluída — nenhum HTML/CSS/JS precisa mudar.")


if __name__ == "__main__":
    main()
