from pathlib import Path

p = Path('media/svgs/brands')
p_iter = p.iterdir()

brands = Path('brands.txt')

count = 0
with open(brands, 'w') as f:
    for i in p_iter:
        seed = i.stem + '\n'
        f.write(seed)
        count += 1

print(count)