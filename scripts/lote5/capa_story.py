"""Gera só capa.jpg e story.jpg de um id. Uso: python3 capa_story.py <id>"""
import sys, base64
from playwright.sync_api import sync_playwright
from stills2 import open_page, ARGS
with sync_playwright() as pw:
    b = pw.chromium.launch(args=ARGS)
    _, pg, _ = open_page(pw, sys.argv[1], b)
    for fn, js in (('capa', 'renderCover()'), ('story', 'renderStory()')):
        open(f'out/{sys.argv[1]}/{fn}.jpg', 'wb').write(base64.b64decode(pg.evaluate(js)))
    b.close()
