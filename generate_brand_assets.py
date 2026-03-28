#!/usr/bin/env python3
"""
Generate YouTube banner and profile avatar for @hsuanbuilds / AI馬蓋先
Uses Pillow to create brand assets with geometric design elements.
"""

from PIL import Image, ImageDraw, ImageFont
import math
import os

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), 'site', 'assets')
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Brand colors
BG_PRIMARY = (10, 10, 10)
BG_SECONDARY = (26, 26, 46)
ACCENT = (0, 255, 136)
ACCENT_DIM = (0, 180, 96)
ACCENT2 = (0, 212, 255)
TEXT_PRIMARY = (255, 255, 255)
TEXT_SECONDARY = (160, 160, 160)

def get_font(size, bold=False):
    """Try to load a good font, fall back to default."""
    font_paths = [
        '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc' if bold else '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',
        '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc' if bold else '/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc',
        '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc' if bold else '/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc',
        '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    ]
    for path in font_paths:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()

def draw_circuit_pattern(draw, x_start, y_start, width, height, color, density=20):
    """Draw a circuit board-like pattern."""
    import random
    random.seed(42)  # Reproducible

    for _ in range(density):
        x = random.randint(x_start, x_start + width)
        y = random.randint(y_start, y_start + height)

        # Draw circuit nodes
        r = random.randint(2, 5)
        draw.ellipse([x-r, y-r, x+r, y+r], fill=color)

        # Draw connecting lines
        direction = random.choice(['h', 'v', 'hv'])
        line_len = random.randint(20, 80)
        line_color = (*color[:3], max(40, color[3] - 30)) if len(color) == 4 else color

        if direction in ('h', 'hv'):
            draw.line([x, y, x + line_len, y], fill=line_color, width=1)
            # Node at end
            draw.ellipse([x+line_len-2, y-2, x+line_len+2, y+2], fill=color)
        if direction in ('v', 'hv'):
            draw.line([x, y, x, y + line_len], fill=line_color, width=1)
            draw.ellipse([x-2, y+line_len-2, x+2, y+line_len+2], fill=color)

def draw_gear(draw, cx, cy, outer_r, inner_r, teeth, color, width=2):
    """Draw a gear/cog shape."""
    points = []
    for i in range(teeth * 2):
        angle = (math.pi * 2 * i) / (teeth * 2) - math.pi / 2
        r = outer_r if i % 2 == 0 else inner_r
        x = cx + r * math.cos(angle)
        y = cy + r * math.sin(angle)
        points.append((x, y))
    if points:
        draw.polygon(points, outline=color)
        # Center circle
        cr = inner_r * 0.3
        draw.ellipse([cx-cr, cy-cr, cx+cr, cy+cr], outline=color)

def generate_banner():
    """Generate YouTube banner: 2560 x 1440 px."""
    W, H = 2560, 1440
    img = Image.new('RGBA', (W, H), (*BG_PRIMARY, 255))
    draw = ImageDraw.Draw(img)

    # Background gradient (simulated with rectangles)
    for y in range(H):
        t = y / H
        r = int(BG_PRIMARY[0] * (1-t) + BG_SECONDARY[0] * t)
        g = int(BG_PRIMARY[1] * (1-t) + BG_SECONDARY[1] * t)
        b = int(BG_PRIMARY[2] * (1-t) + BG_SECONDARY[2] * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Circuit pattern on right side
    circuit_color = (*ACCENT, 50)
    draw_circuit_pattern(draw, W//2 + 200, 100, W//2 - 300, H - 200, circuit_color, density=60)

    # Gears on right side
    draw_gear(draw, W - 500, 400, 120, 90, 12, (*ACCENT, 70))
    draw_gear(draw, W - 320, 550, 80, 60, 8, (*ACCENT2, 50))
    draw_gear(draw, W - 600, 700, 100, 75, 10, (*ACCENT, 40))
    draw_gear(draw, W - 250, 900, 60, 45, 8, (*ACCENT2, 40))

    # Accent line at bottom
    draw.rectangle([0, H - 6, W, H], fill=ACCENT)

    # Subtle top line
    draw.rectangle([0, 0, W, 2], fill=(*ACCENT, 80))

    # Main text - brand name
    # Safe area: 1546 x 423 centered (507, 508) to (2053, 931)
    safe_left = 507
    safe_top = 508

    font_brand = get_font(120, bold=True)
    font_tag = get_font(48, bold=False)
    font_handle = get_font(36, bold=False)

    # Brand name
    text_y = safe_top + 20
    draw.text((safe_left, text_y), "AI馬蓋先", fill=TEXT_PRIMARY, font=font_brand)

    # Tagline
    text_y += 140
    draw.text((safe_left, text_y), "手邊有什麼就造什麼", fill=ACCENT, font=font_tag)

    # Handle
    text_y += 70
    draw.text((safe_left, text_y), "@hsuanbuilds  |  Build with what you have", fill=TEXT_SECONDARY, font=font_handle)

    # Decorative accent bar on left of text
    draw.rectangle([safe_left - 20, safe_top + 20, safe_left - 12, safe_top + 280], fill=ACCENT)

    # Save
    output_path = os.path.join(OUTPUT_DIR, 'banner-youtube.png')
    img.convert('RGB').save(output_path, 'PNG', optimize=True)
    print(f"Banner saved: {output_path} ({W}x{H})")
    return output_path

def generate_avatar():
    """Generate profile avatar: 800 x 800 px."""
    S = 800
    img = Image.new('RGBA', (S, S), (*BG_PRIMARY, 255))
    draw = ImageDraw.Draw(img)

    # Background gradient (radial-ish)
    for y in range(S):
        for x in range(S):
            dist = math.sqrt((x - S/2)**2 + (y - S/2)**2) / (S/2)
            t = min(1, dist)
            r = int(BG_SECONDARY[0] * (1-t) + BG_PRIMARY[0] * t)
            g = int(BG_SECONDARY[1] * (1-t) + BG_PRIMARY[1] * t)
            b = int(BG_SECONDARY[2] * (1-t) + BG_PRIMARY[2] * t)
            img.putpixel((x, y), (r, g, b, 255))

    # Central wrench/tool icon using geometric shapes
    cx, cy = S//2, S//2

    # Outer ring
    ring_r = 300
    ring_w = 8
    for angle_deg in range(360):
        angle = math.radians(angle_deg)
        for w in range(ring_w):
            x = int(cx + (ring_r - w) * math.cos(angle))
            y = int(cy + (ring_r - w) * math.sin(angle))
            if 0 <= x < S and 0 <= y < S:
                # Gradient around the ring
                t = angle_deg / 360
                cr = int(ACCENT[0] * t + ACCENT2[0] * (1-t))
                cg = int(ACCENT[1] * t + ACCENT2[1] * (1-t))
                cb = int(ACCENT[2] * t + ACCENT2[2] * (1-t))
                alpha = 200
                img.putpixel((x, y), (cr, cg, cb, alpha))

    # Central gear
    draw_gear(draw, cx, cy, 180, 140, 10, ACCENT, width=4)

    # Inner text
    font_big = get_font(200, bold=True)
    font_small = get_font(48, bold=False)

    # "AI" text in center
    bbox = draw.textbbox((0, 0), "AI", font=font_big)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((cx - tw//2, cy - th//2 - 40), "AI", fill=ACCENT, font=font_big)

    # Wrench emoji substitute - small text below
    bbox2 = draw.textbbox((0, 0), "BUILDS", font=font_small)
    tw2 = bbox2[2] - bbox2[0]
    draw.text((cx - tw2//2, cy + th//2 - 20), "BUILDS", fill=TEXT_SECONDARY, font=font_small)

    # Save
    output_path = os.path.join(OUTPUT_DIR, 'avatar.png')
    img.convert('RGB').save(output_path, 'PNG', optimize=True)
    print(f"Avatar saved: {output_path} ({S}x{S})")
    return output_path

def generate_og_image():
    """Generate OG image for social sharing: 1200 x 630 px."""
    W, H = 1200, 630
    img = Image.new('RGBA', (W, H), (*BG_PRIMARY, 255))
    draw = ImageDraw.Draw(img)

    # Gradient background
    for y in range(H):
        t = y / H
        r = int(BG_PRIMARY[0] * (1-t*0.5) + BG_SECONDARY[0] * t*0.5)
        g = int(BG_PRIMARY[1] * (1-t*0.5) + BG_SECONDARY[1] * t*0.5)
        b = int(BG_PRIMARY[2] * (1-t*0.5) + BG_SECONDARY[2] * t*0.5)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Accent line at bottom
    draw.rectangle([0, H - 4, W, H], fill=ACCENT)

    # Left accent bar
    draw.rectangle([60, 160, 68, 460], fill=ACCENT)

    # Text
    font_title = get_font(80, bold=True)
    font_tag = get_font(36, bold=False)
    font_handle = get_font(28, bold=False)

    draw.text((90, 170), "AI馬蓋先", fill=TEXT_PRIMARY, font=font_title)
    draw.text((90, 280), "手邊有什麼就造什麼", fill=ACCENT, font=font_tag)
    draw.text((90, 340), "Build with what you have", fill=TEXT_SECONDARY, font=font_handle)
    draw.text((90, 420), "@hsuanbuilds  |  hsuanbuilds.com", fill=TEXT_SECONDARY, font=font_handle)

    # Circuit decoration on right
    circuit_color = (*ACCENT, 40)
    draw_circuit_pattern(draw, W - 400, 50, 350, H - 100, circuit_color, density=30)

    # Save
    output_path = os.path.join(OUTPUT_DIR, 'og-image.png')
    img.convert('RGB').save(output_path, 'PNG', optimize=True)
    print(f"OG image saved: {output_path} ({W}x{H})")
    return output_path

if __name__ == '__main__':
    print("Generating brand assets for @hsuanbuilds / AI馬蓋先...")
    print()
    generate_banner()
    generate_avatar()
    generate_og_image()
    print()
    print("All assets generated successfully!")
