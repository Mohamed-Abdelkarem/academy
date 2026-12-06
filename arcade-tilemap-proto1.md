# prototype tilemap

## Step 1
The sea world should appear. Click the map picture in the set tilemap block to open the editor.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
```

## Step 2
Add camera follow.

```blocks
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
scene.cameraFollowSprite(mySprite)
```

```template
let strawberry: Sprite = null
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
tiles.setCurrentTilemap(tilemap`level1`)
```

```ghost
let mySprite: Sprite = null
scene.cameraFollowSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.chestClosed)
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
```

```jres
{
    "transparency16": {
        "data": "hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
        "mimeType": "image/x-mkcd-f4",
        "tilemapTile": true
    },
    "level1": {
        "id": "level1",
        "mimeType": "application/mkcd-tilemap",
        "data": "MTAxMDAwMGMwMDAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMTAxMDEwMTAxMDEwMjAxMDEwMTAxMDEwMTAxMDIwMjAxMDIwMjAyMDEwMTAyMDEwMTAyMDIwMjAxMDEwMjAyMDEwMTAxMDIwMTAxMDEwMTAxMDIwMTAxMDEwMTAyMDIwMjAyMDEwMjAxMDIwMjAyMDEwMjAxMDIwMjAyMDIwMjAxMDEwMTAyMDEwMTAxMDIwMTAyMDEwMTAxMDEwMjAyMDEwMjAyMDIwMjAyMDEwMjAxMDIwMjAyMDIwMTAyMDIwMTAxMDEwMTAxMDIwMTAyMDEwMTAxMDEwMjAxMDIwMjAxMDIwMjAyMDEwMjAxMDIwMjAyMDIwMTAyMDEwMjAyMDEwMTAxMDIwMTAxMDEwMTAxMDEwMTAxMDIwMzAyMDIwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjIyMjIyMjIyMjIyMjAyMDAwMjAwMDAyMDAyMDIwMjAyMDIyMDAyMDIwMDAyMDIyMDAyMjIyMjAyMjIyMDAyMDAwMDAyMDAyMDAyMDAwMjIyMDIyMDIyMDIwMjAwMDAyMDAyMDAyMjIyMDIyMDAyMDAwMDAwMDIyMDAyMjIyMjAyMDIyMDAyMDIwMDAyMDIyMDAyMDIwMjAyMDAyMDAyMDAwMjIyMjIyMDAyMDAwMjAwMDAyMDIyMjIyMjIyMjIyMg==",
        "tileset": [
            "myTiles.transparency16",
            "sprites.builtin.oceanDepths0",
            "sprites.builtin.coral0",
            "sprites.dungeon.chestClosed"
        ],
        "displayName": "level1"
    },
    "*": {
        "mimeType": "image/x-mkcd-f4",
        "dataEncoding": "base64",
        "namespace": "myTiles"
    }
}
```
