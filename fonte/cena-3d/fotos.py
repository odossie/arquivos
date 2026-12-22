import sys,cv2,numpy as np;from lib import *
rd=lambda s:cv2.imdecode(np.frombuffer(dec(s),np.uint8),cv2.IMREAD_UNCHANGED)
def brilho(im,f):
    s=cv2.resize(im,None,fx=.25,fy=.25);t=np.clip(s.astype(np.float32)-110,0,255);t=cv2.GaussianBlur(t,(0,0),14);return cv2.add(im,cv2.resize((t*f).astype(np.uint8),(im.shape[1],im.shape[0])))
import os;os.makedirs('saida/img',exist_ok=True)
with pg('filme.html',8202) as g:
    for k in ['paa','leis','scan','muse']:
        a=rd(g.evaluate('k=>mu(k,2560,1440,0)',k))[:,:,:3];b=rd(g.evaluate('k=>mu(k,2560,1440,1)',k))
        al=b[:,:,3:4]/255.;fu=cv2.GaussianBlur(a,(0,0),4.2);h=a.shape[0]
        # o chão junto do livro continua nítido
        m=np.clip((np.arange(h)-h*.80)/(h*.08),0,1)[:,None,None];fu=(a*m+fu*(1-m));fg=b[:,:,:3].astype(np.float32)
        o=(fg*al+fu*(1-al)) if True else a
        o=brilho(o.clip(0,255).astype(np.uint8),.55)
        ru=np.random.default_rng(1).normal(0,2.2,o.shape[:2])[:,:,None];o=(o+ru).clip(0,255).astype(np.uint8)
        o=cv2.resize(o,(1920,1080),interpolation=cv2.INTER_AREA);cv2.imwrite(f'saida/img/mundo-{k}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,80])
    for q in range(4):
        o=rd(g.evaluate('q=>fa(q,1400,2100)',q))[:,:,:3];o=cv2.resize(brilho(o,.25),(800,1200),interpolation=cv2.INTER_AREA);cv2.imwrite(f'saida/img/fase-{q+1}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,80])
r=lambda f,w:cv2.resize(cv2.imread(f),(w,int(w*cv2.imread(f).shape[0]/cv2.imread(f).shape[1])))
A=[r(f'saida/img/mundo-{k}.webp',960) for k in ['paa','leis','scan','muse']];B=np.hstack([r(f'saida/img/fase-{q}.webp',480) for q in (1,2,3,4)])
cv2.imwrite('/tmp/f.jpg',np.vstack([np.hstack(A[:2]),np.hstack(A[2:]),B]))
