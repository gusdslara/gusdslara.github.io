#!/usr/bin/env bash
# Gera um .webp ao lado de cada PNG/JPG de static/assets (limite de 1920px de largura) e troca as
# referências em src/ para o .webp quando ele for menor. Os originais ficam (links externos/README).
# Requer: cwebp (pacote webp) e identify (ImageMagick). Rodar de novo é seguro: só reprocessa o que mudou.
set -euo pipefail
cd "$(dirname "$0")/.."
MAXW=1920
converted=0; skipped=0
while IFS= read -r -d '' f; do
  out="${f%.*}.webp"
  if [[ -f "$out" && "$out" -nt "$f" ]]; then continue; fi
  w=$(identify -format '%w' "$f[0]" 2>/dev/null || echo 0)
  resize=(); (( w > MAXW )) && resize=(-resize "$MAXW" 0)
  if [[ "$f" == *.png ]]; then q=(-q 85 -alpha_q 90 -exact); else q=(-q 80); fi
  cwebp -quiet -mt -m 6 -metadata none "${resize[@]}" "${q[@]}" "$f" -o "$out"
  if (( $(stat -c%s "$out") >= $(stat -c%s "$f") )); then rm -f "$out"; skipped=$((skipped+1)); else converted=$((converted+1)); fi
done < <(find static/assets/img static/assets/3dmodels -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -print0)
echo "webp gerados: $converted · mantidos no original (webp maior): $skipped"

# Reescreve as referências "/assets/....png|jpg" em src/ que têm .webp ao lado.
python3 - <<'PY'
import re, pathlib
root = pathlib.Path('.')
pat = re.compile(r'(/?assets/(?:img|3dmodels)/[^"\'`\s)]+?)\.(png|jpe?g)\b', re.I)
changed = 0
for p in list(root.glob('src/**/*.ts')) + list(root.glob('src/**/*.svelte')):
    s = p.read_text()
    def sub(m):
        rel = m.group(1).lstrip('/')
        return m.group(1) + '.webp' if (root / 'static' / (rel + '.webp')).exists() else m.group(0)
    n = pat.sub(sub, s)
    if n != s:
        p.write_text(n); changed += 1
print(f'arquivos de src/ atualizados: {changed}')
PY
