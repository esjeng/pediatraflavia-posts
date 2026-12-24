"""Folha de contato: python3 stills2.py saida.jpg <id> t1 t2 ... (t aceita 'cN' = 70% da cena N)"""
import sys, base64, io, json
from playwright.sync_api import sync_playwright
from PIL import Image
ARGS=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def open_page(pw, vid, browser=None):
    b=browser or pw.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':1080,'height':1920})
    logs=[]; pg.on('console',lambda m: logs.append(m.text) if 'Driver' not in m.text and 'GL ' not in m.text else None); pg.on('pageerror',lambda e: logs.append('ERR '+str(e)))
    pg.goto('http://127.0.0.1:8765/v.html?v='+vid)
    pg.wait_for_function('window.ready===true||window.bootError',timeout=120000)
    err=pg.evaluate('window.bootError||null')
    if err: raise RuntimeError(err+' '+str(logs))
    return b,pg,logs
def sheet(path, ims, cols=6, w=270):
    h=w*16//9; rows=(len(ims)+cols-1)//cols
    s=Image.new('RGB',(cols*w+(cols-1)*6,rows*h+(rows-1)*6),'black')
    for i,im in enumerate(ims): s.paste(im.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6)))
    s.save(path,quality=88)
if __name__=='__main__':
    out=sys.argv[1]; vids=sys.argv[2].split(','); pts=sys.argv[3:]
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=ARGS); ims=[]
        for vid in vids:
            _,pg,logs=open_page(pw,vid,b)
            T=json.load(open(f'scene/videos/{vid}/tempo.json'))
            ts=[]
            if pts: ts=[float(p) for p in pts]
            else: ts=[s['t0']+(s['t1']-s['t0'])*0.82 for s in T['scenes']]
            for t in ts:
                d=pg.evaluate(f'renderAt({t})'); ims.append(Image.open(io.BytesIO(base64.b64decode(d))).convert('RGB'))
            miss=pg.evaluate('window.MISSING')
            if miss: print(vid,'faltando:',miss)
            for l in logs[:8]: print(vid,l)
            pg.close()
        sheet(out,ims,cols=min(6,len(ims)))
        b.close()
