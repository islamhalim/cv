from pypdf import PdfReader
from pathlib import Path
import shutil
p=Path(r'D:\Users\Islam\Desktop\CV\September 2025\Dr. Islam Tharwat_CV Oct_2025.pdf')
Path('assets').mkdir(exist_ok=True)
shutil.copyfile(p,'assets/Islam-Tharwat-CV.pdf')
d=PdfReader(p)
Path('cv-source.txt').write_text('\n'.join(page.extract_text() for page in d.pages),encoding='utf-8')
for i,img in enumerate(d.pages[0].images):
 print(img.name,len(img.data))
 Path('assets/'+img.name).write_bytes(img.data)
