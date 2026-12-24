import sys, base64, json
from playwright.sync_api import sync_playwright
from stills2 import open_page
vid, t, out = sys.argv[1], sys.argv[2], sys.argv[3]
with sync_playwright() as pw:
    b,pg,logs=open_page(pw,vid)
    T=json.load(open(f'scene/videos/{vid}/tempo.json'))
    if t.startswith('c'):
        i,f=t[1:].split(':') if ':' in t else (t[1:],'0.82'); s=T['scenes'][int(i)]; t=s['t0']+(s['t1']-s['t0'])*float(f)
    open(out,'wb').write(base64.b64decode(pg.evaluate(f'renderAt({float(t)})')))
    print(pg.evaluate('window.MISSING'), logs[:5]); b.close()
