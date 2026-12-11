# سُلحفى في خطر

### @explicitHints true

## ⁧قروش جاية! 🦈⁩ @showdialog

⁧دي لعبة الفراولة بتاعة الحصة اللي فاتت، في مشروع جديد 🍓⁩

⁧النهارده البحر فيه خطر: **قروش** بتيجي لوحدها كل شوية… وسُلحفى عنده **3 أرواح** بس ❤️❤️❤️⁩

⁧لمساتك القديمة لسه محفوظة في **My Projects**⁩

---

## ⁧3 أرواح ❤️⁩

⁧🎯 عايزين سُلحفى يقدر يغلط **3 مرات بس**⁩

⁧**Lives** يعني **الأرواح** (في البلوك اسمها **life**): بتظهر فوق، ولما تخلص اللعبة بتقول GAME OVER لوحدها⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• افتح قسم ``||info:Info||`` يعني ``||info:المعلومات||``⁩

⁧• اسحب **set life to 3**⁩

⁧• ⚠️ حطّه **تحت** آخر بلوك جوّه **on start**⁩


---

⁧✅ **اتأكد:**⁩

⁧• شايف ❤️❤️❤️ فوق على الشمال في الشاشة الصغيرة؟⁩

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
info.setLife(3)
```

## ⁧صندوق للقرش 📦⁩

⁧🎯 كل قرش جديد محتاج **اسم** عشان نقوله يروح فين ويتحرك إزاي⁩

⁧هنعمل صندوق اسمه **shark**، زي ما عملنا صندوق **strawberry** للفراولة⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• افتح قسم ``||variables:Variables||`` يعني ``||variables:المتغيّرات||``⁩

⁧• دوس **Make a Variable**⁩

⁧• اكتب **shark**⁩

⁧• ⚠️ بالحروف الإنجليزي: لو الكيبورد عربي، دوس **Alt + Shift**⁩

⁧• دوس **OK**⁩


---

⁧✅ **اتأكد:**⁩

⁧• فيه بلوكات جديدة مكتوب عليها **shark**؟⁩

## ⁧الساعة اللي بتدق ⏰⁩

⁧🎯 فاكر الساعة اللي بتدق؟ عايزين حاجة **تتكرر لوحدها** كل 2 ثانية، من غير ما حد يدوس حاجة⁩

⁧البلوك ده بيقول للعبة: **كل كام ثانية اعمل اللي جوّايا**⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• افتح قسم ``||game:Game||`` يعني ``||game:اللعبة||``⁩

⁧• اسحب البلوك الكبير **on game update every**⁩

⁧• حطّه في **حتة فاضية** (مش جوّه بلوك تاني)⁩

⁧• دوس على **500** واختار:⁩

⁧• **2 seconds**⁩


---

⁧✅ **اتأكد:**⁩

⁧• البلوك بقى مكتوب فيه:⁩

⁧• **2000 ms**⁩

⁧• يعني ثانيتين ⏰ (كل ⁦1000 ms⁩ = ثانية)⁩

```blocks
game.onUpdateInterval(2000, function () {
})
```

## ⁧القرش 🦈⁩

⁧🎯 اللي هنحطه جوّه الساعة هيحصل كل 2 ثانية: **قرش جديد** كل مرة⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• افتح قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||``⁩

⁧• اسحب **set mySprite2 to sprite of kind Player**⁩

⁧• حطّه **جوّه** بلوك الساعة⁩

⁧• دوس على **mySprite2** واختار **shark**⁩

⁧• دوس على **Player** واختار **Enemy** (عدو)⁩

⁧• ⚠️ لو سبتها **Player**، القرش هيبقى سُلحفى تاني!⁩


---

⁧✅ **اتأكد:**⁩

⁧• البلوك جوّه **on game update every**، ومكتوب فيه **shark** و **Enemy**؟⁩

```diffblocks
game.onUpdateInterval(2000, function () {
})
----------
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
})
```

## ⁧شكل القرش⁩

⁧🎯 القرش لسه مالوش شكل… هنختاره⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• دوس على **المربع الفاضي** في البلوك⁩

⁧• دوس **Gallery** فوق⁩

⁧• اختار القرش 🦈⁩

⁧• دوس **Done**⁩


---

⁧✅ **اتأكد:**⁩

⁧• بص على الشاشة الصغيرة: ظهر قرش في النص؟ 🦈⁩

⁧• القروش بتطلع فوق بعض في نفس المكان… الخطوة الجاية هنفرّقهم⁩

```diffblocks
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
})
----------
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
})
```

## ⁧من اليمين ➡️⁩

⁧🎯 القروش متكوّمة في النص… عايزينها تيجي من **آخر الشاشة على اليمين**، كل واحد في ارتفاع مختلف⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب **set mySprite position to**⁩

⁧• حطّه **تحت** بلوك القرش (جوّه الساعة)⁩

⁧• دوس على **mySprite** واختار **shark**⁩

⁧• خلّي الـ **x** = **160** (آخر الشاشة على اليمين)⁩

⁧• من قسم ``||math:Math||`` يعني ``||math:الحساب||`` اسحب **pick random**⁩

⁧• حطّه مكان الـ **y**⁩

⁧• خلّي أرقامه **10** و **110**⁩


---

⁧✅ **اتأكد:**⁩

⁧• دوس 🔄 الصغير تحت الشاشة (اللعبة تبدأ من الأول)⁩

⁧• استنى **10 ثواني** وعِدّ: كام قرش ظهر؟ 🤔 قول الرقم لزميلك⁩

```diffblocks
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
})
----------
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
})
```

## ⁧القرش بيعوم 🌊⁩

⁧🎯 القرش واقف… محتاج **سرعة**⁩

⁧**vx** = يمين ↔ شمال · **vy** = فوق ↕ تحت⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• ✋ توقّع الأول: سُلحفى على الشمال… عشان القرش يروح له، الرقم **50** ولا **-50**؟⁩

⁧• من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب **set mySprite velocity to**⁩

⁧• حطّه **تحت** set position⁩

⁧• دوس على **mySprite** واختار **shark**⁩

⁧• خلّي **vy** = **0**⁩

⁧• خلّي الـ vx:⁩

⁧• **vx = -50**⁩

⁧• العلامة **-** معناها: روح ناحية **الشمال** ⬅️⁩


---

⁧✅ **اتأكد:**⁩

⁧• القروش بتعوم ناحية سُلحفى؟ 🦈⁩

⁧• خلّي قرش يلمس سُلحفى… حصل حاجة؟ 🤔⁩

```diffblocks
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
})
----------
let shark: Sprite = null
game.onUpdateInterval(2000, function () {
    shark = sprites.create(sprites.builtin.shark0, SpriteKind.Enemy)
    shark.setPosition(160, randint(10, 110))
    shark.setVelocity(-50, 0)
})
```

## ⁧لما القرش يلمسك 💥⁩

⁧🎯 لسه ماقلناش للكمبيوتر يعمل إيه لما قرش يلمس سُلحفى⁩

⁧ده **Event** (حدث): حاجة بتحصل **لما** حاجة تانية تحصل⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب بلوك كبير **جديد**:⁩

⁧• **on sprite of kind Player overlaps otherSprite of kind Player**⁩

⁧• حطّه في **حتة فاضية**⁩

⁧• ⚠️ ماتغيّرش البلوك بتاع الفراولة: ده جديد⁩

⁧• دوس على **Player** اللي **جنب otherSprite** واختار **Enemy**⁩

⁧• من قسم ``||info:Info||`` يعني ``||info:المعلومات||`` اسحب **change life by -1**⁩

⁧• حطّه **جوّه** البلوك الكبير⁩


---

⁧✅ **اتأكد:**⁩

⁧• خلّي قرش يلمس سُلحفى… الأرواح حصلها إيه؟ 😱⁩

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
})
```

