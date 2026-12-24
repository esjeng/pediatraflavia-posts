import sys, numpy as np, sherpa_onnx, scipy.signal as sig
from st import engine, say
M='/home/claude/models/sherpa-onnx-whisper-small/'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='pt',task='transcribe',num_threads=2)
tts=engine()
for t in sys.argv[1:]:
    a,sr=say(tts,t,2,1.12)
    b=sig.resample_poly(a,160,441).astype(np.float32); b=np.concatenate([np.zeros(4000,np.float32),b,np.zeros(4000,np.float32)])
    s=r.create_stream(); s.accept_waveform(16000,b); r.decode_stream(s); print(t,'=>',s.result.text.strip())
