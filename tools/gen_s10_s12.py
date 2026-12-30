"""Makes the Arcade tutorials of sessions 10-12 from the previous versions: python3 tools/gen_s10_s12.py
MakeCode caches a tutorial by file name, so every edit = new suffix in FILES + new link in activities/games/js/content.js."""
import base64, json, re

# '.' water  '#' coral (wall)  '$' treasure  's' hero start (water)
WORLD = ['....##....', 's.....#...', '.##..#....', '.#....#...', '.#.......$', '...##.....', '.#....#...', '.#..###...']  # same map as session 9
FLOOR = '#' * 10  # row 7 is half off the 120px screen: a ready sea floor, so no strawberry can appear where the hero can't go
EMPTY = ['.' * 10] * 7 + [FLOOR]
LOCKED = ['....##....', 's.....#...', '.##..#....', '.#....#...', '.#.#......', '..#$#.....', '...#..#...', FLOOR]

def check(rows, sharks, treasure_locked=False):
    assert len(rows) == 8 and all(len(r) == 10 for r in rows)
    # a shark is 2 tiles wide on col 8 of a random row: cols 7-9 must be water in those rows
    assert all(rows[r][c] != '#' for r in range(sharks) for c in (7, 8, 9)), 'coral in the sharks\' lane'
    free = lambda x, y: all(rows[yy // 16][xx // 16] != '#' for xx in (x, x + 15) for yy in (y, y + 15))
    seen, todo = {(0, 16)}, [(0, 16)]
    while todo:
        x, y = todo.pop()
        for p in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= p[0] <= 144 and 0 <= p[1] <= 104 and p not in seen and free(*p):
                seen.add(p); todo.append(p)
    touch = lambda c, r: any(abs(x - c * 16) < 16 and abs(y - r * 16) < 16 for x, y in seen)
    for r in range(8):
        for c in range(10):
            if rows[r][c] in '.s': assert touch(c, r), f'strawberry unreachable at {c},{r}'
            if rows[r][c] == '$': assert touch(c, r) != treasure_locked, 'treasure'

def tilemap(md, rows, name):
    flat = ''.join(rows)
    tiles = '0a000800' + bytes({'#': 1, '$': 2}.get(c, 0) for c in flat).hex()
    walls = bytearray(40)
    for i, c in enumerate(flat):
        if c == '#': walls[i >> 1] |= 2 << (4 * (i & 1))  # row by row, low half first
    old = re.search(r'setCurrentTilemap\(tilemap`(\w+)`\)', md).group(1)
    md = md.replace(old, name)
    data = base64.b64encode(('10' + tiles + walls.hex()).encode()).decode()
    md, a = re.subn(r'(application/mkcd-tilemap\\",\\n\s*\\"data\\": \\")[^\\]+', lambda m: m[1] + data, md)
    art = ''.join(' '.join('2' if c == '#' else '.' for c in r) + r' \n' for r in rows)
    md, b = re.subn(r'hex`0a0008[0-9a-f]+`, img`\\n.*?`', lambda m: f'hex`{tiles}`, img`\\n{art}`', md)
    assert a == b == 1
    return md

def put(md, old, new):
    assert md.count(old) == 1, old
    return md.replace(old, new)

def step(title, why, how, ok, extra=''):
    rtl = lambda s: f'\u2067{s}\u2069'
    out = [f'## {rtl(title)}', '', rtl('🎯 ' + why), '', '---', '', rtl('🛠️ **اعمل كده**'), '']
    for h in how: out += [rtl('• ' + h), '']
    if extra: out += [extra, '']
    out += ['', '---', '', rtl('✅ **اتأكد**'), '']
    for h in ok: out += [rtl('• ' + h), '']
    return '\n'.join(out) + '\n'

def dialog(title, lines):
    rtl = lambda s: f'\u2067{s}\u2069'
    return f'## {rtl(title)} @showdialog\n\n' + '\n\n'.join(rtl(l) for l in lines) + '\n\n'

IMG = '![خريطتك بالأرقام](https://mohamed-abdelkarem.github.io/academy/activities/games/img/mygame-grid1.png)'
MYGAME = '# لعبتك إنت\n\n### @explicitHints true\n\n' + dialog('لعبتك إنت 🎮', [
    'سُلحفى بيقول: اللعبة دي بقت **بتاعتك** إنت',
    'النهارده إنت **المصمّم**: القروش والأرواح والفراولة جاهزين 🦈',
    'بس الخريطة فاضية… مستنية عالمك ✏️']) + '---\n\n' + step(
    'ارسم عالمك 🪸', 'نصمّم العالم: فين الشعاب؟ وفين الكنز؟', [
        'جوّه **on start** دوس على صورة الخريطة في **set tilemap to**',
        'اختار الشعاب 🪸 من **My Tiles** وارسم بيها طريقك (الصف اللي تحت قاع البحر، جاهز)',
        'اختار الكنز 🧰 وحطّه في مكان مش سهل',
        '⚠️ سيب آخر 3 أعمدة على اليمين من غير شعاب: ده طريق القروش 🦈',
        'دوس **Done**'],
    ['العب وروح ناحية شعابة… سُلحفى وقف؟ ولا عدّى منها؟! 🤔'], IMG) + step(
    'الشكل مش حيطة 🧱', 'الشعاب اللي رسمتها **شكل بس**… محتاجة **حيطة** كمان عشان توقّف سُلحفى', [
        'دوس على صورة الخريطة تاني',
        'دوس مربع الحيطة جنب الألوان (لو وقفت عليه بالماوس يكتب **Draw walls**)',
        'ارسم فوق نفس الشعاب اللي رسمتها',
        'دوس **Done**'],
    ['العب: الشعاب بقت توقّف سُلحفى؟ 🎉']) + step(
    'البداية ⭐', 'إنت اللي تقرر سُلحفى يبدأ فين', [
        'اختار مربع مية 🌊 بعيد عن القروش',
        '✋ قبل ما تغيّر حاجة: قول عنوانه لزميلك (col و row)',
        'جوّه **on start** لاقي **place mySprite on top of tilemap col 0 row 1**',
        'غيّر **col** و **row** للعنوان اللي قلته'],
    ['دوس على شاشة اللعبة وبعدين 🔄: ظهر في المكان اللي اخترته؟',
     '⚠️ ظهر جوّه شعاب ومش بيتحرك؟ عِدّ تاني: col من الشمال ➡️، و row من فوق ⬇️، والعدّ بيبدأ من **الصفر**']) + step(
    'جرّب لعبتك 🎮', 'المصمّم بيلعب لعبته الأول: **تتكسب**؟', [
        '✋ قبل ما تلعب: تفتكر أصعب حتة في عالمك فين؟ (افتكرها… هنحتاجها بعد شوية 😉)',
        'العب لحد ما توصل للكنز 🧰'],
    ['وصلت؟ 🎉',
     '⚠️ مفيش طريق للكنز؟ انقل الكنز لمربع تقدر توصله']) + dialog('برافو يا مصمّم! 🎉', [
    'عالمك بقى لعبة 🗺️',
    'خلّصت بدري؟ افتح **🎨 خلّيها بتاعتك** في صفحة الورشة: أول فكرة بطلك 🦸'])

GHOST = '''let mySprite: Sprite = null
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
game.splash("My Game")
scene.cameraFollowSprite(mySprite)
mySprite.sayText("YUM!")
mySprite.changeScale(1, ScaleAnchor.Middle)
info.changeLifeBy(1)
scene.cameraShake(4, 500)
music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
'''  # every block that the pages of sessions 10-12 ask for (the kids stay in this project until session 12)

FILES = ['arcade-mygame7.md', 'arcade-mygame-bug7.md', 'arcade-hard-bug5.md', 'arcade-boss-bug5.md']

def main():
    read = lambda f: open(f, encoding='utf8').read()
    pause = lambda md: put(md, 'pause(500)', 'pause(100)')
    rows6 = lambda md: put(md, 'randint(0, 7)', 'randint(0, 6)')
    a = read('arcade-mygame6.md')
    a = MYGAME + a[a.index('---\n\n```template'):]
    a = re.sub(r'(```ghost\n).*?(```)', lambda m: m[1] + GHOST + m[2], a, flags=re.S)
    check(EMPTY, 7); a = rows6(pause(tilemap(a, EMPTY, 'myWorld7')))
    b = read('arcade-mygame-bug6.md')
    check(LOCKED, 7, treasure_locked=True); b = rows6(pause(tilemap(b, LOCKED, 'closedWorld7')))
    for c, r in ((3, 4), (2, 5), (4, 5), (3, 6)):  # opening any one coral frees the treasure
        check([''.join('.' if (x, y) == (c, r) else t for x, t in enumerate(row)) for y, row in enumerate(LOCKED)], 7)
    check(WORLD, 8)
    c = pause(tilemap(read('arcade-hard-bug4.md'), WORLD, 'hardWorld5'))
    d = pause(tilemap(read('arcade-boss-bug4.md'), WORLD, 'bossWorld5'))
    for f, md in zip(FILES, (a, b, c, d)): open(f, 'w', encoding='utf8').write(md)
    p = json.loads(read('pxt.json'))
    p['files'] += [f for f in FILES if f not in p['files']]
    json.dump(p, open('pxt.json', 'w', encoding='utf8'), indent=4, ensure_ascii=False)

if __name__ == '__main__':
    main()
    print('ok', *FILES)
