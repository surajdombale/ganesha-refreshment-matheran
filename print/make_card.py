# Makes print/menu-qr.(svg|png) and the A6 table card (PNG + PDF) for Ganesha's Refreshment.
# Needs: pip install segno pillow   (Windows fonts Georgia + Segoe UI)
# Usage: python print/make_card.py <folder-with-segno-or-.> print <menu-url>
# For the real launch, use the owners' domain, e.g. https://<domain>/menu.html
import sys, os, math, random
sys.path.insert(0, sys.argv[1])
import segno
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[2]; url = sys.argv[3]
os.makedirs(out, exist_ok=True)
# Site palette: forest green (Matheran trees, the green shop wall), cream, terracotta spice, espresso ink
FOREST, DEEP, MOSS, LEAF, CREAM, SPICE, INK = '#2D4A3E', '#1F362D', '#DCE5D7', '#5E8A5A', '#FAF6F0', '#A64B2B', '#2B2118'

qr = segno.make(url, error='q', micro=False)
qr.save(os.path.join(out, 'menu-qr.svg'), scale=10, border=4, dark=INK, light='#ffffff')
qr.save(os.path.join(out, 'menu-qr.png'), scale=30, border=4, dark=INK, light='#ffffff')

F = 'C:/Windows/Fonts/'
def font(name, size): return ImageFont.truetype(F + name, size)

W, H = 1240, 1748  # A6 portrait at 300 dpi
card = Image.new('RGB', (W, H), CREAM)
d = ImageDraw.Draw(card)

def center(text, y, f, fill, spacing=0):
    if spacing:  # letter-spaced caps
        w = sum(d.textlength(c, font=f) for c in text) + spacing * (len(text) - 1)
        x = (W - w) / 2
        for c in text:
            d.text((x, y), c, font=f, fill=fill); x += d.textlength(c, font=f) + spacing
        return
    w = d.textlength(text, font=f); d.text(((W - w) / 2, y), text, font=f, fill=fill)

def leaf(layer, x, y, size, ang, colour):
    # pointed leaf: two arcs as a polygon, rotated
    pts = []
    for i in range(21):
        t = i / 20; pts.append((t * size, math.sin(t * math.pi) * size * 0.32))
    for i in range(20, -1, -1):
        t = i / 20; pts.append((t * size, -math.sin(t * math.pi) * size * 0.32))
    ca, sa = math.cos(ang), math.sin(ang)
    ImageDraw.Draw(layer).polygon([(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in pts], fill=colour)

def vine(y_base):
    # ivy garland along the bottom of the band, like the creeper on the cafe roof
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    rnd = random.Random(11)
    stem = [(x, y_base + 14 * math.sin(x / 95)) for x in range(-20, W + 21, 8)]
    ld.line(stem, fill=(94, 138, 90, 255), width=5, joint='curve')
    for x in range(0, W + 40, 34):
        y = y_base + 14 * math.sin(x / 95)
        side = 1 if (x // 34) % 2 else -1
        leaf(layer, x, y, rnd.uniform(34, 52), side * rnd.uniform(0.6, 1.3) + rnd.uniform(-.2, .2),
             rnd.choice([(94, 138, 90, 255), (132, 170, 110, 255), (70, 112, 78, 255)]))
    card.paste(layer, (0, 0), layer)

# top band
d.rectangle([0, 0, W, 372], fill=FOREST)
center('Ganesha\u2019s', 58, font('georgiaz.ttf', 140), CREAM)
center('REFRESHMENT  ·  MATHERAN', 236, font('segoeuib.ttf', 36), MOSS, spacing=7)
vine(352)

center('Scan for our menu', 440, font('georgiai.ttf', 92), SPICE)
center('All-day breakfast · Parsi & Goan · Cakes', 552, font('segoeui.ttf', 42), '#5A4A42')

# QR in a white rounded panel
qsize = 700
qimg = Image.open(os.path.join(out, 'menu-qr.png')).convert('RGB').resize((qsize, qsize), Image.NEAREST)
px = (W - qsize) // 2; py = 692
d.rounded_rectangle([px - 34, py - 34, px + qsize + 34, py + qsize + 34], radius=40, fill='#ffffff', outline=FOREST, width=6)
card.paste(qimg, (px, py))

center('Open your phone camera and point it here', py + qsize + 60, font('segoeui.ttf', 40), INK)

# pre-order line (number is printed on the cafe's own menu cards)
f1, f2 = font('segoeuib.ttf', 38), font('segoeui.ttf', 38)
a, b = 'Lunch & dinner on pre-order: ', 'WhatsApp 91687 87911'
x = (W - d.textlength(a, font=f1) - d.textlength(b, font=f2)) / 2; y = 1546
d.text((x, y), a, font=f1, fill=SPICE); d.text((x + d.textlength(a, font=f1), y), b, font=f2, fill=INK)

# bottom band: hours + table number to write in
d.rectangle([0, H - 110, W, H], fill=DEEP); d.rectangle([0, H - 116, W, H - 108], fill=SPICE)
center('Open daily 9 AM – 10 PM   ·   Table  ______', H - 86, font('segoeuib.ttf', 40), '#ffffff')

card.save(os.path.join(out, 'table-card-A6.png'), dpi=(300, 300))
card.save(os.path.join(out, 'table-card-A6.pdf'), resolution=300)
print('saved', sorted(os.listdir(out)))
