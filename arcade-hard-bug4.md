# 🐞 مستحيلة!

## ⁧مستحيلة! 😵⁩ @showdialog

⁧سُلحفى بيقول: عملت لعبة… بس **محدش بيعيش فيها ثانيتين**!⁩

⁧اللعبة الحلوة مش سهلة أوي ولا مستحيلة⁩

⁧إنت المختبِر 🕵️ لاقي الأرقام اللي بايظة وظبّطها⁩

---

## ⁧🔍 حقّق⁩

⁧🎯 الأول نشوف بعينينا: إيه اللي بيخلّيها مستحيلة؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ▶️ دوس على شاشة اللعبة، وبعدين 🔄 والعب⁩

⁧• 👀 عشت قد إيه؟ إيه اللي بيموّتك بسرعة؟⁩

⁧• 🔍 بص في البلوكات: أنهي **أرقام** بتتحكم في القروش والأرواح؟⁩

⁧• 🎚️ غيّر **رقم واحد بس**، والعب تاني: بقت أحسن؟⁩

⁧• محتاج مساعدة؟ افتح 💡 على صفحة الورشة⁩

## ⁧✅ اتأكد⁩

⁧🎯 صلّحتها؟ نتأكد بنفس الطريقة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ▶️ دوس 🔄 والعب، وخلّي زميلك يلعب كمان⁩


---

⁧✅ **اتأكد**⁩

⁧• عشت أكتر من 10 ثواني؟ وزميلك قدر يكسب، بس مش بسهولة؟⁩

⁧• ⚠️ بقت سهلة أوي؟ رجّع رقم منهم شوية⁩

## ⁧برافو يا مختبِر! 🕵️⁩ @showdialog

⁧ظبّطت **أرقام الصعوبة** 🎚️✅⁩

⁧قول لزميلك: غيّرت أنهي رقم الأول؟ وليه؟⁩

---

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`hardWorld4`)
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
info.setLife(1)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 1))
game.onUpdateInterval(300, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    tiles.placeOnTile(shark, tiles.getTileLocation(8, randint(0, 7)))
    shark.setVelocity(-150, 0)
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
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"hardWorld4\": {\n        \"id\": \"hardWorld4\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAwYTAwMDgwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDEwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMjIwMDAwMDAwMDAwMDIwMDIwMDIyMDAwMDAyMDAwMDAwMjAwMjAwMDAwMDAwMDAwMjAwMjAwMDAyMDAwMDAwMjAwMDAwMDIyMDAwMA==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"hardWorld4\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"hardWorld4\":\n            case \"hardWorld4\":return tiles.createTilemap(hex`0a0008000000000001010000000000000000000001000000000101000001000000000001000000000100000000010000000000000002000000010100000000000001000000000100000000000000010100000000`, img`\n. . . . 2 2 . . . . \n. . . . . . 2 . . . \n. 2 2 . . 2 . . . . \n. 2 . . . . 2 . . . \n. 2 . . . . . . . . \n. . . 2 2 . . . . . \n. 2 . . . . 2 . . . \n. . . . 2 2 . . . . \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
