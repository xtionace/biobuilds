"""
Crop and rename drive images into lesson-appropriate files.
Uses Pillow to crop portrait images to better landscape aspect ratios.
"""
import os
from PIL import Image
from pillow_heif import register_heif_opener
register_heif_opener()

SRC = "public/images/drive-import"
OUT_B1 = "public/images/lessons/building/b-m1"
OUT_B2 = "public/images/lessons/building/b-m2"
OUT_B3 = "public/images/lessons/building/b-m3"
OUT_B4 = "public/images/lessons/building/b-m4"
OUT_B5 = "public/images/lessons/building/b-m5"

def crop_center_landscape(img, target_ratio=4/3):
    """Crop a portrait image to landscape by taking the center portion."""
    w, h = img.size
    new_h = int(w / target_ratio)
    if new_h > h:
        new_h = h
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        return img.crop((left, 0, left + new_w, h))
    top = (h - new_h) // 2
    return img.crop((0, top, w, top + new_h))

def crop_top_landscape(img, target_ratio=4/3):
    """Crop taking the top portion (for images where top is more interesting)."""
    w, h = img.size
    new_h = int(w / target_ratio)
    if new_h > h:
        new_h = h
    return img.crop((0, 0, w, new_h))

def crop_bottom_landscape(img, target_ratio=4/3):
    """Crop taking the bottom portion."""
    w, h = img.size
    new_h = int(w / target_ratio)
    if new_h > h:
        new_h = h
    return img.crop((0, h - new_h, w, h))

def save_webp(img, path, max_w=1600, quality=80):
    w, h = img.size
    if w > max_w:
        ratio = max_w / w
        img = img.resize((max_w, int(h * ratio)), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, "WEBP", quality=quality)
    kb = os.path.getsize(path) // 1024
    print(f"  -> {path}  ({img.size[0]}x{img.size[1]}, {kb}KB)")

def src(name):
    return os.path.join(SRC, name)

# ============================================================
# Module 1: Bamboo as a Building Material
# ============================================================
print("=== Module 1 ===")

# img_2543: Hand-drawn foundation connection diagram → moisture protection / foundation detail
img = Image.open(src("img_2543.webp"))
# Portrait — crop to center landscape
img_c = crop_center_landscape(img, 3/4)  # Keep portrait for this diagram — it's a tall diagram
save_webp(img_c, os.path.join(OUT_B1, "foundation-connection-diagram.webp"))

# img_2545: Bamboo cross-section 10mm wall thickness → culm anatomy supplement  
img = Image.open(src("img_2545.webp"))
save_webp(img, os.path.join(OUT_B1, "bamboo-wall-thickness.webp"))

# ============================================================
# Module 2: Bamboo Structural Systems
# ============================================================
print("\n=== Module 2 ===")

# img_2544: Large bamboo grid-shell pavilion → structural systems comparison  
img = Image.open(src("img_2544.webp"))
save_webp(img, os.path.join(OUT_B2, "bamboo-gridshell-pavilion.webp"))

# img_2546: Real bamboo bolted joint → joinery techniques
img = Image.open(src("img_2546.webp"))
save_webp(img, os.path.join(OUT_B2, "bamboo-bolted-joint-detail.webp"))

# img_2547: 3D render bamboo T-joint → connection types
img = Image.open(src("img_2547.webp"))
save_webp(img, os.path.join(OUT_B2, "bamboo-t-joint-render.webp"))

# img_2578: Real bamboo pavilion under construction → pavilion reference
img = Image.open(src("img_2578.webp"))
save_webp(img, os.path.join(OUT_B2, "bamboo-pavilion-construction.webp"))

# img_2564: Poor rope-lashed bamboo scaffold → what NOT to do
img = Image.open(src("img_2564.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B2, "bamboo-poor-lashing-example.webp"))

# ============================================================
# Module 3: Ricecrete / Wall Systems
# ============================================================
print("\n=== Module 3 ===")

# img_2551: Scale model bamboo in ricecrete → ricecrete with bamboo reinforcement
img = Image.open(src("img_2551.webp"))
save_webp(img, os.path.join(OUT_B3, "ricecrete-bamboo-model.webp"))

# ============================================================
# Module 5: Hybrid Systems & Connections
# ============================================================
print("\n=== Module 5 ===")

# Acrylic tube connection models — these are fantastic teaching aids
# img_2561: Anchor bolt through base plate
img = Image.open(src("img_2561.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-anchor-bolt-baseplate.webp"))

# img_2562: Base plate with bolt from different angle
img = Image.open(src("img_2562.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-baseplate-assembly.webp"))

# img_2563: Steel U-bolt clamp on tube
img = Image.open(src("img_2563.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-steel-clamp-connection.webp"))

# img_2565: Foundation anchor bolt side view
img = Image.open(src("img_2565.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-foundation-bolt-side.webp"))

# img_2566: Foundation anchor bolt front view  
img = Image.open(src("img_2566.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-foundation-bolt-front.webp"))

# img_2567: U-bolt on base plate
img = Image.open(src("img_2567.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-ubolt-base.webp"))

# img_2568: Mortar-filled bolted joint model (top view)
img = Image.open(src("img_2568.webp"))
img_c = crop_top_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-mortar-filled-joint-top.webp"))

# img_2569: Multiple tubes with bolt — frame connection
img = Image.open(src("img_2569.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-multi-tube-bolt.webp"))

# img_2570: Close-up bolted connection
img = Image.open(src("img_2570.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-bolted-connection-closeup.webp"))

# img_2571: Mortar-filled bolted joint model
img = Image.open(src("img_2571.webp"))
img_c = crop_top_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-mortar-joint-side.webp"))

# img_2572: Base plate connection model
img = Image.open(src("img_2572.webp"))
img_c = crop_top_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-baseplate-connection.webp"))

# img_2573: Close-up bolts through tubes
img = Image.open(src("img_2573.webp"))
img_c = crop_center_landscape(img)
save_webp(img_c, os.path.join(OUT_B5, "model-through-bolt-detail.webp"))

print("\nAll images processed!")
