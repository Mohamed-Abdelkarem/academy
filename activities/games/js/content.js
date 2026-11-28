// 🎮 Game workshop: one page per game the kids build in MakeCode Arcade (?g=move …).
// Text mini-markup: [[Button]] = a button name on screen (English, as in MakeCode),
// {{word}} = a programming term in English, <<ns:Word>> = a MakeCode toolbox section chip (same colour as the toolbox).
// Section names always come with their fixed Arabic meaning (te-course-map / README: Controller = التحكّم …).
const TUT = (file) => `https://arcade.makecode.com/?lang=en#tutorial:https://github.com/Mohamed-Abdelkarem/academy/${file}`;

export const LINKS = {
  home: 'https://arcade.makecode.com/?lang=en',
  moveTut: TUT('arcade-move2'),
  moveBug: TUT('arcade-move-bug2'),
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
      story: 'سُلحفى واقف في البحر ومش بيتحرك… إنت اللي هتحرّكه، ولما تدوس زرار يطلّع قلوب ❤️',
      challenges: [
        { kind: 'ch', t: '① غيّر: سرعة سُلحفى ⚡', p: 'دوس على **+** في بلوك [[move mySprite with buttons]]. هيظهر رقمين: جرّب 50، وبعدين 200. إيه الفرق؟',
          hint: 'الرقم الأول = السرعة يمين وشمال، والتاني = فوق وتحت. رقم أكبر = أسرع.' },
        { kind: 'ch', t: '② زوّد: زرار B 🔴', p: 'خلّي زرار B يعمل مؤثر **تاني** غير القلوب.',
          tips: ['من <<controller:Controller>> يعني <<controller:التحكّم>> اسحب [[on A button pressed]] تاني.', 'غيّر A لـ B من السهم ▾.', 'حط جوّاه مؤثر من <<sprites:Sprites>> يعني <<sprites:الشخصيات>> واختار مؤثر تاني (fire؟ confetti؟).'],
          hint: 'زرار B في الكيبورد = Enter (أو X).' },
        { kind: 'bug', t: '③ 🐞 فين الغلطة؟', p: 'سُلحفى بيدوس المسطرة (A)… ومفيش قلوب! افتح لعبته ولاقي الغلطة وصلّحها.', det: true, link: ['moveBug', '🐞 افتح لعبة الغلطة ↗'],
          hint: 'بص على البلوك الكبير الأحمر: هو مستني أنهي زرار؟' },
        { kind: 'star', t: '⭐ للأبطال: صوت 🔊', p: 'خلّي سُلحفى يعمل صوت كمان لما تدوس A — من قسم <<music:Music>> يعني <<music:الموسيقى>>.' },
      ],
      home: [
        'افتح لعبتك من [[My Projects]] (الزرار الأخضر فوق).',
        'غيّر لون البحر وسرعة سُلحفى… ولو ماعملتش زرار B، اعمله.',
        'دوس علامة المشاركة فوق ← اكتب اسمك بعد «لعبة سُلحفى» في [[Project Name]] ← [[Share Project]] ← انسخ اللينك وابعته لأهلك يلعبوا لعبتك على الموبايل 📱',
        'الحصة الجاية: ورّينا غيّرت إيه!',
      ],
    },
    en: {
      name: 'Move Sulhafa', title: 'First game: move Sulhafa',
      story: 'Sulhafa is standing still in the sea… you will make him move, and when you press a button he shows hearts ❤️',
      challenges: [
        { kind: 'ch', t: '① Change: speed ⚡', p: 'Tap **+** on [[move mySprite with buttons]]. Two numbers appear: try 50, then 200. What changed?',
          hint: 'First number = left/right speed, second = up/down. Bigger = faster.' },
        { kind: 'ch', t: '② Add: button B 🔴', p: 'Make button B show a **different** effect.',
          tips: ['From <<controller:Controller>> drag [[on A button pressed]] again.', 'Change A to B with the ▾ arrow.', 'Put an effect from <<sprites:Sprites>> inside and pick another one (fire? confetti?).'],
          hint: 'Button B on the keyboard = Enter (or X).' },
        { kind: 'bug', t: '③ 🐞 Find the bug', p: 'Sulhafa presses Space (A)… and no hearts! Open his game, find the bug and fix it.', det: true, link: ['moveBug', '🐞 Open the bug game ↗'],
          hint: 'Look at the big red block: which button is it waiting for?' },
        { kind: 'star', t: '⭐ Heroes: sound 🔊', p: 'Make Sulhafa play a sound too when you press A — from <<music:Music>>.' },
      ],
      home: [
        'Open your game from [[My Projects]] (green button above).',
        'Change the sea colour and Sulhafa\'s speed… and add button B if you didn\'t.',
        'Press the share icon at the top ← add your name in [[Project Name]] ← [[Share Project]] ← copy the link and send it to your family to play on a phone 📱',
        'Next lesson: show us what you changed!',
      ],
    },
  },
];
