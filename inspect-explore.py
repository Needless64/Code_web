import re, pathlib
root = pathlib.Path('site/_app')
for fn in ['Home-Dofycm8v.js', 'ExploreUI-Bv1Chs1d.js', 'ExploreMode-BboEY9v0.js']:
    t = (root/fn).read_text(encoding='utf-8')
    print('=====', fn)
    for m in re.finditer(r'[Ee]xplore', t):
        s = t[max(0,m.start()-70):m.start()+110].replace('\n',' ')
        print('  ', s)
