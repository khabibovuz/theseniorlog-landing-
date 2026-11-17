import os
import base64
from PIL import Image, ImageDraw

light_path = r"C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462019324_8294063c.png"
dark_path = r"C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462041406_02228f48.jpg"

img_light = Image.open(light_path).convert("RGBA")
img_dark = Image.open(dark_path).convert("RGBA")

# 1. Exact crop of the black mark on transparent background
# Crop box in 1024x1024: (161, 383, 873, 607)
crop_box = (161, 383, 873, 607)
cropped_light = img_light.crop(crop_box)

w, h = cropped_light.size

# Transparent black mark (for light backgrounds)
black_trans = Image.new("RGBA", (w, h), (0, 0, 0, 0))
for y in range(h):
    for x in range(w):
        r, g, b, a = cropped_light.getpixel((x, y))
        gray = int(0.299*r + 0.587*g + 0.114*b)
        alpha = 255 - gray
        if alpha > 8:
            black_trans.putpixel((x, y), (0, 0, 0, alpha))

os.makedirs("public/brand", exist_ok=True)
black_trans.save("public/brand/tsl-mark-black.png", "PNG")
print("Saved public/brand/tsl-mark-black.png")

# Transparent white mark (for dark / blue backgrounds)
white_trans = Image.new("RGBA", (w, h), (0, 0, 0, 0))
for y in range(h):
    for x in range(w):
        r, g, b, a = cropped_light.getpixel((x, y))
        gray = int(0.299*r + 0.587*g + 0.114*b)
        alpha = 255 - gray
        if alpha > 8:
            white_trans.putpixel((x, y), (255, 255, 255, alpha))

white_trans.save("public/brand/tsl-mark-white.png", "PNG")
print("Saved public/brand/tsl-mark-white.png")

# Also save master logos for OG images and static previews
img_light.save("public/brand/tsl-logo-white-square.png", "PNG")
img_dark.convert("RGB").save("public/brand/tsl-logo-dark.jpg", "JPEG", quality=95)

# 2. Perfect Crisp White Favicons with high legibility
def make_fav(size):
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    radius = max(3, int(size * 0.22))
    stroke_w = max(1, int(size * 0.02))
    draw.rounded_rectangle(
        [0, 0, size - 1, size - 1],
        radius=radius,
        fill=(255, 255, 255, 255),
        outline=(226, 232, 240, 255),
        width=stroke_w
    )

    # Place mark centered
    mw, mh = black_trans.size
    target_w = int(size * 0.78)
    target_h = int(mh * (target_w / mw))

    resized_mark = black_trans.resize((target_w, target_h), Image.Resampling.LANCZOS)
    x = (size - target_w) // 2
    y = (size - target_h) // 2
    canvas.alpha_composite(resized_mark, (x, y))
    return canvas

fav16 = make_fav(16)
fav32 = make_fav(32)
fav48 = make_fav(48)
fav64 = make_fav(64)
fav128 = make_fav(128)
fav512 = make_fav(512)

fav16.save("public/favicon-16x16.png", "PNG")
fav32.save("public/favicon-32x32.png", "PNG")
fav48.save("public/favicon-48x48.png", "PNG")
fav64.save("public/favicon-64x64.png", "PNG")
fav64.save("public/favicon.png", "PNG")
fav128.save("public/favicon-128x128.png", "PNG")
fav512.save("public/favicon-512x512.png", "PNG")

fav64.save(
    "public/favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64)]
)
print("Saved all PNG & ICO favicons")

with open("public/brand/tsl-mark-black.png", "rb") as f:
    b64_mark = base64.b64encode(f.read()).decode("utf-8")

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <!-- Clean crisp white squircle background (Oq logotip) -->
  <rect width="64" height="64" rx="14" fill="#FFFFFF"/>
  <rect x="0.5" y="0.5" width="63" height="63" rx="13.5" stroke="#E2E8F0" stroke-width="1"/>
  <image href="data:image/png;base64,{b64_mark}" x="7" y="24" width="50" height="16" preserveAspectRatio="xMidYMid meet" />
</svg>'''

with open("public/favicon.svg", "w", encoding="utf-8") as f:
    f.write(svg_content)

print("Saved public/favicon.svg successfully!")
