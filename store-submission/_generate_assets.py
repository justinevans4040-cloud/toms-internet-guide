from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import shutil

root = Path(r"C:\Users\justi\toms-internet-guide")
generated = Path(
    r"C:\Users\justi\.cursor\projects\c-Users-justi-toms-internet-guide\assets\tom-avatar-store.png"
)

branding = root / "store-submission/images/branding"
out_logo = root / "store-submission/images/logos"
out_shot = root / "store-submission/images/screenshots"
branding.mkdir(parents=True, exist_ok=True)
out_logo.mkdir(parents=True, exist_ok=True)
out_shot.mkdir(parents=True, exist_ok=True)

# Canonical avatar for Store + future package
dest_avatar = branding / "tom-avatar.png"
shutil.copy2(generated, dest_avatar)
# Also keep a copy where app assets live for later packaging
app_avatar = root / "source/src/assets/tom-avatar-store.png"
shutil.copy2(generated, app_avatar)

avatar = Image.open(dest_avatar).convert("RGBA")
dash = Image.open(
    root / "Screenshots and Design References/Tom's Internet Guide - Desktop Dashboard.png"
).convert("RGB")
quiz = Image.open(
    root / "Screenshots and Design References/Tom's Internet Guide - Quiz and Course Helper.png"
).convert("RGB")
home = Image.open(root / "source/screenshots/desktop-home.png").convert("RGB")
concept = Image.open(
    root
    / "Screenshots and Design References/Tom's Internet Guide - Selected Product Design Concept.png"
).convert("RGB")

bg = (13, 42, 76)


def cover_to(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    w, h = size
    src = img.convert("RGB")
    scale = max(w / src.width, h / src.height)
    nw, nh = int(src.width * scale), int(src.height * scale)
    src = src.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - w) // 2
    top = (nh - h) // 2
    return src.crop((left, top, left + w, top + h))


def circularize(src: Image.Image, size: int) -> Image.Image:
    img = src.copy().convert("RGBA")
    img = img.resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def compose_logo(size: int, with_title: bool = False) -> Image.Image:
    canvas = Image.new("RGB", (size, size), bg)
    portrait_size = int(size * (0.58 if with_title else 0.82))
    portrait = circularize(avatar, portrait_size)
    x = (size - portrait_size) // 2
    y = int(size * (0.12 if with_title else 0.09))
    canvas.paste(portrait, (x, y), portrait)
    if with_title:
        draw = ImageDraw.Draw(canvas)
        try:
            font = ImageFont.truetype("arialbd.ttf", max(32, size // 13))
        except OSError:
            font = ImageFont.load_default()
        title = "Tom's Internet Guide"
        bbox = draw.textbbox((0, 0), title, font=font)
        tw = bbox[2] - bbox[0]
        draw.text(((size - tw) // 2, int(size * 0.78)), title, fill=(255, 255, 255), font=font)
    return canvas


def compose_poster(size: tuple[int, int]) -> Image.Image:
    w, h = size
    poster = Image.new("RGB", size, bg)
    portrait_size = int(w * 0.52)
    portrait = circularize(avatar, portrait_size)
    x = (w - portrait_size) // 2
    y = int(h * 0.14)
    poster.paste(portrait, (x, y), portrait)
    draw = ImageDraw.Draw(poster)
    try:
        font_title = ImageFont.truetype("arialbd.ttf", max(48, w // 14))
        font_sub = ImageFont.truetype("arial.ttf", max(28, w // 28))
    except OSError:
        font_title = ImageFont.load_default()
        font_sub = font_title
    title = "Tom's Internet Guide"
    bbox = draw.textbbox((0, 0), title, font=font_title)
    tw = bbox[2] - bbox[0]
    draw.text(((w - tw) // 2, int(h * 0.52)), title, fill=(255, 255, 255), font=font_title)
    sub = "No ads  ·  No account  ·  All lessons included"
    bbox = draw.textbbox((0, 0), sub, font=font_sub)
    sw = bbox[2] - bbox[0]
    draw.text(((w - sw) // 2, int(h * 0.58)), sub, fill=(180, 210, 235), font=font_sub)
    return poster


compose_logo(300).save(out_logo / "app-tile-300x300.png")
compose_logo(1080, with_title=True).save(out_logo / "box-art-1x1-1080.png")
compose_logo(2160, with_title=True).save(out_logo / "box-art-1x1-2160.png")
compose_logo(512).save(out_logo / "package-icon-512.png")
compose_poster((1440, 2160)).save(out_logo / "poster-2x3-1440x2160.png")
compose_poster((720, 1080)).save(out_logo / "poster-2x3-720x1080.png")

for name, img in [
    ("01-desktop-dashboard-1920x1080.png", dash),
    ("02-desktop-home-1920x1080.png", home),
    ("03-quiz-helper-1920x1080.png", quiz),
    ("04-product-design-1920x1080.png", concept),
]:
    cover_to(img, (1920, 1080)).save(out_shot / name)

# remove debug crops if present
debug = root / "store-submission/images/_debug"
if debug.exists():
    shutil.rmtree(debug)

print("avatar:", dest_avatar)
print("logos:")
for p in sorted(out_logo.glob("*.png")):
    im = Image.open(p)
    print(f"  {im.size} {p.name}")
