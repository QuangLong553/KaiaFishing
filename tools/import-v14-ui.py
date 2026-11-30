import argparse
import io
import json
from pathlib import Path
from zipfile import ZipFile
from PIL import Image

ART = {
    'panel':'k-panel','window':'nv-khung','button':'nv-nut','button-gold':'nv-nut-vang',
    'slot':'nv-tab','toast':'hd-thong-bao','bag':'ic-tui','shop':'ic-cho',
    'book':'ic-nhat-ky','clothes':'ic-thoi-trang','account':'ic-nhan','map':'ic-ban-do',
    'home':'ic-dong-phu','fish':'nv-tab-ca','ore':'ic-linh-thach','bug':'ic-linh-thu',
    'bell':'ic-chuong','sound':'k-nut-loa','muted':'k-nut-loa-tat','close':'ic-dong',
    'success':'ic-ok','warning':'ic-nhiem-vu','error':'ic-xoa','head':'ic-mu',
    'top':'ic-giap','pants':'vk-thanh-moc-quan','boots':'ic-giay',
    'back':'ic-phap-bao','accessory':'ic-ngoc-boi','rod':'vk-truc-can',
    'rod-wooden':'vk-truc-can','rod-feline':'vk-thanh-dang-can','rod-duck':'vk-han-thiet-can',
    'rod-toy':'vk-ngoc-linh-can','rod-neon':'vk-thien-tam-can','rod-pro':'vk-long-cot-can',
    'rod-golden':'vk-dinh-hai-can','rod-mechashark':'vk-long-cot-can'
}
parser=argparse.ArgumentParser()
parser.add_argument('source')
parser.add_argument('--output',default='assets/ui14')
args=parser.parse_args()
out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
with ZipFile(args.source) as z:
    manifest=next(x for x in z.namelist() if x.endswith('/data/art.json'))
    root=manifest[:-len('data/art.json')]
    sprites=json.loads(z.read(manifest))['sprites']
    for name,key in ART.items():
        item=sprites['ui.'+key]
        image=Image.open(io.BytesIO(z.read(root+item['file']))).convert('RGBA')
        image.save(out/(name+'.webp'),lossless=True,method=6)
print(f'{len(ART)} ảnh giao diện đã nhập')
