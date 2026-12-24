# Lote 5 — gerador dos Reels narrados (02 a 31/01/2027)

Personagem 3D (three.js) + narração sintética. Cada vídeo: `scene/videos/<id>/spec.json` (cenas e elementos) e `tempo.json` (tempo das palavras), com `<id>` = `MMDD`.

## Preparar o ambiente
- Os scripts supõem a pasta de trabalho em `/home/claude/av` (copiar este diretório para lá).
- Python: playwright (Chromium), numpy, scipy, soundfile, sherpa-onnx 2.0.4, kokoro-onnx, parselmouth. Também ffmpeg.
- Modelos (não versionados): `/home/claude/dl/st/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/`; `/home/claude/models/` com `kokoro-timed.onnx`, `voices-v1.0.bin`, `spk.onnx` e `sherpa-onnx-whisper-small/`.
- Ícones em `scene/ic/` (Fluent Emoji, MIT); `package.json` lista as dependências Node.

## Voz
Supertonic 3 (OpenRAIL-M: informar que é conteúdo gerado por IA), sid 2, velocidade 1.12, 12 passos, idioma pt.

## Gerar um vídeo
1. Editar o roteiro em `specs_s1.py` a `specs_s4.py` e rodar o arquivo.
2. `python3 narrate_batch.py <id>` e conferir a pronúncia com `python3 check_batch.py <id>`.
3. `python3 -m http.server 8765 --bind 127.0.0.1` dentro de `scene/`.
4. `python3 build.py <id>` gera `out/<id>/reels.mp4`, `capa.jpg` e `story.jpg`.

O vídeo de 02/01 é o de teste (`narrate_st.py` + `render.py`); `specs_d02.py` serve só para a capa e o story dele, não rodar `build.py 0102`.
