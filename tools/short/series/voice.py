import sys,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/series');from specs import S,END_VO
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/kokoro-v1.0.onnx','/tmp/voices-v1.0.bin')
def say(lines,path):
    parts=[]
    for j,t in enumerate(lines):
        x,sr=k.create(t,voice='bm_fable',speed=0.88,lang='en-gb')
        if j: parts.append(np.zeros(int(sr*0.5),np.float32))
        parts.append(np.asarray(x,np.float32))
    y=np.concatenate(parts);sf.write(path,y,sr,subtype='PCM_16');return round(len(y)/sr,2)
print('end',say(END_VO,'/tmp/series/end.wav'))
for name,sp in S.items():
    print(name,[say(l,f'/tmp/series/{name}/v{i}.wav') for i,l in enumerate(sp['vo'])],flush=True)
