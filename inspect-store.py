import pathlib
t = pathlib.Path('site/_app/countdown-B9JFvVKb.js').read_text(encoding='utf-8')
i = t.find('enter:()=>')
print(i)
print(t[max(0,i-2000):i+1200])
