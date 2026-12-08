import json,sys,time,torch,soundfile as sf
from omnivoice import OmniVoice
segs=json.load(open('chunks.json'))
only=sys.argv[1:] 
m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map='cpu',dtype=torch.float32)
import os
R=os.environ.get('VREF','/home/claude/taktik-ongoru/voice/efsane/')
p=m.create_voice_clone_prompt(ref_audio=R+'ref.wav',ref_text=open(R+'ref.txt',encoding='utf8').read().strip())
for nm,t,_ in segs:
    if only and nm not in only: continue
    t0=time.time()
    a=m.generate(text=[t],language=['tr'],num_step=32,voice_clone_prompt=[p])[0]
    import numpy as np; a=np.asarray(a,np.float32).squeeze()
    sf.write(f'seg_{nm}.wav',a,24000); print(nm,round(len(a)/24000,2),'s',round(time.time()-t0,1),'sn',flush=True)
