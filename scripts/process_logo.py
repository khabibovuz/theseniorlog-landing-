import os
from PIL import Image

light_path = r"C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462019324_8294063c.png"
dark_path = r"C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462041406_02228f48.jpg"

img_light = Image.open(light_path).convert("RGBA")
print("Light image format:", img_light.format, img_light.size, img_light.mode)

# Let's find bounding box of non-white pixels
bbox = img_light.getbbox()
print("bbox in light:", bbox)

# Let's analyze pixel values
# Find minimum and maximum pixel values
gray = img_light.convert("L")
import numpy as np
# or pure PIL
# In light image: background is white (255), logo is black (0)
# Let's find exact bounding box of black pixels (< 128)
width, height = gray.size
min_x, min_y, max_x, max_y = width, height, 0, 0
for y in range(height):
    for x in range(width):
        p = gray.getpixel((x, y))
        if p < 200: # not white
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y

print(f"Exact logo bounding box: ({min_x}, {min_y}, {max_x}, {max_y}), size: {max_x - min_x} x {max_y - min_y}")
