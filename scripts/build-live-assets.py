#!/usr/bin/env python3
"""Builds exact 4-channel rig masks & feathered closed-eye blink patches
for dsh-abyssal-whale-theme Live2D-style WebGL2 wallpapers.

Run with Python 3 (requires Pillow + NumPy):
  python3 scripts/build-live-assets.py
Set AWT_SCRATCH_DIR to export optional diagnostic overlays and blink comparison images.
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
SCRATCH = os.environ.get("AWT_SCRATCH_DIR", "")
W, H = 1344, 756
RIG_W, RIG_H = 672, 378


def rgb_to_hsv_np(arr):
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    delta = cmax - cmin
    h = np.zeros_like(cmax)
    eps = 1e-6
    mr = (cmax == r) & (delta > eps)
    mg = (cmax == g) & (delta > eps)
    mb = (cmax == b) & (delta > eps)
    h[mr] = (60.0 * ((g[mr] - b[mr]) / delta[mr]) + 360.0) % 360.0
    h[mg] = 60.0 * ((b[mg] - r[mg]) / delta[mg]) + 120.0
    h[mb] = 60.0 * ((r[mb] - g[mb]) / delta[mb]) + 240.0
    s = np.where(cmax > eps, delta / np.maximum(cmax, eps), 0.0)
    return h, s, cmax


def poly_mask(size, pts, blur=0.0):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    if blur > 0:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(m, dtype=np.float32) / 255.0


def ellipse_mask(size, box, blur=0.0):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).ellipse(box, fill=255)
    if blur > 0:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(m, dtype=np.float32) / 255.0


def is_skin_pixel(rgb):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    return (r > 0.72) & (g > 0.56) & (b > 0.45) & ((r - b) > 0.06) & (r >= g)


def build_closed_eye_patch(img, eye_specs, out_path, compare_path=None):
    """Synthesize clean zero-ghosting anime closed-eye RGBA patch.
    Uses exact eye socket polygons (covering entire upper dark lash + iris + lower rim)
    and ONLY protects true mid-blue hair strands overlapping from the top (low saturation
    dark navy iris/lash pixels are always cleanly painted over with eyelid skin!).
    """
    arr = np.asarray(img, dtype=np.float32) / 255.0
    hh, ww = arr.shape[:2]

    xs0 = min(e["box"][0] for e in eye_specs) - 10
    ys0 = min(e["box"][1] for e in eye_specs) - 12
    xs1 = max(e["box"][2] for e in eye_specs) + 12
    ys1 = max(e["box"][3] for e in eye_specs) + 10
    bx0, by0, bx1, by1 = max(0, int(xs0)), max(0, int(ys0)), min(ww, int(xs1)), min(hh, int(ys1))

    S = 4
    crop = img.crop((bx0, by0, bx1, by1)).convert("RGB")
    cw, ch = crop.size
    crop_np = np.asarray(crop, dtype=np.float32) / 255.0
    out_np = crop_np.copy()
    alpha_np = np.zeros((ch, cw), dtype=np.float32)
    yy, xx = np.mgrid[0:ch, 0:cw]
    r_c, g_c, b_c = crop_np[..., 0], crop_np[..., 1], crop_np[..., 2]

    lash_hi = Image.new("RGBA", (cw * S, ch * S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lash_hi)

    for e in eye_specs:
        x0, y0, x1, y1 = e["box"]
        lx0, ly0, lx1, ly1 = x0 - bx0, y0 - by0, x1 - bx0, y1 - by0
        # Generous socket mask covering the full upper thick lash line and lower rim
        # Slightly smaller top/right margin keeps skin-tone fill strictly off adjacent side hair!
        socket_img = Image.new("L", (cw, ch), 0)
        ImageDraw.Draw(socket_img).ellipse(
            [lx0 - 2.4, ly0 - 3.2, lx1 + 2.0, ly1 + 2.4], fill=255
        )
        if "wing" in e:
            wx, wy = e["wing"]
            ImageDraw.Draw(socket_img).ellipse(
                [wx - bx0 - 2.6, wy - by0 - 2.4, wx - bx0 + 2.2, wy - by0 + 2.2], fill=255
            )
        socket_soft = np.asarray(socket_img.filter(ImageFilter.GaussianBlur(0.95)), dtype=np.float32) / 255.0
        # Only protect true side hair OUTSIDE the eye ellipse x-bounds (never blue iris inside [lx0, lx1]!)
        outside_eye_x = (xx > lx1 - 1.5) | (xx < lx0 + 0.5)
        outer_hair_protect = (outside_eye_x & ((b_c - r_c) > 0.14) & (b_c > 0.34)).astype(np.float32)
        socket_soft = socket_soft * (1.0 - outer_hair_protect * 0.96)

        # Sample forehead / cheek skin tone cleanly around this eye
        band_top = (xx >= lx0) & (xx <= lx1) & (yy >= max(0, int(ly0 - 9))) & (yy <= max(0, int(ly0 - 2)))
        band_bot = (xx >= lx0) & (xx <= lx1) & (yy >= min(ch - 1, int(ly1 + 2))) & (yy <= min(ch - 1, int(ly1 + 9)))
        skin_mask = is_skin_pixel(crop_np)
        top_samples = crop_np[band_top & skin_mask]
        bot_samples = crop_np[band_bot & skin_mask]
        top_col = np.median(top_samples, axis=0) if len(top_samples) >= 3 else np.array([0.97, 0.90, 0.87], dtype=np.float32)
        bot_col = np.median(bot_samples, axis=0) if len(bot_samples) >= 3 else np.array([0.97, 0.86, 0.83], dtype=np.float32)

        t_y = np.clip((yy - (ly0 - 3)) / max(1.0, (ly1 - ly0 + 6)), 0.0, 1.0)[..., None]
        lid_fill = top_col[None, None, :] * (1.0 - t_y) + bot_col[None, None, :] * t_y

        # Subtle eyelid shadow directly below closed lash
        ey_mid = (ly0 + ly1) * 0.5 + e.get("dip", 3.0)
        ex_mid = (lx0 + lx1) * 0.5
        half_w = max(1.0, (lx1 - lx0) * 0.5)
        u_x = (xx - ex_mid) / half_w
        tilt = e.get("tilt", 0.0)
        curve = e.get("curve", -2.1)
        arch_y = ey_mid - (1.0 - np.clip(u_x * u_x, 0.0, 1.25)) * curve + u_x * tilt
        lid_shadow = np.exp(-((yy - (arch_y + 1.9)) / 2.8) ** 2) * (np.abs(u_x) <= 1.05)
        lid_fill = np.clip(lid_fill * (1.0 - lid_shadow[..., None] * 0.07), 0.0, 1.0)

        # Protect ONLY light/mid-blue foreground hair bangs (never dark navy iris/lash pixels!)
        # True bangs have higher luminance (b > 0.52) and strong cool tint (b - r > 0.14)
        # AND sit on the inner side or very top fringe, never inside the dark center pupil!
        bang_keep = e.get("bang_keep")
        is_hair_bang = np.zeros((ch, cw), dtype=np.float32)
        if bang_keep:
            bm = poly_mask((cw, ch), [(px - bx0, py - by0) for px, py in bang_keep], blur=0.8)
            is_hair_bang = bm * ((b_c - r_c > 0.08) & (b_c > 0.44)).astype(np.float32)

        eff_mask = np.clip(socket_soft * (1.0 - is_hair_bang), 0.0, 1.0)
        out_np = out_np * (1.0 - eff_mask[..., None]) + lid_fill * eff_mask[..., None]
        alpha_np = np.maximum(alpha_np, eff_mask)

        # Draw crisp tapered closed anime eyelash curve
        steps = 56
        pts_top = []
        pts_bot = []
        thickness = e.get("thickness", 2.6)
        for i in range(steps + 1):
            u = i / steps
            nx = (u - 0.5) * 2.0
            px = lx0 + u * (lx1 - lx0)
            base_y = (ly0 + ly1) * 0.5 + e.get("dip", 3.0) - (1.0 - nx * nx) * curve + nx * tilt
            taper = np.sin(u * np.pi) ** 0.72
            w_half = thickness * (0.28 + 0.72 * taper) * 0.5
            pts_top.append((px * S, (base_y - w_half) * S))
            pts_bot.append((px * S, (base_y + w_half) * S))

        lash_color = (44, 34, 56, 252)
        ld.polygon(pts_top + list(reversed(pts_bot)), fill=lash_color)

        # Outer wing flick
        if e.get("outer", "right") == "right":
            wx0, wy0 = lx1 - 1.5, (ly0 + ly1) * 0.5 + e.get("dip", 3.0) + tilt
            ld.polygon([
                (wx0 * S, (wy0 - 1.0) * S),
                ((wx0 + 4.4) * S, (wy0 - 2.3) * S),
                ((wx0 + 1.0) * S, (wy0 + 0.8) * S),
            ], fill=lash_color)
        else:
            wx0, wy0 = lx0 + 1.5, (ly0 + ly1) * 0.5 + e.get("dip", 3.0) - tilt
            ld.polygon([
                (wx0 * S, (wy0 - 1.0) * S),
                ((wx0 - 4.0) * S, (wy0 - 2.0) * S),
                ((wx0 - 0.8) * S, (wy0 + 0.8) * S),
            ], fill=lash_color)

        # Soft double-eyelid fold line
        crease_pts = []
        for i in range(6, steps - 5):
            u = i / steps
            nx = (u - 0.5) * 2.0
            px = lx0 + u * (lx1 - lx0)
            cy = (ly0 + ly1) * 0.5 + e.get("dip", 3.0) - (1.0 - nx * nx) * (curve * 0.65) + nx * tilt - 5.0
            crease_pts.append((px * S, cy * S))
        if len(crease_pts) >= 2:
            ld.line(crease_pts, fill=(142, 108, 114, 108), width=max(1, int(0.75 * S)))

    # Mask lash overlay with any foreground bang keep polygon so bangs stay cleanly on top
    bang_global = np.zeros((ch, cw), dtype=np.float32)
    for e in eye_specs:
        bk = e.get("bang_keep")
        if bk:
            bm = poly_mask((cw, ch), [(px - bx0, py - by0) for px, py in bk], blur=0.8)
            bang_global = np.maximum(bang_global, bm * ((b_c - r_c > 0.08) & (b_c > 0.44)).astype(np.float32))

    lash_sm = np.asarray(lash_hi.resize((cw, ch), Image.LANCZOS), dtype=np.float32) / 255.0
    la = lash_sm[..., 3] * (1.0 - bang_global)
    out_np = out_np * (1.0 - la[..., None]) + lash_sm[..., :3] * la[..., None]
    alpha_np = np.clip(np.maximum(alpha_np, la), 0.0, 1.0)

    border = np.ones((ch, cw), dtype=np.float32)
    bpad = 3
    border[:bpad, :] *= np.linspace(0, 1, bpad)[:, None]
    border[-bpad:, :] *= np.linspace(1, 0, bpad)[:, None]
    border[:, :bpad] *= np.linspace(0, 1, bpad)[None, :]
    border[:, -bpad:] *= np.linspace(1, 0, bpad)[None, :]
    alpha_np *= border

    rgba = np.zeros((ch, cw, 4), dtype=np.uint8)
    rgba[..., :3] = np.clip(np.round(out_np * 255.0), 0, 255).astype(np.uint8)
    rgba[..., 3] = np.clip(np.round(alpha_np * 255.0), 0, 255).astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(out_path, optimize=True)

    if compare_path:
        orig_rgba = crop.convert("RGBA")
        closed_rgba = Image.alpha_composite(orig_rgba, Image.fromarray(rgba, "RGBA"))
        pad = 8
        comp = Image.new("RGB", (cw * 4 * 2 + pad, ch * 4), (20, 24, 34))
        comp.paste(orig_rgba.convert("RGB").resize((cw * 4, ch * 4), Image.NEAREST), (0, 0))
        comp.paste(closed_rgba.convert("RGB").resize((cw * 4, ch * 4), Image.NEAREST), (cw * 4 + pad, 0))
        comp.save(compare_path)

    return [bx0 / W, by0 / H, cw / W, ch / H]


def build_rig_mask(img, spec, out_path, overlay_path=None):
    """Exports an OPAQUE 2-row stacked RGB PNG (672 x 756, zero alpha channel so
    Chromium can never premultiply RGB by alpha):
      Top half (y = 0..377):    R=hair,  G=whale tail, B=torso breath
      Bottom half (y = 378..755): R=water/caustics, G=fin-ear tips, B=curtain/breeze
    """
    arr = np.asarray(img, dtype=np.float32) / 255.0
    h, s, v = rgb_to_hsv_np(arr)

    # Tighter hair HSV filter prevents dark blue cathedral windows from entering hair channel
    min_s = spec.get("hair_min_s", 0.34)
    min_v = spec.get("hair_min_v", 0.34)
    min_br = spec.get("hair_min_br", 0.16)
    blue_hair = (h >= 198) & (h <= 238) & (s >= min_s) & (v >= min_v) & ((arr[..., 2] - arr[..., 0]) > min_br)
    blue_tail = (h >= 195) & (h <= 248) & (s >= 0.24) & (v >= 0.12) & ((arr[..., 2] - arr[..., 0]) > 0.09)

    # Top R: Hair & ahoge flow
    hair_poly = np.zeros((H, W), dtype=np.float32)
    for p in spec["hair_polys"]:
        hair_poly = np.maximum(hair_poly, poly_mask((W, H), p, blur=3.5))
    face_keepout = ellipse_mask((W, H), spec["face_keepout"], blur=8)
    headband_keepout = ellipse_mask((W, H), spec["headband_keepout"], blur=5)
    sleeve_keepout = np.zeros((H, W), dtype=np.float32)
    for sp in spec.get("sleeve_keepouts", []):
        sleeve_keepout = np.maximum(sleeve_keepout, poly_mask((W, H), sp, blur=3.5))
    hair_excl = np.zeros((H, W), dtype=np.float32)
    for hp in spec.get("hair_excludes", []):
        hair_excl = np.maximum(hair_excl, poly_mask((W, H), hp, blur=3.0))

    r_hair = (
        hair_poly * blue_hair.astype(np.float32)
        * (1.0 - face_keepout)
        * (1.0 - headband_keepout)
        * (1.0 - sleeve_keepout)
        * (1.0 - hair_excl)
    )
    r_hair = np.asarray(
        Image.fromarray((np.clip(r_hair, 0, 1) * 255).astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(2.6)),
        dtype=np.float32,
    ) / 255.0
    r_hair *= (1.0 - ellipse_mask((W, H), spec["face_hard_zero"], blur=4))

    # Top G: Whale tail swimming sway (smooth anchor->tip ramp, strictly blue tail)
    tail_poly = poly_mask((W, H), spec["tail_poly"], blur=3)
    ax, ay = spec["tail_anchor"]
    tx, ty = spec["tail_tip"]
    yy, xx = np.mgrid[0:H, 0:W]
    vx, vy = tx - ax, ty - ay
    denom = max(1.0, vx * vx + vy * vy)
    t_proj = np.clip(((xx - ax) * vx + (yy - ay) * vy) / denom, 0.0, 1.0)
    ramp = t_proj ** 1.15
    g_tail = tail_poly * blue_tail.astype(np.float32) * ramp
    g_tail = np.asarray(
        Image.fromarray((np.clip(g_tail, 0, 1) * 255).astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(2.4)),
        dtype=np.float32,
    ) / 255.0

    # Top B: Gentle torso breathing (chest/waist only)
    b_breath = ellipse_mask((W, H), spec["breath_box"], blur=18) * 0.90
    b_breath *= (1.0 - ellipse_mask((W, H), spec["face_keepout"], blur=8))

    # Bottom R: Water caustics / ocean shimmer (exclude character + foreground stone railing)
    a_zone = np.zeros((H, W), dtype=np.float32)
    for wp in spec["water_polys"]:
        a_zone = np.maximum(a_zone, poly_mask((W, H), wp, blur=10))
    excl = poly_mask((W, H), spec["char_exclude_poly"], blur=8)
    for ep in spec.get("water_excludes", []):
        excl = np.maximum(excl, poly_mask((W, H), ep, blur=6))
    r_water = np.clip(a_zone * (1.0 - excl), 0.0, 1.0)

    # Bottom G: Independent whale-fin ear tip flutter
    g_ear = np.zeros((H, W), dtype=np.float32)
    for ep in spec["ear_polys"]:
        g_ear = np.maximum(g_ear, poly_mask((W, H), ep, blur=3.0))
    g_ear *= (1.0 - ellipse_mask((W, H), spec["face_hard_zero"], blur=4))

    # Bottom B: Subtle curtain/skirt ruffle breeze
    b_breeze = np.zeros((H, W), dtype=np.float32)
    for bp in spec.get("breeze_polys", []):
        b_breeze = np.maximum(b_breeze, poly_mask((W, H), bp, blur=10))

    top_rgb = np.stack([
        np.clip(r_hair * 255, 0, 255),
        np.clip(g_tail * 255, 0, 255),
        np.clip(b_breath * 255, 0, 255),
    ], axis=-1).astype(np.uint8)
    bot_rgb = np.stack([
        np.clip(r_water * 255, 0, 255),
        np.clip(g_ear * 255, 0, 255),
        np.clip(b_breeze * 255, 0, 255),
    ], axis=-1).astype(np.uint8)

    top_im = Image.fromarray(top_rgb, "RGB").resize((RIG_W, RIG_H), Image.BILINEAR)
    bot_im = Image.fromarray(bot_rgb, "RGB").resize((RIG_W, RIG_H), Image.BILINEAR)
    stacked = Image.new("RGB", (RIG_W, RIG_H * 2))
    stacked.paste(top_im, (0, 0))
    stacked.paste(bot_im, (0, RIG_H))
    stacked.save(out_path, optimize=True)

    if overlay_path:
        # Diagnostic overlay (red=hair, green=tail, yellow=ears, blue=breath, cyan=water, magenta=breeze)
        vis = img.copy().convert("RGBA")
        ov = np.zeros((H, W, 4), dtype=np.uint8)
        ov[..., 0] = np.clip(r_hair * 255 + g_ear * 240 + b_breeze * 220 + r_water * 20, 0, 255).astype(np.uint8)
        ov[..., 1] = np.clip(g_tail * 255 + g_ear * 220 + r_water * 180, 0, 255).astype(np.uint8)
        ov[..., 2] = np.clip(b_breath * 240 + b_breeze * 230 + r_water * 230, 0, 255).astype(np.uint8)
        ov[..., 3] = np.clip(
            np.maximum.reduce([r_hair, g_tail, g_ear, b_breath * 0.65, r_water * 0.52, b_breeze * 0.55]) * 155,
            0, 165,
        ).astype(np.uint8)
        Image.alpha_composite(vis, Image.fromarray(ov, "RGBA")).convert("RGB").save(overlay_path)


SPECS = {
    "starlit-abyss": {
        "eyes": [
            {
                "box": [942, 168, 964, 187],
                "dip": 3.0, "curve": -2.0, "tilt": -1.4, "thickness": 2.6, "outer": "left",
                # Only keep foreground bangs dipping from the top forehead over inner-right edge
                "bang_keep": [(955, 160), (968, 160), (968, 175), (955, 172)],
            },
            {
                "box": [991, 154, 1020, 176],
                "dip": 3.4, "curve": -2.2, "tilt": -1.2, "thickness": 2.8, "outer": "right", "wing": [1023, 159],
            },
        ],
        "face_keepout": [934, 128, 1028, 224],
        "face_hard_zero": [938, 146, 1024, 212],
        "headband_keepout": [928, 62, 1044, 120],
        "hair_min_s": 0.36,
        "hair_min_v": 0.36,
        "hair_min_br": 0.18,
        "hair_polys": [
            # Tighter left flowing hair locks
            [(896, 102), (945, 76), (955, 200), (935, 385), (855, 405), (842, 300), (868, 210)],
            # Tighter right flowing hair locks
            [(1035, 86), (1105, 130), (1152, 295), (1142, 435), (1048, 430), (1022, 215)],
            # Ahoge tip
            [(956, 48), (1002, 44), (1012, 86), (946, 86)],
        ],
        "sleeve_keepouts": [
            [(1035, 285), (1105, 295), (1120, 415), (1055, 415)],
        ],
        "hair_excludes": [
            # Cathedral arched glass mullions behind her left hair silhouette
            [(820, 140), (882, 140), (882, 245), (820, 245)],
        ],
        "breeze_polys": [
            # Lower skirt lace ruffle micro-breeze
            [(830, 560), (1035, 560), (1065, 635), (805, 615)],
        ],
        "tail_poly": [
            (1070, 468), (1112, 476), (1145, 535), (1162, 608), (1175, 650),
            (1228, 680), (1256, 748), (1205, 744), (1155, 712), (1106, 746),
            (1058, 740), (1088, 668), (1118, 628), (1096, 560), (1060, 500),
        ],
        "tail_anchor": (1080, 480),
        "tail_tip": (1185, 742),
        "ear_polys": [
            [(894, 178), (938, 165), (944, 200), (892, 218)],
            [(1038, 152), (1095, 170), (1102, 198), (1038, 196)],
        ],
        "breath_box": [912, 260, 1052, 408],
        "water_polys": [
            [(0, 460), (645, 460), (840, 756), (0, 756)],
            [(210, 165), (730, 165), (730, 410), (210, 410)],
            [(1150, 60), (1344, 60), (1344, 520), (1150, 520)],
        ],
        "char_exclude_poly": [
            (840, 60), (1160, 60), (1258, 756), (815, 756),
        ],
    },
    "azure-veranda": {
        "eyes": [
            {
                "box": [913, 173, 937, 193],
                "dip": 3.0, "curve": -2.1, "tilt": -1.3, "thickness": 2.6, "outer": "left",
                "bang_keep": [(928, 165), (940, 165), (940, 182), (928, 178)],
            },
            {
                "box": [964, 161, 995, 184],
                "dip": 3.4, "curve": -2.3, "tilt": -1.0, "thickness": 2.8, "outer": "right", "wing": [998, 167],
            },
        ],
        "face_keepout": [906, 128, 1002, 230],
        "face_hard_zero": [910, 148, 998, 218],
        "headband_keepout": [900, 58, 1020, 118],
        "hair_min_s": 0.34,
        "hair_min_v": 0.34,
        "hair_min_br": 0.16,
        "hair_polys": [
            # Tighter left flowing wavy hair (keeps sky clear!)
            [(845, 112), (918, 76), (928, 208), (906, 430), (812, 436), (796, 305), (828, 215)],
            # Tighter right flowing wavy hair
            [(1012, 86), (1098, 128), (1152, 318), (1128, 466), (1028, 462), (1002, 205)],
            # Ahoge & crown top
            [(895, 36), (985, 34), (998, 86), (890, 86)],
        ],
        "sleeve_keepouts": [
            [(1012, 295), (1085, 305), (1102, 430), (1035, 430)],
        ],
        "breeze_polys": [
            # Left billowing sheer lace curtain + far right curtain + skirt ruffle tips
            [(0, 355), (175, 520), (240, 750), (0, 750)],
            [(1235, 80), (1344, 80), (1344, 495), (1245, 495)],
            [(800, 600), (1055, 600), (1085, 675), (785, 665)],
        ],
        "tail_poly": [
            (1080, 482), (1145, 495), (1205, 535), (1222, 622), (1248, 650),
            (1306, 686), (1326, 750), (1276, 742), (1220, 704), (1182, 756),
            (1132, 756), (1152, 680), (1184, 636), (1140, 578), (1088, 520),
        ],
        "tail_anchor": (1092, 496),
        "tail_tip": (1228, 748),
        "ear_polys": [
            [(852, 184), (906, 174), (908, 212), (848, 224)],
            [(1018, 156), (1088, 178), (1098, 208), (1016, 204)],
        ],
        "breath_box": [886, 270, 1028, 422],
        "water_polys": [
            # Sparkling turquoise ocean band ONLY (strictly above the marble balustrade!)
            [(0, 486), (820, 486), (820, 515), (0, 628)],
        ],
        "char_exclude_poly": [
            (780, 50), (1175, 50), (1330, 756), (760, 756),
        ],
        "water_excludes": [
            # Left billowing lace curtain
            [(0, 380), (190, 540), (255, 756), (0, 756)],
        ],
    },
}


def main():
    if SCRATCH:
        os.makedirs(SCRATCH, exist_ok=True)
    meta = {}
    for tag, spec in SPECS.items():
        wp_path = os.path.join(ASSETS, f"wallpaper-{tag}.jpg")
        img = Image.open(wp_path).convert("RGB")
        compare_path = os.path.join(SCRATCH, f"blink-compare-{tag}.png") if SCRATCH else None
        overlay_path = os.path.join(SCRATCH, f"rig-overlay-{tag}.png") if SCRATCH else None
        blink_rect = build_closed_eye_patch(
            img,
            spec["eyes"],
            os.path.join(ASSETS, f"blink-{tag}.png"),
            compare_path,
        )
        build_rig_mask(
            img,
            spec,
            os.path.join(ASSETS, f"rig-{tag}.png"),
            overlay_path,
        )
        meta[tag] = {
            "blinkRect": [round(v, 5) for v in blink_rect],
        }
        print(f"Built live assets for {tag}: blinkRect={meta[tag]['blinkRect']}")

    if SCRATCH:
        with open(os.path.join(SCRATCH, "live-meta.json"), "w") as f:
            json.dump(meta, f, indent=2)


if __name__ == "__main__":
    main()
