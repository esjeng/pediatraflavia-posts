"""Narração em lote (voz Opção 1: Supertonic 3, sid 2). Uso: python3 narrate_batch.py <id> [<id>...]
Lê scene/videos/<id>/spec.json e grava scene/videos/<id>/tempo.json + out/<id>/narracao.wav."""
import sys, os, json, re, hashlib
import numpy as np, soundfile as sf
import scipy.signal as sig
from scipy.fft import dct
from kokoro_onnx import Kokoro
from st import engine, say

SID, SPEED, SR = 2, 1.12, 44100
SUBS = {'xixi': 'chi chi', 'SAMU': 'Samu', 'SUS': 'sus', '192': 'um, nove, dois', '193': 'um, nove, três', '10%': 'dez por cento'}
PUNCT = set(',.!?;:')
CACHE = 'out/voz_cache'; os.makedirs(CACHE, exist_ok=True)

K = Kokoro('/home/claude/models/kokoro-timed.onnx', '/home/claude/models/voices-v1.0.bin')
tts = None

def spoken_of(txt):
    """troca tokens pela forma falada; devolve texto falado e o número de palavras faladas por palavra exibida"""
    out, counts = [], []
    for w in txt.split():
        m = re.match(r'^(.*?)([,.!?;:]*)$', w); core, pt = m.group(1), m.group(2)
        rep = SUBS.get(core, core) + pt
        out.append(rep); counts.append(len(rep.split()))
    return ' '.join(out), counts

def words_timed(text, tim):
    words = text.split()
    groups = []; cur = None
    for p in tim:
        if p.phoneme == ' ' or p.phoneme in PUNCT:
            if cur: groups.append(cur); cur = None
        else:
            if cur: cur[1] = p.end
            else: cur = [p.start, p.end]
    if cur: groups.append(cur)
    if len(groups) == len(words): return [(w, a, b) for w, (a, b) in zip(words, groups)], True
    a0, b0 = groups[0][0], groups[-1][1]; L = [len(w) + 1 for w in words]; acc = np.cumsum([0] + L) / sum(L)
    return [(w, a0 + (b0 - a0) * acc[i], a0 + (b0 - a0) * acc[i + 1]) for i, w in enumerate(words)], False

