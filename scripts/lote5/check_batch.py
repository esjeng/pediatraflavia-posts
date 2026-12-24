"""Transcreve cada frase da narração e compara com o roteiro. Uso: python3 check_batch.py <id>..."""
import sys, json, re, unicodedata, difflib
import numpy as np, soundfile as sf, sherpa_onnx, scipy.signal as sig
M = '/home/claude/models/sherpa-onnx-whisper-small/'
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M + 'small-encoder.int8.onnx', decoder=M + 'small-decoder.int8.onnx', tokens=M + 'small-tokens.txt', language='pt', task='transcribe', num_threads=2)
def norm(s):
    s = unicodedata.normalize('NFD', s.lower()); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.findall(r'[a-z0-9]+', s)
seen = set()
for vid in sys.argv[1:]:
    T = json.load(open(f'scene/videos/{vid}/tempo.json'))
    x, sr = sf.read(f'out/{vid}/narracao.wav', dtype='float32')
    for s in T['sent']:
        text = ' '.join(w[0] for w in s['words'])
        if text in seen: continue
        seen.add(text)
        a = x[max(0, int((s['t0'] - 0.1) * sr)):int((s['t1'] + 0.1) * sr)]
        a = sig.resample_poly(a, 160, 441).astype(np.float32)
        a = np.concatenate([np.zeros(4000, np.float32), a, np.zeros(4000, np.float32)])
        st = r.create_stream(); st.accept_waveform(16000, a); r.decode_stream(st)
        A, B = norm(text), norm(st.result.text)
        ratio = difflib.SequenceMatcher(None, ''.join(A), ''.join(B)).ratio()
        if ratio < 0.97:
            print(f'{vid} [{s["sc"]}] {ratio:.2f}\n   roteiro: {text}\n   ouvido:  {st.result.text.strip()}', flush=True)
    print(vid, 'conferido', flush=True)
