import subprocess,sys,base64,time,io,contextlib
from playwright.sync_api import sync_playwright
@contextlib.contextmanager
def pg(url,port):
    sv=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1','-d','/home/claude/ak3d'],stdout=-3,stderr=-3);time.sleep(1)
    try:
        with sync_playwright() as p:
            b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None)
            g.goto(f'http://127.0.0.1:{port}/{url}');g.wait_for_function("document.title=='ok'",timeout=90000);yield g
    finally: sv.terminate()
dec=lambda s:base64.b64decode(s.split(',')[1])
