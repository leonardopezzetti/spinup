#!/usr/bin/env python3
"""Spinup helper: draws the logo (the colour ring of the nav bar) as browser-tab and home-screen icons.
Needs Pillow. Usage, from the project root:  python3 tools/make-icons.py"""
import math
from PIL import Image

STOPS = [(0x34, 0xC7, 0x59), (0x0A, 0x84, 0xFF), (0xFF, 0x9F, 0x0A), (0xFF, 0x37, 0x5F), (0x34, 0xC7, 0x59)]  # same as .brand i


def ring(size, pad=0.0, bg=None, ss=4):
    n = size * ss
    im = Image.new("RGBA", (n, n), bg or (0, 0, 0, 0))
    px, c, r = im.load(), n / 2, n / 2 * (1 - pad)
    for y in range(n):
        for x in range(n):
            dx, dy = x + .5 - c, y + .5 - c
            d = math.hypot(dx, dy)
            if d > r:
                continue
            if d < r * .4:
                px[x, y] = (255, 255, 255, 255)
                continue
            t = (math.atan2(dx, -dy) / (2 * math.pi)) % 1 * 4
            i = min(3, int(t))
            px[x, y] = tuple(round(a + (b - a) * (t - i)) for a, b in zip(STOPS[i], STOPS[i + 1])) + (255,)
    return im.resize((size, size), Image.BOX)


ring(192).save("icons/icon-192.png", optimize=True)
ring(48).save("icons/icon-48.png", optimize=True)
ring(180, pad=.2, bg=(255, 255, 255, 255)).convert("RGB").save("icons/apple-touch-icon.png", optimize=True)
ring(48).save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=[ring(16), ring(32)])
