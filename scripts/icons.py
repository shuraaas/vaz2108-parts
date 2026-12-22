import os
from PIL import Image, ImageDraw, ImageFont

base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
FONT = 'C:/Windows/Fonts/segoeuib.ttf' if os.name == 'nt' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
BG, RED, FG = (31, 23, 21), (214, 52, 44), (255, 255, 255)


def icon(size, safe, radius):
    s = size * 4
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * radius), fill=BG)
    inner = s * safe
    pad = (s - inner) / 2
    font = ImageFont.truetype(FONT, int(inner * 0.34))
    box = d.textbbox((0, 0), '2108', font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    x = (s - w) / 2 - box[0]
    y = pad + inner * 0.30 - box[1]
    d.text((x, y), '2108', font=font, fill=FG)
    bar_y = y + box[3] + inner * 0.07
    d.rounded_rectangle([pad + inner * 0.16, bar_y, s - pad - inner * 0.16, bar_y + inner * 0.075], radius=int(inner * 0.04), fill=RED)
    return im.resize((size, size), Image.LANCZOS)


icon(192, 0.9, 0.22).save(os.path.join(base, 'icon-192.png'))
icon(512, 0.9, 0.22).save(os.path.join(base, 'icon-512.png'))
icon(512, 0.72, 0).save(os.path.join(base, 'icon-maskable-512.png'))
icon(180, 0.82, 0).convert('RGB').save(os.path.join(base, 'apple-touch-icon.png'))
print('icons written')
