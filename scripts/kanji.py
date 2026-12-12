# Régénère src/styles/kanji.css avec les seuls sous-ensembles de police contenant les kanji donnés
# Usage : npm i --no-save @fontsource/zen-kaku-gothic-new && python3 scripts/kanji.py 影霞墨拡
import glob, os, re, shutil, sys

SRC = 'node_modules/@fontsource/zen-kaku-gothic-new'
OUT = 'src/styles/fonts'
need = [ord(c) for c in sys.argv[1]]


def covers(rng, c):
    for part in rng.split(','):
        lo, _, hi = part.strip()[2:].partition('-')
        if int(lo, 16) <= c <= int(hi or lo, 16):
            return True
    return False


for f in glob.glob(f'{OUT}/*.woff2'):
    os.remove(f)
faces = []
for block in re.findall(r'@font-face\s*{[^}]*}', open(f'{SRC}/700.css').read()):
    rng = re.search(r'unicode-range:\s*([^;]+);', block).group(1)
    if any(covers(rng, c) for c in need):
        name = re.search(r'files/([^)]+\.woff2)', block).group(1)
        shutil.copy(f'{SRC}/files/{name}', f'{OUT}/{name}')
        faces.append(
            "@font-face {\n  font-family: 'Zen Kaku Gothic New';\n  font-weight: 700;\n  font-display: swap;\n"
            f"  src: url(./fonts/{name}) format('woff2');\n  unicode-range: {rng};\n}}"
        )
open('src/styles/kanji.css', 'w').write('\n'.join(faces) + '\n')
print(f'{len(faces)} sous-ensembles pour {sys.argv[1]}')
