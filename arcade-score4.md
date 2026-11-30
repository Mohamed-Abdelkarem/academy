# سُلحفى بيعدّ

### @explicitHints true
### @diffs true

## ⁧سُلحفى جعان! 🍓⁩ @showdialog

⁧لعبتك من الحصة اللي فاتت جاهزة 🐢⁩

⁧النهارده هنحط فراولة في البحر… وكل ما سُلحفى ياكل واحدة، **الكمبيوتر هو اللي يعدّ** 🔢⁩

## ⁧الخطوة 1: اعمل صندوق جديد⁩

⁧افتح قسم ``||variables:Variables||`` يعني ``||variables:المتغيّرات||``⁩

⁧دوس **Make a Variable** ← اكتب **strawberry** ← دوس **OK**⁩

⁧ده صندوق جديد اسمه strawberry… هنحط فيه الفراولة 🍓⁩

## ⁧الخطوة 2: الفراولة⁩

⁧افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧اسحب البلوك اللي في الصورة وحطّه **تحت** آخر بلوك فوق⁩

⁧غيّر **mySprite** لـ **strawberry** من السهم ▾ ، وغيّر **Player** لـ **Food**⁩

```blocks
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
```

## ⁧الخطوة 3: ارسم الفراولة⁩

⁧دوس على **المربع الفاضي** في البلوك ← **Gallery** فوق⁩

⁧اختار الفراولة 🍓 ← **Done**⁩

⁧شغّل… الفراولة في نص الشاشة فوق سُلحفى 😅⁩

## ⁧الخطوة 4: في أي حتة⁩

⁧من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب بلوك **set position** وحطّه تحت آخر بلوك، وغيّر **mySprite** لـ **strawberry**⁩

⁧ومن قسم ``||math:Math||`` يعني ``||math:الحساب||`` حط **pick random** مكان الـ x ومكان الـ y⁩

⁧غيّر الأرقام زي الصورة⁩

```blocks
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
```

## ⁧الخطوة 5: جرّب⁩

⁧شغّل اللعبة كذا مرة (زرار ↻ تحت الشاشة) 🔄⁩

⁧الفراولة بتظهر في مكان مختلف كل مرة؟ 🎲⁩

⁧روح بسُلحفى للفراولة… حصل حاجة؟ 🤔⁩

## ⁧الخطوة 6: لما يلمس الفراولة⁩

⁧من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب البلوك الكبير **on sprite overlaps** (لما يلمس) وحطّه في أي حتة فاضية⁩

⁧غيّر الـ **Player** التانية لـ **Food**⁩

⁧ومن قسم ``||info:Info||`` يعني ``||info:المعلومات||`` حط **change score by 1** جوّاه⁩

```blocks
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
})
```

## ⁧الخطوة 7: جرّب⁩

⁧روح بسُلحفى للفراولة 🍓⁩

⁧شايف الرقم فوق على اليمين؟ ده **score** يعني **النقط**⁩

⁧بس… الفراولة لسه مكانها 🤔⁩

## ⁧الخطوة 8: الفراولة تتنقل⁩

⁧اعمل **Duplicate** لبلوك set position (كليك يمين عليه)⁩

⁧وحط النسخة **جوّه** البلوك الكبير تحت change score⁩

```blocks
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
```

## ⁧الخطوة 9: تجربة 🧪⁩

⁧شيل بلوك **set position** اللي جوّه البلوك الكبير (اسحبه برّه في مكان فاضي)⁩

⁧شغّل، وخلّي سُلحفى يلمس الفراولة ويفضل واقف عليها… النقط بتعمل إيه؟ 😱⁩

⁧ليه؟ 🤔 رجّع البلوك مكانه جوّه⁩

## ⁧الخطوة 10: الفوز 🏆⁩

⁧من قسم ``||info:Info||`` يعني ``||info:المعلومات||`` اسحب البلوك الكبير **on score**، وخلّي الرقم **5**⁩

⁧ومن قسم ``||game:Game||`` يعني ``||game:اللعبة||`` حط **game over** جوّاه⁩

```blocks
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

## ⁧الخطوة 11: العب!⁩

⁧كُل 5 فراولات 🍓🍓🍓🍓🍓⁩

⁧كسبت؟ 🎉⁩

## ⁧برافو! 🎉⁩ @showdialog

⁧لعبتك بقت بتعدّ النقط لوحدها 🔢⁩

⁧الكمبيوتر بيعدّ صح عشان **إنت** كتبتله القاعدة: لما يلمس ← زوّد 1 🐢⁩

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
```

```ghost
let strawberry: Sprite = null
let mySprite: Sprite = null
let jelly: Sprite = null
strawberry.setPosition(randint(0, 10), randint(0, 10))
info.changeScoreBy(1)
info.setScore(0)
info.startCountdown(10)
mySprite.sayText("YUM!")
mySprite.changeScale(1, ScaleAnchor.Middle)
game.setGameOverMessage(true, "GAME OVER!")
jelly = sprites.create(sprites.food.smallStrawberry, SpriteKind.Enemy)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeScoreBy(-1)
})
```
