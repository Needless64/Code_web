import re, pathlib
root = pathlib.Path('site/_app')
for f in sorted(root.glob('*.js')):
    t = f.read_text(encoding='utf-8')
    hits = set(re.findall(r'`/assets/[^`]*`', t))
    hits |= set(re.findall(r'`/assets/[^`]*`', t))
    if hits:
        print('##', f.name)
        for h in sorted(hits):
            print('  ', h)
    # string concatenations like '/assets/...' + var
    for m in re.finditer(r'/assets/[A-Za-z0-9_./-]*', t):
        s = t[max(0,m.start()-30):m.end()+50].replace('\n',' ')
        if '${' in s or '+' in s:
            pass
