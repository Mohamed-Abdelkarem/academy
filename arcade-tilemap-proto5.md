# prototype tilemap 3

## Step 1
Play: do sharks get stuck on coral? does the camera follow?

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
```

## Step 2
Next.

```blocks
let mySprite: Sprite = null
scene.cameraFollowSprite(mySprite)
```

```template
let strawberry: Sprite = null
let shark: Sprite = null
scene.setBackgroundColor(9)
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
strawberry.setPosition(randint(10, 150), randint(10, 110))
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    strawberry.setPosition(randint(10, 150), randint(10, 110))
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
tiles.setCurrentTilemap(tilemap`level1`)
tiles.placeOnRandomTile(mySprite, sprites.builtin.oceanSand8)
scene.cameraFollowSprite(mySprite)
```

```assetjson
{
  "README.md": " ",
  "assets.json": "",
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"level1\": {\n        \"id\": \"level1\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAxMDAwMGMwMDAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMzAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDEwMTAwMDEwMTAxMDAwMDAxMDAwMDAxMDEwMTAwMDAwMTAxMDAwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDEwMTAxMDAwMTAwMDEwMTAxMDAwMTAwMDEwMTAxMDEwMTAwMDAwMDAxMDAwMDAwMDEwMDAxMDAwMDAwMDAwMTAxMDAwMTAxMDEwMTAxMDAwMTAwMDEwMTAxMDEwMDAxMDEwMDAwMDAwMDAwMDEwMDAxMDAwMDAwMDAwMTAwMDEwMTAwMDEwMTAxMDAwMTAwMDEwMTAxMDEwMDAxMDAwMTAxMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDEwMjAxMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTIyMjIyMjIyMjIyMjAyMDAwMjAwMDAyMDAyMDIwMjAyMDIyMDAyMDIwMDAyMDIyMDAyMjIyMjAyMjIyMDAyMDAwMDAyMDAyMDAyMDAwMjIyMDIyMDIyMDIwMjAwMDAyMDAyMDAyMjIyMDIyMDAyMDAwMDAwMDIyMDAyMjIyMjAyMDIyMDAyMDIwMDAyMDIyMDAyMDIwMjAyMDAyMDAyMDAwMjIyMjIyMDAyMDAwMjAwMDAyMDIyMjIyMjIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.builtin.coral0\",\n            \"sprites.dungeon.chestClosed\",\n            \"sprites.builtin.oceanSand8\"\n        ],\n        \"displayName\": \"level1\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"level1\":\n            case \"level1\":return tiles.createTilemap(hex`10000c00010101010101010101010101010101010103000000000001000000000000000101000101010000010000010101000001010000000100000000000100000000010101010001000101010001000101010101000000010000000100010000000001010001010101010001000101010100010100000000000100010000000001000101000101010001000101010100010001010000000100000000000000000102010100000000000000000000000000000101010101010101010101010101010101`, img`\n2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 \n2 . . . . . . 2 . . . . . . . 2 \n2 . 2 2 2 . . 2 . . 2 2 2 . . 2 \n2 . . . 2 . . . . . 2 . . . . 2 \n2 2 2 . 2 . 2 2 2 . 2 . 2 2 2 2 \n2 . . . 2 . . . 2 . 2 . . . . 2 \n2 . 2 2 2 2 2 . 2 . 2 2 2 2 . 2 \n2 . . . . . 2 . 2 . . . . 2 . 2 \n2 . 2 2 2 . 2 . 2 2 2 2 . 2 . 2 \n2 . . . 2 . . . . . . . . 2 . 2 \n2 . . . . . . . . . . . . . . 2 \n2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 \n`, [myTiles.transparency16,sprites.builtin.coral0,sprites.dungeon.chestClosed,sprites.builtin.oceanSand8], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
