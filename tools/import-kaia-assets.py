import sys,zipfile,json,base64,io
from pathlib import Path
from PIL import Image
z=zipfile.ZipFile(sys.argv[1]);manifest=json.loads(z.read('assets/manifest.json'));sprites=[s for group in manifest['categories'].values() for s in group]
shards=[{} for _ in range(8)];sizes=[0]*8
for item in sprites:
 im=Image.open(io.BytesIO(z.read(item['file']))).convert('RGBA');im.thumbnail((512,512));out=io.BytesIO();im.save(out,format='WEBP',quality=88,method=6);raw=base64.b64encode(out.getvalue()).decode();n=min(range(8),key=lambda i:sizes[i]);shards[n][item['id']]=raw;sizes[n]+=len(raw)
for i,items in enumerate(shards):Path('assets/sprites-'+str(i)+'.js').write_text('window.KaiaAssetData=Object.assign(window.KaiaAssetData||{},'+json.dumps(items,separators=(',',':'))+');\n')
print(json.dumps({'sprites':len(sprites),'shard_bytes':sizes,'total':sum(sizes)}))
