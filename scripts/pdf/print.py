"""Печатает HTML из .pdf-html в public/pdf и сообщает о переполненных страницах."""
import pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[2]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for f in sorted((root / ".pdf-html").glob("*.html")):
        pg = b.new_page(); pg.goto(f.as_uri()); pg.evaluate("document.fonts.ready")
        over = pg.evaluate("""[...document.querySelectorAll('.page')].map((s,i)=>{const r=s.getBoundingClientRect();
          const f=s.querySelector('.tip,.foot'); const lim=f?f.getBoundingClientRect().top:r.bottom;
          let m=0; s.querySelectorAll('p,li,td,h1,h2,h3,span,b,.box').forEach(e=>{if(!e.closest('.foot,.tip,.brand,.for'))m=Math.max(m,e.getBoundingClientRect().bottom)});
          return m>lim-4?`p${i+1}: +${Math.round(m-lim)}px`:null}).filter(Boolean)""")
        pg.pdf(path=str(root / "public/pdf" / (f.stem + ".pdf")), prefer_css_page_size=True, print_background=True)
        print(f.stem, over or "ok"); pg.close()
    b.close()
