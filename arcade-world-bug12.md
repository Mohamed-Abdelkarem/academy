# 🐞 اللعبة سهلة أوي!

## ⁧سُلحفى بيبدأ وسط القروش! 😱⁩ @showdialog

⁧سُلحفى بيقول: كان المفروض أبدأ في **ركن الأمان** ⭐ فوق على الشمال⁩

⁧بس أنا ببدأ **فوق على اليمين**… في طريق القروش على طول! 😱⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

---

## ⁧🔍 حقّق⁩

⁧🎯 الأول نشوف بعينينا اللي بيحصل، وبعدين ندوّر في الكود⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ▶️ دوس على شاشة اللعبة، وبعدين 🔄⁩

⁧• 👀 سُلحفى بيبدأ فين؟ والمفروض يبدأ فين (⭐)؟⁩

⁧• 🔍 دلوقتي بص في البلوكات: مين اللي بيقول لسُلحفى يبدأ فين؟⁩

⁧• محتاج مساعدة؟ افتح 💡 على صفحة الورشة⁩

## ⁧✅ اتأكد⁩

⁧🎯 صلّحتها؟ نتأكد بنفس الطريقة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ▶️ دوس 🔄 واتفرج⁩


---

⁧✅ **اتأكد**⁩

⁧• سُلحفى بقى بيبدأ فوق على الشمال عند ⭐؟⁩

⁧• ⚠️ ظهر في مكان تاني؟ افتكر: **col** من الشمال، و **row** من فوق، والعدّ من 0⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: اللي كتب العنوان الغلط عدّ من أنهي ناحية؟⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanBug12`)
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
tiles.placeOnTile(mySprite, tiles.getTileLocation(9, 1))
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(144, randint(10, 110))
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
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"oceanBug12\": {\n        \"id\": \"oceanBug12\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAxMDEwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMTAxMDAwMDAxMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMjIwMDAwMDAwMDAwMjAwMDIwMDIyMDAwMDAyMDAwMDAyMDAwMjAwMDAwMDAwMDAwMjAwMjIwMDAyMDAwMDAwMjAwMDAwMDIyMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"oceanBug12\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"oceanBug12\":\n            case \"oceanBug12\":return tiles.createTilemap(hex`0a0008000000000001010000000000000000000000010000000101000001000000000001000000000001000000010000000000000002000000010100000100000001000000000100000000000000010100000000`, img`\n. . . . 2 2 . . . . \n. . . . . . . 2 . . \n. 2 2 . . 2 . . . . \n. 2 . . . . . 2 . . \n. 2 . . . . . . . . \n. . . 2 2 . . 2 . . \n. 2 . . . . 2 . . . \n. . . . 2 2 . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
