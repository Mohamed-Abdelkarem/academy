# Academy

Interactive coding activities for the academy's kids' courses (Arabic, RTL).
Live site: https://mohamed-abdelkarem.github.io/academy/

## What's here
| Path | What it is |
|---|---|
| `index.html` | Hub page: list of activities |
| `activities/turtle/` | Turtle, two playgrounds sharing one turtle (Course 1, Sessions 1–2, open, no code): 🧩 arrows on a dot grid (`grid.js` + `engine.js`) and ✍️ typed Logo (`code.js` + `logo.js`: fd/bk/rt/lt/repeat/pu/pd/home/cs, Arabic error messages, drawing check). "✍️ Write it yourself" hands the arrow program to the code editor. Levels in `levels.js` |
| `activities/maze/` | Panda maze with Blockly blocks (Course 1, Sessions 3–4) |
| `assets/css/base.css` | Shared look (colors, fonts, buttons, dialogs) |
| `assets/js/core/` | Shared code: `storage.js` (localStorage), `access.js` (session codes), `ui.js` (dialogs), `i18n.js` (Arabic/English), `code-format.js` |
| `assets/js/boot-lang.js` | Classic script loaded first in `<head>`: sets `lang`/`dir` and which Blockly messages to load |
| `config/access-codes.js` | Which code opens which levels (hashes only) |
| `vendor/blockly/13.5.0/` | Blockly library (Apache-2.0), pinned version |
| `tools/hash-code.mjs` | Makes the hash for a new code (terminal) |
| `teacher/codes.html` | Same, in the browser, for the teacher (not linked from the site) |
| `tests/` | Engine tests (`npm test`, Node 18+) |
| `docs/TEACHER.md` | Teacher guide (Arabic) |

## How it's built
- Plain static site: HTML + ES modules, no build step. GitHub Pages serves the `main` branch as is.
- Each activity is a folder under `activities/<id>/` with its own `index.html`, CSS and `js/`.
  Game logic is kept DOM-free (`engine.js`, `levels.js`) so it can be tested in Node.
- Shared code lives in `assets/js/core/` and is imported with relative paths.

## Languages
Arabic (RTL, default) and English (LTR), switched from the header and saved per device. Each page keeps its text in a `{ ar, en }` table (`activities/maze/js/strings.js`); level hints and block text carry both languages. Saved programs don't depend on the language.

## Session codes
- A code unlocks a set of levels on that device (saved in `localStorage`). The teacher code opens everything.
- Only SHA-256 hashes of the codes are in the repo. This is a "drawer lock", not security:
  it stops kids from opening next week's levels early. There is no personal data on the site.
- New code: `teacher/codes.html` (or `node tools/hash-code.mjs <code>`) → put the entry in `config/access-codes.js`. Change codes for each new group.

## Adding an activity
1. `activities/<id>/index.html` + `js/main.js` (copy the maze page structure: header, level bar, locked panel).
2. Use `isUnlocked('<id>', level)` from `assets/js/core/access.js` and add grants for `<id>` in `config/access-codes.js`.
3. Add a card to `index.html`.
4. Put pure logic in its own module and add tests in `tests/`.

## Develop locally
```
python3 -m http.server 8000   # then open http://localhost:8000/
npm test
```
(Open through a server, not `file://`: ES modules and `crypto.subtle` need it.)

## Credits
Maze levels follow Blockly Games Maze (google/blockly-games, Apache-2.0). Blockly © Google, Apache-2.0.

