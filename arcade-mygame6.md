# لعبتك إنت

### @explicitHints true

## ⁧لعبتك إنت 🎮⁩ @showdialog

⁧سُلحفى بيقول: اللعبة دي بقت **بتاعتك** إنت⁩

⁧النهارده إنت **المصمّم**: العالم من ورقتك 📄⁩

⁧الخريطة فاضية… مستنية رسمتك ✏️⁩

---

## ⁧الشعاب من ورقتك 🪸⁩

⁧🎯 نرسم **المستوى 2** اللي على ورقتك في الخريطة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• جوّه **on start** دوس على صورة الخريطة في **set tilemap to**⁩

⁧• اختار بلاطة الشعاب 🪸 من **My Tiles**⁩

⁧• ارسم الشعاب زي ورقتك بالظبط (المربع الفاضي = مية 🌊)⁩

⁧• اختار الكنز 🧰 وحطّه مكانه⁩

⁧• دوس **Done**⁩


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

⁧• العب: الشعاب بقت توقّف سُلحفى؟ والكنز بيكسّبك؟ 🎉⁩

## ⁧البداية ⭐⁩

⁧🎯 سُلحفى يبدأ عند ⭐ اللي على ورقتك⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ✋ الأول: شاور على ⭐ في ورقتك، وقول عنوانها لزميلك (col و row)⁩

⁧• جوّه **on start** لاقي **place mySprite on top of tilemap col 0 row 1**⁩

⁧• غيّر **col** و **row** للعنوان اللي قلته⁩


---

⁧✅ **اتأكد**⁩

⁧• دوس على شاشة اللعبة وبعدين 🔄: ظهر عند ⭐؟⁩

⁧• ⚠️ ظهر جوّه شعاب ومش بيتحرك؟ العنوان غلط: col من الشمال ➡️، و row من فوق ⬇️، ومن 0⁩

## ⁧جرّب لعبتك 🎮⁩

⁧🎯 المصمّم بيلعب لعبته الأول: **تتكسب**؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• العب لحد ما توصل للكنز 🧰⁩

⁧• ✏️ علّم على ورقتك **أصعب حتة** في عالمك⁩


---

⁧✅ **اتأكد**⁩

⁧• وصلت للكنز؟ لو الطريق مقفول خالص: افتح الخريطة وغيّر⁩

## ⁧برافو يا مصمّم! 🎉⁩ @showdialog

⁧عالمك بقى لعبة 🗺️⁩

⁧خلّصت بدري؟ افتح **🎨 خلّيها بتاعتك** في صفحة الورشة: أول فكرة بطلك 🦸⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`myWorld6`)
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
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 1))
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    tiles.placeOnTile(shark, tiles.getTileLocation(8, randint(0, 7)))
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
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"myWorld6\": {\n        \"id\": \"myWorld6\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"myWorld6\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"myWorld6\":\n            case \"myWorld6\":return tiles.createTilemap(hex`0a0008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000`, img`\n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
