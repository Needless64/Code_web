import re, pathlib, collections
root = pathlib.Path('site')
files = [p for p in root.rglob('*') if p.is_file() and p.suffix in ('.js', '.html', '.css')]
found = collections.Counter()
pat = re.compile(r'`(/[^`\s${}]{2,})`|"(/[^"\s]{2,})"|\'(/[^\'\s]{2,})\'')
for p in files:
    t = p.read_text(encoding='utf-8', errors='ignore')
    for m in pat.finditer(t):
        s = m.group(1) or m.group(2) or m.group(3)
        if s.startswith('//'):
            continue
        if s.startswith(('/_app/', '/assets/', '/fonts/', '/campus-data/')):
            continue
        found[s] += 1
for s, c in sorted(found.items()):
    if re.search(r'\.(glb|gltf|bin|hdr|exr|ktx2|webp|png|jpe?g|svg|mp3|ogg|wav|mp4|webm|json|woff2?|js|css|draco|wasm)$', s) or s.startswith(('/models/', '/audio/', '/draco/', '/media/', '/video/')):
        print(c, s)
