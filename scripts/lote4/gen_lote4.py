"""Lote 4 (15 a 31/12/2026): Reels com motion graphics e carrosséis mais chamativos.
Reaproveita o layout do gen_lote3 (HTML/Playwright).
Animação dos Reels:
- fundo com formas e partículas em movimento;
- capa com título em duas batidas e emoji balançando;
- cards entrando com mola, de lados alternados;
- número animado contando;
- transição em faixa diagonal rosa/aqua e barra de progresso no topo;
- whoosh e pop sincronizados na trilha.
O avatar só aparece no quadro final.
Uso: python3 gen_lote4.py [pasta ...]"""
import math, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
import gen_lote3 as G
import conteudo4 as C

B = G.B; OUT = B / 'out4'; OUT.mkdir(exist_ok=True); G.OUT = OUT
TMP = G.TMP; RH = 1920; FPS = 30; SR = 44100

G.CSS += '''
.card.num::after{content:attr(data-n);position:absolute;left:-20px;top:-20px;width:60px;height:60px;border-radius:50%;
 background:#EF8FB8;color:#fff;font-weight:700;font-size:32px;display:flex;align-items:center;justify-content:center;
 box-shadow:0 6px 14px rgba(239,143,184,.45)}
.card{border-left:12px solid #8EDCE6}
.bignum{font-size:300px;font-weight:800;color:#EF8FB8;line-height:1;letter-spacing:-.02em;text-shadow:0 14px 0 #FCE6EE}
.r .bignum{font-size:380px}
.numtx{font-size:46px;font-weight:600;line-height:1.25;max-width:900px;text-align:center}
.r .numtx{font-size:56px}.numtx b{color:#EF8FB8}
.pgc{position:absolute;right:56px;top:56px;background:#2D3142;color:#fff;font-weight:700;font-size:24px;border-radius:20px;padding:6px 16px}
.arr{position:absolute;right:56px;bottom:48px;background:#fff;color:#EF8FB8;font-weight:700;font-size:28px;border-radius:26px;padding:10px 24px;box-shadow:0 8px 20px rgba(45,49,66,.12)}
'''


def els_capa(p, H):
    e, l1, l2, tg = p['capa']
    sub = 'arraste e descubra &#128073;' if H == 1350 else 'assista até o fim &#128071;'
    return [f'<div class="c el">{G.em(e, 130)}</div>',
            f'<div class="c el"><div class="big fit">{l1}</div></div>',
            f'<div class="c el"><div class="big p fit" style="color:#EF8FB8">{l2}</div></div>',
            f'<div class="c el"><div class="tag nv fit" data-max="900" style="font-size:46px;transform:rotate(-2deg)">{tg}</div></div>',
            f'<div class="c el"><div class="sub">{sub}</div></div>']


def els_lista(t, cls, its, H):
    out = G.els_lista(t, cls, its, H)
    if len(its) > 1:
        out = [re.sub(r'class="el card" data-k="(\d+)"', lambda m: f'class="el card num" data-k="{m.group(1)}" data-n="{int(m.group(1))+1}"', s) for s in out]
    return out


def els_numero(t, cls, n, txt):
    return [f'<div class="el" style="left:80px"><div class="tag {cls}" style="font-size:52px">{t}</div></div>',
            f'<div class="c el"><div class="bignum" id="bn">{n}</div></div>',
            f'<div class="c el"><div class="numtx">{txt}</div></div>']


def tela_els(tela, H):
    if tela[0] == '#':
        _, t, cls, n, txt = tela; return els_numero(t, cls, n, txt)
    t, cls, its = tela; return els_lista(t, cls, its, H)


