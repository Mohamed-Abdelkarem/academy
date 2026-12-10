# لعبتك إنت

### @explicitHints true

## ⁧لعبتك إنت 🎮⁩ @showdialog

⁧سُلحفى بيقول: اللعبة دي بقت **بتاعتك** إنت⁩

⁧النهارده إنت **المصمّم**: العالم من ورقتك 📄، والبطل من خيالك 🦸⁩

⁧الخريطة فاضية… مستنية رسمتك ✏️⁩

---

## ⁧عالمك من الورقة 🗺️⁩

⁧🎯 نرسم **المستوى 2** اللي على ورقتك في الخريطة⁩

---

⁧🛠️ جوّه **on start** دوس على صورة الخريطة في **set tilemap to**⁩

⁧اختار بلاطة الشعاب 🪸 من **My Tiles**⁩

⁧ارسم الشعاب زي ورقتك بالظبط⁩

⁧⚠️ الشكل لوحده مش حيطة: دوس مربع الحيطة 🧱 (**Draw walls**) وارسم فوق نفس الشعاب⁩

⁧اختار الكنز 🧰 وحطّه مكانه⁩

⁧دوس **Done**⁩


---

⁧✅ العب: الشعاب بتوقّف سُلحفى؟ والكنز بيكسّبك؟⁩

## ⁧البداية ⭐⁩

⁧🎯 سُلحفى يبدأ عند ⭐ اللي على ورقتك⁩

---

⁧🛠️ جوّه **on start** لاقي **place mySprite on top of tilemap col 0 row 1**⁩

⁧غيّر **col** و **row** لعنوان ⭐ اللي كتبته على الورقة⁩

⁧✋ قبل ما تدوس 🔄: سُلحفى هيظهر فين؟ ورّي زميلك⁩


---

⁧✅ دوس على شاشة اللعبة وبعدين 🔄: ظهر عند ⭐؟⁩

⁧⚠️ ظهر جوّه شعاب ومش بيتحرك؟ العنوان غلط: col من الشمال ➡️، و row من فوق ⬇️، ومن 0⁩

## ⁧بطلك 🦸⁩

⁧🎯 البطل كمان بتاعك: ارسمه بالمربعات (**Pixel art**)⁩

⁧الصورة اللي عملها الـ AI في المحطة 🤖 فكرة بس… إنت اللي بتقرر شكله⁩

---

⁧🛠️ دوس على صورة سُلحفى في **set mySprite to sprite**⁩

⁧ارسم بطلك مربع مربع⁩

⁧غلطت؟ امسح بالأستيكة⁩

⁧دوس **Done**⁩


---

⁧✅ بطلك بيتحرك في عالمك؟ 🎉⁩

## ⁧اختبر 🧪⁩

⁧🎯 المصمّم الشاطر بيتأكد إن لعبته **تتكسب**، ومش سهلة أوي⁩

---

⁧🛠️ العب لحد ما توصل للكنز 🧰⁩

⁧خلّي زميلك يلعب، واتفرج من غير ما تساعده⁩


---

⁧✅ زميلك كسب؟ أخد قد إيه؟ لو مستحيلة: شيل شعابة · لو سهلة أوي: زوّد واحدة⁩

## ⁧برافو يا مصمّم! 🎉⁩ @showdialog

⁧لعبتك بقت **عالمك** إنت 🗺️ وبطلك إنت 🦸⁩

⁧الحصة الجاية: **ورشة المشروع**… زميلك هيجرّب لعبتك 🕵️⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`myWorld2`)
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
    game.gameOver(true)
})
info.setLife(3)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 1))
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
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
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"myWorld2\": {\n        \"id\": \"myWorld2\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"myWorld2\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"myWorld2\":\n            case \"myWorld2\":return tiles.createTilemap(hex`0a0008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000`, img`\n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n. . . . . . . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
