from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[1] / "public/assets"
OUT.mkdir(parents=True, exist_ok=True)

def font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf"
    ]
    for name in candidates:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()

# Apple touch icon: simple, high-contrast sparkle mark that remains legible when small.
icon = Image.new("RGB", (180, 180), "#EC4899")
d = ImageDraw.Draw(icon)
d.rounded_rectangle((8, 8, 172, 172), radius=42, fill="#EC4899")
d.polygon([(90, 22), (103, 75), (158, 90), (103, 103), (90, 158), (77, 103), (22, 90), (77, 75)], fill="#FFFFFF")
d.ellipse((132, 28, 147, 43), fill="#F5C76A")
icon.save(OUT / "apple-touch-icon.png", optimize=True)

# Generic Open Graph card. The recipient's name is deliberately absent because static
# metadata cannot vary per query-string greeting.
w, h = 1200, 630
img = Image.new("RGB", (w, h), "#FFF5FA")
d = ImageDraw.Draw(img)
d.rounded_rectangle((26, 26, w-26, h-26), radius=40, fill="#FFFFFF", outline="#F4DCE8", width=3)
# Soft pink decorative panel on the right.
d.ellipse((800, -40, 1320, 500), fill="#FCE7F3")
d.ellipse((910, 320, 1280, 700), fill="#FFF0F6")
# Balloons, strings and small sparkles.
for cx, cy, rx, ry, color in [(925,145,35,46,"#F3B4D0"),(1040,108,30,39,"#F5C76A"),(1110,190,38,49,"#E99ABF")]:
    d.ellipse((cx-rx,cy-ry,cx+rx,cy+ry), fill=color)
    d.line((cx,cy+ry,cx-12,cy+ry+94), fill="#D9A6BF", width=3)
    d.polygon([(cx,cy+ry+3),(cx-8,cy+ry+12),(cx+8,cy+ry+12)], fill=color)
for x,y,r in [(875,260,13),(1128,305,14),(1002,255,9),(842,99,9),(1080,66,8)]:
    d.polygon([(x,y-r),(x+4,y-4),(x+r,y),(x+4,y+4),(x,y+r),(x-4,y+4),(x-r,y),(x-4,y-4)], fill="#E4B64F")
# Cake illustration.
d.rounded_rectangle((930,390,1090,445), radius=15, fill="#F9C9DD")
d.rounded_rectangle((914,438,1107,487), radius=13, fill="#EC9FC1")
d.ellipse((904,477,1117,507), fill="#E8BDD0")
for cx in (966,1010,1054):
    d.rounded_rectangle((cx-5,363,cx+5,399), radius=4, fill="#E2B750")
    d.ellipse((cx-7,351,cx+7,373), fill="#F5C76A")
# Text block: exact brand copy in the source asset.
d.text((100, 118), "Bdayora", font=font(66, True), fill="#EC4899", stroke_width=0)
d.text((104, 226), "Make Their Day", font=font(42, True), fill="#29212A")
d.text((104, 280), "Magical.", font=font(42, True), fill="#29212A")
d.rounded_rectangle((104, 370, 430, 424), radius=27, fill="#EC4899")
d.text((131, 384), "BIRTHDAY WISH LINK MAKER", font=font(17, True), fill="#FFFFFF")
d.text((104, 472), "Personalized greetings · Free · No signup", font=font(19), fill="#786A76")
img.save(OUT / "social-preview.png", format="PNG", optimize=True)
print("Rendered apple-touch-icon.png and social-preview.png")