def mfcc(x, sr):
    x = sig.resample_poly(x, 16000, sr) if sr != 16000 else x
    x = np.append(x[0], x[1:] - 0.97 * x[:-1]); n, h = 400, 160
    x = np.pad(x, (n // 2, n // 2))
    fr = np.lib.stride_tricks.sliding_window_view(x, n)[::h] * np.hamming(n)
    P = np.abs(np.fft.rfft(fr, 512)) ** 2
    mel = lambda f: 2595 * np.log10(1 + f / 700); inv = lambda m: 700 * (10 ** (m / 2595) - 1)
    pts = inv(np.linspace(mel(60), mel(7600), 42)); f = np.fft.rfftfreq(512, 1 / 16000)
    B = np.stack([np.clip(np.minimum((f - a) / (b - a), (c - f) / (c - b)), 0, None) for a, b, c in zip(pts, pts[1:], pts[2:])])
    E = np.log(P @ B.T + 1e-8); C = dct(E, norm='ortho')[:, 1:13]
    C = (C - C.mean(0)) / (C.std(0) + 1e-8)
    e = np.log(P.sum(1) + 1e-8); e = (e - e.max()) / 4
    return np.hstack([C, np.clip(e, -4, 0)[:, None] * 2])

def dtw_map(A, B):
    D = np.sqrt(((A[:, None, :] - B[None, :, :]) ** 2).sum(2)); n, m = D.shape
    Gl = [[float('inf')] * (m + 1) for _ in range(n + 1)]; Gl[0][0] = 0.0; Dl = D.tolist()
    for i in range(1, n + 1):
        row, prev, d = Gl[i], Gl[i - 1], Dl[i - 1]
        left = row[0]
        for j in range(1, m + 1):
            a, b = prev[j - 1], prev[j]
            if b < a: a = b
            if left < a: a = left
            left = d[j - 1] + a; row[j] = left
    i, j = n, m; pairs = {}
    while i > 0 and j > 0:
        pairs.setdefault(i - 1, []).append(j - 1)
        a, b, c = Gl[i - 1][j - 1], Gl[i - 1][j], Gl[i][j - 1]
        if a <= b and a <= c: i, j = i - 1, j - 1
        elif b <= c: i -= 1
        else: j -= 1
    return {k: (min(v), max(v)) for k, v in pairs.items()}

def trim(x, sr):
    n = int(.01 * sr); e = np.array([np.abs(x[i:i + n]).max() for i in range(0, len(x), n)]); k = np.where(e > 0.012)[0]
    return x[max(0, (k[0] - 3)) * n:min(len(x), (k[-1] + 8) * n)]

def sentence(txt):
    """áudio + tempos (relativos) de uma frase, com cache"""
    global tts
    spoken, counts = spoken_of(txt)
    key = hashlib.sha1(f'{SID}|{SPEED}|{txt}|{spoken}'.encode()).hexdigest()[:16]
    wav, js = f'{CACHE}/{key}.wav', f'{CACHE}/{key}.json'
    if os.path.exists(js):
        a, _ = sf.read(wav, dtype='float32'); return a, json.load(open(js))
    if tts is None: tts = engine()
    a, sr = say(tts, spoken, SID, SPEED); assert sr == SR; a = trim(a, sr).astype(np.float32)
    ref, rsr, tim = K.create_timed(spoken, voice=K.get_voice_style('pf_dora'), speed=1.0, lang='pt-br')
    w, exact = words_timed(spoken, tim)
    mp = dtw_map(mfcc(ref, rsr), mfcc(a, sr)); nref = len(mp)
    at = lambda s, side: mp[min(nref - 1, max(0, int(round(s * 100))))][side] / 100
    words = []; last = 0
    for x, s, e in w:
        s2 = max(last, at(s, 0)); e2 = max(s2 + 0.08, at(e, 1)); words.append([x, s2, e2]); last = e2
    shown = []; k = 0
    for word, c in zip(txt.split(), counts):
        shown.append([word, round(words[k][1], 3), round(words[k + c - 1][2], 3)]); k += c
    info = dict(words=shown, exact=exact)
    sf.write(wav, a, SR); json.dump(info, open(js, 'w'), ensure_ascii=False)
    return a, info

def build(vid):
    spec = json.load(open(f'scene/videos/{vid}/spec.json'))
    t = 0.35; audio = [np.zeros(int(.35 * SR), np.float32)]; sent = []; prev = None
    for i, cena in enumerate(spec['cenas']):
        falas = cena.get('fala') or (['Curta, compartilhe e siga o meu perfil para mais dicas!'] if cena.get('tipo') == 'final' else [])
        for txt in falas:
            gap = 0 if prev is None else (0.55 if i != prev else 0.18)
            if gap: audio.append(np.zeros(int(gap * SR), np.float32)); t += int(gap * SR) / SR
            a, info = sentence(txt)
            sent.append(dict(sc=i, t0=t, t1=t + len(a) / SR, exact=info['exact'], words=[[w, round(t + s, 3), round(t + e, 3)] for w, s, e in info['words']]))
            audio.append(a); t += len(a) / SR; prev = i
    audio.append(np.zeros(int(2.4 * SR), np.float32)); t += 2.4
    y = np.concatenate(audio); os.makedirs(f'out/{vid}', exist_ok=True); sf.write(f'out/{vid}/narracao.wav', y, SR)
    scenes = []
    for s in sent:
        if not scenes or scenes[-1]['id'] != s['sc']: scenes.append(dict(id=s['sc'], t0=s['t0'], t1=s['t1']))
        else: scenes[-1]['t1'] = s['t1']
    assert len(scenes) == len(spec['cenas']), 'toda cena precisa de fala'
    for a, b in zip(scenes, scenes[1:]):
        m = (a['t1'] + b['t0']) / 2; a['t1'] = m; b['t0'] = m
    scenes[0]['t0'] = 0; scenes[-1]['t1'] = t
    n = SR // 30
    env = np.array([np.sqrt(np.mean(y[i:i + int(1.6 * n)] ** 2)) for i in range(0, len(y), n)])
    env = np.clip(env / np.percentile(env[env > 0.005], 92), 0, 1)
    smo = env.copy()
    for i in range(1, len(smo)): smo[i] = 0.65 * env[i] + 0.35 * smo[i - 1]
    json.dump(dict(dur=round(t, 3), scenes=scenes, sent=sent, env=[round(float(v), 3) for v in smo]), open(f'scene/videos/{vid}/tempo.json', 'w'), ensure_ascii=False)
    print(vid, 'duração %.1f s' % t, 'frases', len(sent), flush=True)

if __name__ == '__main__':
    for v in sys.argv[1:]: build(v)