## ⁧القرش يختفي 💨⁩

⁧🎯 القرش بيفضل لامس سُلحفى، والكمبيوتر بيعدّ اللمس **كل لحظة** (فاكر تجربة الفراولة 🧪؟)⁩

⁧عشان كده الأرواح خلصت مرة واحدة. الحل: القرش **يختفي** أول ما يلمسك⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• **otherSprite** = الحاجة التانية اللي لمستك = **القرش اللي لمسك** 🦈 (مش **shark**: ده آخر قرش اتعمل بس)⁩

⁧• من قسم ``||sprites:Sprites||`` يعني ``||sprites:الشخصيات||`` اسحب **destroy mySprite**⁩

⁧• حطّه **تحت** change life⁩

⁧• ⚠️ لو سبتها **mySprite**، سُلحفى هو اللي هيختفي!⁩

⁧• اسحب كلمة **otherSprite** من فوق البلوك الكبير⁩

⁧• حطّها مكان **mySprite**⁩


---

⁧✅ **اتأكد:**⁩

⁧• قرش يلمسك ← روح **واحدة** بس تروح؟ ❤️❤️⁩

```diffblocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
})
----------
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
```

## ⁧العب! 🎮⁩

⁧🎯 اللعبة كاملة: قروش لوحدها، وأرواح، وفراولة⁩

---

⁧🛠️ **اعمل كده:**⁩

⁧• اجمع **5 فراولات** قبل ما الأرواح تخلص 🍓⁩


---

⁧✅ **اتأكد:**⁩

⁧• ولو الـ 3 أرواح خلصوا… حصل إيه؟ 😱⁩

## ⁧برافو! 🎉⁩ @showdialog

⁧لعبتك بقت فيها **أعداء** وأرواح ❤️⁩

⁧وكل 2 ثانية قرش جديد… **لوحده** ⏰⁩

⁧ولما قرش يلمسك ← روح تروح 💥⁩

---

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
```

```ghost
let shark: Sprite = null
let mySprite: Sprite = null
let myEnemy: Sprite = null
game.onUpdateInterval(500, function () {
})
info.setLife(3)
info.changeLifeBy(1)
scene.cameraShake(4, 500)
myEnemy.follow(mySprite)
sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
sprites.destroy(mySprite)
mySprite.setVelocity(50, 50)
mySprite.setPosition(0, 0)
mySprite.setFlag(SpriteFlag.AutoDestroy, true)
mySprite.scale = 1
info.startCountdown(30)
info.onCountdownEnd(function () {
    game.gameOver(true)
})
```
