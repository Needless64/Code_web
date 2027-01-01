import pathlib, re
t = pathlib.Path('site/_app/Home-Dofycm8v.js').read_text(encoding='utf-8')
for m in re.finditer(r'[^A-Za-z0-9_]Z=', t):
    print('*', t[max(0,m.start()-160):m.start()+200].replace('\n',' '))
    print('---')
print('webgl checks:')
for m in re.finditer(r'webgl', t, re.I):
    print('*', t[max(0,m.start()-100):m.start()+140].replace('\n',' '))
