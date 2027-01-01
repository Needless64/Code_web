import pathlib, re
t = pathlib.Path('site/_app/Home-Dofycm8v.js').read_text(encoding='utf-8')
i = t.find('lineSlow')
print(t[max(0,i-2600):i+1200])
