from faster_whisper import WhisperModel
import json,soundfile as sf,numpy as np
def ld(p):
    x,sr=sf.read(p,dtype='float32')
    n=int(len(x)*16000/sr);return np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x).astype(np.float32)
m=WhisperModel('small',device='cpu',compute_type='int8')
out={}
for g in ['hook1','hook2','B','C','D','E','F']:
    segs,_=m.transcribe(ld(f'seg_{g}.wav'),language='tr',word_timestamps=True,beam_size=3)
    ws=[(w.word.strip(),round(w.start,2),round(w.end,2)) for s in segs for w in s.words]
    out[g]=ws;print(g,' '.join(w for w,_,_ in ws),flush=True)
json.dump(out,open('asr.json','w'),ensure_ascii=False)
