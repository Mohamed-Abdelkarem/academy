# test v2 format

### @explicitHints true
### @diffs true

## ⁧اختبار⁩ @showdialog

⁧اختبار شكل⁩

## ⁧3 أرواح ❤️⁩

⁧🎯 **ليه؟** عايزين سُلحفى يقدر يغلط 3 مرات بس⁩

---

⁧🛠️ افتح قسم Info⁩

⁧اسحب **set life to 3**⁩

⁧⚠️ حطّه **تحت** آخر بلوك في on start⁩

---

⁧✅ شايف ❤️❤️❤️ فوق على الشمال؟⁩

```diffblocks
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
let strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
strawberry.setPosition(randint(10, 150), randint(10, 110))
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    strawberry.setPosition(randint(10, 150), randint(10, 110))
})
info.onScore(5, function () {
    game.gameOver(true)
})
----------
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
let strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
strawberry.setPosition(randint(10, 150), randint(10, 110))
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    strawberry.setPosition(randint(10, 150), randint(10, 110))
})
info.onScore(5, function () {
    game.gameOver(true)
})
info.setLife(3)
```

## ⁧قرش كل 2 ثانية⁩

⁧سرعة: خلّي vx = ⁩**⁦-50⁩** ⁧واختار⁩ **2 seconds**

⁧نسخة تانية:⁩ ⁦**-50**⁩

```blocks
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
let strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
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
    shark = sprites.create(img`
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
})
```

## ⁧من اليمين⁩

⁧بص: بلوك القرش رمادي ولا ملوّن؟⁩

```blocks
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
let strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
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
    shark = sprites.create(img`
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
})
```

```template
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
let strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
strawberry.setPosition(randint(10, 150), randint(10, 110))
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    strawberry.setPosition(randint(10, 150), randint(10, 110))
})
info.onScore(5, function () {
    game.gameOver(true)
})
```
