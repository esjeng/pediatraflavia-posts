import sys, numpy as np, soundfile as sf, sherpa_onnx, parselmouth
D='/home/claude/dl/st/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
def engine():
    m=sherpa_onnx.OfflineTtsSupertonicModelConfig(D+'duration_predictor.int8.onnx',D+'text_encoder.int8.onnx',D+'vector_estimator.int8.onnx',D+'vocoder.int8.onnx',D+'tts.json',D+'unicode_indexer.bin',D+'voice.bin')
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=m,num_threads=2)))
def say(tts,text,sid,speed=1.0,steps=12):
    g=sherpa_onnx.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=steps; g.extra={'lang':'pt'}
    a=tts.generate(text,g); return np.array(a.samples,dtype=np.float32), a.sample_rate
