# 🐞 كسبت من غير ما تلعب؟

## ⁧سُلحفى بيكسب على طول! 🤨⁩ @showdialog

⁧سُلحفى بيقول: أول ما اللعبة بتبدأ بتقول **You Win**… من غير ما ألعب ولا أوصل للكنز!⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

---

## ⁧🔍 حقّق⁩

⁧🎯 الأول نشوف بعينينا اللي بيحصل، وبعدين ندوّر في الكود⁩

---

⁧▶️ دوس 🔄 الصغير تحت الشاشة⁩

⁧👀 اتفرج: إمتى بتظهر **You Win**؟⁩

⁧🔍 دلوقتي بص في البلوكات: مين البلوك اللي بيقول **game over WIN**؟⁩

⁧محتاج مساعدة؟ افتح 💡 على صفحة الورشة⁩

## ⁧✅ اتأكد⁩

⁧🎯 صلّحتها؟ نتأكد بنفس الطريقة⁩

---

⁧▶️ دوس 🔄 واتفرج⁩


---

⁧✅ اللعبة بقت تبدأ عادي، وبتكسب **بس** لما توصل للكنز 🧰؟⁩

⁧⚠️ لو سُلحفى بقى يبدأ **فوق الكنز**: غيّرت بلوك **place on top of random**. رجّعه **رمل** 🏖️ ودوّر على البلوك التاني⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: ليه كانت اللعبة بتكسب أول ما تبدأ؟⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`oceanBug1`)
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
tiles.placeOnRandomTile(mySprite, sprites.builtin.oceanSand8)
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
scene.onOverlapTile(SpriteKind.Player, sprites.builtin.oceanSand8, function (sprite, location) {
    game.gameOver(true)
})
```

```ghost
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
})
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"oceanBug1\": {\n        \"id\": \"oceanBug1\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDEwMTAwMDAwMzAwMDMwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDEwMDAzMDEwMDAwMDAwMDAwMDEwMDAwMDAwMTAwMDEwMTAwMDAwMTAwMDAwMDAwMDMwMDAwMDIwMDAwMDMwMTAxMDAwMDAxMDAwMDAwMDEwMDAwMDAwMDAxMDAwMzAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDAwMDAwMjIwMjAyMDAwMjAwMDAwMDAwMjAwMDAyMDAyMDIwMDIyMjAwMjAwMDAwMDAwMjAwMjAyMDAwMjAyMDAwMDAwMDAwMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\",\n            \"sprites.builtin.oceanSand8\"\n        ],\n        \"displayName\": \"oceanBug1\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"oceanBug1\":\n            case \"oceanBug1\":return tiles.createTilemap(hex`0a0008000000000001010000030003000000000000000100000101000301000000000001000000010001010000010000000003000002000003010100000100000001000000000100030000000000010100000000`, img`\n. . . . 2 2 . . . . \n. . . . . . . . 2 . \n. 2 2 . . 2 . . . . \n. 2 . . . 2 . 2 2 . \n. 2 . . . . . . . . \n. . . 2 2 . . 2 . . \n. 2 . . . . 2 . . . \n. . . . 2 2 . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed,sprites.builtin.oceanSand8], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
