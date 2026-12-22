import subprocess,sys,os,cv2,numpy as np;from lib import *
os.makedirs('saida/video',exist_ok=True)
rd=lambda s:cv2.imdecode(np.frombuffer(dec(s),np.uint8),1)
def mp4(f,w,h,crf): return subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf {crf} -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -an saida/video/{f}'.split(),stdin=-1)
N=138
with pg('filme.html',8203) as g:
    Q=lambda *a:g.evaluate('a=>q(...a)',list(a))
    for suf,w,h,ww,wh,nf in (('',1920,1080,1600,900,120),('-celular',810,1440,810,1440,60)):
        p=mp4(f'intro{suf}.mp4',w,h,21)
        for i in range(N): p.stdin.write(dec(Q(i/(N-1),0,w,h,.97)))
        p.stdin.close();p.wait()
        a=rd(Q(1,0,w,h,.98));cv2.imwrite(f'saida/img/hero{suf}.jpg',a,[1,86])
        a=rd(Q(1,1,w,h,.98));cv2.imwrite(f'saida/img/arquivos{suf}.jpg',a,[1,86])
        d=f'saida/frames/arquivos{suf}';os.makedirs(d,exist_ok=True)
        for i in range(nf): cv2.imwrite(f'{d}/{i+1:04d}.webp',rd(Q(1,i/(nf-1),ww,wh,.98)),[cv2.IMWRITE_WEBP_QUALITY,76])
        print(suf,'ok',flush=True)
