# عالم سُلحفى

### @explicitHints true

## ⁧عالم سُلحفى 🗺️⁩ @showdialog

⁧دي لعبة القروش بتاعة الحصة اللي فاتت 🦈… بس النهارده بقت في **عالم**⁩

⁧فيه **شعاب مرجانية** 🪸 و **رمل** 🏖️ و **كنز** 🧰 مستخبي⁩

⁧لمساتك القديمة لسه محفوظة في **My Projects**⁩

---

## ⁧جرّب الأول 👀⁩

⁧🎯 قبل ما نكتب حاجة، نشوف العالم الجديد بيعمل إيه في اللعبة⁩

---

⁧🛠️ دوس 🔄 الصغير تحت الشاشة⁩

⁧جرّب تحرّك سُلحفى بالأسهم ⬅️➡️⬆️⬇️⁩


---

⁧✅ سُلحفى عرف يتحرك؟ 🤔⁩

⁧والقروش راحت فين؟ قول لزميلك شفت إيه⁩

## ⁧الخريطة 🗺️⁩

⁧🎯 **Tilemap** يعني **خريطة البلاطات**: الشاشة متقسّمة **مربعات**، وكل مربع **بلاطة**⁩

⁧بلاطة الشعاب 🪸 **حيطة** (**Wall**): محدش يعدّي منها… حتى سُلحفى!⁩

⁧وسُلحفى بيبدأ في نص الشاشة… فوق حيطة 😅⁩

---

⁧🛠️ جوّه **on start** لاقي البلوك **set tilemap to**⁩

⁧دوس على **صورة الخريطة** الصغيرة اللي فيه⁩

⁧👀 اتفرج بس، ماتغيّرش حاجة⁩

⁧دوس **Done**⁩


---

⁧✅ عِدّ: الخريطة عرضها كام مربع؟ وطولها كام؟⁩

## ⁧ابدأ على الرمل 🏖️⁩

⁧🎯 عايزين سُلحفى يبدأ على **الرمل** 🏖️ بدل الحيطة⁩

⁧الفراولة كمان بتطلع على الرمل 🍓 بنفس البلوك⁩

---

⁧🛠️ افتح قسم ``||scene:Scene||`` يعني ``||scene:المشهد||``⁩

⁧اسحب **place mySprite on top of random**⁩

⁧⚠️ حطّه **تحت** آخر بلوك جوّه **on start**⁩

⁧دوس على **المربع** اللي في البلوك⁩

⁧اختار بلاطة **الرمل** 🏖️ (لو مش ظاهرة، دوس **My Tiles**)⁩


---

⁧✅ دوس 🔄: سُلحفى بدأ على الرمل وبقى يتحرك؟ 🐢⁩

