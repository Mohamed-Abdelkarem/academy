# لعبتك إنت

### @explicitHints true

## ⁧لعبتك إنت 🎮⁩ @showdialog

⁧سُلحفى بيقول: اللعبة دي بقت **بتاعتك** إنت⁩

⁧النهارده إنت **المصمّم**: القروش والأرواح والفراولة جاهزين 🦈⁩

⁧بس الخريطة فاضية… مستنية عالمك ✏️⁩

---

## ⁧ارسم عالمك 🪸⁩

⁧🎯 نصمّم العالم: فين الشعاب؟ وفين الكنز؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• جوّه **on start** دوس على صورة الخريطة في **set tilemap to**⁩

⁧• اختار الشعاب 🪸 من **My Tiles** وارسم بيها طريقك (الصف اللي تحت قاع البحر، جاهز)⁩

⁧• اختار الكنز 🧰 وحطّه في مكان مش سهل⁩

⁧• ⚠️ سيب آخر 3 أعمدة على اليمين من غير شعاب: ده طريق القروش 🦈⁩

⁧• دوس **Done**⁩

![خريطتك بالأرقام](https://mohamed-abdelkarem.github.io/academy/activities/games/img/mygame-grid1.png)


---

⁧✅ **اتأكد**⁩

⁧• العب وروح ناحية شعابة… سُلحفى وقف؟ ولا عدّى منها؟! 🤔⁩

## ⁧الشكل مش حيطة 🧱⁩

⁧🎯 الشعاب اللي رسمتها **شكل بس**… محتاجة **حيطة** كمان عشان توقّف سُلحفى⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• دوس على صورة الخريطة تاني⁩

⁧• دوس مربع الحيطة جنب الألوان (لو وقفت عليه بالماوس يكتب **Draw walls**)⁩

⁧• ارسم فوق نفس الشعاب اللي رسمتها⁩

⁧• دوس **Done**⁩


---

⁧✅ **اتأكد**⁩

⁧• العب: الشعاب بقت توقّف سُلحفى؟ 🎉⁩

## ⁧البداية ⭐⁩

⁧🎯 إنت اللي تقرر سُلحفى يبدأ فين⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• اختار مربع مية 🌊 بعيد عن القروش⁩

⁧• ✋ قبل ما تغيّر حاجة: قول عنوانه لزميلك (col و row)⁩

⁧• جوّه **on start** لاقي **place mySprite on top of tilemap col 0 row 1**⁩

⁧• غيّر **col** و **row** للعنوان اللي قلته⁩


---

⁧✅ **اتأكد**⁩

⁧• دوس على شاشة اللعبة وبعدين 🔄: ظهر في المكان اللي اخترته؟⁩

⁧• ⚠️ ظهر جوّه شعاب ومش بيتحرك؟ عِدّ تاني: col من الشمال ➡️، و row من فوق ⬇️، والعدّ بيبدأ من **الصفر**⁩

## ⁧جرّب لعبتك 🎮⁩

⁧🎯 المصمّم بيلعب لعبته الأول: **تتكسب**؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ✋ قبل ما تلعب: تفتكر أصعب حتة في عالمك فين؟ (افتكرها… هنحتاجها بعد شوية 😉)⁩

⁧• العب لحد ما توصل للكنز 🧰⁩


---

⁧✅ **اتأكد**⁩

⁧• وصلت؟ 🎉⁩

⁧• ⚠️ مفيش طريق للكنز؟ انقل الكنز لمربع تقدر توصله⁩

## ⁧برافو يا مصمّم! 🎉⁩ @showdialog

⁧عالمك بقى لعبة 🗺️⁩

⁧خلّصت بدري؟ افتح **🎨 خلّيها بتاعتك** في صفحة الورشة: أول فكرة بطلك 🦸⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`myWorld7`)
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
    pause(100)
    game.gameOver(true)
})
info.setLife(3)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 1))
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    tiles.placeOnTile(shark, tiles.getTileLocation(8, randint(0, 6)))
    shark.setVelocity(-50, 0)
shark.setFlag(SpriteFlag.DestroyOnWall, true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
```

```ghost
let mySprite: Sprite = null
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
game.splash("My Game")
scene.cameraFollowSprite(mySprite)
mySprite.sayText("YUM!")
mySprite.changeScale(1, ScaleAnchor.Middle)
info.changeLifeBy(1)
scene.cameraShake(4, 500)
music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"myWorld7\": {\n        \"id\": \"myWorld7\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMTAxMDEwMTAxMDEwMTAxMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjIyMjIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"myWorld7\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"myWorld7\":\n            case \"myWorld7\":return tiles.createTilemap(hex`0a0008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001010101010101010101`, img`\n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n2 2 2 2 2 2 2 2 2 2 \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
