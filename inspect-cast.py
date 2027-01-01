import re, pathlib
root = pathlib.Path('site/_app')
t = (root/'StageScene-BpUPYWQP.js').read_text(encoding='utf-8')
i = t.find('iy={')
# find matching closing brace for the iy object
depth = 0; j = t.find('{', i)
k = j
while k < len(t):
    if t[k] == '{': depth += 1
    elif t[k] == '}':
        depth -= 1
        if depth == 0: break
    k += 1
obj = t[j:k+1]
keys = [(m.group(1), m.start()) for m in re.finditer(r'([A-Za-z]+):\{aspect:', obj)]
print('CAST KEYS', [x[0] for x in keys])
for idx,(name,pos) in enumerate(keys):
    end = keys[idx+1][1] if idx+1 < len(keys) else len(obj)
    seg = obj[pos:end]
    layers = re.findall(r'name:`([^`]+)`', seg)
    print(name, layers)
