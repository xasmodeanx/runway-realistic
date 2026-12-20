# Runway Realistic · How a round works

- **Scope** Source cbf8b1f and the matching single-file build.
- **Status** current
- **Basis** [Constraints](CONSTRAINTS.md), [requirements](REQUIREMENTS.md) and [source locations](../../TRACEABILITY.md).
- **Format** 1

## Context

| Boundary | Dependencies | State ownership |
| --- | --- | --- |
| Website and downloaded file | Chrome, embedded scripts, CSS and SVG | Each storage location owns one save. The Pages host supplies static bytes only. |
| Editable project | Node build, Python document checks, Playwright and Chrome for tests | Git main owns game inputs. The published branch owns the public copy. Test contexts own disposable data. |

## Components and interfaces

| Element | Responsibility | Inputs | Outputs | Failure behavior | Check |
| --- | --- | --- | --- | --- | --- |
| `build.js` | Assemble one page in pets, game, art, stage, book, UI order | Source and style files in current directory | `Runway Realistic.html` | Missing inputs fail the build | Compare bytes with [release](../../RELEASE.md). |
| `game.js` | [Runway](#runway) and [result](#result) | Snapshot, action, value, random function | New snapshot or same object | Illegal pick, duplicate award or unaffordable purchase rejected | `tests/rules.js` |
| `pets.js` and `book.js` | [Book](#book), draws, item and preview | Pet IDs, event, collection | Cards, power and one selected ID | Locked choices cannot be equipped | `tests/pets.js`, `tests/book.js` |
| `art.js`, `stage.js`, `style.css` | [Presentation](#presentation) | Look, event and motion settings | SVG scene and sequences | Playback can be skipped. Layout can crowd warnings. | [Browser plan](../../tests/qa-browser/runway/QA_PLAN.md) |
| `ui.js` | [Profile](#profile), inputs, dialogs and [storage](#storage) | Clicks, keys, previous JSON | Rendered state, attempted save and status | Stale actions cancel. Unsafe startup falls back to temporary play. | `tests/browser.js`, `tests/compat.js` |
| `tools/baseline.py` | Validate links, build and isolated test inputs | Declared files or Git tree | Diagnostics and local review receipt | Missing inputs, broken references or stale review stop progress | [Maintenance](../../SUSTAINMENT.md) |

## Decisions

| Decision ID | Choice | Alternatives | Tradeoff | Revisit when |
| --- | --- | --- | --- | --- |
| D1 | Embed assets and logic in one page | Server-backed client | Offline launch costs separate browser saves | Delivery or portability changes |
| D2 | Several fits, close credit and capped charm | One answer per event | More winning looks require clearer feedback | Players cannot predict scores |
| D3 | Persistent book and one hint activation per round | Consume a pet forever | Reusable favorites, different hint lengths, collection tracking | The creator revises reuse or balance |
| D4 | One locked snapshot with a stable key and a version check | Separate inventory and round writes | One logical award, limited recovery if storage fails | Save format, catalogue or browser changes |
| D5 | One source tree plus a distribution branch | Deploy source tree directly | Keeps download simple. Requires explicit byte comparison. | Build or host changes |

### Runway

RR-REQ-001, RR-REQ-002, RR-REQ-003, RR-REQ-012, RR-REQ-013, RR-REQ-014, RR-REQ-015.

`game.js` exposes `start(random)`, `play(snapshot, action, value, random)` and `valid(snapshot)`. A random source returns numbers in [0, 1). A rejected action returns the same object. An accepted action increments the revision and returns a complete snapshot. Injected randomness makes specific prizes and opponents reproducible.

Level minus one modulo six selects Princess Party, Beach Day, Rock Concert, Winter Wonderland, Fairy Forest or Pajama Party. Each new round draws five distinct cards per slot. All hair fits. For other slots `dressCodes` supplies two or three full fits in the offer, `closeStyles` supplies one close fit and remaining cards miss. Same-level retries include fresh fits where available. The rival gets a new name and 40, 60 or 80 on the first round or after a perfect rival. Other rounds allow 100. The rival outfit realizes the selected score without partial credit.

One optional purchase before hair debits whole gems immediately. Sneak peek (45) highlights a clothing pick, Second chance (90) repeats the first non-fit with guidance, Style guide (150) highlights tops and bottoms, Magic mirror (250) replaces the first non-fit with a fit and Fairy magic (500) fixes up to two. A close fit can trigger a correction. These reset each round.


### Result

RR-REQ-004, RR-REQ-005, RR-REQ-007, RR-REQ-008, RR-REQ-016, RR-REQ-024, RR-REQ-034.

After corrections, sum 20 per fit, 10 per close fit and zero per miss. Add 10 once for a selected pet whose stored event equals this round’s event. Cap the result at 100. On pick five award five gems for a strict win and one box for 100 independently. My score shows the final pieces, points and alternatives. Retry keeps the level. A perfect score advances after resolving the box and any egg.

An empty collection guarantees an egg. Otherwise each box has a 40% egg chance until the book is full. Gem prizes are 45, 60, 75 or 100. The box becomes an egg or a credited gem prize. Hatching changes the egg into a pet record and adds the ID in the same transaction. These states prevent double awards.


### Book

RR-REQ-010, RR-REQ-019, RR-REQ-020, RR-REQ-021, RR-REQ-022, RR-REQ-023, RR-REQ-025.

`pets.js` uses category index + 100 × rarity index. Preserve catalogue order including Luna, Pip and Nova at 0, 1 and 2. An unowned pet has weight 8, 4, 2 or 1 in Regular through Legendary order. An old duplicate egg redraws at hatch or pays 45 gems if full. `book.js` shows one category of four at a time.

When the pack is nonempty, select one unlocked companion or solo before dressing. After the first pick the selection is fixed. The event determines brooch, pin, badge or charm. `art.js` and the labels use the catalogue, never saved markup. Power duration derives from the activation slot and tier. One activation marks up to 1, 2, 3 or 4 remaining clothing picks. A reload cannot refresh it. The hint itself adds no points.


### Profile

RR-REQ-009, RR-REQ-011, RR-REQ-035.

A separate five-piece array, skin tone and fabric tint persist across runs. Each perfect result adds a tint number. The same fabric color can repeat after 360 steps. See [F7](VERIFICATION.md#findings-and-gaps). Each of the first six unlocks adds two corresponding style sets. Candy Pop (25 gems) and Galaxy Glow (40) each sell once. The shop affects the balance and profile inventory. Runway scoring reads the round’s look.


### Presentation

RR-REQ-006, RR-REQ-017, RR-REQ-018, RR-REQ-026, RR-REQ-027, RR-REQ-028, RR-REQ-036, RR-REQ-037.

`build.js` inlines the scripts in dependency order, style and SVG in one offline file. No game server or external packages are required. `ui.js` routes taps and non-repeating keys through the same action handler. `stage.js` and `art.js` draw the theater and dolls. `style.css` animates the launch, dance and cracking shell. After an accepted transaction the interface displays the result. Reduced motion skips automatic sequences. Explicit playback and skipping only change presentation. Sound starts enabled per page and can be muted independently.


### Storage

RR-REQ-029, RR-REQ-030, RR-REQ-031, RR-REQ-032, RR-REQ-033, RR-REQ-038, RR-REQ-039, RR-REQ-040.

The whole save is JSON at `runway-realistic-v1`. The key is stable even for schema 2. Under a Web Lock the tab compares the current stored string with its last read. A mismatch cancels the action and reloads state. A failed write leaves the previous state available to retry. The handler also catches later display errors after persistence, so the alert alone cannot establish whether a pick was recorded. Unsafe startup storage, unavailable locks or unreadable data trigger temporary play. `valid` checks supported versions, ranges, inventories and references. This is local consistency checking. Players can edit their own browser storage.

A completed legacy round retains its score. A partial two-card round expands each offer while retaining the original two cards and picks. A started, pre-book five-card round gets no new partial credit or charm. Expanding a two-card round can change both scores because `fits` now uses event suitability, even with the same picks. See [F1](VERIFICATION.md#findings-and-gaps). An unstarted save with pets and no pending redo enters companion selection. Enabling book scoring can also change an existing rival’s points. The next new round uses current rules. Successful writes use version 2 so an old tab rejects the newer record. Recheck both versions whenever changing validation, the key or catalogue order.
