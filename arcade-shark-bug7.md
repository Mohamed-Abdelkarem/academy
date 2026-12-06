# 🐞 فين القروش؟

## ⁧سُلحفى محتاج محقق 🔍⁩ @showdialog

⁧سُلحفى بيقول: كان المفروض **قرش جديد كل 2 ثانية**… بس جه قرش **واحد** بس ومشي! اللعبة بقت مملة 😴⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

---

## ⁧🔍 حقّق⁩

⁧🎯 الأول نشوف بعينينا اللي بيحصل، وبعدين ندوّر في الكود⁩

---

⁧▶️ دوس 🔄 الصغير تحت الشاشة: اللعبة تبدأ من الأول⁩

⁧👀 اتفرج **10 ثواني**: كام قرش ظهر؟⁩

⁧🎯 كنا عايزين قرش كل 2 ثانية… يعني كام قرش في 10 ثواني؟⁩

⁧🔍 دلوقتي بص في البلوكات: البلوكات اللي بتعمل القرش **فين**؟⁩

⁧محتاج مساعدة؟ افتح 💡 على صفحة الورشة⁩

## ⁧✅ اتأكد⁩

⁧🎯 صلّحتها؟ نتأكد بنفس الطريقة⁩

---

⁧▶️ دوس 🔄 واتفرج **10 ثواني** تاني⁩


---

⁧✅ فيه **أكتر من قرش** في الشاشة في نفس الوقت؟ 🦈🦈🦈⁩

⁧⚠️ لو قرش **واحد** بس بيرجع لليمين كل شوية: سحبت من البلوك التاني. امسك **أول** بلوك (set shark to sprite)⁩

⁧✅ وقرش يلمسك ← روح واحدة تروح؟ ❤️❤️⁩

⁧⚠️ لو الأرواح مابتخلصش أبدًا: بص على **set life** هو لسه في **on start**؟⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: الفرق بين **on start** و **on game update every** إيه؟⁩

---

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
shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
shark.setPosition(160, randint(10, 110))
shark.setVelocity(-25, 0)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
```

```ghost
game.onUpdateInterval(500, function () {
})
```
