// 🎮 Game workshop: one page per game the kids build in MakeCode Arcade (?g=move …).
// Text mini-markup: [[Button]] = a button name on screen (English, as in MakeCode),
// {{word}} = a programming term in English, <<ns:Word>> = a MakeCode toolbox section chip (same colour as the toolbox).
// Section names always come with their fixed Arabic meaning (te-course-map / README: Controller = التحكّم …).
const TUT = (file) => `https://arcade.makecode.com/?lang=en#tutorial:https://github.com/Mohamed-Abdelkarem/academy/${file}`;

export const LINKS = {
  home: 'https://arcade.makecode.com/?lang=en',
  moveTut: TUT('arcade-move3'),
  moveBug: TUT('arcade-move-bug3'),
  scoreTut: TUT('arcade-score3'),
  scoreBug: TUT('arcade-score-bug3'),
};

export const STRINGS = {
  ar: {
    pageTitle: 'ورشة الألعاب 🎮', title: 'ورشة الألعاب 🎮', home: '🏠 الأكاديمية',
    done: '✓ خلّصت', notDone: 'خلّصت؟ دوس هنا', hint: '💡 تلميح', challenges: 'التحديات', words: '📖 كلمات اللعبة دي', homeT: '🏠 في البيت',
    firstT: 'أول مرة؟', firstGo: '🐢 ابدأ الدرس ↗', againT: 'فتحت الدرس قبل كده؟', againGo: '📂 كمّل من My Projects ↗',
    againText: 'افتح MakeCode Arcade ← هتلاقي لعبتك تحت [[My Projects]] باسم «لعبة سُلحفى» ← دوس عليها. (ماتفتحش الدرس من الأول تاني: هيعمل لعبة جديدة فاضية.)',
    detective: ['▶️ شغّلناه', '👀 حصل إيه؟', '🎯 كنا عايزين إيه؟'],
  },
  en: {
    pageTitle: 'Game Workshop 🎮', title: 'Game Workshop 🎮', home: '🏠 Academy',
    done: '✓ Done', notDone: 'Done? Tap here', hint: '💡 Hint', challenges: 'Challenges', words: '📖 Words in this game', homeT: '🏠 At home',
    firstT: 'First time?', firstGo: '🐢 Start the lesson ↗', againT: 'Opened the lesson before?', againGo: '📂 Continue from My Projects ↗',
    againText: 'Open MakeCode Arcade ← find your game under [[My Projects]] ← tap it. (Don\'t start the lesson again: it makes a new empty game.)',
    detective: ['▶️ We ran it', '👀 What happened?', '🎯 What did we want?'],
  },
};

