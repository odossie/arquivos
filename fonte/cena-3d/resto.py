import cv2,numpy as np;from lib import *
rd=lambda s:cv2.imdecode(np.frombuffer(dec(s),np.uint8),cv2.IMREAD_UNCHANGED)[:,:,:3]
def br(im,f):
    s=cv2.resize(im,None,fx=.25,fy=.25);t=np.clip(s.astype(np.float32)-110,0,255);t=cv2.GaussianBlur(t,(0,0),14);return cv2.add(im,cv2.resize((t*f).astype(np.uint8),(im.shape[1],im.shape[0])))
with pg('filme.html',8204) as g:
    w=lambda n,o:cv2.imwrite(f'saida/img/{n}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,80])
    e=cv2.resize(br(rd(g.evaluate('()=>gr(2560,1440)')),.3),(1920,1080),interpolation=cv2.INTER_AREA);w('estante',e)
    for q in (): w(f'fase-{q+1}',cv2.resize(br(rd(g.evaluate('q=>fa(q,1400,2100)',q)),.25),(800,1200),interpolation=cv2.INTER_AREA))
    h=cv2.imdecode(np.frombuffer(dec(g.evaluate('()=>q(.5,0,3200,1800,.95)')),np.uint8),1)
    h=h[180:1480,450:2761];h=cv2.resize(br(h,.3),(1920,1080),interpolation=cv2.INTER_AREA);w('historia',h)
cv2.imwrite('/tmp/g.jpg',cv2.resize(np.hstack([e,h]),(1920,540)))
