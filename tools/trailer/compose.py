import json,glob,subprocess,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
FPS=30;W,H=1920,1080
bg=Image.open('/home/claude/blackjack/tools/banner-bg.jpg').convert('RGB').resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(5))
bg=ImageEnhance.Brightness(bg).enhance(0.5)
SW,SH=486,864;SX,SY=357-60,108  # écran du téléphone (décalé vers la gauche)
mask=Image.new('L',(SW,SH),0);ImageDraw.Draw(mask).rounded_rectangle((0,0,SW-1,SH-1),40,fill=255)
bez=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(bez)
d.rounded_rectangle((SX-18,SY-18,SX+SW+18,SY+SH+18),58,fill=(12,7,16,255),outline=(233,196,110,200),width=3)
hole=Image.new('L',(W,H),0);ImageDraw.Draw(hole).rounded_rectangle((SX,SY,SX+SW,SY+SH),40,fill=255)
a=np.array(bez);a[...,3]=np.where(np.array(hole)>0,0,a[...,3]);bez=Image.fromarray(a)
shadow=Image.new('RGBA',(W,H),(0,0,0,0));ImageDraw.Draw(shadow).rounded_rectangle((SX-18,SY-6,SX+SW+18,SY+SH+40),58,fill=(0,0,0,170));shadow=shadow.filter(ImageFilter.GaussianBlur(24))
base=bg.convert('RGBA');base.alpha_composite(shadow)
def fit(im):
    im=im.convert('RGB');w,h=im.size;r=SW/SH
    if w/h>r: nw=int(h*r);im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    else: nh=int(w/r);im=im.crop((0,0,w,nh))
    return im.resize((SW,SH),Image.LANCZOS)
def kb(im,u,z=0.06):  # Ken Burns
    s=1+z*u;w,h=int(SW*s),int(SH*s);im=im.resize((w,h),Image.BILINEAR);return im.crop(((w-SW)//2,(h-SH)//2,(w-SW)//2+SW,(h-SH)//2+SH))
def frames(d): return sorted(glob.glob(d+'/*.jpg'))
cache={}
def load(p):
    if p not in cache:
        if len(cache)>400: cache.clear()
        cache[p]=fit(Image.open(p))
    return cache[p]
def clip(d,a,b):
    F=frames(d);return lambda t:load(F[min(len(F)-1,int(round(t*FPS)))]),a,b
ir=frames('/tmp/trailer/intrort');its=json.load(open('/tmp/trailer/intrort/ts.json'))
def intro(t):
    j=max([k for k in range(len(its)) if its[k]<=t] or [0]);k=min(j+1,len(its)-1)
    if k==j: return load(ir[j])
    u=(t-its[j])/max(1e-3,its[k]-its[j]);return Image.blend(load(ir[j]),load(ir[k]),max(0,min(1,u)))
share=Image.new('RGB',(SW,SH),(18,6,26));sc=Image.open('/tmp/share-win-en.png').convert('RGB');sc=sc.resize((SW-30,int((SW-30)*sc.height/sc.width)),Image.LANCZOS);share.paste(sc,(15,(SH-sc.height)//2))
lobby=fit(Image.open('/tmp/trailer/st-lobby.jpg'));mp=fit(Image.open('/tmp/shots/mp2.png'));land=fit(Image.open('/tmp/trailer/st-landing.jpg'))
# scènes : (nom, source(t)->image, durée utile de la source)
S=[('intro',intro,4.4),('promise',None,0),('table',clip('/tmp/trailer/hand',0,0)[0],6.75),('coach',(lambda t:load(frames('/tmp/series/soft18/f')[min(329,int(round((2.0+t)*FPS)))])),2.9),
   ('count',(lambda t:load(frames('/tmp/trailer/hand')[min(404,int(round((6.8+t)*FPS)))])),6.6),('academy',clip('/tmp/trailer/academy',0,0)[0],14.0),('multi',None,0),('share',None,0),('outro',None,0)]
PRE,POST,XF=0.45,0.75,0.45
VL={n:sf.info(f'/tmp/trailer/vo-{n}.wav').duration for n,_,_ in S}
seg=[];t=0
for n,src,L in S:
    d=PRE+VL[n]+POST;seg.append((n,src,L,t,d));t+=d
TOTAL=t
plates={n:Image.open(f'/tmp/trailer/pl-{n}.png').convert('RGBA') for n,_,_ in S if n!='outro'}
outro=Image.open('/tmp/trailer/pl-outro.png').convert('RGB')
def screen(n,src,L,tl,d):
    u=tl/d
    if n=='promise': return kb(land,u)
    if n=='share': return kb(share,u,0.05)
    if n=='multi': return kb(lobby,u*2) if u<0.5 else kb(mp,(u-0.5)*2)
    sp=max(0.6,min(1.3,L/max(0.1,d-0.6)));st=tl*sp
    if st<=L: return src(st)
    return kb(src(L),min(1,(st-L)/max(0.5,(d*sp-L))),0.04)
def render(i,tl):
    n,src,L,s0,d=seg[i]
    if n=='outro': return outro
    fr=base.copy();sc=screen(n,src,L,tl,d);fr.paste(sc,(SX,SY),mask);fr.alpha_composite(bez)
    pl=plates[n];al=max(0,min(1,(tl-0.15)/0.35,(d-tl)/0.3))
    if al<1: pl=pl.copy();pl.putalpha(Image.eval(pl.getchannel('A'),lambda v:int(v*al)))
    fr.alpha_composite(pl);return fr.convert('RGB')
tmp='/tmp/trailer/v.tmp.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
prev_last=None
for f in range(int(round(TOTAL*FPS))):
    T=f/FPS;i=max(k for k,s in enumerate(seg) if s[3]<=T);tl=T-seg[i][3]
    img=render(i,tl)
    if i>0 and tl<XF: img=Image.blend(render(i-1,seg[i-1][4]-1/FPS),img,tl/XF)
    ff.stdin.write(img.tobytes())
ff.stdin.close();ff.wait()
sr=24000;mix=np.zeros(int(TOTAL*sr)+sr,np.float32)
for n,_,_,s0,d in seg:
    y,_=sf.read(f'/tmp/trailer/vo-{n}.wav',dtype='float32');p=int((s0+PRE)*sr);mix[p:p+len(y)]+=y
sf.write('/tmp/trailer/mix.wav',mix[:int(TOTAL*sr)],sr,subtype='PCM_16')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-i','/tmp/trailer/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart','/tmp/trailer/cercle21-trailer-en.tmp.mp4'],check=True)
import os;os.replace('/tmp/trailer/cercle21-trailer-en.tmp.mp4','/tmp/trailer/cercle21-trailer-en.mp4')
print('total',round(TOTAL,1),[(n,round(s0,1)) for n,_,_,s0,_ in seg])
