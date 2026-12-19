"""Importa arte.json a archivos WebP independientes y permite reconstruir el HTML de descarga."""
from pathlib import Path as P
import base64, json, hashlib, sys
base=P('recursos')
def importar():
    data=json.loads(P('arte.json').read_text())
    base.mkdir(exist_ok=True)
    archivos=set()
    for k,url in data.items():
        if k=='matte':continue
        assert url.startswith('data:image/webp;base64,')
        raw=base64.b64decode(url.split(',')[1],validate=True)
        assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP'
        nombre=hashlib.sha256(raw).hexdigest()[:24]+'.webp'
        (base/nombre).write_bytes(raw)
        archivos.add(nombre)
        data[k]=nombre
    (base/'indice.json').write_text(json.dumps(data,indent=1,ensure_ascii=False)+'\n')
    for p in base.glob('*.webp'):
        if p.name not in archivos:p.unlink()
def recuperar():
    data=json.loads((base/'indice.json').read_text())
    for k,n in data.items():
        if k!='matte':data[k]='data:image/webp;base64,'+base64.b64encode((base/n).read_bytes()).decode()
    P('arte.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
if __name__=='__main__':
    if sys.argv[1:]==['importar']:importar()
    elif sys.argv[1:]==['recuperar']:recuperar()
    else:raise SystemExit('Elegí importar o recuperar')