```diffblocks
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanWorld1`)
let mySprite = sprites.create(img`
    . . . . . . 7 7 7 7 . . . . . .
    . . . . . . f 7 7 f . . . . . .
    . . . . . . 7 7 7 7 . . . . . .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . . . . . . . 7 7 . . . . . . .
    . . . . . . . 7 . . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
info.setLife(3)
----------
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanWorld1`)
let mySprite = sprites.create(img`
    . . . . . . 7 7 7 7 . . . . . .
    . . . . . . f 7 7 f . . . . . .
    . . . . . . 7 7 7 7 . . . . . .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . . . . . . . 7 7 . . . . . . .
    . . . . . . . 7 . . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
info.setLife(3)
tiles.placeOnRandomTile(mySprite, sprites.builtin.oceanSand8)
```

## ⁧الشعاب بتحميك 🪸⁩

⁧🎯 القروش بتخبط في الشعاب وتفضل متكوّمة جنبها⁩

⁧عايزين القرش **يختفي** لما يخبط في حيطة: كده الشعاب **تحمي** سُلحفى⁩

---

⁧🛠️ من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب **set mySprite auto destroy ON**⁩

⁧حطّه **تحت** set velocity (جوّه الساعة ⏰)⁩

⁧دوس على **mySprite** واختار **shark**⁩

⁧دوس على **auto destroy** واختار **destroy on wall**⁩


---

⁧✅ القرش لما يخبط في الشعاب بيختفي؟ 💨⁩

⁧استخبى ورا الشعاب… القروش وصلت لك؟⁩

```diffblocks
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
    shark.setVelocity(-50, 0)
})
----------
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
    shark.setVelocity(-50, 0)
    shark.setFlag(SpriteFlag.DestroyOnWall, true)
})
```

## ⁧الكنز 🧰⁩

⁧🎯 لما سُلحفى يوصل **للكنز** ← **يكسب** 🏆⁩

⁧ده **Event** (حدث) جديد: **لما** سُلحفى يقف على بلاطة معيّنة⁩

---

⁧🛠️ من قسم ``||scene:Scene||`` يعني ``||scene:المشهد||`` اسحب بلوك كبير **جديد**:⁩

**on sprite of kind Player overlaps at location**

⁧حطّه في **حتة فاضية**⁩

⁧دوس على **المربع** اللي فيه واختار **الكنز** 🧰⁩

⁧من قسم ``||game:Game||`` يعني ``||game:اللعبة||`` اسحب **game over**⁩

⁧حطّه **جوّه** البلوك الكبير⁩

⁧خلّيه **WIN** 🏆⁩


---

⁧✅ وصّل سُلحفى للكنز… ظهر **You Win**؟ 🎉⁩

```blocks
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
```

## ⁧العب! 🎮⁩

⁧🎯 اللعبة كاملة: عالم، وقروش، وأرواح، وكنز⁩

---

⁧🛠️ وصّل سُلحفى للكنز 🧰 قبل ما الأرواح تخلص ❤️⁩

⁧استخدم الشعاب 🪸 تستخبى من القروش⁩


---

⁧✅ كسبت؟ قول لزميلك: أسهل طريق للكنز منين؟⁩

## ⁧برافو! 🎉⁩ @showdialog

⁧بقيت **صانع عوالم** 🗺️⁩

⁧رسمت لعبتك على **خريطة بلاطات**، والشعاب بقت **حيطة** بتحميك 🪸⁩

⁧وفي الورشة: ارسم **عالمك إنت** بنفسك ✏️⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanWorld1`)
let mySprite = sprites.create(img`
    . . . . . . 7 7 7 7 . . . . . .
    . . . . . . f 7 7 f . . . . . .
    . . . . . . 7 7 7 7 . . . . . .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 6 6 e 6 6 e 6 6 6 . . .
    . . . 6 e 6 6 e e 6 6 e 6 . . .
    . . 7 6 6 e 6 6 6 6 e 6 6 7 . .
    . 7 7 7 6 6 e 6 6 e 6 6 7 7 7 .
    . 7 7 . . 6 6 6 6 6 6 . . 7 7 .
    . . . . . . . 7 7 . . . . . . .
    . . . . . . . 7 . . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.startEffect(effects.bubbles, 500)
})
strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
tiles.placeOnRandomTile(strawberry, sprites.builtin.oceanSand8)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    tiles.placeOnRandomTile(strawberry, sprites.builtin.oceanSand8)
})
info.onScore(5, function () {
    game.gameOver(true)
})
info.setLife(3)
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
    shark.setVelocity(-50, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
```

```ghost
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`oceanWorld1`)
tiles.placeOnRandomTile(mySprite, sprites.builtin.oceanSand8)
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
mySprite.setFlag(SpriteFlag.DestroyOnWall, true)
scene.cameraFollowSprite(mySprite)
tiles.setTileAt(location, sprites.builtin.oceanSand8)
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"oceanWorld1\": {\n        \"id\": \"oceanWorld1\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDEwMTAwMDAwMzAwMDMwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDEwMDAzMDEwMDAwMDAwMDAwMDEwMDAwMDAwMTAwMDEwMTAwMDAwMTAwMDAwMDAwMDMwMDAwMDIwMDAwMDMwMTAxMDAwMDAxMDAwMDAwMDEwMDAwMDAwMDAxMDAwMzAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDAwMDAwMjIwMjAyMDAwMjAwMDAwMDAwMjAwMDAyMDAyMDIwMDIyMjAwMjAwMDAwMDAwMjAwMjAyMDAwMjAyMDAwMDAwMDAwMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\",\n            \"sprites.builtin.oceanSand8\"\n        ],\n        \"displayName\": \"oceanWorld1\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"oceanWorld1\":\n            case \"oceanWorld1\":return tiles.createTilemap(hex`0a0008000000000001010000030003000000000000000100000101000301000000000001000000010001010000010000000003000002000003010100000100000001000000000100030000000000010100000000`, img`\n. . . . 2 2 . . . . \n. . . . . . . . 2 . \n. 2 2 . . 2 . . . . \n. 2 . . . 2 . 2 2 . \n. 2 . . . . . . . . \n. . . 2 2 . . 2 . . \n. 2 . . . . 2 . . . \n. . . . 2 2 . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed,sprites.builtin.oceanSand8], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
