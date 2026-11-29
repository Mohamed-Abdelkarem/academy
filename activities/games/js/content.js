// 🎮 Game workshop: one page per game the kids build in MakeCode Arcade (?g=move …).
// Text mini-markup: [[Button]] = a button name on screen (English, as in MakeCode),
// {{word}} = a programming term in English, <<ns:Word>> = a MakeCode toolbox section chip (same colour as the toolbox).
// Section names always come with their fixed Arabic meaning (te-course-map / README: Controller = التحكّم …).
const TUT = (file) => `https://arcade.makecode.com/?lang=en#tutorial:https://github.com/Mohamed-Abdelkarem/academy/${file}`;

export const LINKS = {
  home: 'https://arcade.makecode.com/?lang=en',
  moveTut: TUT('arcade-move3'),
  moveBug: TUT('arcade-move-bug3'),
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
        { kind: 'star', t: '🦄 حاجة محدش عملها', p: 'خلّي لعبتك مختلفة عن كل اللي حواليك. اختار فكرة (أو اعمل فكرتك):',
          tips: ['🔊 صوت مع الفقاعات: من قسم <<music:Music>> يعني <<music:الموسيقى>>.', '🌈 البحر يغيّر لونه لما تدوس B: بلوك [[set background color to]] من <<scene:Scene>> يعني <<scene:المشهد>> جوه حدث (Event) زرار B.', '🎭 سُلحفى يغيّر شكله لما تدوس B: بلوك [[set mySprite image to]] من <<sprites:Sprites>> جوه حدث (Event) زرار B.', '✏️ ارسم سُلحفى بتاعك: دوس على صورته وارسم بالقلم.'],
          hint: 'مش لازم كلهم: فكرة واحدة محدش جنبك عملها تكفي.' },
      ],
      home: [
        '🎮 **لعبة الأزرار السرية:** افتح لعبتك من [[My Projects]] (الزرار الأخضر فوق).',
        'خلّي كل زرار يعمل حاجة مختلفة: A و B وكمان سهم ⬆️ (نفس البلوك الكبير، غيّر الزرار من السهم ▾).',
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
        { kind: 'star', t: '🦄 Something nobody else made', p: 'Make your game different from everyone around you. Pick an idea (or your own):',
          tips: ['🔊 A sound with the bubbles: from <<music:Music>>.', '🌈 The sea changes colour on B: [[set background color to]] from <<scene:Scene>> inside the B event.', '🎭 Sulhafa changes look on B: [[set mySprite image to]] from <<sprites:Sprites>> inside the B event.', '✏️ Draw your own Sulhafa: tap his picture and draw.'],
          hint: 'Not all of them: one idea nobody next to you made is enough.' },
      ],
      home: [
        '🎮 **Secret buttons game:** open your game from [[My Projects]] (green button above).',
        'Make every button do something different: A, B and the ⬆️ arrow too (same big block, change the button with ▾).',
        'Press the share icon ← add your name in [[Project Name]] ← [[Share Project]] ← send the link to your family.',
        'Let them play and guess what each button does — don\'t tell before they guess 🤫',
        'Next lesson: we\'ll ask whose family guessed right!',
      ],
    },
  },
];
