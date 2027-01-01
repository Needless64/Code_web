import re, pathlib
root = pathlib.Path('site/_app')
t = (root/'Home-Dofycm8v.js').read_text(encoding='utf-8')
for m in re.finditer(r'\bse\b', t):
    s = t[max(0,m.start()-120):m.start()+120].replace('\n',' ')
    if 'jsx' in s or 'onWarm' in s:
        print('---'); print(s)
print('==== enter state usage')
for m in re.finditer(r'\.enter\b', t):
    print(t[max(0,m.start()-150):m.start()+200].replace('\n',' '))
    print('---')
