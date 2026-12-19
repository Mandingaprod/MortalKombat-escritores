"""Genera voz.json con español fonético. El juego sólo usa el archivo final."""
from pathlib import Path
import base64, hashlib, json
import numpy as np
import onnxruntime as ort
from urllib.request import urlopen
D=Path('work/modelo')
D.mkdir(parents=True,exist_ok=True)
base='https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/'
def recurso(name,url,sha):
    path=D/name
    if not path.exists():
        data=urlopen(url,timeout=180).read()
        if hashlib.sha256(data).hexdigest()!=sha: raise ValueError(name)
        path.write_bytes(data)
    if hashlib.sha256(path.read_bytes()).hexdigest()!=sha: raise ValueError(name)
    return path
modelo=recurso('model_quantized.onnx',base+'onnx/model_quantized.onnx','fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478')
estilos=recurso('em_santa.bin',base+'voices/em_santa.bin','ad43b774e1ca24d05c6161297d8aeb770ac3d29bb95daf516727af5f7d543683')
config=recurso('kokoro.json','https://huggingface.co/hexgrad/Kokoro-82M/resolve/main/config.json','5abb01e2403b072bf03d04fde160443e209d7a0dad49a423be15196b9b43c17f')
V=json.loads(config.read_text())['vocab']
style=np.fromfile(estilos,dtype=np.float32).reshape(-1,256)
opt=ort.SessionOptions()
opt.intra_op_num_threads=4
a=ort.InferenceSession(str(modelo),opt)
def hablar(t,vel):
    ids=[V[l] for l in t]
    args=dict(input_ids=np.array([[0,*ids,0]],np.int64),style=style[len(ids)][None,:],speed=np.array([vel],np.float32))
    return a.run(None,args)[0][0]

# Orden de roster en menus.js. La sílaba tónica se especifica para cada nombre.
frases=[
 'saɾmjˈento','pisˈaɾnik','koɾtˈasaɾ','estˈoɾni','bˈiɲas',
 'ˈaɾlt','bˈoɾxes','silβˈina okˈampo','biktˈoɾja okˈampo','ˈaiɾa',
 'bjˈoi kasˈaɾes','muxˈika lˈaines','fˈoɣil','saˈeɾ','mansˈiʃa',
 'pwˈiɡ','maɾeʧˈal','eɾnˈandes','pˈilja','ɡaʃˈaɾdo']
# El contexto previo mejora la k inicial de Cruz y se recorta antes de mezclar.
guion=['ɡˈana, '+x+'!' for x in frases]+[
 'a peleˈaɾ!', 'remˈate!', 'empˈate!',
 'el saɾxˈento, kɾˈus no konsjˈente ke se komˈeta el delˈito ðe matˈaɾ ansˈi a un baljˈente!']
import parselmouth as pm
from scipy.signal import sosfilt,butter
SR=24000
def locutar(x,i):
 # Recorte con margen para las consonantes iniciales y finales.
 x=x.astype(float); x/=max(abs(x))
 a=np.flatnonzero(abs(x)>.012)
 x=x[max(0,a[0]-990):a[-1]+1150]
 x=np.pad(x,(2150,2800))
 s=pm.Sound(x,SR)
 cruz=i==23
 y=pm.praat.call(s,"Change gender",78,365,.89,102 if cruz else 89,.82,1.0 if cruz else 1.09).values[0]
 y=y[1440:];y=sosfilt(butter(2,63,fs=SR,btype='highpass',output='sos'),y)
 # Mismo refuerzo de graves, segunda voz y cinco ecos de la versión anterior.
 z=np.tanh(y/(np.std(y)*3.85))
 low=sosfilt(butter(2,360,fs=SR,output='sos'),z)
 y=.84*z+.48*low+.24*np.interp(np.arange(len(z))*.966-191,np.arange(len(z)),z,left=0)
 y=np.pad(y,(0,11000))
 for delay,gain in [(1010,.12),(1480,.13),(2820,.23),(5380,.13),(8100,.06)]:
  y[delay:]+=y[:-delay]*gain*(.58 if cruz else .90)
 y=np.tanh(y*1.24)*.83
 y[:240]*=np.linspace(0,1,240)
 y[-2000:]*=np.linspace(1,0,2000)
 return y

def editar(x,i):
    if i==23: x=x[21600:]
    # Acortar la salida de /t/ en Arlt y evitar una vocal añadida en Puig.
    if i in (5,15):
        x=x[:23260 if i==5 else 21400].copy()
        x[-360:]*=np.linspace(1,0,360)
    y=locutar(x,i)
    return base64.b64encode(np.int8(np.sign(y)*np.log1p(127*abs(y))/np.log(128)*127).tobytes()).decode()

if __name__=='__main__':
    samples=[editar(hablar(t,1.16 if i==23 else 1),i) for i,t in enumerate(guion)]
    Path('voz.json').write_text(json.dumps(samples))
