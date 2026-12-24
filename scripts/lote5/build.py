"""Monta o Reels final de cada id: áudio + render em 2 processos + capa/story. Uso: python3 build.py <id>..."""
import sys, os, json, base64, subprocess, time
from playwright.sync_api import sync_playwright
from stills2 import open_page, ARGS

def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-2000:]); raise SystemExit('falhou: ' + ' '.join(cmd[:4]))
    return r.stdout

def render_part(vid, a, b, out):
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', '30', '-i', '-',
        '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '21', '-maxrate', '3000k', '-bufsize', '6000k', '-g', '60',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-r', '30', out], stdin=subprocess.PIPE)
    with sync_playwright() as pw:
        br, pg, logs = open_page(pw, vid)
        for i in range(a, b): ff.stdin.write(base64.b64decode(pg.evaluate(f'renderAt({i / 30})')))
        br.close()
    ff.stdin.close(); ff.wait(); assert ff.returncode == 0

def build(vid):
    t0 = time.time()
    T = json.load(open(f'scene/videos/{vid}/tempo.json')); D = T['dur']; N = round(D * 30); H = N // 2; d = f'out/{vid}'
    sh(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{d}/narracao.wav', '-i', 'scene/trilha.wav', '-filter_complex',
        f'[0:a]highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo[v];[1:a]atrim=0:{D},aresample=48000,volume=-17dB,afade=t=in:d=0.4,afade=t=out:st={D - 2.1}:d=2.0[m];[v][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89:level=false[a]',
        '-map', '[a]', '-c:a', 'aac', '-b:a', '160k', f'{d}/audio.m4a'])
    ps = [subprocess.Popen([sys.executable, __file__, '--part', vid, str(a), str(b), f'{d}/seg{k}.mp4']) for k, (a, b) in enumerate([(0, H), (H, N)])]
    for p in ps: p.wait(); assert p.returncode == 0
    open(f'{d}/list.txt', 'w').write("file 'seg0.mp4'\nfile 'seg1.mp4'\n")
    sh(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{d}/list.txt', '-i', f'{d}/audio.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', f'{d}/reels.mp4'])
    with sync_playwright() as pw:
        br, pg, logs = open_page(pw, vid)
        open(f'{d}/capa.jpg', 'wb').write(base64.b64decode(pg.evaluate('renderCover()')))
        open(f'{d}/story.jpg', 'wb').write(base64.b64decode(pg.evaluate('renderStory()')))
        miss = pg.evaluate('window.MISSING'); br.close()
    info = json.loads(sh(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets:format=duration', '-of', 'json', f'{d}/reels.mp4']))
    frames = int(info['streams'][0]['nb_read_packets']); dur = float(info['format']['duration']); mb = os.path.getsize(f'{d}/reels.mp4') / 1e6
    for f in ('seg0.mp4', 'seg1.mp4', 'audio.m4a'): os.remove(f'{d}/{f}')
    ok = abs(frames - N) <= 2 and abs(dur - D) < 0.2 and not miss
    print(f'{vid}: {"OK" if ok else "VERIFICAR"} {dur:.1f}s {frames}/{N} quadros {mb:.1f} MB em {time.time() - t0:.0f}s {miss if miss else ""}', flush=True)

if __name__ == '__main__':
    if sys.argv[1] == '--part': render_part(sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5])
    else:
        for v in sys.argv[1:]: build(v)
