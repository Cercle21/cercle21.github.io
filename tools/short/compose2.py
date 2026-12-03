import sys,subprocess,numpy as np
from PIL import Image
lg=sys.argv[1];FPS=30
P=[(f'{lg}-p0',0.0,4.5),(f'{lg}-p1',5.0,9.2),(f'{lg}-p2',9.6,14.4),(f'{lg}-p3',14.8,19.0)]
plates={n:Image.open(f'/tmp/short/{n}.png').convert('RGBA') for n,_,_ in P}
end=Image.open(f'/tmp/short/{lg}-end.png').convert('RGB')
GAME_END=19.0;XF=0.4;TOTAL=23.0;FD=0.2
out=f'/tmp/short/cercle21-short1-{lg}.tmp.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(FPS),'-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
N=int(TOTAL*FPS)
for i in range(N):
    t=i/FPS
    fi=min(i,int(GAME_END*FPS)+int(XF*FPS),629)
    fr=Image.open(f'/tmp/short/{"f3" if lg=="en" else "f2"}/{fi:04d}.jpg').convert('RGBA')
    for n,a,b in P:
        if a<=t<=b:
            al=min(1,(t-a)/FD,(b-t)/FD) if a>0 else min(1,(b-t)/FD)
            pl=plates[n]
            if al<1:
                pl=pl.copy();pl.putalpha(Image.eval(pl.getchannel('A'),lambda v:int(v*al)))
            fr.alpha_composite(pl)
    fr=fr.convert('RGB')
    if t>=GAME_END:
        k=min(1,(t-GAME_END)/XF);fr=Image.blend(fr,end,k)
    ff.stdin.write(fr.tobytes())
ff.stdin.close();print(lg,ff.wait())
