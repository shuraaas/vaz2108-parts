import json, sys, os
from PIL import Image

base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rows = json.load(open(os.path.join(base, 'data', 'combined.json'), encoding='utf-8'))
ids = [r['id'] for r in rows if os.path.exists(os.path.join(base, 'data', 'images', r['id']))]
T, N = 128, 10
per = N * N
out = {}
for s in range(0, len(ids), per):
    chunk = ids[s:s + per]
    sheet = Image.new('RGB', (T * N, T * ((len(chunk) + N - 1) // N)), 'white')
    for i, pid in enumerate(chunk):
        try:
            im = Image.open(os.path.join(base, 'data', 'images', pid)).convert('RGBA')
        except Exception:
            continue
        bg = Image.new('RGBA', im.size, 'white')
        bg.alpha_composite(im)
        im = bg.convert('RGB')
        im.thumbnail((T, T))
        sheet.paste(im, ((i % N) * T + (T - im.width) // 2, (i // N) * T + (T - im.height) // 2))
        out[pid] = [s // per, i]
    sheet.save(os.path.join(base, 'public', f's{s // per}.webp'), 'WEBP', quality=72)
json.dump(out, open(os.path.join(base, 'data', 'spritemap.json'), 'w'))
print(len(out), (len(ids) + per - 1) // per)
