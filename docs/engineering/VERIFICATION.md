# Runway Realistic · Checks, observations and open findings

- **Scope** 2026-12-19, source cbf8b1f and Pages fdb57d2. This record describes the game before the documentation change.
- **Status** current
- **Basis** [Rules](REQUIREMENTS.md), [limits](CONSTRAINTS.md), [scenarios](CONOPS.md#scenarios), [historical observations](../history/pet-book.md) and [decision history](ROADMAP.md#decision-history).
- **Format** 1

## Verification matrix

| ID | Scenario and origin | Verification cases | Responsible component | Evidence |
| --- | --- | --- | --- | --- |
| RR-REQ-001 | S1 · Choice expansion | RR-T001, RR-T048 | Runway · [game.js](../../game.js) | [RR-R001](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-002 | S1 · Scoring balance | RR-T002 | Runway · [game.js](../../game.js) | [RR-R002](#results-and-evidence) |
| RR-REQ-003 | S1 · Rival design | RR-T003 | Runway · [game.js](../../game.js) | [RR-R003](#results-and-evidence) |
| RR-REQ-004 | S2 · Rival award | RR-T004, RR-T048 | Results · [game.js](../../game.js) | [RR-R004](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-005 | S2 · Progression decision | RR-T005, RR-T048 | Results · [game.js](../../game.js) | [RR-R005](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-006 | S2 · Victory decision | RR-T006, RR-T050 | Results · [style.css](../../style.css) | [RR-R006](#results-and-evidence) · [RR-R050](#results-and-evidence) |
| RR-REQ-007 | S2 · Level reward | RR-T007, RR-T048 | Results · [game.js](../../game.js) | [RR-R007](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-008 | S2 · Prize design | RR-T008, RR-T049 | Results · [game.js](../../game.js) | [RR-R008](#results-and-evidence) · [RR-R049](#results-and-evidence) |
| RR-REQ-009 | S3 · Profile growth | RR-T009, RR-T041, RR-T055 | Collection · [game.js](../../game.js) | [RR-R009](#results-and-evidence) · [RR-R041](#results-and-evidence) · [RR-R055](#results-and-evidence) |
| RR-REQ-010 | S1 · Pet reuse decision | RR-T010 | Collection · [game.js](../../game.js) | [RR-R010](#results-and-evidence) |
| RR-REQ-011 | S3 · Gem spending | RR-T011, RR-T042 | Collection · [game.js](../../game.js) | [RR-R011](#results-and-evidence) · [RR-R042](#results-and-evidence) |
| RR-REQ-012 | S1 · Advantage decision | RR-T012 | Runway · [game.js](../../game.js) | [RR-R012](#results-and-evidence) |
| RR-REQ-013 | S1 · Price decision | RR-T013 | Runway · [game.js](../../game.js) | [RR-R013](#results-and-evidence) |
| RR-REQ-014 | S1 · Rival limit | RR-T014 | Runway · [game.js](../../game.js) | [RR-R014](#results-and-evidence) |
| RR-REQ-015 | S1 · Mixed looks | RR-T015 | Runway · [game.js](../../game.js) | [RR-R015](#results-and-evidence) |
| RR-REQ-016 | S2 · Score explanation | RR-T016 | Results · [ui.js](../../ui.js) | [RR-R016](#results-and-evidence) |
| RR-REQ-017 | S2 · Hatch scene | RR-T017, RR-T050 | Results · [style.css](../../style.css) | [RR-R017](#results-and-evidence) · [RR-R050](#results-and-evidence) |
| RR-REQ-018 | S2 · Pet introduction | RR-T018 | Results · [ui.js](../../ui.js) | [RR-R018](#results-and-evidence) |
| RR-REQ-019 | S3 · Book expansion | RR-T019 | Collection · [pets.js](../../pets.js) | [RR-R019](#results-and-evidence) |
| RR-REQ-020 | S3 · Book ownership | RR-T020, RR-T048 | Collection · [game.js](../../game.js) | [RR-R020](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-021 | S2 · Duplicate prevention | RR-T021 | Rewards · [pets.js](../../pets.js) | [RR-R021](#results-and-evidence) |
| RR-REQ-022 | S1 · Pre-run selection | RR-T022, RR-T048 | Runway · [book.js](../../book.js) | [RR-R022](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-023 | S1 · Themed gifts | RR-T023 | Runway · [art.js](../../art.js) | [RR-R023](#results-and-evidence) |
| RR-REQ-024 | S2 · Item award | RR-T024 | Results · [game.js](../../game.js) | [RR-R024](#results-and-evidence) |
| RR-REQ-025 | S1 · Rarity balance | RR-T025 | Runway · [game.js](../../game.js) | [RR-R025](#results-and-evidence) |
| RR-REQ-026 | S1 · C1 offline controls | RR-T026, RR-T046 | Input · [ui.js](../../ui.js) | [RR-R026](#results-and-evidence) · [RR-R046](#results-and-evidence) |
| RR-REQ-027 | S2 · Motion support | RR-T027 | Presentation · [ui.js](../../ui.js) | [RR-R027](#results-and-evidence) |
| RR-REQ-028 | S2 · Replay safety | RR-T028 | Presentation · [ui.js](../../ui.js) | [RR-R028](#results-and-evidence) |
| RR-REQ-029 | S4 · C2 local save | RR-T029, RR-T047, RR-T048 | Storage · [ui.js](../../ui.js) | [RR-R029](#results-and-evidence) · [RR-R047](#results-and-evidence) · [RR-R048](#results-and-evidence) |
| RR-REQ-030 | S4 · C3 tab consistency | RR-T030, RR-T045 | Storage · [ui.js](../../ui.js) | [RR-R030](#results-and-evidence) · [RR-R045](#results-and-evidence) |
| RR-REQ-031 | S4 · C3 write safety | RR-T031, RR-T044 | Storage · [ui.js](../../ui.js) | [RR-R031](#results-and-evidence) · [RR-R044](#results-and-evidence) |
| RR-REQ-032 | S4 · C3 temporary play | RR-T032, RR-T046 | Storage · [ui.js](../../ui.js) | [RR-R032](#results-and-evidence) · [RR-R046](#results-and-evidence) |
| RR-REQ-033 | S4 · Migration contract | RR-T033, RR-T043 | Storage · [game.js](../../game.js) | [RR-R033](#results-and-evidence) · [RR-R043](#results-and-evidence) |
| RR-REQ-034 | S2 · Book completion | RR-T034 | Rewards · [game.js](../../game.js) | [RR-R034](#results-and-evidence) |
| RR-REQ-035 | S3 · Profile design | RR-T035 | Collection · [game.js](../../game.js) | [RR-R035](#results-and-evidence) |
| RR-REQ-036 | S1 · Sound control | RR-T036 | Presentation · [ui.js](../../ui.js) | [RR-R036](#results-and-evidence) |
| RR-REQ-037 | S2 · Motion support from 027 | RR-T037 | Presentation · [ui.js](../../ui.js) | [RR-R037](#results-and-evidence) |
| RR-REQ-038 | S4 · C3 retry from 031 | RR-T038, RR-T044 | Storage · [ui.js](../../ui.js) | [RR-R038](#results-and-evidence) · [RR-R044](#results-and-evidence) |
| RR-REQ-039 | S4 · C3 unknown data from 032 | RR-T039 | Storage · [ui.js](../../ui.js) | [RR-R039](#results-and-evidence) |
| RR-REQ-040 | S4 · C2 migration from 033 | RR-T040, RR-T043 | Storage · [game.js](../../game.js) | [RR-R040](#results-and-evidence) · [RR-R043](#results-and-evidence) |

### What governs a check

IDs 001–036 come from the original project rules. For 027, 031, 032 and 033 use the first duty here and the second under 037, 038, 039 and 040 respectively. The [history](REQUIREMENTS.md#history) names the four splits. Draw weights describe this build. RR-REQ-025 records hint lengths also specified by the published player guide. A diagnostic expectation can fail without changing the underlying rule. Read each linked result by ID. Use the [location index](../../TRACEABILITY.md) for the primary source and assertion, then the additional procedures below.

## Verification cases

| Case | Requirement | Condition and procedure | Expected result |
| --- | --- | --- | --- |
| RR-T001 | RR-REQ-001 | Inspect all five slots of each sampled offer and the initial picker. | Five distinct options per step. |
| RR-T002 | RR-REQ-002 | Enumerate each sampled board and compare with an independent per-event table. | 20, 10 or 0 per piece. |
| RR-T003 | RR-REQ-003 | Compare consecutive rival names on retry and advancement. | The next name changes. |
| RR-T004 | RR-REQ-004 | Compare strict wins, ties and losses. Include VM indices 0,4,4,4,4. | Only wins add five. |
| RR-T005 | RR-REQ-005 | Compare an 80 win, a perfect tie and a pet-assisted 100. | Only 100 unlocks the next level. |
| RR-T006 | RR-REQ-006 | Finish a perfect tie, request playback and check the ordered events on the offline retry below. | Launch followed by dance when motion is on. |
| RR-T007 | RR-REQ-007 | Reload a perfect tie. Open from both tabs. Try a repeat opening. | One box can pay once. |
| RR-T008 | RR-REQ-008 | Open with no pets and with a partial book. Compare .39999 and .4 on a one-pet save. | Egg or gem credit, with no second payment. |
| RR-T009 | RR-REQ-009 | Wear the first unlock, change tint, advance and reload. | New customizations survive the next run. |
| RR-T010 | RR-REQ-010 | Use the hint after hair and try a second activation. | Only one activation per run. |
| RR-T011 | RR-REQ-011 | Buy both offers at cost and one short. Test ownership with enough gems to buy again. | One debit, permanent ownership, no extra purchase. |
| RR-T012 | RR-REQ-012 | Inspect the five options with zero gems. Exercise each and play free. | Five optional advantages. One is enough to use the selected effect. |
| RR-T013 | RR-REQ-013 | For each advantage start one gem short, then at exact price. | 45, 90, 150, 250 and 500. No overdraft. |
| RR-T014 | RR-REQ-014 | Hold random at .999 across retries, then inspect the six-theme loop. | First rival below 100. No adjacent perfect rivals in new rounds. |
| RR-T015 | RR-REQ-015 | Count full fits by slot and play two routes on each event. | Five hair fits and at least two others per step. |
| RR-T016 | RR-REQ-016 | Open My score after 80–60 and after an assisted tie. | Five score lines with points, useful swaps for misses and visible bonus. |
| RR-T017 | RR-REQ-017 | Hatch with motion. Inspect the egg scene and animation names. | A separate shaking and cracking egg before the portrait. |
| RR-T018 | RR-REQ-018 | Read the pet card and reopen after reloading. | Name, story, treat and hint ability. |
| RR-T019 | RR-REQ-019 | Enumerate categories and tiers, browse a partial and a complete book. | 100 categories with four named rarities each. |
| RR-T020 | RR-REQ-020 | Reload after hatch and check the original first three IDs and old ownership. | Owned IDs persist in the same save. |
| RR-T021 | RR-REQ-021 | Repeat .3 draws while accumulating all IDs and exercise the last remaining egg. | No duplicate hatch. |
| RR-T022 | RR-REQ-022 | Try a pick before selection, an invalid ID, a locked listing, Bring Marina and Go solo. | Selection required with pets. Only unlocked pets or solo allowed. |
| RR-T023 | RR-REQ-023 | Compare each pet’s art in six events and preview Marina twice. | Item depends on pet and event. |
| RR-T024 | RR-REQ-024 | Test a wrong theme, a solo 90, an 80 with item, an assisted tie and a full outfit. | Matching item adds 10 once up to 100. |
| RR-T025 | RR-REQ-025 | Use after hair for every ID and inspect remaining picks after each selection. | Up to one, two, three or four by tier. |
| RR-T026 | RR-REQ-026 | Play offline with taps and keys 5 to 1 at least 400 ms apart. Hold left and try right. | One choice per spaced press or tap. Ignore key repeats. Arrows pick the outside cards. |
| RR-T027 | RR-REQ-027 | Emulate reduced motion for a win and hatch. | Immediate result and portrait. |
| RR-T028 | RR-REQ-028 | Skip dance and hatch, replay and reload during reveal. | Presentation never pays again. |
| RR-T029 | RR-REQ-029 | Reload after a saved tap, profile change and next level. | The same location resumes the stored run. |
| RR-T030 | RR-REQ-030 | Open a box in two tabs and attempt a stale pick in separate tabs. | Cancel stale actions and retain the newer data. |
| RR-T031 | RR-REQ-031 | Make setItem throw on a pick in a disposable profile. | Previous snapshot remains on a failed write. |
| RR-T032 | RR-REQ-032 | Reject lock requests and separately load malformed data. | Visible temporary-play warning. |
| RR-T033 | RR-REQ-033 | Load completed two-card and pre-book results. Migrate and act from an older tab. | Completed scores survive migration. |
| RR-T034 | RR-REQ-034 | Open a perfect box with 400 owned and random zero. | Gem prize even on an egg-favoring draw. |
| RR-T035 | RR-REQ-035 | Change a saved profile slot, skin tone and tint after a win. | Scored pieces and prize unchanged. |
| RR-T036 | RR-REQ-036 | Toggle twice before hair. | No turn or debit. Control reflects the next action. |
| RR-T037 | RR-REQ-037 | Under reduced motion explicitly play both sequences. | Playback starts when asked. |
| RR-T038 | RR-REQ-038 | Deny one write then restore saving and retry in the same tab. Also retry after reload. | Exactly one pick succeeds. |
| RR-T039 | RR-REQ-039 | Load version 99 or malformed JSON, play and inspect original bytes. | No overwrite. |
| RR-T040 | RR-REQ-040 | Resume a two-card [2,0] look. Pick again. Run both [five-card migrations](#procedure-and-environment). | Original pieces remain after migration. |
| RR-T041 | RR-REQ-009 | Use .3 draws, solo, first fit per slot. Resolve each box through eight wins. | Each win adds a tint. |
| RR-T042 | RR-REQ-011 | Start at 50 and 80 gems respectively. Buy the 25 and 40 looks twice. | Second purchase leaves state unchanged. |
| RR-T043 | RR-REQ-033, RR-REQ-040 | Follow [partial replay](../../tests/qa-browser/runway/QA_PLAN.md#additional-replays) with two-card [0,2] offers. | Preserve picks. Compare scores before and after expansion. |
| RR-T044 | RR-REQ-031, RR-REQ-038 | Throw in render once after writing the third pick. Reload and compare slot and stored look. | Recovery advice reflects the actual saved step. |
| RR-T045 | RR-REQ-030 | A presses 1. Open B on same file. Press 5 in B, then 2 in A. Inspect status and focus. | Updated step and status agree and focus stays usable. |
| RR-T046 | RR-REQ-026, RR-REQ-032 | At 320 × 568 compare label and warning bounds on denied write and unknown save. | Warnings leave label boxes clear. |
| RR-T047 | RR-REQ-029 | Test [counter limits](#procedure-and-environment) and their controls. Check valid before and after. | A legal next state can be reopened. |
| RR-T048 | RR-REQ-001, RR-REQ-004, RR-REQ-005, RR-REQ-007, RR-REQ-020, RR-REQ-022, RR-REQ-029 | Follow the play link. Press 1, reload, choose four fits, open, hatch, advance and choose Go solo in the dialog. | Resumed pick, 100, five gems against a lower rival, one companion, level two. |
| RR-T049 | RR-REQ-008 | Use an owned ID 0 on a perfect result. Supply constant .39999 and .4 separately to open. | Egg below .4 and gems at .4. |
| RR-T050 | RR-REQ-006, RR-REQ-017 | Inspect eyes, crown, landing, shell split and timing on the physical target. | No clipping or interruption. |
| RR-T055 | RR-REQ-009 | Repeat RR-T041 to win 361. Choose solo each time. Compare the same profile at tints 359, 360 and 361 with 0 and 1 using doll in art.js. | A new profile color differs from previous options, as announced on a win. |

## Validation cases

| Case | Scenario | Participant and setting | Task | Observable success |
| --- | --- | --- | --- | --- |
| RR-VAL-001 | S1 | New player, phone and keyboard separately | Open the [play link](../../README.md), describe the theme, pick an outfit without coaching. | Player finds their own doll and chooses at their own pace. |
| RR-VAL-002 | S2 | Player and observing helper, sound off | Compare an 80–60 win with a perfect tie. Use My score and open the prize. | Each can say who gets gems and who advances. |
| RR-VAL-003 | S3 | Returning collector, later event | Find a pet, check its item, bring it, use the hint and style a saved look. | Collector predicts the bonus and sees the profile again after a retry. |
| RR-VAL-004 | S4 | Keyboard and screen reader user in disposable tabs | Interrupt a run, resume and handle a conflicting pick or warning. | Player identifies the saved step and avoids a second action. |

### Shared trial conditions

Repeat S1–S4 on a physical phone and with assistive output. Include touch, focus order, spoken prompts, silent playback and narrow labels. Observe pace and ease without coaching. Ask the stylist to spend earned gems on a look or advantage and explain whether the price felt worthwhile. Compare solo with a matching pet at both 90 and 100, including the cap. Ask the collector to find a favorite again.

## Results and evidence

| Result ID | Case | Method and entry point | Target, revision and environment | Expected | Observed | Result | Evidence, limits and next check |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RR-R001 | RR-T001 | rules, browser | A | Five distinct options per step. | Five unique IDs in every sampled slot. Chrome showed five hair cards. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R002 | RR-T002 | rules, pets | A | 20, 10 or 0 per piece. | 3,125 outfits per event matched on six boards. Old two-card arithmetic ran separately. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R003 | RR-T003 | rules, browser | A | The next name changes. | Legacy continuations and a browser level change differed. Repeated .999 draws alternated Grace and Ella. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R004 | RR-T004 | rules, browser, VM | A | Only wins add five. | 80–60 credited five. 100–100 credited zero. Legacy balances matched. VM picks 0,4,4,4,4 gave 20–60 and zero gems. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R005 | RR-T005 | rules, browser, book | A | Only 100 unlocks the next level. | 80 retried level one. The perfect tie reached two after the prize. The assisted tie earned a box. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R006 | RR-T006 | browser and download | A and C | Launch followed by dance when motion is on. | Groove active on the tie, launch on replay. Download retry logged launch then groove about 1.54 seconds later. Visual quality needs separate inspection. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R007 | RR-T007 | rules, browser | A | One box can pay once. | Only one egg remained. Direct repeat action returned the same snapshot. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R008 | RR-T008 | rules, browser, probe | A | Egg or gem credit, with no second payment. | Empty book hatched. The two boundary samples gave egg 75 and 60 gems respectively. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R009 | RR-T009 | browser, rules | A | New customizations survive the next run. | Tint 1 and the chosen profile survived. Later-level growth is a separate case. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R010 | RR-T010 | pets, book | A | Only one activation per run. | Every pet rejected the repeat action. The button stayed absent on reload. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R011 | RR-T011 | rules, browser, VM | A | One debit, permanent ownership, no extra purchase. | 25 and 40 left zero at exact price. One-short attempts stayed unchanged. See separate funded repeat case. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R012 | RR-T012 | rules, browser | A | Five optional advantages. One is enough to use the selected effect. | Five disabled purchases at zero. A free run worked. Reveal, retry, guide and one or two corrections matched rule checks. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R013 | RR-T013 | rules, probe | A | 45, 90, 150, 250 and 500. No overdraft. | Short balances were refused. Each exact purchase left zero. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R014 | RR-T014 | rules, VM | A | First rival below 100. No adjacent perfect rivals in new rounds. | 80, 100, 80, 100, 80. The 36-board loop also rejected a perfect streak. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R015 | RR-T015 | rules, pets | A | Five hair fits and at least two others per step. | Every sampled board had at least 80 perfect routes and both played routes earned boxes. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R016 | RR-T016 | browser, book, download | A and C | Five score lines with points, useful swaps for misses and visible bonus. | Downloaded run showed +20, +0, +20, +20, +20 and three top swaps. Total 80. Assisted display read 90 + 10 = 100. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R017 | RR-T017 | browser | A | A separate shaking and cracking egg before the portrait. | Wobble visible, shake and split active, then portrait. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R018 | RR-T018 | browser | A | Name, story, treat and hint ability. | Luna the kitten, shiny buttons, Blueberry stars and one-use hint text. Reopened the same pet. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R019 | RR-T019 | pets, book | A | 100 categories with four named rarities each. | 400 distinct names and SVG strings. Four ordered tiers per category, 101 selector options including the placeholder. Sampled navigation included a wrap to page 100. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R020 | RR-T020 | browser, pets, compat | A | Owned IDs persist in the same save. | Hatched snapshot survived reload. Luna, Pip and Nova retained labels. Migrated owner kept ID 0. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R021 | RR-T021 | pets | A | No duplicate hatch. | 400 unowned draws, final missing ID 399 in the separate last-egg case, then no candidate. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R022 | RR-T022 | pets, book, VM | A | Selection required with pets. Only unlocked pets or solo allowed. | Early pick and ID 400 rejected. VM with pack [0] and ready false refused unowned ID 1. Locked view had no Bring. ID 307 persisted. Solo gave zero bonus. | pass | [Locations](../../TRACEABILITY.md) · [tests/book.js](../../tests/book.js) |
| RR-R023 | RR-T023 | pets, book | A | Item depends on pet and event. | 2,400 event renderings checked for per-pet and per-event distinctness. Brooch changed to flower charm. | pass | [Locations](../../TRACEABILITY.md) · [tests/book.js](../../tests/book.js) |
| RR-R024 | RR-T024 | pets, book | A | Matching item adds 10 once up to 100. | Wrong event added zero. Solo 90 stayed 90. Assisted 80 became 90. Both assisted 90 and 100 finished at 100. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R025 | RR-T025 | pets, book | A | Up to one, two, three or four by tier. | All 400 countdowns agreed. A saved active power resumed in Chrome. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R026 | RR-T026 | browser | A | One choice per spaced press or tap. Ignore key repeats. Arrows pick the outside cards. | Five-digit look [0,5,3,2,13]. Repeated left advanced once. Right selected the last item. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R027 | RR-T027 | browser | A | Immediate result and portrait. | No automatic celebration or wobble. Replay controls remained available. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R028 | RR-T028 | browser | A | Presentation never pays again. | Saved perfect and hatched snapshots matched before and after playback. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R029 | RR-T029 | browser, probe | A and B | The same location resumes the stored run. | Hosted pick resumed on top at 20. Offline second-level snapshot including tint and look matched after reload. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R030 | RR-T030 | browser, probe | A | Cancel stale actions and retain the newer data. | Only one egg. Stale pick left two selected pieces. See F3 for feedback. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R031 | RR-T031 | browser, probe | A | Previous snapshot remains on a failed write. | Alert shown. Stored JSON and pick count unchanged. A later display fault is distinct, see F2. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R032 | RR-T032 | browser, probe | A | Visible temporary-play warning. | Help requested keeping the tab open. Unreadable data produced the warning. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R033 | RR-T033 | rules, browser, compat | A | Completed scores survive migration. | 80 retained on finished examples. A version 1 tab could not overwrite the selected pet in version 2. | pass | [Locations](../../TRACEABILITY.md) · [tests/rules.js](../../tests/rules.js) |
| RR-R034 | RR-T034 | pets, VM | A | Gem prize even on an egg-favoring draw. | Gem prize. VM solo, all IDs owned, first picks, open with zero. Balance 5→50, all 400 retained. Second open unchanged. | pass | [Locations](../../TRACEABILITY.md) · [tests/pets.js](../../tests/pets.js) |
| RR-R035 | RR-T035 | browser | A | Scored pieces and prize unchanged. | Profile [0,9,0,0,0], tone 2 and tint 1 survived advancement. The original look and prize were untouched. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R036 | RR-T036 | browser | A | No turn or debit. Control reflects the next action. | Turn sound off, on, off. Save unchanged. Audio quality untested. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R037 | RR-T037 | browser | A | Playback starts when asked. | Launch and shell split appeared. Skip returned to the portrait. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R038 | RR-T038 | browser, QA | A | Exactly one pick succeeds. | Same-tab retry advanced revision 0 to 1. Reload retained one pick. The suite also recovered after reload. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R039 | RR-T039 | browser, probe | A | No overwrite. | Version 99 remained. Malformed text {bad was retained. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R040 | RR-T040 | browser, probe, VM | A | Original pieces remain after migration. | [2,0] prefix, 35 gems and schema 2 after a synthetic two-card pick. Five-card prefix [4,1] and finished [4,1,4,4,4] survived. F1 covers scoring. | pass | [Locations](../../TRACEABILITY.md) · [tests/browser.js](../../tests/browser.js) |
| RR-R041 | RR-T041 | VM | A | Each win adds a tint. | Tints 1–8. Available sets rose from 3 to 13 and stayed at 13 on wins 7 and 8. | pass | Eight levels only. |
| RR-R042 | RR-T042 | VM | A | Second purchase leaves state unchanged. | Same object returned with 25 and 40 left respectively. | pass | Both offers. |
| RR-R043 | RR-T043 | VM and probe | A | Preserve picks. Compare scores before and after expansion. | [2,0] retained. Subtotal 20→40 and rival 80→100. Finishing with three 0s yielded a 100 tie and box. | pass | Retention only. F1 has no settled partial score target. |
| RR-R044 | RR-T044 | probe | A | Recovery advice reflects the actual saved step. | Alert urged retry at bottoms with three saved picks. Reload showed shoes. | fail | Diagnostic fault injection, F2. The write succeeded. |
| RR-R045 | RR-T045 | QA and probe | A | Updated step and status agree and focus stays usable. | Bottoms visible, status still said top, focus BODY. | fail | DOM evidence only, F3. Stale action itself was cancelled. |
| RR-R046 | RR-T046 | QA | A | Warnings leave label boxes clear. | Warning began at y=541, last two labels extended to about y=544.6. Card 5 still worked. | fail | Geometry risk only, F4. |
| RR-R047 | RR-T047 | VM | A | A legal next state can be reopened. | Revision or gems reaching 1000000000001 and level 100000001 each failed validation. All three controls passed. | fail | Synthetic bound only, F6. |
| RR-R048 | RR-T048 | Live Chrome | B | Resumed pick, 100, five gems against a lower rival, one companion, level two. | HTTP 200. Top at 20, Leaf top, Tulle skirt, Vine slippers, Pearl tiara. Zoe 60, player 100, +5, Lance hatched, level 2 hair solo. | pass | Random offer. First automation attempt selected a covered background control. Dialog-scoped repeat completed. |
| RR-R049 | RR-T049 | probe | A | Egg below .4 and gems at .4. | Egg ID 75 and 60 gems respectively. | pass | Implementation boundary, not a guarantee of frequency. |
| RR-R050 | RR-T050 | Manual visual review | A | No clipping or interruption. | No physical-device observation. | not-run | See F5. Automated animation states alone cannot verify appearance. |
| RR-R051 | RR-VAL-001 | Participant trial | New player, phone and keyboard separately | Player finds their own doll and chooses at their own pace. | No participant result for this build. | not-run | F5. Browser automation is a proxy only. |
| RR-R052 | RR-VAL-002 | Participant trial | Player and observing helper, sound off | Each can say who gets gems and who advances. | No participant result for this build. | not-run | F5. Browser automation is a proxy only. |
| RR-R053 | RR-VAL-003 | Participant trial | Returning collector, later event | Collector predicts the bonus and sees the profile again after a retry. | No participant result for this build. | not-run | F5. Browser automation is a proxy only. |
| RR-R054 | RR-VAL-004 | Participant trial | Keyboard and screen reader user in disposable tabs | Player identifies the saved step and avoids a second action. | No participant result for this build. | not-run | F5. Browser automation is a proxy only. |
| RR-R055 | RR-T055 | VM with art.js | A | A new color on each win. | Valid saves, 13 styles. 359 differed from 0 and 1. Tint 360 rendered exactly like 0 and 361 like 1. | fail | F7. SVG equality contradicts the new-color message. |

### Assurance by obligation

Windows evidence cut on 19 December 2026 for the cbf8b1f game, including the identical fdb57d2 delivery. Count the [40 current obligations](REQUIREMENTS.md#original-inventory) once each. None excluded. Use the first applicable outcome below. Numbers are RR-REQ suffixes.

- **2 Failed** — 009 repeats a promised new color and 029 can produce unreadable saves. Keep the normal-case passes separate.
- **33 Fully verified** — 001–005, 007–008, 010–016, 018–024, 027–028, 030–035 and 037–040 meet their stated conditions in the matrix and probes for this build.
- **5 Partially verified** — 006 and 017 need physical inspection. For 025 compare visible match markers across all tiers with late activation. For 026 finish using only arrows and check both outside IDs. For 036 verify audible output in both settings.
- **0 Unverified** — All have some observation or an applicable failure.

[Open findings](#findings-and-gaps) limit the decisions these counts support. F1 leaves partial scoring undecided while picks and completed scores survive. F2 follows a successful write, F3 follows cancellation and F4 measures overlap. Those diagnostic failures leave feedback and legibility open even though the failed-write, cancellation and warning checks pass. F6 and F7 contradict the obligations above.

**Validation remains open.** S1 choosing, S2 scoring, S3 collecting and S4 recovery each need a participant. RR-R051–054 have no observations. Physical inspection RR-R050 also awaits a device trial. No known prerequisite prevents scheduling these checks.

**Evidence counts.** The 51 technical cases have 45 passes, five failures and one unrun inspection. Keep the four trials separate. The [historical results](../history/pet-book.md), RR-R048 retry and [fault challenges](../../SUSTAINMENT.md#recheck-the-baseline) add no obligations or extra passes.

### Procedure and environment

- **A** Windows, Git 2.45, Node 24.24.0, Playwright 1.62.1, Chrome 157.0.8103.79. Source `cbf8b1f0742ce48548ec76c24f82fa5c6884a41b`. In an isolated copy run `node build.js`. Compare the [release digest](../../RELEASE.md). Run `node --unhandled-rejections=strict tests/NAME.js` for rules, pets, browser, book and compat. All five exited successfully. Each method name denotes the corresponding file. Chrome contexts were disposable. The old-tab test intercepts a loopback origin with fixture and rebuilt bytes.
- **B** Same browser and host, fresh 320 × 568 touch context. Follow the link in [README](../../README.md). The Pages configuration served the root of `gh-pages` at `fdb57d286f650e4d0a2e2c2ba2fb9512a9a42308`. Response body and isolated build both matched the release digest. A subsequent offline file open in the same context started at level one.
- **C** Chrome on Windows, same tools as A. Follow the [offline instructions](../../README.md). The GitHub raw URL alone returned text/plain, displaying source. The file page’s **Download raw file** button saved `Runway Realistic.html` with the release digest. Open the downloaded bytes offline at 320 × 568. In a clean test context inject `Math.random=()=>.3` before loading. Press 1, reload at 20 points, then 5, 1, 1, 1 with 500 ms gaps. The result was 80–60 against Maya with five gems. Check My score. Retry with five 1s, recording animationstart events for launch and groove. Observed 100–60 against Lily and a box. The constant source is a test control, not a recipe for ordinary play.
- **VM** denotes a Node `vm.runInNewContext` call on `pets.js` followed by `game.js`. Supply `()=>.3` unless the case states otherwise. **probe** and **QA** denote fresh disposable browser exercises on the local copy or byte-identical Pages checkout. See [replay steps](../../tests/qa-browser/runway/QA_PLAN.md#additional-replays). The 192 direct two-card simulations bypass `upgrade`. They establish arithmetic, not reachable migration histories.
- **Five-card migrations** in RR-T040 start with version 1 on a fresh .3 board. Remove book, ready and charmTheme. Set pack [0,1,2] and pet 0. Set look [4,1] or [4,1,4,4,4]. Call upgrade then play pick 0 or tone 1 respectively. Both inputs and outputs passed valid. Partial became [4,1,4] scoring 40. Completed kept all five picks and 80. Both wrote version 2 in memory.
- **Counter limits** in RR-T047 use separate .3 boards. Pick 0 at rev 10^12. Give 10^12 minus four gems before five picks of 0 for a five-gem win. Use round(start(seed),10^8,'',seed) with seed returning .3, win with five zeros, open, hatch if needed and use again. Repeat each starting one lower. Compare valid on both sides of each final action.
- A pass describes the stated observation only. The [older results](../history/pet-book.md) keep their original revisions and claims. Recheck changed inputs, assumptions, browser policies or procedures before transferring credit. Participant acceptance and permission to release are separate.

## Findings and gaps

| Finding | Affected IDs | Severity and impact | Counterexample | Cause | Disposition and owner | Retest | Status and next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | RR-REQ-033, RR-REQ-040 | Medium. Resuming can change the eventual award. | RR-R043. Identical finished old picks score 80–80. Resuming partway can yield 100–100. | Expanded offers change the fit rule. A book transition can add partial credit to an existing rival. | Designer to settle unfinished-score policy. Preserve the finished-result rule. | Repeat RR-T043 with old and current data. | Open. Confirm whether to preserve partial points or rejudge. No change authorized. |
| F2 | RR-REQ-031, RR-REQ-038 | Medium. A retry could make an extra pick. | RR-R044, in contrast with RR-R031. | Write and display share a catch block. | UI maintainer to distinguish write failure from display failure. | RR-T044 and RR-T038, compare stored state before retry. | Open. Reload the same saved game and check slot and balance before repeating. Keep temporary play open. |
| F3 | RR-REQ-030 | Medium. An assistive user may act on an obsolete cue. | RR-R045. | Stale branch updates a visually displayed, aria-hidden notice without refreshing the live status and focus. | UI maintainer to review focus and status. | RR-T045 and RR-VAL-004. | Open. Check actual spoken output. |
| F4 | RR-REQ-026, RR-REQ-032 | Low. Warning may crowd labels. | RR-R046. | Bottom warning and last row share space. | UI maintainer to review narrow layout. | RR-T046 on phone and emulation. | Open. Check legibility and tapping. |
| F5 | S1, S2, S3, S4 | Unknown usability. No participant acceptance inferred. | RR-R050 through RR-R054 remain unobserved. | Emulation cannot establish comprehension or physical use. | Playtest lead to observe with permission. | Four validation tasks and visual inspection. | Open. Ask about pace, prices and choosing a favorite. |
| F6 | RR-REQ-029 | Low. Synthetic save may become unreadable. | RR-R047. | Revision, gem and level increments can exceed validation limits. | Save maintainer to assess limits before schema changes. | RR-T047 at limit and one below. | Open. No ordinary-play incidence established. |
| F7 | RR-REQ-009 | Low. Long play can unlock the same color again. | RR-R055. Compare tints 360 and 0. | art.js rotates 37 degrees per step modulo 360. Free sets stop growing after six wins. | Creator to decide whether colors may repeat and what a win should promise. | RR-T055 plus the win text in ui.js. | Open. Check a distinct visible unlock or agreed repeat behavior at wins 359–361. |
| F8 | RR-REQ-004, RR-REQ-011, RR-REQ-038 | Medium regression risk. A bad award, double debit or stale revision can escape both rule suites. | [Isolated mutations](../../SUSTAINMENT.md#recheck-the-baseline). | Legacy losses, exact balances and action counts alone miss these distinctions. | Test maintainer to consider durable assertions. | RR-T004, RR-T042 and RR-T038 with original, fault and restored inputs. | Open coverage gap. Require each fault to fail its own check and restoration to pass. No faulty award or repeat charge observed on original code. |

### Follow-up

When the creator next starts development, recover F1–F8 and the partial checks above before choosing work. Reproduce applicable cases first. Preserve the creator’s decisions and keep unresolved outcomes open until agreed and retested. These rows are the [roadmap’s local backlog](ROADMAP.md#open-work). No external issue or accepted exception is assumed. Read the [replay plan](../../tests/qa-browser/runway/QA_PLAN.md) before retesting.
