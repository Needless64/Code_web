import re, pathlib
root = pathlib.Path('site/_app')
t = (root/'StageScene-BpUPYWQP.js').read_text(encoding='utf-8')
# find all 'kind:`' occurrences with surrounding key names
for m in re.finditer(r'([A-Za-z0-9_]+):\{kind:`([^`]+)`', t):
    print('KIND', m.group(1), m.group(2))
print('==== layers arrays')
for m in re.finditer(r'layers:\[([^\]]*)\]', t):
    names = re.findall(r'name:`([^`]+)`', m.group(1))
    print(names)
print('==== iy=')
i = t.find('iy=')
print(t[i:i+200] if i>=0 else 'no iy')
# cast ids list referenced in code: search 'ringmaster' occurrences
print('ringmaster count', t.count('ringmaster'), 'joker', t.count('joker'), 'clown', t.count('clown'), 'jester', t.count('jester'), 'magician', t.count('magician'))
for m in re.finditer(r'ringmaster', t):
    print(t[max(0,m.start()-80):m.start()+120].replace('\n',' '))
    break