# ---------------- carrossel ----------------
def carrossel(pw, p):
    H = 1350
    sem = lambda: G.NOAV + G.fundo(H, avatar=False, circ=False)
    corpo = [''.join(els_capa(p, H))]
    if p.get('veredito'): corpo.append(''.join(G.els_veredito(p, H)))
    corpo += [''.join(tela_els(t, H)) for t in p['telas']]
    n = len(corpo) + 1
    secs = [sem() + c + f'<div class="pgc">{i+1}/{n}</div><div class="arr">arraste &#10140;</div>' for i, c in enumerate(corpo)]
    secs.append(G.fundo(H, topo=False) + ''.join(G.els_final(H)))
    dst = OUT / p['pasta']; dst.mkdir(exist_ok=True)
    pg = G.abrir(pw, G.pagina(secs, H), p['pasta'], H)
    files = []
    for i in range(len(secs)):
        png = TMP / '_s.png'; pg.locator(f'#s{i}').screenshot(path=str(png))
        f = dst / f"{p['prefixo']}-{i+1:02d}.jpg"; Image.open(png).convert('RGB').save(f, quality=92); files.append(f)
    pg.close()
    ims = [Image.open(f).convert('RGB') for f in files]
    ims[0].save(dst / 'slides.pdf', save_all=True, append_images=ims[1:], resolution=150)
    cols = 4; rows = math.ceil(len(ims) / cols)
    sh = Image.new('RGB', (cols * 310 + 10, rows * 385 + 10), '#cfcfcf')
    for k, im in enumerate(ims): sh.paste(im.resize((300, 375)), (10 + (k % cols) * 310, 10 + (k // cols) * 385))
    sh.save(dst / 'preview.jpg', quality=88)
    G.story(pw, files[0], dst / 'story.jpg', reels=False)
    (dst / 'legenda.txt').write_text(p['legenda'].strip() + '\n', encoding='utf-8')
    return [f.name for f in files]


# ---------------- Reels: camadas ----------------
BBOX_JS = '''([si,k])=>{const s=document.querySelector('#s'+si);const ch=[...s.children];
 ch.forEach((c,j)=>c.style.visibility=j==k?'visible':'hidden');
 const sr=s.getBoundingClientRect(); let r=ch[k].getBoundingClientRect();
 for(const d of ch[k].querySelectorAll('*')){const q=d.getBoundingClientRect();if(q.width&&q.height)
   r={left:Math.min(r.left,q.left),top:Math.min(r.top,q.top),right:Math.max(r.right,q.right),bottom:Math.max(r.bottom,q.bottom)}}
 return [r.left-sr.left,r.top-sr.top,r.right-sr.left,r.bottom-sr.top, s.offsetTop]}'''


def plano_cenas(p):
    cenas = [('capa', els_capa(p, RH), 5.0, [(0.1, 'wobble'), (0.35, 'pop'), (0.65, 'pop'), (1.05, 'pop'), (1.5, 'up')])]
    for tela in p['telas']:
        if tela[0] == '#':
            cenas.append(('num', tela_els(tela, RH), 6.5, [(0.15, 'pop'), (0.5, 'count'), (1.7, 'up')]))
            continue
        n = len(tela[2])
        if n == 1:
            cenas.append((tela[0], tela_els(tela, RH), 6.5, [(0.15, 'pop'), (0.7, 'pulse')]))
        else:
            cenas.append((tela[0], tela_els(tela, RH), 4.5 + n, [(0.15, 'pop')] + [(0.6 + 0.9 * k, 'left' if k % 2 == 0 else 'right') for k in range(n)]))
    cenas.append(('fim', G.els_final(RH), 4.5, [(0.1, 'pop'), (0.4, 'wobble'), (0.7, 'pop'), (1.0, 'pop'), (1.3, 'up')]))
    return cenas


def camadas(pw, p):
    cenas = plano_cenas(p)
    secs = [(G.NOAV if k < len(cenas) - 1 else '') + ''.join(e) for k, (_, e, _, _) in enumerate(cenas)]
    pg = G.abrir(pw, G.pagina(secs, RH, bg=False), p['pasta'] + '-ov4', RH)
    res = []
    for si, (nome, els, dur, anims) in enumerate(cenas):
        lay = []
        n_el = pg.evaluate(f"document.querySelector('#s{si}').children.length")
        for k in range(n_el):
            l, t, r, b, sy = pg.evaluate(BBOX_JS, [si, k])
            x0, y0 = max(0, int(l) - 50), max(0, int(t) - 50)
            x1, y1 = min(1080, int(r) + 50), min(RH, int(b) + 60)
            clip = dict(x=x0, y=sy + y0, width=x1 - x0, height=y1 - y0)
            d, a = anims[min(k, len(anims) - 1)]
            if a == 'count':
                alvo = int(pg.evaluate(f"document.querySelector('#s{si} #bn').textContent"))
                ims = []
                for v in range(alvo - 7 if alvo > 100 else 0, alvo + 1):
                    pg.evaluate(f"document.querySelector('#s{si} #bn').textContent='{v}'")
                    pg.screenshot(path=str(TMP / '_l.png'), omit_background=True, clip=clip, full_page=True)
                    ims.append(Image.open(TMP / '_l.png').convert('RGBA').copy())
                lay.append(dict(img=ims, x=x0, y=y0, d=d, a=a))
            else:
                pg.screenshot(path=str(TMP / '_l.png'), omit_background=True, clip=clip, full_page=True)
                lay.append(dict(img=Image.open(TMP / '_l.png').convert('RGBA').copy(), x=x0, y=y0, d=d, a=a))
        res.append((nome, dur, lay))
    pg.close()
    return res


# ---------------- fundo animado ----------------
_BG = {}


def fundo_base(pw):
    if not _BG:
        pg = G.abrir(pw, G.pagina([''], RH), 'grad', RH)
        pg.locator('#s0').screenshot(path=str(TMP / '_g.png')); pg.close()
        _BG['grad'] = np.array(Image.open(TMP / '_g.png').convert('RGB'))
        pg = G.abrir(pw, G.pagina([G.TOPO], RH, bg=False), 'topo', RH)
        bb = pg.evaluate("(()=>{const r=document.querySelector('.top').getBoundingClientRect();return [r.top,r.bottom]})()")
        clip = dict(x=0, y=max(0, int(bb[0]) - 10), width=1080, height=int(bb[1] - bb[0]) + 20)
        pg.screenshot(path=str(TMP / '_t.png'), omit_background=True, clip=clip); pg.close()
        _BG['topo'] = (Image.open(TMP / '_t.png').convert('RGBA'), clip['y'])
        rng = np.random.default_rng(7)
        _BG['part'] = [dict(x=rng.uniform(40, 1040), y=rng.uniform(0, 2100), v=rng.uniform(25, 70), s=rng.uniform(6, 13),
                            ph=rng.uniform(0, 6.28), c=[(247, 198, 218), (191, 235, 240)][i % 2], plus=i % 3 == 0) for i in range(18)]
    return _BG


def desenha_fundo(t):
    f = _BG['grad'].copy(); AA = cv2.LINE_AA
    for p in _BG['part']:
        y = int((p['y'] - p['v'] * t) % 2100) - 100; x = int(p['x'] + 25 * math.sin(0.8 * t + p['ph'])); s = int(p['s'])
        if p['plus']:
            cv2.line(f, (x - s, y), (x + s, y), p['c'], 5, AA); cv2.line(f, (x, y - s), (x, y + s), p['c'], 5, AA)
        else:
            cv2.circle(f, (x, y), s, p['c'], -1, AA)
    cv2.circle(f, (60 + int(20 * math.sin(.6 * t)), 40 + int(20 * math.cos(.5 * t))), 230 + int(12 * math.sin(1.1 * t)), (142, 220, 230), -1, AA)
    cv2.circle(f, (1010 + int(15 * math.sin(.5 * t)), 1870 + int(15 * math.cos(.7 * t))), 220 + int(12 * math.sin(.9 * t + 1)), (245, 165, 199), -1, AA)
    cv2.circle(f, (70, 1150 + int(40 * math.sin(.4 * t))), 90, (169, 227, 234), 6, AA)
    cv2.circle(f, (1015, 700 + int(40 * math.cos(.45 * t))), 60, (245, 165, 199), 6, AA)
    im = Image.fromarray(f).convert('RGBA')
    tp, ty = _BG['topo']; im.alpha_composite(tp, (0, ty))
    return im


# ---------------- easing e transformações ----------------
def back(x):
    x = max(0.0, min(1.0, x)); c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def out3(x):
    x = max(0.0, min(1.0, x)); return 1 - (1 - x) ** 3


def com_alpha(L, a):
    if a >= 0.999: return L
    L = L.copy(); L.putalpha(L.getchannel('A').point(lambda v: int(v * a))); return L


def compor(im, L, x, y, esc=1.0, ang=0.0, dx=0, dy=0, a=1.0):
    if a <= 0.01: return
    if abs(esc - 1) > 0.004 or abs(ang) > 0.05:
        w, h = L.size
        if abs(esc - 1) > 0.004:
            L = L.resize((max(1, int(w * esc)), max(1, int(h * esc))), Image.BILINEAR)
        if abs(ang) > 0.05:
            L = L.rotate(ang, resample=Image.BILINEAR, expand=True)
        x += (w - L.size[0]) // 2; y += (h - L.size[1]) // 2
    im.alpha_composite(com_alpha(L, a), (int(x + dx), int(y + dy)))


def anima(im, el, t):
    u = (t - el['d']) / 0.5
    if u <= 0: return
    a = el['a']; L = el['img']
    if a == 'count':
        k = int(round((len(L) - 1) * out3((t - el['d']) / 1.2)))
        esc = 1 + 0.03 * math.sin(2 * math.pi * t / 1.2) if t - el['d'] > 1.2 else 1.0
        compor(im, L[k], el['x'], el['y'], esc=esc, a=min(1, u * 3)); return
    if a in ('pop', 'wobble', 'pulse'):
        esc = 0.4 + 0.6 * back(u); al = min(1, u * 2.5); ang = 0; dy = 0
        if a == 'wobble': ang = 7 * math.sin(2 * math.pi * t / 1.6) * min(1, u); dy = 10 * math.sin(2 * math.pi * t / 2.2)
        if a == 'pulse' and u >= 1: esc = 1 + 0.025 * math.sin(2 * math.pi * (t - el['d']) / 1.2)
        compor(im, L, el['x'], el['y'], esc=esc, ang=ang, dy=dy, a=al)
    elif a in ('left', 'right'):
        s = -1 if a == 'left' else 1
        compor(im, L, el['x'], el['y'], dx=s * (1 - back(u)) * 700, a=min(1, u * 2.5))
    else:  # up
        compor(im, L, el['x'], el['y'], dy=(1 - out3(u)) * 60, a=min(1, u))


def faixa(im, t, tb):
    """Transição diagonal centrada em tb (0,7 s)."""
    p = (t - (tb - 0.35)) / 0.7
    if not 0 <= p <= 1: return
    p = 4 * p ** 3 if p < .5 else 1 - (-2 * p + 2) ** 3 / 2
    L = -2700 + p * 3780; W = 2000; sk = 700
    dr = ImageDraw.Draw(im)
    dr.polygon([(L - 180, 0), (L, 0), (L + sk, RH), (L + sk - 180, RH)], fill=(142, 220, 230, 255))
    dr.polygon([(L, 0), (L + W, 0), (L + W + sk, RH), (L + sk, RH)], fill=(245, 165, 199, 255))
    dr.polygon([(L + W, 0), (L + W + 120, 0), (L + W + 120 + sk, RH), (L + W + sk, RH)], fill=(45, 49, 66, 255))


# ---------------- áudio ----------------
def trilha_mix(total, whooshes, pops, saida):
    wav = TMP / '_m.raw'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-stream_loop', '-1', '-i', str(B / 'marca/trilha.wav'), '-t', f'{total:.2f}',
                    '-ac', '1', '-ar', str(SR), '-f', 's16le', str(wav)], check=True)
    m = np.frombuffer(wav.read_bytes(), dtype=np.int16).astype(np.float32) / 32768 * 0.45
    n = int(total * SR); m = np.pad(m, (0, max(0, n - len(m))))[:n]
    rng = np.random.default_rng(3)
    for tb in whooshes:
        d = int(0.55 * SR); x = rng.standard_normal(d).astype(np.float32)
        x = np.convolve(x, np.ones(18) / 18, 'same')
        env = np.sin(np.linspace(0, np.pi, d)) ** 2
        s = int(max(0, tb - 0.3) * SR); e = min(n, s + d); m[s:e] += (x * env * 0.5)[:e - s]
    for tp in pops:
        d = int(0.07 * SR); tt = np.arange(d) / SR
        x = np.sin(2 * np.pi * (500 + 4000 * tt) * tt) * np.exp(-tt * 45)
        s = int(tp * SR); e = min(n, s + d); m[s:e] += (x * 0.22)[:e - s]
    fade = int(1.5 * SR); m[-fade:] *= np.linspace(1, 0, fade); m[:int(.3 * SR)] *= np.linspace(0, 1, int(.3 * SR))
    m = np.clip(m, -1, 1)
    with wave.open(str(saida), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype(np.int16).tobytes())


# ---------------- Reels ----------------
def reels(pw, p, base):
    dst = OUT / p['pasta']; dst.mkdir(exist_ok=True)
    fundo_base(pw)
    cenas = camadas(pw, p)
    ini = [0.0]
    for _, d, _ in cenas: ini.append(ini[-1] + d)
    total = ini[-1]; nf = int(round(total * FPS))
    whoosh = ini[1:-1]
    pops = []
    for k, (_, _, lay) in enumerate(cenas):
        for el in lay:
            el['d'] += 0.25 if k else 0
            if el['a'] != 'up': pops.append(ini[k] + el['d'] + 0.05)
    trilha_mix(total, whoosh, pops, TMP / '_a.wav')
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'1080x{RH}', '-r', str(FPS), '-i', '-',
           '-i', str(TMP / '_a.wav'), '-map', '0:v', '-map', '1:a', '-shortest',
           '-c:v', 'libx264', '-preset', 'veryfast', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '20',
           '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', str(dst / 'reels.mp4')]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    capa = None; previas = []
    alvo_prev = [ini[k + 1] - 0.5 for k in range(len(cenas))]
    for i in range(nf):
        t = i / FPS
        k = max(j for j in range(len(cenas)) if ini[j] <= t + 1e-9)
        tl = t - ini[k]
        if k == len(cenas) - 1:
            im = Image.fromarray(np.asarray(base[int(tl * FPS) % len(base)])).convert('RGBA')
        else:
            im = desenha_fundo(t)
        for el in cenas[k][2]: anima(im, el, tl)
        for tb in whoosh: faixa(im, t, tb)
        dr = ImageDraw.Draw(im)
        dr.rectangle([0, 0, int(1080 * t / total), 9], fill=(239, 143, 184, 255))
        rgb = im.convert('RGB')
        if k == 0 and capa is None and tl >= 3.8: capa = rgb.copy()
        if any(abs(t - a) < 0.5 / FPS for a in alvo_prev): previas.append(rgb.resize((270, 480)))
        pr.stdin.write(rgb.tobytes())
    pr.stdin.close(); pr.wait()
    capa.save(dst / 'capa.jpg', quality=92)
    G.story(pw, dst / 'capa.jpg', dst / 'story.jpg', reels=True)
    (dst / 'legenda.txt').write_text(p['legenda'].strip() + '\n', encoding='utf-8')
    sh = Image.new('RGB', (len(previas) * 280 + 10, 500), '#cfcfcf')
    for j, im in enumerate(previas): sh.paste(im, (10 + j * 280, 10))
    sh.save(dst / 'preview.jpg', quality=88)
    return total


if __name__ == '__main__':
    G.els_capa = els_capa
    sel = sys.argv[1:]
    with sync_playwright() as pw:
        br = pw.chromium.launch(); base = None
        for p in C.POSTS:
            if sel and p['pasta'] not in sel: continue
            if p['tipo'] == 'carrossel':
                print(p['pasta'], len(carrossel(br, p)), flush=True)
            else:
                if base is None: base = G.base_avatar(br)
                print(p['pasta'], f'{reels(br, p, base):.1f}s', flush=True)
        br.close()
