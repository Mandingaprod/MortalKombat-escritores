from pathlib import Path as P
import base64
parts=['dibujo','menus','gestos37','sonido','musica','estilos','ritmo','voladoras','impactos19','apoyos22','continuidad22','pasos23','escena23','ataques24','duelo25','firmas47','apoyo26','escena26','partitura30','partitura34','partitura26','rival25','sueter','visitas','lluvia','cine','ambiente','cuerpo','taller','rocambole','combate20','combate','escena','especiales','biblioteca','ultimos','finales','remates','indice','mando','vibracion52','tecnicas','efectos9','versos','jefe','arcade20','rival21','sarmiento','elenco','visor8','carga20','torneo27','doble27','visual28','historias29','detalle29','movimiento30','piglia31','voces30','archivo48','movimiento32','retratos32','rival33','contacto33','efectos35','libro35','online40','trio51','amigos53','edicion54','fantastica55','escenarios57','escena58','imprenta59','babel56','entrada','pista38_0','pista38_1','pista38_2','pista38_3','pista38_4','pista38_5']
js='const voz9='+P('voz.json').read_text()+';\n'+'const atlas9='+P('elenco.json').read_text()+';\n'+'const saltos18='+P('saltos18.json').read_text()+';\nconst series8='+P('muestras.json').read_text()+',atlas8='+P('atlas.json').read_text()+';\n'+'const places='+P('escenarios.json').read_text()+',assets='+P('arte.json').read_text()+';\n'+'\n'.join(P(k+'.js').read_text() for k in parts)
s=P('base.html').read_text()
for f,name in [('serif','Edicion'),('palo','Cartel')]:
 enc=base64.b64encode(P('tipografias/'+f+'.ttf').read_bytes()).decode()
 s=s.replace('<style>','<style>\n@font-face{font-family:'+name+';font-weight:700;src:url(data:font/ttf;base64,'+enc+') format("truetype")}\n')
js=js.replace("'margen.mp3'", "'data:audio/mpeg;base64,"+base64.b64encode(P('margen.mp3').read_bytes()).decode()+"'")
js=js.replace("'tinta.mp3'", "'data:audio/mpeg;base64,"+base64.b64encode(P('tinta.mp3').read_bytes()).decode()+"'")
s=s.replace('</body>', '<!-- '+P('Musica45.txt').read_text()+' -->\n</body>')
P('Letra_muerta_v051.html').write_text(s.replace('/*JUEGO*/',js))
