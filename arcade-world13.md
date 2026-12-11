# عالم سُلحفى

### @explicitHints true

## ⁧عالم سُلحفى 🗺️⁩ @showdialog

⁧دي لعبة القروش **الأساسية** بتاعة الحصة اللي فاتت 🦈… بس النهارده بقت في **عالم**⁩

⁧فيه **شعاب مرجانية** 🪸 و **كنز** 🧰 مستخبي⁩

⁧لعبتك القديمة بحاجاتك محفوظة في **My Projects**، وفي 🎨 تقدر ترجّع منها حاجة⁩

⁧⚠️ القروش هتهجم على سُلحفى… عادي، ده اللي هنصلّحه 😅⁩

---

## ⁧جرّب الأول 👀⁩

⁧🎯 قبل ما نكتب حاجة، نشوف العالم الجديد بيعمل إيه في اللعبة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• دوس على **شاشة اللعبة** الصغيرة⁩

⁧• وبعدين دوس 🔄 اللي تحتها⁩

⁧• 👀 اتفرج من غير ما تحرّك سُلحفى⁩


---

⁧✅ **اتأكد**⁩

⁧• سُلحفى عاش كام ثانية؟ 😱⁩

⁧• القروش جت منين؟ وإيه اللي بيحصل لما تخبط في الشعاب؟⁩

## ⁧الخريطة 🗺️⁩

⁧🎯 **Tilemap** يعني **خريطة البلاطات**: الشاشة متقسّمة **مربعات**، وكل مربع **بلاطة**⁩

⁧بلاطة الشعاب 🪸 **حيطة** (**Wall**): محدش يعدّي منها⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• جوّه **on start** لاقي البلوك **set tilemap to**⁩

⁧• دوس على **صورة الخريطة** الصغيرة اللي فيه⁩

⁧• 👀 عِدّ وإنت فاتحها: العرض كام مربع؟ والطول كام؟⁩

⁧• المربعات الفاضية = **مية** 🌊⁩

⁧• ⚠️ ماتغيّرش حاجة⁩

⁧• دوس **Done**⁩


---

⁧✅ **اتأكد**⁩

⁧• لقيت **10** عرض و **8** طول؟⁩

## ⁧مكان أمان 📍⁩

⁧🎯 سُلحفى بيبدأ في **نص طريق القروش** 🦈. عايزينه يبدأ في **ركن أمان** ⭐⁩

⁧كل مربع ليه **عنوان** من رقمين:⁩

⁧**col** (يعني **column** = عمود): بنعدّ من **الشمال** ➡️ ⁦0 1 2 …⁩⁩

⁧**row** (يعني صف): بنعدّ من **فوق** ⬇️ ⁦0 1 2 …⁩⁩

