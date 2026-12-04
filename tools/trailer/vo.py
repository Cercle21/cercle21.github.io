import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/kokoro-v1.0.onnx','/tmp/voices-v1.0.bin')
V={'intro':["This is Sairkl Twenty-One:","a free blackjack table, built to teach you to play like a pro."],
'promise':["No ads, no account, and no real money.","It runs right in your browser, and installs like an app."],
'table':["It's a real three-D table, with a six-deck shoe and casino rules.","You play with simple gestures: tap to hit, swipe to stand, swipe up to double."],
'coach':["Turn on the coach,","and before every decision, it tells you the right move, and why, in plain words."],
'count':["Ready for more?","Show the Hi-Lo count: the running count, the true count, and the index plays that change the right answer."],
'academy':["The Academy takes you from the rules to card counting,","in eighteen lessons, in English or French, with drills to make it second nature."],
'multi':["And you don't have to play alone.","Send a link to your friends, or sit down at a public table with players from anywhere."],
'share':["And when you land a big win,","share it in one tap."],
'outro':["Sairkl Twenty-One.","Designed by a blackjack fan, coded with A.I.","Free, with no ads.","Play now, at sairkl twenty-one dot github dot I.O."]}
for n,lines in V.items():
    parts=[]
    for j,t in enumerate(lines):
        x,sr=k.create(t,voice='bm_fable',speed=0.9,lang='en-gb')
        if j: parts.append(np.zeros(int(sr*0.45),np.float32))
        parts.append(np.asarray(x,np.float32))
    y=np.concatenate(parts);sf.write(f'/tmp/trailer/vo-{n}.wav',y,sr,subtype='PCM_16');print(n,round(len(y)/sr,2),flush=True)
