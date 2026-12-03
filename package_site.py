from zipfile import ZipFile, ZIP_DEFLATED
from pathlib import Path
with ZipFile('Islam-Tharwat-Website.zip','w',ZIP_DEFLATED) as z:
 for name in ['index.html','styles.css','script.js','README.md','.nojekyll']:
  z.write(name)
 for p in Path('assets').iterdir():
  z.write(p)
print('Package ready')
