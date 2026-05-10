import os

files = ['index.html', 'items.html', 'cart.html', 'login.html']
for f in files:
    if os.path.exists(f):
        with open(f, 'r', encoding='utf-8') as file:
            c = file.read()
        
        c = c.replace('ShopSphere', 'Aura')
        c = c.replace('shopsphere', 'aura')
        c = c.replace('◍', '🔗')
        
        with open(f, 'w', encoding='utf-8') as file:
            file.write(c)

print('Replaced brands successfully')
