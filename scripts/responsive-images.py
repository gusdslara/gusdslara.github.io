#!/usr/bin/env python3
"""Gera variantes 1x/2x das imagens exibidas bem menores que o tamanho original e escreve
src/lib/data/imageVariants.json, usado por rimg() (src/lib/utils/img.ts).

Entrada: scripts/image-display-sizes.json (maior tamanho exibido de cada imagem, medido por
scripts/measure-image-sizes.mjs). A variante 1x tem pelo menos 1,1x o tamanho exibido, então a
imagem continua maior que a caixa dela e o layout não muda; o srcset usa descritores x (1x/2x),
que mantêm o tamanho natural igual ao da 1x em qualquer tela. Requer cwebp e identify.
"""
import json, math, pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATIC = ROOT / 'static'
sizes = json.loads((ROOT / 'scripts/image-display-sizes.json').read_text())
out, saved = {}, 0

def natural_width(p):
    return int(subprocess.check_output(['identify', '-format', '%w', f'{p}[0]']).decode())

for src, d in sorted(sizes.items()):
    f = STATIC / src.lstrip('/')
    if not f.exists() or f.suffix.lower() == '.svg' or d['w'] == 0:
        continue
    nat = natural_width(f)
    w1 = math.ceil(d['w'] * 1.1 / 40) * 40
    if w1 >= nat * 0.75:
        continue  # ganho pequeno: fica o original
    # fonte de melhor qualidade: o PNG/JPG original, se existir ao lado do .webp
    source = next((f.with_suffix(s) for s in ('.png', '.jpg', '.jpeg') if f.with_suffix(s).exists()), f)
    variants = []
    for w in (w1, w1 * 2):
        if w >= nat * 0.9:
            variants.append(src)  # o original já serve de 2x
            break
        v = f.with_name(f'{f.stem}.w{w}.webp')
        if not v.exists() or v.stat().st_mtime < source.stat().st_mtime:
            q = ['-q', '85', '-alpha_q', '90', '-exact'] if source.suffix == '.png' else ['-q', '80']
            subprocess.run(['cwebp', '-quiet', '-mt', '-m', '6', '-metadata', 'none', '-resize', str(w), '0', *q, str(source), '-o', str(v)], check=True)
        variants.append('/' + str(v.relative_to(STATIC)))
    srcset = ', '.join(f'{u} {i + 1}x' for i, u in enumerate(variants))
    out[src] = {'src': variants[0], 'srcset': srcset}
    saved += f.stat().st_size - (STATIC / variants[0].lstrip('/')).stat().st_size

dest = ROOT / 'src/lib/data/imageVariants.json'
dest.write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
print(f'{len(out)} imagens com variantes; economia na 1x: {saved / 1048576:.1f} MB -> {dest.relative_to(ROOT)}')
