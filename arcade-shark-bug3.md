# 🐞 فين القروش؟

## ⁧سُلحفى محتاج محقق 🔍⁩ @showdialog

⁧سُلحفى بيقول: كان المفروض قرش جديد كل 2 ثانية… بس جه قرش **واحد** بس ومشي! اللعبة بقت مملة 😴⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

## ⁧🔍 حقّق⁩

⁧▶️ شغّل واستنى شوية⁩

⁧👀 كام قرش ظهر؟⁩

⁧🎯 كنا عايزين إيه؟⁩

⁧دلوقتي بص في البلوكات… فين الغلطة؟ 🤔⁩

## ⁧✅ اتأكد⁩

⁧صلّحتها؟ خلّي الرقم **2000** (كل ثانيتين)⁩

⁧شغّل واستنى… القروش بتيجي ورا بعض؟ 🦈🦈🦈⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: الفرق بين **on start** و **on game update every** إيه؟⁩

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
info.setLife(3)
let shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
shark.setPosition(160, randint(10, 110))
shark.setVelocity(-50, 0)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
```

```ghost
game.onUpdateInterval(2000, function () {
})
```
