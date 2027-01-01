import re, pathlib
root = pathlib.Path('site/_app')

def show(fn, needle, before=200, after=900, n=1):
    t = (root/fn).read_text(encoding='utf-8')
    i = 0
    for _ in range(n):
        i = t.find(needle, i)
        if i < 0:
            print('NOT FOUND', needle); return
        print(f'--- {fn} :: {needle}')
        print(t[max(0,i-before):i+after])
        i += len(needle)

# contact data
t = (root/'about-DOyOmFSa.js').read_text(encoding='utf-8')
print('CARDS', sorted(set(re.findall(r'`([a-z0-9-]+)`\)', t))))
print('TEAM IDS', re.findall(r'id:`([^`]+)`', t))

# competitions data
t = (root/'competitions-DmqAMD8B.js').read_text(encoding='utf-8')
print('--- competitions head')
print(t[:2500])

# stage scene cast + ground
show('StageScene-BpUPYWQP.js', '/assets/cast/layers/${e}', 1800, 900)
show('StageScene-BpUPYWQP.js', '/assets/ground/${t}', 800, 400)
show('StageScene-BpUPYWQP.js', 'aerialist', 900, 900, 2)

# workshops data
t = (root/'workshops-D9BvCEQB.js').read_text(encoding='utf-8')
print('--- workshops img refs')
for m in re.finditer(r'image|img|webp', t):
    pass
print(re.findall(r'`[^`]*\.webp`', t)[:30])
print(t[:1200])
