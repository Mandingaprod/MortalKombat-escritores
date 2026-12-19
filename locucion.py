from ctypes import *
import sys
for lib in ['','_usenglish','_cmulex','_cmu_us_kal16']:
 f=CDLL('libflite'+lib+'.so.1',mode=RTLD_GLOBAL)
 if not lib:
  core=f
  core.flite_init()
f.register_cmu_us_kal16.restype=c_void_p
v=c_void_p(f.register_cmu_us_kal16(None))
core.flite_phones_to_speech.restype=c_float
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
import numpy as np,base64,json
Path('work/voz').mkdir(exist_ok=True,parents=True)
# Dicción por fonemas y contorno tonal diferente para cada llamada.
words=['s aa r m y eh n t ow','p iy s aa r n iy k','k ow r t aa s aa r','eh s t ow r n iy','b iy n y aa s','aa r l t','b ow r hh eh s','s iy l b iy n aa pau ow k aa m p ow','b iy k t ow r y aa pau ow k aa m p ow','ay r aa','b y oy pau k aa s aa r eh s','m uw hh iy k aa pau l aa iy n eh s','f ow g w iy l','s aa eh r','m aa n s iy sh aa','p w iy g','m aa r eh ch aa l','eh r n aa n d eh s','p iy g l y aa','g aa sh aa r d ow','g aa n aa','aa p eh l eh aa r','r eh m aa t eh','eh m p aa t eh','k r uw s n ow k ow n s y eh n t eh k eh s eh k ow m eh t aa eh l d eh l iy t ow pau d eh m aa t aa r aa n s iy aa uw n b aa l y eh n t eh']
out=[]
for i,phones in enumerate(words):
 tmp='work/voz/%02d.wav'%i
 core.flite_phones_to_speech(('pau '+phones+' pau').encode(),v,tmp.encode())
 rate,x=wavfile.read(tmp)
 x=x.astype(float)/32768
 idx=np.where(abs(x)>.003)[0]
 x=x[max(0,idx.min()-450):idx.max()+490]
 x=sosfilt(butter(2,63,fs=rate,btype='highpass',output='sos'),x)
 ph=np.linspace(0,1,len(x))
 speed=np.interp(ph,[0,.16,.37,.56,.8,1],[.91,.94,.87,.81,.76,.72] if i!=20 else [.87,.78,.80,.92,.95,.83])
 t=np.cumsum(24000/rate/speed*1)
 z=np.interp(np.arange(t[-1]),t,x)
 z=np.tanh(z/(np.std(z)*3.7))
 low=sosfilt(butter(2,360,fs=24000,output='sos'),z)
 y=.84*z+.48*low+.26*np.interp(np.arange(len(z))*.966-191,np.arange(len(z)),z,left=0)
 y=np.pad(y,(0,11000))
 for delay,gain in [(1010,.12),(1480,.13),(2820,.23),(5380,.13),(8100,.06)]:y[delay:]+=y[:-delay]*gain
 y=np.tanh(y*1.24)*.83
 if i==24:
  import subprocess
  outpcm=subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-af','atempo=1.38','-f','f32le','-'],input=y.astype('float32').tobytes())
  y=np.frombuffer(outpcm,dtype='float32')
 if i==20:intro=y
 if i<20:out.append(y)
 if i>=21:out.append(y)
def pack(x):
 return base64.b64encode(np.int8(np.sign(x)*np.log1p(127*abs(x))/np.log(128)*127).tobytes()).decode()
out=[np.concatenate([intro[:-5600],x]) if i<20 else x for i,x in enumerate(out)]
Path('voz.json').write_text(json.dumps([pack(x) for x in out]))
wavfile.write('work/locutor.wav',24000,np.int16(np.concatenate([out[i] for i in [20,21,0,6,8,19]])*31000))
print(len(out),[round(len(x)/24000,2) for x in out])
