import re, pathlib
root = pathlib.Path('site/_app')
for f in sorted(root.glob('*.js')):
    t = f.read_text(encoding='utf-8')
    for m in re.finditer(r'enter\s*[:=]', t):
        s = t[max(0,m.start()-120):m.start()+220].replace('\n',' ')
        if 'released' in s or 'explore' in s.lower() or 'leave' in s:
            print('##', f.name)
            print(s)
            print('---')
