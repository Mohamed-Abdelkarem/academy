# ⁧سُلحفى بيعدّ⁩

### @explicitHints true

## ⁧سُلحفى جعان! 🍓⁩ @showdialog

⁧لعبتك من الحصة اللي فاتت جاهزة 🐢⁩

⁧النهارده هنحط فراولة في البحر… وكل ما سُلحفى ياكل واحدة، **الكمبيوتر هو اللي يعدّ** 🔢⁩

## ⁧صندوق للفراولة 📦⁩

⁧🎯 الفراولة محتاجة **اسم** عشان نقولها تروح فين⁩

⁧هنعمل صندوق اسمه **strawberry** ونحطها فيه⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||variables:Variables||`` يعني ``||variables:المتغيّرات||``⁩

⁧• دوس **Make a Variable**⁩

⁧• اكتب **strawberry**⁩

⁧• ⚠️ بالحروف الإنجليزي: لو الكيبورد عربي، دوس **Alt + Shift**⁩

⁧• دوس **OK**⁩

---

⁧✅ **اتأكد**⁩

⁧• فيه بلوكات مكتوب عليها **strawberry**؟⁩

## ⁧حط الفراولة في البحر⁩

⁧🎯 عايزين الفراولة تظهر في اللعبة، ونوعها **أكل** (Food) مش لاعب⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧• اسحب البلوك **set mySprite to sprite**⁩

⁧• حطّه **تحت** آخر بلوك جوّه **on start**⁩

⁧• ⚠️ غيّر **mySprite** لـ **strawberry** من السهم ▾⁩

⁧• ⚠️ غيّر **Player** لـ **Food** من السهم ▾⁩

---

⁧✅ **اتأكد**⁩

⁧• مكتوب **strawberry** في الأول و**Food** في الآخر؟⁩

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
```

## ⁧شكل الفراولة 🍓⁩

⁧🎯 المربع لسه فاضي! عايزين شكل الفراولة⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• دوس على **المربع الفاضي** في البلوك⁩

⁧• دوس **Gallery** فوق⁩

⁧• اختار الفراولة 🍓⁩

⁧• دوس **Done**⁩

---

⁧✅ **اتأكد**⁩

⁧• الفراولة ظهرت في نص الشاشة فوق سُلحفى؟ 😅 عادي، هنقلها دلوقتي⁩

## ⁧في أي حتة 🎲⁩

⁧🎯 عايزين الفراولة تظهر في مكان مختلف كل مرة⁩

⁧**pick random** يعني اختار رقم عشوائي⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧• اسحب **set mySprite position** وحطّه تحت آخر بلوك⁩

⁧• ⚠️ غيّر **mySprite** لـ **strawberry**⁩

⁧• افتح قسم ``||math:Math||`` يعني ``||math:الحساب||``⁩

⁧• اسحب **pick random** مرتين: واحد مكان x وواحد مكان y⁩

⁧• x: من **10** لـ **150**⁩

⁧• y: من **10** لـ **110**⁩

---

⁧✅ **اتأكد**⁩

⁧• الأرقام زي اللي في الصورة 💡؟⁩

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
```

## ⁧جرّب⁩

⁧🎯 نشوف: المكان بيتغيّر فعلًا؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• شغّل اللعبة كذا مرة 🔄⁩

⁧• روح بسُلحفى للفراولة⁩

---

⁧✅ **اتأكد**⁩

⁧• الفراولة كل مرة في مكان مختلف؟⁩

⁧• لما سُلحفى لمسها… حصل حاجة؟ 🤔⁩

## ⁧لما يلمس الفراولة⁩

⁧🎯 عايزين: **لما** سُلحفى يلمس الفراولة ← النقط تزيد 1⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧• اسحب البلوك الكبير **on sprite overlaps** (لما يلمس)⁩

⁧• حطّه في أي مكان فاضي⁩

⁧• ⚠️ غيّر الـ **Player** التانية لـ **Food**⁩

⁧• افتح قسم ``||info:Info||`` يعني ``||info:المعلومات||``⁩

⁧• اسحب **change score by 1** وحطّه **جوّاه**⁩

---

⁧✅ **اتأكد**⁩

⁧• مكتوب **Player** في الأول و**Food** في التاني؟⁩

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
})
```

## ⁧جرّب⁩

⁧🎯 نشوف: الكمبيوتر بيعدّ؟⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• روح بسُلحفى للفراولة 🍓⁩

⁧• بص فوق على اليمين⁩

---

⁧✅ **اتأكد**⁩

⁧• شايف رقم؟ ده **score** يعني **النقط**⁩

⁧• بس الفراولة لسه مكانها… 🤔⁩

## ⁧الفراولة تتنقل⁩

⁧🎯 بعد ما سُلحفى ياكلها، عايزينها تروح مكان جديد⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• دوس كليك يمين على بلوك **set strawberry position**⁩

⁧• دوس **Duplicate** (نسخة تانية)⁩

⁧• ⚠️ حط النسخة **جوّه** البلوك الكبير، تحت **change score**⁩

---

⁧✅ **اتأكد**⁩

⁧• كُل الفراولة: راحت مكان تاني؟⁩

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
```

## ⁧تجربة 🧪⁩

⁧🎯 لو الفراولة مابتتنقلش… النقط هتعمل إيه؟ قول توقّعك الأول 🤔⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• اسحب بلوك **set strawberry position** من جوّه البلوك الكبير لمكان فاضي⁩

⁧• خلّي سُلحفى يلمس الفراولة **ويفضل واقف عليها**⁩

---

⁧✅ **اتأكد**⁩

⁧• النقط عملت إيه؟ 😱 ليه؟⁩

⁧• ⚠️ رجّع البلوك مكانه جوّه البلوك الكبير⁩

## ⁧الفوز 🏆⁩

⁧🎯 عايزين: لما النقط توصل 5 ← تكسب!⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• افتح قسم ``||info:Info||`` يعني ``||info:المعلومات||``⁩

⁧• اسحب البلوك الكبير **on score** وحطّه في مكان فاضي⁩

⁧• خلّي الرقم **5**⁩

⁧• افتح قسم ``||game:Game||`` يعني ``||game:اللعبة||``⁩

⁧• اسحب **game over** وحطّه **جوّاه**⁩

⁧• ⚠️ خلّيه **WIN** (لو مكتوب LOSE دوس عليه)⁩

---

⁧✅ **اتأكد**⁩

⁧• مكتوب **on score 5** وجوّاه **WIN**؟⁩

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
```

## ⁧العب!⁩

⁧🎯 دلوقتي لعبة كاملة: بتعدّ وبتكسب⁩

---

⁧🛠️ **اعمل كده**⁩

⁧• شغّل اللعبة 🔄⁩

⁧• كُل 5 فراولات 🍓🍓🍓🍓🍓⁩

---

⁧✅ **اتأكد**⁩

⁧• كسبت؟ 🎉⁩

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
strawberry = sprites.create(sprites.food.smallStrawberry, SpriteKind.Food)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
})
info.onScore(5, function () {
    game.gameOver(true)
})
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
