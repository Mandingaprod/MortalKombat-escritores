"""Genera la distribución web. La compilación sin conexión sigue en preparar.py."""
from pathlib import Path as P
import json, hashlib, shutil, ast
build=P('dist')
if (build/'recursos').is_dir():shutil.rmtree(build/'recursos')
build.mkdir(exist_ok=True)
(build/'recursos').mkdir()
data=json.loads(P('recursos/indice.json').read_text())
unicos=set()
for k,n in data.items():
    if k=='matte':continue
    p=P('recursos')/n
    b=p.read_bytes()
    assert b[:4]==b'RIFF' and b[8:12]==b'WEBP' and hashlib.sha256(b).hexdigest()[:24]+'.webp'==n
    data[k]=p.as_posix()
    unicos.add(n)
    shutil.copyfile(p,build/p)
def fuente(n):
    return P(n+'.json').read_text()
parts=ast.literal_eval(P('preparar.py').read_text().split('parts=')[1].splitlines()[0])
for k in [n for n in parts if n.startswith('pista38_')]:
    parts.remove(k)
    shutil.copy(k+'.js',build/(k+'.js'))
parts.remove('gestos37')
shutil.copy('gestos37.js',build/'gestos37.js')
shutil.copy('voz.json',build/'voz.json')
for file in ['peerjs.min.js','Licencia_PeerJS.txt','margen.mp3','tinta.mp3','Musica45.txt']:shutil.copy(file,build/file)
js='const voz9=[]'+';\nconst atlas9='+fuente('elenco')+';\nconst saltos18='+fuente('saltos18')+';\nconst series8='+fuente('muestras')+',atlas8='+fuente('atlas')+';\nconst places='+fuente('escenarios')+',assets='+json.dumps(data,ensure_ascii=False)+';\n'+'\n'.join(P(k+'.js').read_text() for k in parts)
s=P('base.html').read_text()
for f,name in [('serif','Edicion'),('palo','Cartel')]:
    file=P('tipografias')/(f+'.ttf')
    shutil.copy(file,build/file.name)
    s=s.replace('<style>','<style>\n@font-face{font-family:'+name+';font-weight:700;src:url(./'+file.name+') format("truetype")}\n')
for lic in [*P('tipografias').glob('*.txt'),P('Licencia_Flite.txt')]:shutil.copy(lic,build/lic.name)
s=s.replace('/*JUEGO*/',js)
assert s.count('</script>')==1 and s.count('/*JUEGO*/')==0
s=s.replace('<script>', '<script src="./pista38_0.js" defer></script>\n<script src="./pista38_1.js" defer></script>\n<script src="./pista38_2.js" defer></script>\n<script src="./pista38_3.js" defer></script>\n<script src="./pista38_4.js" defer></script>\n<script src="./pista38_5.js" defer></script>\n<script src="./gestos37.js" defer></script>\n<script>', 1)
(build/'index.html').write_text(s)
print(len(unicos),'imágenes web verificadas.',len(s),'caracteres de HTML.')
