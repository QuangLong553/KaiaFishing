import json,sys,zipfile,io
from pathlib import Path
from PIL import Image
src=zipfile.ZipFile(sys.argv[1]);base='Pixel2D-TuTien-FULL-SRC/'
art=json.loads(src.read(base+'data/art.json'))['sprites'];mobs=json.loads(src.read(base+'data/mobs.json'))
keys=[k for k in art if k.startswith('mob.')]
keys += [k for k in art if k.startswith(('ground.','tile.','house.','prop.','dp.'))]
keys += [k for k in art if k.startswith('tk.') and any(t in k for t in ['cay-','nha-','hoa-','den-','cong-','da-','gieng','ruong','bui-co','cot-den','thac','cau-'])]
keys += ['hero.nam','hero.nu','npc.lao-nong','npc.tho-moc','npc.thuong-nhan']
keys += [k for k in art if k.startswith('ui.vk-') and any(t in k for t in ['cay-linh-thao','cay-non-linh','cay-hong-qua','cay-kim-tieu','cay-tu-van','cay-thai-hu','cay-linh-dau','linh-mach','go','thach'])]
keys=list(dict.fromkeys(k for k in keys if k in art))
atlas=Image.new('RGBA',(2048,8192));x=y=row=0;entries={}
for key in keys:
 a=art[key];im=Image.open(io.BytesIO(src.read(base+a['file']))).convert('RGBA');frames=min(a['frames'],6 if key.startswith(('mob.','hero.')) else 3);w,h=a['w'],a['h']
 if w*frames>2000:frames=1
 strip=im.crop((0,0,w*frames,h))
 if x+strip.width+2>2048:x=0;y+=row+2;row=0
 atlas.paste(strip,(x,y));entries[key]={'x':x,'y':y,'w':w,'h':h,'frames':frames};x+=strip.width+2;row=max(row,h)
atlas=atlas.crop((0,0,2048,y+row+2));out=Path('assets/v13');out.mkdir(parents=True,exist_ok=True);atlas.save(out/'world.webp',lossless=True,method=6)
monsters=[]
for i,k in enumerate(k for k in keys if k.startswith('mob.')):
 d=mobs.get(k[4:],{});kind='slide' if d.get('look') in ['wing','mage'] else 'jump' if d.get('look') in ['wolf','slime','beetle','snake','pumpkin','snowman'] else 'block'
 monsters.append({'id':k[4:],'name':d.get('name',k[4:]),'art':k,'kind':kind,'variant':0,'color':d.get('color','#b48be8')})
families=[('lang','Lang','mob.hu-khong-cu-thu'),('xa','Xà','mob.nham-xa'),('diep','Điệp','mob.hac-diep'),('ma','Ma','mob.ma-ton'),('thu','Thụ','mob.co-thu-yeu-vuong'),('trung','Trùng','mob.kim-giap-vuong'),('linh','Linh','mob.moc-linh-vuong'),('khui','Khôi','mob.nham-giap-thu'),('hon','Hồn','mob.tam-ma'),('nhan','Nhãn','mob.hac-cuc-ma-chung')]
forms=[('tam-thu','Tam Thủ','block'),('bach-nhan','Bách Nhãn','block'),('luc-duc','Lục Dực','slide'),('da-tuc','Đa Túc','jump')]
for f,label,a in families:
 for v,(vid,vl,kind) in enumerate(forms,1):monsters.append({'id':vid+'-'+f,'name':vl+' '+label,'art':a,'kind':kind,'variant':v,'color':['#dba0f0','#e89d7b','#8cd7e8','#c4d47a'][v-1]})
assert len(monsters)==100
(out/'manifest.js').write_text('window.KaiaExpansionData='+json.dumps({'art':entries,'monsters':monsters,'source':'Pixel2D-TuTien-FULL-SRC, assets(1).zip'},ensure_ascii=False,separators=(',',':'))+';\n')
print(json.dumps({'sprites':len(entries),'monsters':len(monsters),'atlas':atlas.size,'bytes':(out/'world.webp').stat().st_size}))
