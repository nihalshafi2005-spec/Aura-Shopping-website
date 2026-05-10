import os

with open('index.html', 'r', encoding='utf-8') as f:
    idx = f.read()

header_parts = idx.split('<main id="top">')
if len(header_parts) > 1:
    header = header_parts[0] + '<main id="top">\\n'
else:
    header = idx

footer_parts = idx.split('<!-- SECTION: Footer -->')
if len(footer_parts) > 1:
    footer = '\\n      </main>\\n\\n<!-- SECTION: Footer -->' + footer_parts[1]
else:
    footer = '</main>'

def make_categories():
    categories = [
        {"name": "Shoes", "key": "shoes", "query": "shoes"},
        {"name": "Heels", "key": "heels", "query": "highheels"},
        {"name": "Makeup", "key": "makeup", "query": "makeup"},
        {"name": "Dresses", "key": "dresses", "query": "dress"},
        {"name": "Accessories", "key": "accessories", "query": "fashion,accessories"},
        {"name": "Scarves", "key": "scarves", "query": "scarf,fashion"},
    ]
    html = '<section class="collections" aria-labelledby="items-title"><div class="container"><header class="section-header"><div>'
    html += '<p class="eyebrow">Explore Our Extensive Catalog</p><h1 id="items-title" style="font-size: var(--font-size-2xl);">All Products</h1></div>'
    html += '<div style="display:flex; flex-direction: column; gap:16px;">'
    
    # Search bar
    html += '<div style="display:flex; gap:10px; align-items:center;"><input type="text" id="search-bar" placeholder="Search pieces..." style="flex:1; padding:12px 16px; border-radius:999px; border:1px solid var(--color-border-subtle); background: var(--color-bg-primary); color: var(--color-text-primary);" /></div>'
    
    # Category filter chips
    html += '<div style="display:flex; gap:10px; align-items:center; overflow-x: auto; padding-bottom: 8px;">'
    html += '<button class="chip chip-filter" type="button" style="background: var(--color-text-primary); color: var(--color-bg-primary);">All Categories</button>'
    for cat in categories:
        html += f'<button class="chip chip-filter" type="button" style="white-space: nowrap;">{cat["name"]}</button>'
    html += '</div></div></header>'

    for i_cat, cat in enumerate(categories):
        html += f'<div style="margin-top: 40px; margin-bottom: 20px;"><h2 style="font-size: var(--font-size-lg);">{cat["name"]}</h2><div style="height:1px; background: var(--color-border-subtle); margin-top:8px;"></div></div>'
        html += '<div class="product-row" role="list" style="margin-bottom: 40px;">'
        for i in range(5):
            img = f'https://loremflickr.com/600/400/{cat["query"]}?lock={i_cat * 10 + i}'
            id = f'{cat["key"]}-{i}'
            name = f'{cat["name"]} Premium Item {i+1}'
            price = 50 + (i * 15)
            html += f"""
        <article class="product-card" role="listitem">
          <div class="product-media" style="background-image: url('{img}'); border-radius: var(--radius-sm); aspect-ratio: 4 / 3; background-size: cover; background-position: center;"></div>
          <div class="product-meta" style="margin-top:12px; display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <h3 class="product-name" style="font-size: var(--font-size-sm); margin:0;">{name}</h3>
            </div>
            <p class="product-price" style="font-weight: 600; font-size: var(--font-size-sm); margin:0; color:#8c5a4b;">${price}</p>
          </div>
          <div class="product-footer" style="margin-top:12px; display:flex; justify-content:space-between; align-items:flex-end; gap:12px;">
            <div style="display:flex; gap:8px; align-items:center; width: 100%;">
              <input type="number" value="1" min="1" aria-label="Quantity" style="width: 50px; padding: 6px; border-radius: var(--radius-xs); border: 1px solid var(--color-border-subtle); background: var(--color-bg-primary); color: var(--color-text-primary);">
              <button class="btn btn-small btn-primary" onclick="addToCart('{id}', '{name}', {price}, '{img}', this)">Add to Cart</button>
              <button class="icon-button" aria-label="Favorite" style="width:34px;height:34px;" onclick="toggleFavorite(this)"><span class="icon-heart"></span></button>
            </div>
          </div>
        </article>
            """
        html += '</div>'
    html += '</div></section>'
    return html

items_html = header + make_categories() + footer
with open('items.html', 'w', encoding='utf-8') as f:
    f.write(items_html)

print("success items html with dynamic search URLs and tags!")
