from pathlib import Path
import shutil, sys
target=Path(sys.argv[1])
existing={p.stem.casefold().replace(' ','-') for p in target.iterdir()}
sources=sorted(Path('pages').glob('*.md'))
assert len(sources)==15
for page in sources:
    if page.stem.casefold() in existing:
        print('Preserved', page.name)
        continue
    with (target/page.name).open('xb') as dest:
        dest.write(page.read_bytes())
    print('Added', page.name)
