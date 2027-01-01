import re, pathlib
root = pathlib.Path('site/_app')
t = (root/'StageScene-BpUPYWQP.js').read_text(encoding='utf-8')

i = t.find('var _c=')
print('GROUND', t[i:i+700])
print('====')
i = t.find('by={')
if i < 0: i = t.find('var by=')
print('BY', t[i:i+300] if i>=0 else 'not found')
print('==== cast ids')
# find keys in by object: pattern `name:{kind:` 
print(re.findall(r'([a-z]+):\{kind:`', t))
print('==== fic names in ground?')
m = re.search(r'var vc=\[([^\]]*)\]', t)
print('VC', m.group(0)[:500] if m else 'no vc')

c = (root/'competitions-DmqAMD8B.js').read_text(encoding='utf-8')
for pat in [r'c\(`([^`]+)`', r'l\(`([^`]+)`', r't\(`([^`]+)`']:
    print(pat, sorted(set(re.findall(pat, c)))[:80])
print('--- competitions assignments')
for m in re.finditer(r'(\w)=c\(`', c):
    print(c[max(0,m.start()-40):m.start()+120])
    break
print(re.findall(r'\(`(nrityanjali|dance|music)[^`]*`', c)[:5])

ct = (root/'Contact-D9rBAMLZ.js').read_text(encoding='utf-8')
i = ct.find('-gold.webp')
print('CONTACT', ct[i-300:i+400])
