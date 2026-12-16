"""Write the Class1LearnFun launcher icon into the Capacitor Android project (all densities + adaptive icon)."""
import os, sys
from PIL import Image
src = Image.open(sys.argv[1]).convert('RGBA')
res = sys.argv[2]  # .../android/app/src/main/res
BG = '#FFD54F'
legacy = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
for d, s in legacy.items():
    folder = os.path.join(res, 'mipmap-' + d)
    os.makedirs(folder, exist_ok=True)
    ic = src.resize((s, s), Image.LANCZOS)
    ic.save(os.path.join(folder, 'ic_launcher.png'))
    ic.save(os.path.join(folder, 'ic_launcher_round.png'))
    fs = s * 108 // 48          # adaptive canvas is 108dp
    inner = s * 76 // 48        # picture fills the middle 76dp
    fg = Image.new('RGBA', (fs, fs), (0, 0, 0, 0))
    pic = src.resize((inner, inner), Image.LANCZOS)
    fg.paste(pic, ((fs - inner) // 2, (fs - inner) // 2), pic)
    fg.save(os.path.join(folder, 'c1lf_foreground.png'))
for stale in ('drawable-v24/ic_launcher_foreground.xml', 'drawable-anydpi-v24/ic_launcher_foreground.xml', 'drawable/ic_launcher_foreground.xml'):
    p = os.path.join(res, stale)
    if os.path.exists(p):
        os.remove(p)
os.makedirs(os.path.join(res, 'values'), exist_ok=True)
with open(os.path.join(res, 'values', 'c1lf_icon_bg.xml'), 'w') as f:
    f.write(f'<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="c1lf_icon_bg">{BG}</color></resources>\n')
xml = ('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
       '  <background android:drawable="@color/c1lf_icon_bg"/>\n  <foreground android:drawable="@mipmap/c1lf_foreground"/>\n</adaptive-icon>\n')
os.makedirs(os.path.join(res, 'mipmap-anydpi-v26'), exist_ok=True)
for n in ('ic_launcher.xml', 'ic_launcher_round.xml'):
    with open(os.path.join(res, 'mipmap-anydpi-v26', n), 'w') as f:
        f.write(xml)
print('icons written')
