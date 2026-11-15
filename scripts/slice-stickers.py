#!/usr/bin/env python3
"""
Cuts the Grandpa sticker sheets into individual transparent stickers.

usage: python3 -I scripts/slice-stickers.py OUT_DIR sheet.webp:COLSxROWS sheet.webp:boxes.json ...

The sheets are laid out on a grid. Every connected shape (Grandpa, plus sparkles, ?, zzz, hearts, props)
goes to the grid cell holding its centre; a sticker is everything in one cell, and pixels belonging to
neighbouring cells are cleared so nothing bleeds in. White sheet backgrounds are removed by flood-filling from the edges, so white hair and
moustaches inside the outline are kept. Output: OUT_DIR/s<sheet>-<nn>.webp in reading order.
"""
import json
import sys
from collections import deque

import numpy as np
from PIL import Image


def remove_white_bg(rgba, light=False):
    a = rgba.copy()
    rgb = a[..., :3].astype(int)
    mn = rgb.min(-1)
    sat = rgb.max(-1) - mn
    h, w = mn.shape
    # Tiles have a faint grey rim at their rounded corners, so the tile mode also clears light greys.
    cand = (mn >= (222 if light else 236)) & (sat <= 14)
    bg = np.zeros((h, w), bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if cand[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if cand[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))
    alpha = a[..., 3].astype(float)
    alpha[bg] = 0
    # Soften the 1px rim next to the removed background.
    rim = np.zeros_like(bg)
    rim[1:, :] |= bg[:-1, :]
    rim[:-1, :] |= bg[1:, :]
    rim[:, 1:] |= bg[:, :-1]
    rim[:, :-1] |= bg[:, 1:]
    rim &= ~bg
    soft = np.clip((255 - mn) / 45.0, 0.25, 1.0)
    alpha[rim] = alpha[rim] * soft[rim]
    a[..., 3] = alpha.astype(np.uint8)
    return a


def components(mask, f=2):
    """Connected components on a downsampled mask. Returns [x0, y0, x1, y1, area] boxes in full-res pixels."""
    small = mask[::f, ::f]
    h, w = small.shape
    lab = np.zeros((h, w), int)
    boxes = []
    n = 0
    for y0 in range(h):
        for x0 in range(w):
            if small[y0, x0] and not lab[y0, x0]:
                n += 1
                lab[y0, x0] = n
                q = deque([(y0, x0)])
                ys, xs, cnt = [y0, y0], [x0, x0], 0
                while q:
                    y, x = q.popleft()
                    cnt += 1
                    ys[0], ys[1] = min(ys[0], y), max(ys[1], y)
                    xs[0], xs[1] = min(xs[0], x), max(xs[1], x)
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            ny, nx = y + dy, x + dx
                            if 0 <= ny < h and 0 <= nx < w and small[ny, nx] and not lab[ny, nx]:
                                lab[ny, nx] = n
                                q.append((ny, nx))
                boxes.append([xs[0] * f, ys[0] * f, (xs[1] + 1) * f, (ys[1] + 1) * f, cnt * f * f, n])
    full = np.repeat(np.repeat(lab, f, axis=0), f, axis=1)[: mask.shape[0], : mask.shape[1]]
    return boxes, full


def main():
    out = sys.argv[1]
    for si, spec in enumerate(sys.argv[2:], start=1):
        path, grid = spec.rsplit(":", 1)
        im = np.array(Image.open(path).convert("RGBA"))
        if (im[..., 3] < 10).mean() < 0.05:
            im = remove_white_bg(im)
        if grid.endswith(".json") and "tiles" in json.load(open(grid)):
            # Sheets of rounded tiles: crop inside each tile, then clear that tile's own white background.
            t = json.load(open(grid))["tiles"]
            cols, rows = t["cols"], t["rows"]
            raw = np.array(Image.open(path).convert("RGBA"))
            i = 0
            for y0, y1 in rows:
                for c in range(len(cols) - 1):
                    i += 1
                    inset = 7
                    crop = raw[y0 + inset : y1 - inset, cols[c] + inset : cols[c + 1] - inset].copy()
                    crop = remove_white_bg(crop, light=True)
                    img = Image.fromarray(crop)
                    img = img.crop(img.getbbox())
                    img.thumbnail((320, 320), Image.LANCZOS)
                    img.save(f"{out}/s{si}-{i:02d}.webp", "WEBP", quality=88, method=6)
            print(path, "->", i, "stickers (tiles)")
            continue
        if grid.endswith(".json"):
            # Hand-measured boxes for sheets that don't sit on a regular grid.
            boxes = json.load(open(grid))["boxes"]
            for i, b in enumerate(boxes, start=1):
                x0, y0, x1, y1 = b["box"]
                crop = im[y0:y1, x0:x1].copy()
                for cx0, cy0, cx1, cy1 in b.get("clear", []):
                    crop[max(0, cy0 - y0) : max(0, cy1 - y0), max(0, cx0 - x0) : max(0, cx1 - x0), 3] = 0
                img = Image.fromarray(crop)
                img = img.crop(img.getbbox())
                img.thumbnail((320, 320), Image.LANCZOS)
                img.save(f"{out}/s{si}-{i:02d}.webp", "WEBP", quality=88, method=6)
            print(path, "->", len(boxes), "stickers (measured boxes)")
            continue
        every = "k" in grid
        checker = "c" in grid
        cols, rows = map(int, grid.rstrip("ck").split("x"))
        if checker:
            # A fake "transparent" checkerboard baked into the image: clear light greys and whites from the edges.
            im = remove_white_bg(np.array(Image.open(path).convert("RGBA")), light=True)
        H, W = im.shape[:2]
        cw, ch = W / cols, H / rows
        comps, lab = components(im[..., 3] > 40)
        if every:
            # Always one sticker per cell (keeps numbering stable). A cell keeps every shape centred in it,
            # whole; a big merged shape (stickers that touch) is kept only where it crosses this cell,
            # trimmed 8% past the cell edge. Tiny specks (checkerboard leftovers) are dropped.
            areas = sorted(c[4] for c in comps if c[4] > 4000)
            big = 2.5 * (areas[len(areas) // 2] if areas else 1)
            speck = 600 if checker else 30
            i = 0
            for r in range(rows):
                for col in range(cols):
                    i += 1
                    cx0, cy0, cx1, cy1 = col * cw, r * ch, (col + 1) * cw, (r + 1) * ch
                    own = [
                        c for c in comps
                        if speck < c[4] <= big
                        and int(((c[0] + c[2]) / 2) // cw) == col
                        and int(((c[1] + c[3]) / 2) // ch) == r
                    ]
                    merged = [
                        c for c in comps
                        if c[4] > big and c[0] < cx1 and c[2] > cx0 and int(((c[1] + c[3]) / 2) // ch) == r
                    ]
                    tx0, tx1 = int(cx0 - 0.08 * cw), int(cx1 + 0.08 * cw)
                    ty0, ty1 = int(cy0 - 0.08 * ch), int(cy1 + 0.08 * ch)
                    boxes = [c[:4] for c in own] + [[max(c[0], tx0), max(c[1], ty0), min(c[2], tx1), min(c[3], ty1)] for c in merged]
                    if not boxes:
                        boxes = [[int(cx0), int(cy0), int(cx1), int(cy1)]]
                    x0 = max(0, min(b[0] for b in boxes)); y0 = max(0, min(b[1] for b in boxes))
                    x1 = min(W, max(b[2] for b in boxes)); y1 = min(H, max(b[3] for b in boxes))
                    crop = im[y0:y1, x0:x1].copy()
                    keep = np.isin(lab[y0:y1, x0:x1], [c[5] for c in own + merged])
                    crop[..., 3] = np.where(keep, crop[..., 3], 0)
                    img = Image.fromarray(crop)
                    if img.getbbox():
                        img = img.crop(img.getbbox())
                    img.save(f"{out}/s{si}-{i:02d}.webp", "WEBP", quality=92, method=6)
            print(path, "->", i, "stickers (every cell)")
            continue
        cells = {}
        for c in comps:
            if c[4] <= 30:
                continue
            # Centre of mass of the box decides the cell.
            cx, cy = (c[0] + c[2]) / 2, (c[1] + c[3]) / 2
            key = (min(rows - 1, int(cy // ch)), min(cols - 1, int(cx // cw)))
            cells.setdefault(key, []).append(c)
        i = 0
        for r in range(rows):
            for col in range(cols):
                group = cells.get((r, col))
                if not group:
                    continue
                if max(c[4] for c in group) < 4000:
                    print(f"  skipping tiny cell {r},{col}")
                    continue
                i += 1
                x0 = max(0, min(c[0] for c in group) - 4)
                y0 = max(0, min(c[1] for c in group) - 4)
                x1 = min(W, max(c[2] for c in group) + 4)
                y1 = min(H, max(c[3] for c in group) + 4)
                # A shape that runs into the next cell (two stickers touching) is clipped to its own cell.
                x0, x1 = max(x0, int((col - 0.35) * cw)), min(x1, int((col + 1.35) * cw))
                y0, y1 = max(y0, int((r - 0.45) * ch)), min(y1, int((r + 1.45) * ch))
                crop = im[y0:y1, x0:x1].copy()
                keep = np.isin(lab[y0:y1, x0:x1], [c[5] for c in group])
                crop[..., 3] = np.where(keep, crop[..., 3], 0)
                img = Image.fromarray(crop)
                img = img.crop(img.getbbox())
                img.thumbnail((320, 320), Image.LANCZOS)
                img.save(f"{out}/s{si}-{i:02d}.webp", "WEBP", quality=88, method=6)
        print(path, "->", i, "stickers")


main()
