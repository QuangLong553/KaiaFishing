import argparse
import hashlib
import json
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PARSER = argparse.ArgumentParser()
PARSER.add_argument('--research', type=Path, required=True)
PARSER.add_argument('--require-complete', action='store_true')
ARGS = PARSER.parse_args()
OUT = ROOT / 'assets/v23'
(OUT / 'fish').mkdir(parents=True, exist_ok=True)
PLAN = json.loads((ARGS.research / 'qut-selected.json').read_text())
PREVIOUS = {s['id']:s for s in json.loads((OUT / 'sprites.json').read_text())} if (OUT / 'sprites.json').exists() else {}
GENERATED = {}
for path in sorted((ARGS.research / 'generated').glob('*.json')):
    try:
        record = json.loads(path.read_text())
    except json.JSONDecodeError:
        continue
    if 'classId' in record:
        GENERATED[str(record['classId'])] = record
    else:
        GENERATED.update(record)

UNKNOWN = {1: 'Lục Sa Điệp Ngư', 144: 'Bạch Đới Kỳ Ngư', 329: 'Xích Vân Linh Ngư', 358: 'Ngân Diệp Du Ngư'}
SPECIAL = {
    'rhincodon_typus': (7, 'supreme', 800, 1800, 'shark', 'undertow', '#94e6ed'),
    'istiophorus_platypterus': (7, 'legendary', 200, 440, 'sailfish', 'sail', '#82d9ff'),
    'epinephelus_lanceolatus': (7, 'vip', 170, 420, 'grouper', 'boulder', '#c9c08d'),
    'carcharhinus_obscurus': (7, 'epic', 230, 480, 'shark', 'undertow', '#a7b8f4'),
    'notorynchus_cepedianus': (7, 'legendary', 180, 370, 'shark', 'undertow', '#b1c6d5'),
    'stegostoma_fasciatum': (6, 'vip', 160, 350, 'shark', 'undertow', '#f1d49c'),
    'gymnosarda_unicolor': (6, 'rare', 100, 260, 'tuna', 'current', '#79daf5'),
    'sphyraena_barracuda': (6, 'rare', 90, 230, 'barracuda', 'current', '#b9e9de'),
    'thunnus_albacares': (6, 'vip', 120, 280, 'tuna', 'current', '#fce29c'),
    'thunnus_alalunga': (6, 'rare', 85, 170, 'tuna', 'current', '#b0d9ed'),
}
SHARKS = {'carcharhinus', 'centroscymnus', 'negaprion', 'pseudocarcharias', 'rhizoprionodon', 'triaenodon'}
TINY = {'corythoichthys', 'dunckerocampus', 'labroides', 'pseudanthias', 'cirrhilabrus', 'wetmorella', 'suezichthys', 'stolephorus', 'retropinna', 'thalassoma', 'halichoeres'}
FLAT = {'bothus', 'brachirus', 'pardachirus', 'pseudorhombus', 'paraplagusia', 'cynoglossus', 'samaris', 'samariscus', 'soleichthys', 'psettodes'}
GROUPER = {'epinephelus', 'cephalopholis', 'plectropomus', 'centropogon', 'anyperodon', 'trachypoma', 'variola'}
DEEP = {'beryx', 'cryptops', 'harriotta', 'promethichthys', 'ruvettus', 'centroscymnus'}
RARE = ['common', 'uncommon', 'rare', 'vip', 'legendary', 'epic', 'mythic', 'supreme']