## MakeCode Arcade tutorials
`pxt.json` + `s06-prototype.md` at the repo root are a MakeCode project, so Arcade can open our tutorials straight from this repo:
`https://arcade.makecode.com/#tutorial:https://github.com/Mohamed-Abdelkarem/academy/s06-prototype`
MakeCode reads the **master** branch, not main. It also caches each tutorial file for a long time (an edit to `s06-prototype` was still not showing hours later): to publish an edit right away while developing, save it under a new file name (e.g. `s06b`), add it to `pxt.json`, and send the new link. The S6 tutorial now lives at `s06b`. After changing a tutorial: `git push origin HEAD:main HEAD:master`. New tutorial files must be added to `files` in `pxt.json`.
**Tutorial step format (S8 v2, Dec 7, tested live):**
- Each step: 🎯 why / 🛠️ how (one action per line, ⚠️ trap line before the action) / ✅ check, separated by `---` lines with a blank line around them (renders as a dashed rule).
- Hints: use ` ```diffblocks ` (previous code, a line of ten dashes, new code) in EVERY code step. `@diffs true` cannot grey the first code step, and a manual diffblocks step breaks the automatic diff of the next one, so do it by hand in all steps (generator: `gen_tut4.py` in the S8 build).
- Declare sprite variables at the top (`let shark: Sprite = null`) and assign without `let`; a `let x = ...` statement is drawn as "new" in every diff. Declare a variable only from the first step that uses it, or the hint shows a stray `set x to null` block.
- Negative numbers or `< >` never inside an Arabic line (they flip or the bold stars show): put them on their own English-only line, e.g. `**vx = -50**`.

Writing rules learned from Mohamed's review (Nov 28):
- Always link with `?lang=en`. In Arabic UI MakeCode draws the hint pictures of blocks broken (RTL text over LTR shapes), and our rule is English block names anyway. Our Arabic stays in the tutorial text.
- Name a toolbox section by its English name as a coloured snippet (red underline + icon, like the toolbox) + the Arabic meaning, never by colour: `افتح قسم ``||controller:Controller||`` يعني ``||controller:التحكّم||``` — the Arabic meaning gets the same chip (bold, underline, icon), so the kid sees one shape in two languages. The kid learns the term, not "the red one". No extra emoji next to it.
- Arabic meanings (same everywhere, slides too): Sprites = الشخصيات · Controller = التحكّم · Scene = المشهد · Game = اللعبة · Info = المعلومات (النقط والأرواح) · Loops = التكرار · Logic = الشروط · Variables = المتغيّرات · Math = الحساب · Music = الموسيقى.
- Wrap every Arabic paragraph (and dialog titles) in U+2067 … U+2069 so "!" and "?" sit at the end in the left-aligned English UI.

MakeCode behaviour to know (traced in its code, Nov 28):
- Every open of a tutorial link creates a **new project** (the tutorial is copied in). In class each kid opens the link once, then continues from **My Projects**. Edits to a tutorial never reach projects already created.
- Re-opening the **same** link in the same browser can fail ("Please check your internet connection…" / "Tutorial … not found"): MakeCode's local cache of the repo's latest commit is stale, so it looks for the file in an old snapshot. First open on a browser works. So the lesson page tells kids: first time → button, after that → My Projects.
- The project's name in My Projects comes from `name` in `pxt.json`.

Learned building S7 (Nov 30):
- In hint code (` ```blocks `), declare every new variable with `let` (`let strawberry = sprites.create(...)`). Without `let`, the next block that uses it (e.g. `strawberry.setPosition(randint(...))`) is drawn as grey JavaScript text.
- **The tutorial's toolbox only shows the blocks its hints, template and ghost use — and that stays true while the kid does challenges in the same project.** So EVERY block a challenge, idea, home task or bug fix asks for goes in a ` ```ghost ` block at the end (S7 v3 missed `start countdown`, `say`, `change scale`, `use message for WIN`, and the bug game had no `change score`, so the kid could not fix it). Check each one in the real toolbox before publishing.
- A brand-new file name can still fail for a few minutes after a push ("check the tutorial is valid"): MakeCode's server caches the repo's latest commit. Wait ~10 minutes; "Reset" in MakeCode settings does not help.
- `sprites.onOverlap` fires again every frame while the two sprites still touch — so after scoring, the food must move (or be destroyed).
- Text drawn inside the game (`say`, game over message): we ask for English. Arabic most likely has no glyphs in the Arcade font — not tested yet.

### S8 lessons (sharks)
- **No jellyfish in the Gallery.** Checked `sprites.builtin` in pxt-arcade: sea images are `shark0` (32×16, faces left), `angelFish`, `clownFish`, `hermitCrabWalk`. S8 uses `sprites.builtin.shark0`.
- **Arabic text around `<`, `>` or negative numbers flips them.** Wrap the English bit in LRI…PDI (`⁦…⁩`) and show the whole expression (`0 > 0`, `vx = -50`). `**<**` on its own does not render at all.
- **Toolbox block names differ from ours:** `set mySprite2 to sprite`, `set myEnemy follow mySprite`, `destroy all sprites of kind Player`, `change life by -1`. The workshop page uses these exact names, then says what to change.
- **Lives at 0 end the game by themselves** (GAME OVER), no block needed.
