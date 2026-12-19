# How the game works

See [rule links](TRACEABILITY.md) for implementation and test locations. The [limits](CONSTRAINTS.md) explain why the game runs from a single file and why storage can fail.

## Runway

RR-REQ-001, RR-REQ-002, RR-REQ-003, RR-REQ-012, RR-REQ-013, RR-REQ-014, RR-REQ-015.

`game.js` exposes `start(random)`, `play(snapshot, action, value, random)` and `valid(snapshot)`. A random source returns numbers in [0, 1). An invalid action returns the same object. An accepted action increments the revision and returns a complete snapshot. Injected randomness makes specific prizes and opponents reproducible.

Level minus one modulo six selects Princess Party, Beach Day, Rock Concert, Winter Wonderland, Fairy Forest or Pajama Party. Each new round draws five distinct cards per slot. All hair fits. For other slots `dressCodes` supplies two or three full fits in the offer, `closeStyles` supplies one close fit and remaining cards miss. Same-level retries include fresh fits where available. The rival gets a new name and 40, 60 or 80 on the first round or after a perfect rival. Other rounds allow 100. The rival outfit realizes the selected score without partial credit.

One optional purchase before hair debits whole gems immediately. Sneak peek (45) highlights a clothing pick, Second chance (90) repeats the first non-fit with guidance, Style guide (150) highlights tops and bottoms, Magic mirror (250) replaces the first non-fit with a fit and Fairy magic (500) fixes up to two. A close fit can trigger a correction. These reset each round.

## Result

RR-REQ-004, RR-REQ-005, RR-REQ-007, RR-REQ-008, RR-REQ-016, RR-REQ-024, RR-REQ-034.

After corrections, sum 20 per fit, 10 per close fit and zero per miss. Add 10 once for a selected pet whose stored event equals this round’s event. Cap the result at 100. On pick five award five gems for a strict win and one box for 100 independently. My score shows the final pieces, points and alternatives. Retry keeps the level. A perfect score advances after resolving the box and any egg.

An empty collection guarantees an egg. Otherwise each box has a 40% egg chance until the book is full. Gem prizes are 45, 60, 75 or 100. The box becomes an egg or a credited gem prize. Hatching changes the egg into a pet record and adds the ID in the same transaction. These states prevent double awards.

## Book

RR-REQ-010, RR-REQ-019, RR-REQ-020, RR-REQ-021, RR-REQ-022, RR-REQ-023, RR-REQ-025.

`pets.js` uses category index + 100 × rarity index. Preserve catalogue order including Luna, Pip and Nova at 0, 1 and 2. An unowned pet has weight 8, 4, 2 or 1 in Regular through Legendary order. An old duplicate egg redraws at hatch or pays 45 gems if full. `book.js` shows one category of four at a time.

When the pack is nonempty, select one unlocked companion or solo before dressing. After the first pick the selection is fixed. The event determines brooch, pin, badge or charm. `art.js` and the labels use the catalogue, never saved markup. Power duration derives from the activation slot and tier. One activation marks up to 1, 2, 3 or 4 remaining clothing picks. A reload cannot refresh it. The hint itself adds no points.

## Profile

RR-REQ-009, RR-REQ-011, RR-REQ-035.

A separate five-piece array, skin tone and fabric tint persist across runs. Each perfect result adds a tint choice. Each of the first six unlocks adds two corresponding style sets. Candy Pop (25 gems) and Galaxy Glow (40) each sell once. The shop affects the balance and profile inventory. Runway scoring reads the round’s look.

## Presentation

RR-REQ-006, RR-REQ-017, RR-REQ-018, RR-REQ-026, RR-REQ-027, RR-REQ-028, RR-REQ-036.

`build.js` inlines the scripts in dependency order, style and SVG in one offline file. No game server or external packages are required. `ui.js` routes taps and non-repeating keys through the same action handler. `stage.js` and `art.js` draw the theater and dolls. `style.css` animates the launch, dance and cracking shell. After an accepted transaction the interface displays the result. Reduced motion skips automatic sequences. Explicit playback and skipping only change presentation. Sound starts enabled per page and can be muted independently.

## Storage

RR-REQ-029, RR-REQ-030, RR-REQ-031, RR-REQ-032, RR-REQ-033.

The whole save is JSON at `runway-realistic-v1`. The key is stable even for schema 2. Under a Web Lock the tab compares the current stored string with its last read. A mismatch cancels the action and reloads state. A failed write leaves the previous state available to retry. Unsafe startup storage, unavailable locks or unreadable data trigger temporary play. `valid` checks supported versions, ranges, inventories and references. This is local consistency checking. Players can edit their own browser storage.

A completed legacy round retains its score. A partial two-card round expands each offer while retaining the original two cards and picks. Started pre-book rounds keep their scoring without close credit or new item bonuses. An eligible unstarted save with pets enters companion selection. The next new round uses current rules. Successful writes use version 2 so an old tab rejects the newer record. Recheck both versions whenever changing validation, the key or catalogue order.
