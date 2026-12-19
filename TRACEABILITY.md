# Find the code and checks for a rule

Match the ID in [requirements](REQUIREMENTS.md) and [verification](VERIFICATION.md). The scenario in verification links the rule to [play](CONOPS.md). The design column names a heading in [architecture](ARCHITECTURE.md). Open a file and find the text in the next column. For the reverse direction, search this table for a changed file or design heading and check each linked case. These are entry points. Review the surrounding logic and assertions too.

| ID | Design | Source | Find | Check | Find |
|---|---|---|---|---|---|
| RR-REQ-001 | Runway | [game.js](game.js) | `function optionsFor` | [tests/rules.js](tests/rules.js) | `new Set(cards).size` |
| RR-REQ-002 | Runway | [game.js](game.js) | `const pieceScore` | [tests/pets.js](tests/pets.js) | `scored.filter(n=>n===10)` |
| RR-REQ-003 | Runway | [game.js](game.js) | `names.filter` | [tests/browser.js](tests/browser.js) | `second.name,first.name` |
| RR-REQ-004 | Result | [game.js](game.js) | `s.gems += 5` | [tests/rules.js](tests/rules.js) | `matches>hits?5:0` |
| RR-REQ-005 | Result | [game.js](game.js) | `s.level+Number(won)` | [tests/rules.js](tests/rules.js) | `next.level,matches` |
| RR-REQ-006 | Presentation | [style.css](style.css) | `@keyframes launch` | [tests/browser.js](tests/browser.js) | `animationName==='groove'` |
| RR-REQ-007 | Result | [game.js](game.js) | `s.prize = {kind:'box'}` | [tests/rules.js](tests/rules.js) | `step(s,'open'),s` |
| RR-REQ-008 | Result | [game.js](game.js) | `case 'open'` | [tests/rules.js](tests/rules.js) | `s.gems,100` |
| RR-REQ-009 | Profile | [game.js](game.js) | `const unlocked` | [tests/browser.js](tests/browser.js) | `second.tint,1` |
| RR-REQ-010 | Book | [game.js](game.js) | `case 'hint'` | [tests/pets.js](tests/pets.js) | `play(s,'hint'),s` |
| RR-REQ-011 | Profile | [game.js](game.js) | `case 'buy'` | [tests/rules.js](tests/rules.js) | `step(s,'buy',1),s` |
| RR-REQ-012 | Runway | [game.js](game.js) | `case 'boost'` | [tests/rules.js](tests/rules.js) | `p,'boost',0` |
| RR-REQ-013 | Runway | [game.js](game.js) | `const boosts` | [tests/rules.js](tests/rules.js) | `45,90,150,250,500` |
| RR-REQ-014 | Runway | [game.js](game.js) | `const canAce` | [tests/rules.js](tests/rules.js) | `rivalOf(prior)!==100` |
| RR-REQ-015 | Runway | [game.js](game.js) | `const dressCodes` | [tests/rules.js](tests/rules.js) | `paths>=80` |
| RR-REQ-016 | Result | [ui.js](ui.js) | `function scoreMath` | [tests/browser.js](tests/browser.js) | `.scoreline` |
| RR-REQ-017 | Presentation | [style.css](style.css) | `@keyframes split` | [tests/browser.js](tests/browser.js) | `animationName==='shake'` |
| RR-REQ-018 | Presentation | [ui.js](ui.js) | `function revealPet` | [tests/browser.js](tests/browser.js) | `Luna the kitten` |
| RR-REQ-019 | Book | [pets.js](pets.js) | `const collection` | [tests/pets.js](tests/pets.js) | `images.size,400` |
| RR-REQ-020 | Book | [game.js](game.js) | `case 'hatch'` | [tests/browser.js](tests/browser.js) | `save(),hatched` |
| RR-REQ-021 | Book | [pets.js](pets.js) | `function drawPet` | [tests/pets.js](tests/pets.js) | `drawPet(pack,same),-1` |
| RR-REQ-022 | Book | [book.js](book.js) | `function showBook` | [tests/book.js](tests/book.js) | `state.pet),307` |
| RR-REQ-023 | Book | [art.js](art.js) | `function charmArt` | [tests/book.js](tests/book.js) | `flower charm` |
| RR-REQ-024 | Result | [game.js](game.js) | `const resultOf` | [tests/pets.js](tests/pets.js) | `resultOf(win),100` |
| RR-REQ-025 | Book | [game.js](game.js) | `const remaining` | [tests/pets.js](tests/pets.js) | `remaining(s),Math.max` |
| RR-REQ-026 | Presentation | [ui.js](ui.js) | `e.repeat` | [tests/browser.js](tests/browser.js) | `ArrowLeft` |
| RR-REQ-027 | Presentation | [ui.js](ui.js) | `reduced.matches` | [tests/browser.js](tests/browser.js) | `reducedMotion` |
| RR-REQ-028 | Presentation | [ui.js](ui.js) | `action==='replay'` | [tests/browser.js](tests/browser.js) | `save(),hatched` |
| RR-REQ-029 | Storage | [ui.js](ui.js) | `function restore` | [tests/browser.js](tests/browser.js) | `save(),second` |
| RR-REQ-030 | Storage | [ui.js](ui.js) | `data!==raw` | [tests/browser.js](tests/browser.js) | `another tab` |
| RR-REQ-031 | Storage | [ui.js](ui.js) | `Couldn’t save` | [tests/browser.js](tests/browser.js) | `Storage.prototype.setItem` |
| RR-REQ-032 | Storage | [ui.js](ui.js) | `temporary=true` | [tests/browser.js](tests/browser.js) | `version,99` |
| RR-REQ-033 | Storage | [game.js](game.js) | `function upgrade` | [tests/browser.js](tests/browser.js) | `look.slice(0,2)` |
| RR-REQ-034 | Result | [game.js](game.js) | `s.pack.length<collection.length` | [tests/pets.js](tests/pets.js) | `prize.kind,'gems'` |
| RR-REQ-035 | Profile | [game.js](game.js) | `case 'change'` | [tests/browser.js](tests/browser.js) | `second.profile` |
| RR-REQ-036 | Presentation | [ui.js](ui.js) | `action==='sound'` | [tests/browser.js](tests/browser.js) | `Turn sound off` |

## Shared paths

RR-REQ-033 also uses [tests/rules.js](tests/rules.js) at `resultOf(lost),80` for completed scores. RR-REQ-030 and RR-REQ-033 share [tests/compat.js](tests/compat.js) at `getItem(key)),saved` for old-tab isolation after migration.

- `build.js` assembles every scenario. Compare the rebuilt HTML with the candidate. `stage.js` supplies the S1 and S2 backdrop. `art.js` draws cards, actors and companions. Inspect the browser captures for layout and movement alongside numerical checks.
- `ui.js` dispatches each action. Review the input, saved state, focus, announcements and replay paths with all affected flows. `style.css` controls layout and motion. `book.js` presents the catalogue from `pets.js`. Exercise both the full catalogue and a locked category.
- `tests/fixtures/ecfc424.html` serves only the old-tab case. See [test setup](tests/qa-browser/README.md). The [browser plan](tests/qa-browser/runway/QA_PLAN.md) covers manual observations that the assertions cannot decide.
