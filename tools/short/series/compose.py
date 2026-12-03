import sys,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/series');from specs import S
from PIL import Image
name=sys.argv[1];sp=S[name];FPS=30;D=f'/tmp/series/{name}'
G=sp['G'];NF=int(sp['length']*FPS)
VL=[sf.info(f'{D}/v{i}.wav').duration for i in range(4)]+[sf.info('/tmp/series/end.wav').duration]
PRE,POST,FD,XF=0.35,0.6,0.2,0.4
segs=[];t=0
for i,(a,b) in enumerate(G):
    d=max(b-a,PRE+VL[i]+POST);segs.append((t,d,a,b));t+=d
endT=t;TOTAL=endT+PRE+VL[4]+1.0
plates=[Image.open(f'{D}/p{i}.png').convert('RGBA') for i in range(4)]
end=Image.open('/tmp/short/en-end.png').convert('RGB')
gf=lambda gt:Image.open(f'{D}/f/{min(NF-1,max(0,int(round(gt*FPS)))):04d}.jpg').convert('RGBA')
tmp=f'{D}/v.tmp.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(FPS),'-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
last=None
for f in range(int(round(TOTAL*FPS))):
    T=f/FPS
    if T<endT:
        i=max(k for k,s in enumerate(segs) if s[0]<=T);s0,d,a,b=segs[i];tl=T-s0
        if tl<=b-a: fr=gf(a+tl)
        else:
            fr=gf(b-1/FPS);h=tl-(b-a);z=1+0.035*h/max(.5,d-(b-a))
            W,H=int(1080*z),int(1920*z);fr=fr.resize((W,H),Image.BILINEAR).crop(((W-1080)//2,(H-1920)//2,(W-1080)//2+1080,(H-1920)//2+1920))
        al=min(1,tl/FD if i>0 else 1,(d-tl)/FD);pl=plates[i]
        if al<1: pl=pl.copy();pl.putalpha(Image.eval(pl.getchannel('A'),lambda v:int(v*max(0,al))))
        fr.alpha_composite(pl);last=fr.convert('RGB');img=last
    else:
        k=min(1,(T-endT)/XF);img=Image.blend(last,end,k) if k<1 else end
    ff.stdin.write(img.tobytes())
ff.stdin.close();ff.wait()
sr=24000;mix=np.zeros(int(TOTAL*sr)+sr,np.float32)
for i,st in enumerate([s[0]+PRE for s in segs]+[endT+PRE]):
    y,_=sf.read(f'{D}/v{i}.wav' if i<4 else '/tmp/series/end.wav',dtype='float32');p=int(st*sr);mix[p:p+len(y)]+=y
sf.write(f'{D}/mix.wav',mix[:int(TOTAL*sr)],sr,subtype='PCM_16')
outp=f'/tmp/series/cercle21-short-{name}.mp4'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-i',f'{D}/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',outp+'.tmp.mp4'],check=True)
import os;os.replace(outp+'.tmp.mp4',outp);print(name,round(TOTAL,1))
