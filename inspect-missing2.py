import pathlib, re
root = pathlib.Path('site/_app')
for f in root.glob('*.js'):
    t = f.read_text(encoding='utf-8', errors='ignore')
    for needle in ['px.png', 'circus_arena', '/draco/', '/models/midway', '/hdri/']:
        i = t.find(needle)
        if i >= 0:
            print('##', f.name, needle)
            print(t[max(0,i-260):i+260].replace('\n',' '))
            print('---')
            break
