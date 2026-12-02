# assemble film-v12b.html à partir de m2/base.html et de la liste des actes présents
import os, sys
os.chdir('/home/claude/film12')
acts = [a for a in ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'] if os.path.exists(f'm2/{a}.js')]
voix = sys.argv[1] if len(sys.argv) > 1 else 'voix/cues-v12.json'
vj = open(voix, encoding='utf-8').read() if voix != 'sans' and os.path.exists(voix) else 'null'
h = open('m2/base.html', encoding='utf-8').read().replace('VOIXJSON', vj).replace('SCENES', '\n'.join(f'<script src="m2/{a}.js"></script>' for a in acts))
open('film-v12b.html', 'w', encoding='utf-8').write(h); print('actes :', ' '.join(acts), '· voix :', 'oui' if vj != 'null' else 'non')
