import sys, base64, time
from playwright.sync_api import sync_playwright
ARGS=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def open_page(pw):
    b=pw.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':1080,'height':1920})
    logs=[]; pg.on('console',lambda m: logs.append(m.text) if 'Driver' not in m.text else None); pg.on('pageerror',lambda e: logs.append('ERR '+str(e)))
    pg.goto('http://127.0.0.1:8765/index.html')
    try: pg.wait_for_function('window.ready===true',timeout=90000)
    except Exception: print('\n'.join(logs)); raise
    return b,pg,logs
if __name__=='__main__':
    ts=[float(a) for a in sys.argv[2:]]
    with sync_playwright() as pw:
        b,pg,logs=open_page(pw)
        from PIL import Image
        import io
        ims=[]
        for t in ts:
            t0=time.time(); d=pg.evaluate(f'renderAt({t})'); ims.append(Image.open(io.BytesIO(base64.b64decode(d))).convert('RGB')); print('t=%.2f %.2fs'%(t,time.time()-t0))
        cols=min(len(ims),4); rows=(len(ims)+cols-1)//cols
        sheet=Image.new('RGB',(cols*540+(cols-1)*8,rows*960+(rows-1)*8),'black')
        for i,im in enumerate(ims): sheet.paste(im.resize((540,960),Image.LANCZOS),((i%cols)*548,(i//cols)*968))
        sheet.save(sys.argv[1],quality=90)
        for l in logs[:15]: print(l)
        b.close()
