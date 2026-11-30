# 🐞 فين الغلطة؟

## ⁧سُلحفى محتاج محقق 🔍⁩ @showdialog

⁧سُلحفى بيقول: بدوس المسطرة (A)… ومفيش فقاعات! 😢⁩

⁧إنت المحقق 🕵️ لاقي الغلطة وصلّحها⁩

## ⁧🔍 حقّق⁩

⁧▶️ شغّل اللعبة ودوس المسطرة⁩

⁧👀 حصل إيه؟⁩

⁧🎯 كنا عايزين إيه؟⁩

⁧دلوقتي بص في البلوكات… فين الغلطة؟ 🤔⁩

## ⁧✅ اتأكد⁩

⁧صلّحتها؟ شغّل ودوس المسطرة تاني⁩

⁧الفقاعات طلعت؟ 🫧⁩

## ⁧برافو يا محقق! 🕵️⁩ @showdialog

⁧لاقيت الـ **Bug** وصلّحته 🐞✅⁩

⁧قول لزميلك: الغلطة كانت فين؟⁩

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
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.startEffect(effects.bubbles, 500)
})
```
