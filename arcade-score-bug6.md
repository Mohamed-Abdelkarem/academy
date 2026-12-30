# ⁧🐞 النقط واقفة!⁩

### @explicitHints true

## ⁧سُلحفى محتاج محقق 🔍⁩ @showdialog

⁧سُلحفى بيقول: باكل فراولة ورا فراولة… والنقط واقفة! ومش بكسب أبدًا 😢⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

## ⁧حقّق 🔍⁩

⁧🎯 عايزين النقط تزيد مع كل فراولة لحد 5⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• ▶️ شغّل وكُل كذا فراولة⁩

⁧• 👀 النقط بتعمل إيه؟⁩

⁧• 🔍 بص في البلوكات: فين الغلطة؟⁩

⁧• محتاج مساعدة؟ افتح 💡 على صفحة الورشة⁩

## ⁧اتأكد⁩

⁧🎯 الغلطة اتصلّحت فعلًا؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• كُل 5 فراولات⁩

---

⁧✅ **اتأكد**⁩

⁧• كسبت؟ 🏆⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: الفرق بين البلوكين إيه؟⁩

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
    info.setScore(1)
    strawberry.setPosition(randint(10, 150), randint(10, 110))
})
info.onScore(5, function () {
    game.gameOver(true)
})
```

```ghost
info.changeScoreBy(1)
```
