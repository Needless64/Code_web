import re, pathlib
root = pathlib.Path('site/_app')
t = (root/'Home-Dofycm8v.js').read_text(encoding='utf-8')
for needle in ['function oe', 'oe=', 'explore-btn', 'dataset.explore', 'enter(', 'enter:']:
    for m in re.finditer(re.escape(needle), t):
        print('---', needle)
        print(t[max(0,m.start()-250):m.start()+250].replace('\n',' '))
        break
# find where explore state is defined (store)
m = re.search(r'enter\s*:\s*\([^)]*\)\s*=>', t)
print('enter def:', t[m.start()-200:m.start()+300] if m else 'none')
