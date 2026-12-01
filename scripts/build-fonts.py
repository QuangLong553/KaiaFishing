from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
import json,sys
root=Path(__file__).resolve().parents[1]/'assets/fonts';root.mkdir(parents=True,exist_ok=True);source_dir=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/usr/share/fonts/truetype/noto');license_path=Path(sys.argv[2]) if len(sys.argv)>2 else Path('/usr/share/doc/fonts-noto-core/copyright');rows=[]
ranges=[(0,0x24f),(0x300,0x36f),(0x1e00,0x1eff),(0x2000,0x206f),(0x20a0,0x20cf),(0x2100,0x214f),(0x2190,0x21ff),(0x25a0,0x27bf),(0xfeff,0xfeff),(0xfffd,0xfffd)];points={p for a,b in ranges for p in range(a,b+1)}
for family,alias in [('NotoSans','KaiaText'),('NotoSerif','KaiaDisplay')]:
 for weight,label in [(400,'Regular'),(700,'Bold')]:
  source=source_dir/(family+'-'+label+'.ttf');font=TTFont(source);options=subset.Options();options.flavor='woff';options.layout_features=['*'];options.name_IDs=['*'];sub=subset.Subsetter(options=options);sub.populate(unicodes=points);sub.subset(font);font.flavor='woff';out=root/(family+'-'+label+'.woff');font.save(out);cmap=font.getBestCmap();rows.append({'family':alias,'weight':weight,'file':out.name,'bytes':out.stat().st_size,'codepoints':len(cmap),'gpos':'GPOS' in font,'gsub':'GSUB' in font});font.close()
text=license_path.read_text();section=text.split('License: OFL-1.1\n PREAMBLE',1)[1].split('\nLicense: GPL-',1)[0];lines=['PREAMBLE']+[line[1:]if line.startswith(' ')else line for line in section.splitlines()];license='Copyright 2010, 2012–2020 Google Inc.\nCopyright 2015–2020 Google LLC.\n\nSIL OPEN FONT LICENSE Version 1.1\n\n'+'\n'.join('' if line=='.'else line for line in lines);(root/'OFL.txt').write_text(license+'\n');(root/'manifest.json').write_text(json.dumps({'source':'Noto Sans and Noto Serif from fonts-noto-core; SIL OFL 1.1','fonts':rows},indent=2)+'\n');print(json.dumps(rows))
