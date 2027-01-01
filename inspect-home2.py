import pathlib, re
t = pathlib.Path('site/_app/Home-Dofycm8v.js').read_text(encoding='utf-8')
i = t.find('!W&&!Z&&H.jsx(se')
print('IDX', i, 'LEN', len(t))
print('---- before')
print(t[max(0,i-5000):i+100])
print('---- explore store usage in Home')
for m in re.finditer(r'dataset\.explore|useExplore|c\(e=>e\.mode|\bmode\b', t):
    s = t[max(0,m.start()-120):m.start()+160].replace('\n',' ')
    print('*', s)