export const GAMES = [
  {
    id: 'move', icon: '🐢', tut: 'moveTut',
    words: [
      ['Sprite', 'شخصية — أي حاجة بتتحرك في اللعبة', 'Sprite', 'a character — anything that moves in the game', 'sprites'],
      ['Event', 'حدث — الكمبيوتر مستنيك تعمل حاجة (تدوس زرار)', 'Event', 'the computer waits for you to do something (press a button)', 'controller'],
      ['Controller', 'التحكّم', 'Controller', 'buttons and moving', 'controller'],
      ['Sprites', 'الشخصيات', 'Sprites', 'characters', 'sprites'],
      ['Scene', 'المشهد', 'Scene', 'the background', 'scene'],
    ],
    ar: {
      name: 'حرّك سُلحفى', title: 'أول لعبة: حرّك سُلحفى',
      story: 'سُلحفى واقف في البحر ومش بيتحرك… إنت اللي هتحرّكه، ولما تدوس زرار يطلّع فقاعات 🫧',
      challenges: [
        { kind: 'ch', t: '① غيّر: سرعة سُلحفى ⚡', p: 'دوس على **+** في بلوك [[move mySprite with buttons]]. هيظهر رقمين: جرّب 50، وبعدين 200. إيه الفرق؟',
          hint: 'الرقم الأول = السرعة يمين وشمال، والتاني = فوق وتحت. رقم أكبر = أسرع.' },
        { kind: 'ch', t: '② زوّد: زرار B 🔴', p: 'خلّي زرار B يعمل مؤثر **تاني** غير الفقاعات.',
          tips: ['من <<controller:Controller>> يعني <<controller:التحكّم>> اسحب [[on A button pressed]] تاني.', 'غيّر A لـ B من السهم ▾.', 'حط جوّاه مؤثر من <<sprites:Sprites>> يعني <<sprites:الشخصيات>> واختار مؤثر تاني (fire؟ confetti؟ spray؟).'],
          hint: 'زرار B في الكيبورد = Enter.' },
        { kind: 'bug', t: '③ 🐞 فين الغلطة؟', p: 'سُلحفى بيدوس المسطرة (A)… ومفيش فقاعات! افتح لعبته ولاقي الغلطة وصلّحها.', det: true, link: ['moveBug', '🐞 افتح لعبة الغلطة ↗'],
          hint: 'بص على البلوك الكبير الأحمر: هو مستني أنهي زرار؟' },
        { kind: 'star', t: '🎨 حاجة محدش عملها', p: 'خلّي لعبتك مختلفة عن كل اللي حواليك. اختار فكرة (أو اعمل فكرتك):',
          tips: ['🔊 صوت مع الفقاعات: من قسم <<music:Music>> يعني <<music:الموسيقى>>.', '✏️ ارسم سُلحفى بتاعك: دوس على صورته وارسم بالقلم.', '🖼️ ارسم البحر: بلوك [[set background image to]] من <<scene:Scene>> يعني <<scene:المشهد>> تحت آخر بلوك، ودوس على الصورة وارسم (سمك؟ صخور؟ نجوم بحر؟).'],
          hint: 'مش لازم كلهم: فكرة واحدة محدش جنبك عملها تكفي.' },
      ],
      home: [
        '🎮 **لعبة الأزرار السرية:** افتح لعبتك من [[My Projects]] (الزرار الأخضر فوق).',
        'خلّي السهم ⬆️ والسهم ⬇️ يعملوا حاجات سرية كمان (مؤثر، لون البحر، صوت): نفس البلوك الكبير، غيّر الزرار من السهم ▾ — سُلحفى هيفضل يتحرك وكمان يعمل الحاجة السرية.',
        'دوس علامة المشاركة فوق ← اكتب اسمك بعد «لعبة سُلحفى» في [[Project Name]] ← [[Share Project]] ← ابعت اللينك لأهلك.',
        'خلّيهم يلعبوا ويخمّنوا: كل زرار بيعمل إيه؟ ماتقولش قبل ما يخمّنوا 🤫',
        'الحصة الجاية: هنسألكم مين أهله خمّن صح!',
      ],
    },
    en: {
      name: 'Move Sulhafa', title: 'First game: move Sulhafa',
      story: 'Sulhafa is standing still in the sea… you will make him move, and when you press a button he blows bubbles 🫧',
      challenges: [
        { kind: 'ch', t: '① Change: speed ⚡', p: 'Tap **+** on [[move mySprite with buttons]]. Two numbers appear: try 50, then 200. What changed?',
          hint: 'First number = left/right speed, second = up/down. Bigger = faster.' },
        { kind: 'ch', t: '② Add: button B 🔴', p: 'Make button B show a **different** effect.',
          tips: ['From <<controller:Controller>> drag [[on A button pressed]] again.', 'Change A to B with the ▾ arrow.', 'Put an effect from <<sprites:Sprites>> inside and pick another one (fire? confetti?).'],
          hint: 'Button B on the keyboard = Enter.' },
        { kind: 'bug', t: '③ 🐞 Find the bug', p: 'Sulhafa presses Space (A)… and no bubbles! Open his game, find the bug and fix it.', det: true, link: ['moveBug', '🐞 Open the bug game ↗'],
          hint: 'Look at the big red block: which button is it waiting for?' },
        { kind: 'star', t: '🎨 Something nobody else made', p: 'Make your game different from everyone around you. Pick an idea (or your own):',
          tips: ['🔊 A sound with the bubbles: from <<music:Music>>.', '✏️ Draw your own Sulhafa: tap his picture and draw.', '🖼️ Draw the sea: [[set background image to]] from <<scene:Scene>> under the last block, then tap the picture and draw (fish? rocks? starfish?).'],
          hint: 'Not all of them: one idea nobody next to you made is enough.' },
      ],
      home: [
        '🎮 **Secret buttons game:** open your game from [[My Projects]] (green button above).',
        'Make the ⬆️ and ⬇️ arrows do secret things too (effect, sea colour, sound): same big block, change the button with ▾ — Sulhafa still moves and also does the secret thing.',
        'Press the share icon ← add your name in [[Project Name]] ← [[Share Project]] ← send the link to your family.',
        'Let them play and guess what each button does — don\'t tell before they guess 🤫',
        'Next lesson: we\'ll ask whose family guessed right!',
      ],
    },
  },
  {
    id: 'score', icon: '🍓', tut: 'scoreTut',
    words: [
      ['Variable', 'متغيّر — صندوق ليه اسم، وجوّاه حاجة ممكن تتغيّر', 'Variable', 'a box with a name; what is inside can change', 'variables'],
      ['Score', 'النقط — الكمبيوتر بيعدّ فيها بدالك', 'Score', 'points — the computer counts them for you', 'info'],
      ['Variables', 'المتغيّرات', 'Variables', 'make your own boxes', 'variables'],
      ['Info', 'المعلومات', 'Info', 'score, lives, time', 'info'],
      ['Math', 'الحساب', 'Math', 'numbers and pick random', 'math'],
      ['Game', 'اللعبة', 'Game', 'win and game over', 'game'],
    ],
    ar: {
      name: 'سُلحفى بيعدّ', title: 'سُلحفى جعان: عدّاد النقط',
      story: 'سُلحفى بياكل فراولة 🍓… والكمبيوتر هو اللي بيعدّ. كُل 5 وتكسب!',
      challenges: [
        { kind: 'ch', t: '① غيّر: رقم الفوز 🏆', p: 'غيّر **5** في بلوك [[on score 5]] لرقم تاني. 10 صعبة؟ 3 سهلة؟ اختار الرقم اللي يخلّي اللعبة حلوة.',
          hint: 'الرقم ده هو اللي النقط لازم توصله عشان تكسب.' },
        { kind: 'ch', t: '② زوّد: عدّاد وقت ⏱️', p: 'خلّي اللعبة فيها وقت: لو الوقت خلص قبل ما تكسب… تخسر!',
          tips: ['من <<info:Info>> يعني <<info:المعلومات>> اسحب [[start countdown 10 (s)]].', 'حطّه تحت آخر بلوك في [[on start]].', 'جرّب: لحقت؟ لو صعبة قوي زوّد الثواني.'],
          hint: 'العدّاد بيظهر فوق في النص، ولما يوصل 0 اللعبة بتخلص لوحدها.' },
        { kind: 'bug', t: '③ 🐞 فين الغلطة؟', p: 'سُلحفى بياكل فراولة ورا فراولة… والنقط واقفة! ومش بيكسب أبدًا. افتح لعبته ولاقي الغلطة وصلّحها.', det: true, link: ['scoreBug', '🐞 افتح لعبة الغلطة ↗'],
          hint: 'بص على البلوك اللي جوّه [[on sprite overlaps]]: هو بيزوّد النقط… ولا بيعمل حاجة تانية؟ وبعد ما تخلّص ارجع للعبتك من [[My Projects]].' },
        { kind: 'star', t: '🎨 حاجة محدش عملها', p: 'خلّي لعبتك مختلفة عن كل اللي حواليك. اختار فكرة (أو اعمل فكرتك):',
          tips: ['🗣️ سُلحفى يتكلم لما ياكل: من <<sprites:Sprites>> يعني <<sprites:الشخصيات>> بلوك [[mySprite say]] جوّه [[on sprite overlaps]]. اكتب بالإنجليزي، زي {{YUM!}} — الكمبيوتر مش بيعرف يكتب عربي في اللعبة.', '🏆 رسالة الفوز بتاعتك: من <<game:Game>> يعني <<game:اللعبة>> بلوك [[use message for WIN]] تحت آخر بلوك في [[on start]] (بالإنجليزي).', '📏 سُلحفى يكبر كل ما ياكل: من <<sprites:Sprites>> بلوك [[change mySprite scale by]] جوّه [[on sprite overlaps]]، وخلّي الرقم 0.2.'],
          hint: 'مش لازم كلهم: فكرة واحدة محدش جنبك عملها تكفي.' },
      ],
      home: [
        '🪼 **احذر القنديل:** افتح لعبتك من [[My Projects]] (الزرار الأخضر فوق).',
        'زوّد قنديل: صندوق جديد من <<variables:Variables>> اسمه **jelly** ← [[set jelly to sprite of kind Enemy]] (اختار شكله من [[Gallery]] أو ارسمه) ← في مكان عشوائي زي الفراولة.',
        'لما سُلحفى يلمس القنديل: النقط **تنقص** 1 ([[change score by -1]]) والقنديل يتنقل.',
        'دوس علامة المشاركة فوق ← اكتب اسمك في [[Project Name]] ← [[Share Project]] ← ابعت اللينك لأهلك.',
        'خلّيهم يلعبوا: مين يكسب من غير ما يلمس القنديل؟ الحصة الجاية هنسألكم: أهلك لمسوا القنديل كام مرة؟ 😄',
      ],
    },
    en: {
      name: 'Sulhafa counts', title: 'Hungry Sulhafa: the score',
      story: 'Sulhafa eats strawberries 🍓… and the computer does the counting. Eat 5 to win!',
      challenges: [
        { kind: 'ch', t: '① Change: the winning number 🏆', p: 'Change **5** in [[on score 5]]. Is 10 too hard? 3 too easy? Pick the number that makes the game fun.',
          hint: 'This is the number the score must reach to win.' },
        { kind: 'ch', t: '② Add: a timer ⏱️', p: 'Give the game a time limit: if time runs out before you win… you lose!',
          tips: ['From <<info:Info>> drag [[start countdown 10 (s)]].', 'Put it under the last block in [[on start]].', 'Try it: too hard? Add more seconds.'],
          hint: 'The timer shows at the top; at 0 the game ends by itself.' },
        { kind: 'bug', t: '③ 🐞 Find the bug', p: 'Sulhafa eats strawberry after strawberry… and the score is stuck! He never wins. Open his game, find the bug and fix it.', det: true, link: ['scoreBug', '🐞 Open the bug game ↗'],
          hint: 'Look at the block inside [[on sprite overlaps]]: does it add to the score… or something else? Then go back to your game from [[My Projects]].' },
        { kind: 'star', t: '🎨 Something nobody else made', p: 'Make your game different from everyone around you. Pick an idea (or your own):',
          tips: ['🗣️ Sulhafa talks when he eats: [[mySprite say]] from <<sprites:Sprites>> inside [[on sprite overlaps]] (in English, e.g. YUM!).', '🏆 Your own win message: [[use message for WIN]] from <<game:Game>> in [[on start]].', '📏 Sulhafa grows with every bite: [[change mySprite scale by]] from <<sprites:Sprites>> inside [[on sprite overlaps]], value 0.2.'],
          hint: 'Not all of them: one idea nobody next to you made is enough.' },
      ],
      home: [
        '🪼 **Watch out for the jellyfish:** open your game from [[My Projects]] (green button above).',
        'Add a jellyfish: a new box from <<variables:Variables>> called **jelly** ← [[set jelly to sprite of kind Enemy]] (pick a look from [[Gallery]] or draw one) ← in a random place like the strawberry.',
        'When Sulhafa touches it: the score goes **down** by 1 ([[change score by -1]]) and the jellyfish moves.',
        'Press the share icon ← add your name in [[Project Name]] ← [[Share Project]] ← send the link to your family.',
        'Let them play: who can win without touching the jellyfish? Next lesson we\'ll ask how many times your family touched it 😄',
      ],
    },
  },
];
