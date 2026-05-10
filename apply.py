import sys
import re

with open('items.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Extract the base64 the user pasted into addToCart for the first shoe
matches = re.finditer(r"addToCart\([^,]+,\s*'[^']+',\s*\d+,\s*'([^']+)'", text)
b64 = None
for m in matches:
    if 'data:image' in m.group(1):
        b64 = m.group(1)
        break

if b64:
    # Fix the name parameters from 'Shoes Premium Item 1' -> 'shoes'
    text = text.replace("'Shoes Premium Item 1'", "'shoes'")
    # Fix the h3 text
    text = text.replace('Shoe</h3>', 'shoes</h3>')
    # Use the extracted base64 for the background image
    text = text.replace('https://loremflickr.com/600/400/shoes?lock=0', b64)

    with open('items.html', 'w', encoding='utf-8') as f:
        f.write(text)
    print("Successfully mapped base64")
else:
    print("Could not find base64")
