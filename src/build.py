import re
order=['assets.js','lpc_assets.js','audio.js','data.js','story.js','story_adapt.js','story2.js','story3.js','story4.js','engine.js','themes.js','tiles.js','fastfx.js','lpcsprites.js','battle.js','battle_mods.js','progression.js','easter.js','ui.js','input.js','fbnet.js','net.js','main.js','world.js','saga.js','codex.js','rules.js','book.js']
js='\n'.join(open(f).read() for f in order)
html=open('shell.html').read().replace('/*SCRIPTS*/',js)
open('index.html','w').write(html)
print(len(html))
