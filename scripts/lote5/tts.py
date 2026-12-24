import numpy as np, soundfile as sf, sherpa_onnx, scipy.signal as sig
from kokoro_onnx import Kokoro
K=Kokoro('/home/claude/models/kokoro-timed.onnx','/home/claude/models/voices-v1.0.bin')
_ex=sherpa_onnx.SpeakerEmbeddingExtractor(sherpa_onnx.SpeakerEmbeddingExtractorConfig(model='/home/claude/models/spk.onnx',num_threads=2))
def emb(x,sr):
    s=_ex.create_stream(); s.accept_waveform(sr,np.asarray(x,dtype=np.float32)); s.input_finished()
    e=np.array(_ex.compute(s)); return e/np.linalg.norm(e)
def say(text,voice='pf_dora',speed=1.0):
    v=K.get_voice_style(voice) if isinstance(voice,str) else voice
    return K.create(text,voice=v,speed=speed,lang='pt-br')
