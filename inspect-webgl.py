import pathlib, re
t = pathlib.Path('site/_app/homeLoad-CF8Q77we.js').read_text(encoding='utf-8')
i = t.find('webgl')
print(t[max(0,i-200):i+1400])
print('==== lineSlow in store')
s = pathlib.Path('site/_app/store-BJYlc116.js').read_text(encoding='utf-8')
for m in re.finditer(r'lineSlow', s):
    print(s[max(0,m.start()-300):m.start()+300])
    print('---')