def definition(row):
    label = row['label'].lower().removesuffix('_quoy')
    genus = label.split('_')[0]
    seed = int(hashlib.sha256(label.encode()).hexdigest()[:8], 16)
    name = UNKNOWN.get(row['classId'], label.replace('_', ' ').capitalize())
    if label in SPECIAL:
        shadow, rarity, minimum, maximum, family, effect, color = SPECIAL[label]
    elif genus in SHARKS:
        shadow, rarity, minimum, maximum, family, effect, color = 6, 'vip', 120, 240 + seed % 100, 'shark', 'undertow', '#a9d4e9'
    elif genus in GROUPER:
        shadow = 3 + seed % 3
        rarity = {3: 'uncommon', 4: 'rare', 5: 'vip'}[shadow]
        minimum, maximum, family, effect, color = shadow * 9, shadow * 23 + seed % 35, 'grouper', 'boulder', '#ddc69c'
    elif genus in TINY:
        shadow = 1 + seed % 3
        rarity = 'common' if shadow <= 2 else 'uncommon'
        minimum, maximum, family, effect, color = 4 + shadow * 3, 15 + shadow * 10 + seed % 12, 'reef', 'surge', '#9ee7ce'
    elif genus in FLAT or row['classId'] == 1:
        shadow = 2 + seed % 3
        rarity = ['common', 'uncommon', 'rare'][shadow - 2]
        minimum, maximum, family, effect, color = shadow * 8, shadow * 21 + seed % 20, 'flatfish', 'surge', '#d9d19c'
    elif genus in {'sphyraena', 'scomberomorus', 'scomberoides', 'seriola', 'seriolina', 'elagatis', 'sarda', 'gymnosarda'}:
        shadow, rarity, minimum, maximum, family, effect, color = 5, 'rare', 55, 145 + seed % 50, 'tuna', 'current', '#a5e5e7'
    else:
        shadow = 2 + seed % 4
        rarity = {2: 'common', 3: 'uncommon', 4: 'rare', 5: 'vip'}[shadow]
        minimum, maximum, family, effect, color = shadow * 7, shadow * 22 + seed % 35, 'reef', 'surge', '#8cddda'
    time = 'night' if genus in DEEP else 'all'
    locations = ['boat', 'deep'] if shadow >= 6 or genus in DEEP else ['beach', 'boat'] if shadow <= 3 else ['beach', 'boat', 'deep']
    if label == 'retropinna_semoni':
        locations = ['camp', 'pool']
    elif genus in {'mugil', 'valamugil', 'liza'}:
        locations = ['beach', 'camp']
    price = round(([0, 18, 45, 110, 310, 780, 2400, 7600][shadow]) * (1 + RARE.index(rarity) * .1))
    fish_id = 'qut_' + label.replace('-', '_')
    return {'id': fish_id, 'name': name, 'scientificName': '' if row['classId'] in UNKNOWN else label.replace('_', ' ').capitalize(),
            'sourceLabel': row['label'], 'sourceClass': row['classId'], 'rarity': rarity, 'shadow': shadow, 'price': price,
            'minCm': minimum, 'maxCm': maximum, 'locs': locations, 'time': time, 'emoji': '🦈' if family == 'shark' else '🐟',
            'family': family, 'catchEffect': effect, 'catchColor': color, 'series': 'qut-kaggle', 'sizeBasis': 'game-balance',
            'asset': './assets/v23/fish/' + fish_id + '.webp', 'assetFacing': 'right'}


fish, sprites = [], []
for row in PLAN:
    item = definition(row)
    fish.append(item)
    source = GENERATED.get(str(row['classId']))
    if not source:
        continue
    path = Path(source['pathGenerated'])
    target = OUT / 'fish' / (item['id'] + '.webp')
    generated_hash = hashlib.sha256(path.read_bytes()).hexdigest()
    facing = source.get('generatedFacing', 'left')
    previous = PREVIOUS.get(item['id'], {})
    if not target.exists() or previous.get('generatedSha256') != generated_hash or previous.get('generatedFacing') != facing:
        im = Image.open(path)
        visible = im.getchannel('A').point(lambda value: 255 if value > 32 else 0).getbbox()
        if not visible:
            raise ValueError('Empty fish sprite: ' + item['id'])
        left, top, right, bottom = visible
        margin = 10
        left, top = max(0, left - margin), max(0, top - margin)
        right, bottom = min(im.width, right + margin), min(im.height, bottom + margin)
        maximum = '900x640>' if item['shadow'] >= 6 else '640x420>' if item['shadow'] >= 4 else '480x360>'
        subprocess.run(['magick', str(path), '-crop', f'{right-left}x{bottom-top}+{left}+{top}', '+repage',
                        *(['-flop'] if facing == 'left' else []), '-resize', maximum, '-bordercolor', 'none', '-border', '6', '-quality', '88', str(target)], check=True)
    final = Image.open(target)
    bounds = final.getchannel('A').point(lambda value: 255 if value > 32 else 0).getbbox()
    sprites.append({'id': item['id'], 'width': final.width, 'height': final.height, 'bounds': bounds,
                    'bytes': target.stat().st_size, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest(),
                    'generatedFacing': facing, 'generatedSha256': generated_hash,
                    'sourceFile': row['sourceFile'], 'sourceSha256': hashlib.sha256(Path(row['path']).read_bytes()).hexdigest(),
                    'processing': 'Built-in image generation: background extraction; native crop, orientation and WebP encoding',
                    'prompt': 'Isolate this exact ' + row['label'].replace('_', ' ') + ' fish. Preserve anatomy, colors, pattern, fins and tail. Genuine transparency, full body, head left, small margin, no water, objects, text or decoration.'})

payload = {'version': 23, 'dataset': 'sripaadsrinivasan/fish-species-image-data', 'datasetVersion': 1,
           'source': 'https://www.kaggle.com/datasets/sripaadsrinivasan/fish-species-image-data',
           'license': 'CC BY-SA 3.0', 'fish': fish}
(OUT / 'catalog.json').write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n')
(OUT / 'catalog.js').write_text('window.KaiaFishExpansion=' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';\n')
(OUT / 'sprites.json').write_text(json.dumps(sprites, ensure_ascii=False, indent=2) + '\n')
(OUT / 'excluded.json').write_text((ARGS.research / 'qut-excluded.json').read_text())
print(json.dumps({'catalog': len(fish), 'sprites': len(sprites), 'pending': len(fish) - len(sprites), 'large': sum(f['shadow'] >= 6 for f in fish)}))
if ARGS.require_complete and len(sprites) != len(fish):
    raise SystemExit('Unprocessed fish remain; do not publish yet.')
