"""Generate Microsoft Store APPX tile assets from the Tom avatar.

electron-builder ships default white Electron logos unless custom assets
exist in <buildResources>/appx/. Run this before `npm run dist:appx`.
"""

from PIL import Image, ImageDraw
from pathlib import Path

root = Path(r"C:\Users\justi\toms-internet-guide")
avatar_path = root / "store-submission/images/branding/tom-avatar.png"
out = root / "windows/buildResources/appx"
out.mkdir(parents=True, exist_ok=True)

NAVY = (13, 42, 76)
avatar = Image.open(avatar_path).convert("RGBA")


def circularize(src: Image.Image, size: int) -> Image.Image:
    img = src.copy().resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    result = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    result.paste(img, (0, 0), mask)
    return result


def tile(w: int, h: int, portrait_ratio: float) -> Image.Image:
    canvas = Image.new("RGBA", (w, h), NAVY + (255,))
    psize = int(min(w, h) * portrait_ratio)
    portrait = circularize(avatar, psize)
    canvas.paste(portrait, ((w - psize) // 2, (h - psize) // 2), portrait)
    return canvas


specs = {
    "StoreLogo.png": (50, 50, 0.86),
    "Square44x44Logo.png": (44, 44, 0.9),
    "Square150x150Logo.png": (150, 150, 0.72),
    "Wide310x150Logo.png": (310, 150, 0.72),
}

for name, (w, h, ratio) in specs.items():
    tile(w, h, ratio).save(out / name)
    print(f"wrote {name} {w}x{h}")
