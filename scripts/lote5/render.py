import sys, base64, subprocess
from playwright.sync_api import sync_playwright
from stills import open_page
FPS = 30
a, b_, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-vcodec','mjpeg','-framerate','30','-i','-',
    '-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
    '-c:v','libx264','-preset','fast','-crf','19','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','30',out], stdin=subprocess.PIPE)
with sync_playwright() as pw:
    br, pg, logs = open_page(pw)
    for i in range(a, b_):
        ff.stdin.write(base64.b64decode(pg.evaluate(f'renderAt({i / FPS})')))
    br.close()
ff.stdin.close(); ff.wait()
for l in logs[:10]: print(l)
assert ff.returncode == 0
print('ok', a, b_)