![الخريطة بالأرقام](https://mohamed-abdelkarem.github.io/academy/activities/games/img/world-grid4.png)

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||scene:Scene||`` يعني ``||scene:المشهد||``⁩

⁧• ⚠️ البلوك الجديد هيتحط **تحت آخر بلوك** جوّه **on start**⁩

⁧• اسحب **place mySprite on top of tilemap col 0 row 0** وحطّه هناك⁩

⁧• **col** سيبه **0** زي ما هو⁩

⁧• خلّي **row** = **1**⁩

⁧• ✋ قبل ما تدوس 🔄: سُلحفى هيظهر فين؟ ورّي زميلك بصباعك⁩


---

⁧✅ **اتأكد**⁩

⁧• دوس 🔄: ظهر في المكان اللي توقّعته؟ عاش أكتر؟ 🐢⁩

```diffblocks
let mySprite: Sprite = null
info.setLife(3)
----------
let mySprite: Sprite = null
info.setLife(3)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 1))
```

## ⁧الشعاب بتحميك 🪸⁩

⁧🎯 القروش بتخبط في الشعاب وتفضل **متكوّمة** جنبها 🦈🦈⁩

⁧👀 بص على الطريق للكنز 🧰: القروش المتكوّمة **سادّة الطريق**!⁩

⁧عايزين القرش **يختفي** لما يخبط في حيطة 💨⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧• ⚠️ مش **stay in screen**: عايزين البلوك اللي فيه **auto destroy**⁩

⁧• اسحب **set mySprite auto destroy OFF**⁩

⁧• حطّه **تحت** set velocity، جوّه الساعة ⏰⁩

⁧• دوس على **mySprite** واختار **shark**⁩

⁧• دوس على **auto destroy** واختار **destroy on wall**⁩

⁧• دوس على **OFF** عشان يبقى **ON**⁩


---

⁧✅ **اتأكد**⁩

⁧• القروش لسه متكوّمة، ولا بتختفي لما تخبط؟ 💨⁩

⁧• ⚠️ سُلحفى هو اللي اختفى؟ البلوك لسه مكتوب فيه **mySprite** بدل **shark**⁩

```diffblocks
let shark: Sprite = null
shark.setVelocity(-50, 0)
----------
let shark: Sprite = null
shark.setVelocity(-50, 0)
shark.setFlag(SpriteFlag.DestroyOnWall, true)
```

## ⁧الكنز 🧰⁩

⁧🎯 لما سُلحفى يوصل **للكنز** ← **يكسب** 🏆⁩

⁧ده **Event** (حدث) جديد: **لما** سُلحفى يقف على بلاطة معيّنة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||scene:Scene||`` يعني ``||scene:المشهد||``⁩

⁧• ⚠️ ده بلوك كبير **جديد**: يتحط في **حتة فاضية**⁩

⁧• اسحب **on sprite of kind Player overlaps ⬜ at location**⁩

⁧• دوس على المربع ⬜ اللي فيه⁩

⁧• اختار **الكنز** 🧰: آخر مربع في الصف⁩

⁧• من قسم ``||game:Game||`` يعني ``||game:اللعبة||`` اسحب **game over WIN**⁩

⁧• حطّه **جوّه** البلوك الكبير⁩


---

⁧✅ **اتأكد**⁩

⁧• وصّل سُلحفى للكنز… ظهر **You Win**؟ 🎉⁩

```blocks
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
```

## ⁧العب! 🎮⁩

⁧🎯 لعبتك بقت عالم كامل: جرّبه للآخر 🎮⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• دوس 🔄⁩

⁧• وصّل سُلحفى للكنز 🧰 قبل ما القروش تخلّص أرواحك ❤️⁩


---

⁧✅ **اتأكد**⁩

⁧• كسبت؟ ورّي زميلك أقصر طريق 👣⁩

## ⁧برافو! 🎉⁩ @showdialog

⁧بقيت **صانع عوالم** 🗺️⁩

⁧لعبتك بقت على **خريطة بلاطات**، والشعاب بقت **حيطة** بتحميك 🪸⁩

⁧وعرفت إن كل مربع ليه **عنوان**: col و row 📍⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanWorld13`)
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
tiles.placeOnRandomTile(strawberry, assets.tile`transparency16`)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    tiles.placeOnRandomTile(strawberry, assets.tile`transparency16`)
})
info.onScore(5, function () {
    pause(500)
    game.gameOver(true)
})
info.setLife(3)
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    tiles.placeOnTile(shark, tiles.getTileLocation(8, randint(0, 7)))
    shark.setVelocity(-50, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
```

```ghost
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`oceanWorld13`)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
mySprite.setFlag(SpriteFlag.DestroyOnWall, true)
scene.cameraFollowSprite(mySprite)
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"oceanWorld13\": {\n        \"id\": \"oceanWorld13\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDEwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMjIwMDAwMDAwMDAwMDIwMDIwMDIyMDAwMDAyMDAwMDAwMjAwMjAwMDAwMDAwMDAwMjAwMjAwMDAyMDAwMDAwMjAwMDAwMDIyMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"oceanWorld13\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"oceanWorld13\":\n            case \"oceanWorld13\":return tiles.createTilemap(hex`0a0008000000000001010000000000000000000001000000000101000001000000000001000000000100000000010000000000000002000000010100000000000001000000000100000000000000010100000000`, img`\n. . . . 2 2 . . . . \n. . . . . . 2 . . . \n. 2 2 . . 2 . . . . \n. 2 . . . . 2 . . . \n. 2 . . . . . . . . \n. . . 2 2 . . . . . \n. 2 . . . . 2 . . . \n. . . . 2 2 . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
