import re, pathlib
t = pathlib.Path('site/_app/Contact-D9rBAMLZ.js').read_text(encoding='utf-8')
# show the contact data array
i = t.find('heads:[')
print(t[i-300:i+400] if i>=0 else 'no heads')
print('--- cards')
print(sorted(set(re.findall(r'card:`([^`]+)`', t))))
print('--- n( calls')
print(re.findall(r'n\(`([^`]+)`,`([^`]+)`,`([^`]+)`[^)]*\)', t)[:40])
print('--- team ids')
print(re.findall(r'id:`([^`]+)`', t)[:40])
