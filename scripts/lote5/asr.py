import sys, soundfile as sf, sherpa_onnx
M='/home/claude/models/sherpa-onnx-whisper-small/'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='pt',task='transcribe',num_threads=2)
x,sr=sf.read(sys.argv[1],dtype='float32')
for i in range(0,len(x),29*sr):
    s=r.create_stream(); s.accept_waveform(sr,x[i:i+29*sr]); r.decode_stream(s); print(s.result.text)
