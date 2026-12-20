# Historical evidence from cbf8b1f

These are the observations and labels inherited from `git show cbf8b1f:VERIFICATION.md`. They apply only to the earlier inputs. For current cases, gaps and observed outcomes use the [verification record](../engineering/VERIFICATION.md). Links below now follow the current project paths.

Pet book publication · gh-pages fdb57d286f650e4d0a2e2c2ba2fb9512a9a42308. Public Chrome returned HTTP 200 with the tested file hash. After a 100–80 win, Aloe hatched and brought a seashell pin for Beach Day. Selection survived reload, earned 10 points and activated Triple Spark. Both unauthenticated checkouts matched. Version 1 and 2 tab isolation passed locally in tests/compat.js.

Five-choice publication · gh-pages ecfc4242dbe0e9c5256e6879f322a54789ad5f2a. Fresh Chrome at 375 × 740 retained a tap after reload. Five choices per step, 100 against 60, five gems, victory dance, box opening, egg scene and the pet card for Luna passed on the public site. The served HTML matched the tested build. Both public clone checks passed.

Original publication · gh-pages 80ded1a09aba9798ed4ac670b901eac7e04180c2. The public URL returned HTTP 200 and the tested HTML bytes. In a fresh Chrome session at 320 × 568, the first keyboard choice survived reload and a tap advanced to pick three. Both standard and recursive public clones matched the tested file. Local and hosted progress are separate.

Local regression on 2026-12-18 used an isolated Git index without the public checkout. The exact rebuild matched the SHA-256 in [release](../../RELEASE.md). All five suites passed on Windows with Node 24, Playwright 1.62.1 and Chrome 157. This run includes independent expected points for 3,125 outfits in one sample per event, version 1 migration, explicit reduced-motion playback and the 11 additional acceptance rows. No new publication was tested.

The publication notes above are historical observations. The original 25 rows retain the pet book build’s recorded outcomes. See the [case index](../../TRACEABILITY.md) for precise checks, the [browser plan](../../tests/qa-browser/runway/QA_PLAN.md) for manual steps and the [roadmap](../engineering/ROADMAP.md) for open playtesting, physical phone and assistive checks. Browser tests use desktop Chrome on Windows with emulated touch. A screenshot alone does not establish visual correctness.

| ID | Scenario | Acceptance exercise | Owner | Evidence |
|---|---|---|---|---|
| RR-REQ-001 | S1 | See five labeled cards and a changing doll. | Runway | Passed · Chrome |
| RR-REQ-002 | S1 | Compare original scoring on saved results and check mixed event looks across all 3,125 combinations per sample round. | Runway | Passed · Rules |
| RR-REQ-003 | S1 | Compare the rival before and after a retry. | Runway | Passed · Rules |
| RR-REQ-004 | S2 | Compare 80 against 60, ties and losses, including perfect rivals. | Results | Passed · Rules and Chrome |
| RR-REQ-005 | S2 | Compare a perfect tie with a lower winning score. | Results | Passed · Rules and Chrome |
| RR-REQ-006 | S2 | Inspect the launch, landing, dance and replay, then reduced motion. | Results | Passed · Chrome captures |
| RR-REQ-007 | S2 | Reload a perfect tie and attempt duplicate openings. | Results | Passed · Chrome |
| RR-REQ-008 | S2 | Hatch an egg and check a gem payout on a separate run. | Results | Passed · Chrome |
| RR-REQ-009 | S3 | Wear a newly unlocked outfit, change color and revisit next round. | Collection | Passed · Chrome |
| RR-REQ-010 | S1 | Activate pet power once and reject a second use. | Collection | Passed · Rules and Chrome |
| RR-REQ-011 | S3 | Buy at exact cost, reject duplicate and insufficient funds. | Collection | Passed · Rules and Chrome |
| RR-REQ-012 | S1 | Inspect five actions and exercise their effects individually. | Runway | Passed · Rules and Chrome |
| RR-REQ-013 | S1 | Test each price with exact balance and one gem short. | Runway | Passed · Rules |
| RR-REQ-014 | S1 | Force a repeating random source and alternate retries and advances. Reject consecutive rival 100s. | Runway | Passed · Rules |
| RR-REQ-015 | S1 | Check distinct options and two independent winning routes per theme, including cross-theme pieces. | Runway | Passed · Rules |
| RR-REQ-016 | S2 | Inspect all five entries and offered swaps after an 80 against 60. | Results | Passed · Chrome |
| RR-REQ-017 | S2 | Observe shaking and split, skip, replay and reload. | Results | Passed · Chrome |
| RR-REQ-018 | S2 | Inspect revealed pet card and revisit after a reload without changing rewards. | Results | Passed · Chrome |
| RR-REQ-019 | S3 | Count unique names, artwork, categories and tiers. Browse fully unlocked Scuba and partly locked Underwater. | Collection | Passed · tests/pets.js and tests/book.js |
| RR-REQ-020 | S3 | Check Luna, Pip and Nova on old saves. Reload after hatch and selection. | Collection | Passed · Rules and Chrome |
| RR-REQ-021 | S2 | Repeat one random source for 400 draws. At 399 unlock the last pet. A full book yields gems. | Rewards | Passed · tests/pets.js |
| RR-REQ-022 | S1 | Reject picks before selection, try a locked pet, choose Marina, reload and check solo. | Runway | Passed · Chrome and rules |
| RR-REQ-023 | S1 | Check distinct charms across 400 pets and six events. Compare Marina in Princess Party and Fairy Forest. | Runway | Passed · Chrome and rules |
| RR-REQ-024 | S2 | Compare 80 and 90 with and without bonus, a wrong event, a perfect tie and a capped 100. | Results | Passed · Chrome and rules |
| RR-REQ-025 | S1 | Exercise one activation per pet and count remaining picks after each step and reload. | Runway | Passed · Chrome and rules |
| RR-REQ-026 | S1 | Run offline, tap, use all five digits and hold an arrow. Check a single choice on key repeat. | Input | Passed locally · tests/browser.js |
| RR-REQ-027 | S2 | Emulate reduced motion. Expect immediate results and pet portrait, then launch and hatch playback on request. | Presentation | Passed locally · tests/browser.js |
| RR-REQ-028 | S2 | Compare saved snapshots before and after replay and skip for both scenes. | Presentation | Passed locally · tests/browser.js |
| RR-REQ-029 | S4 | Reload after a pick and a profile change. Compare level, look, pet and balance. | Storage | Passed locally · tests/browser.js |
| RR-REQ-030 | S4 | Open a box from two tabs. Expect one egg and a changed-game notice in the stale tab. | Storage | Passed locally · tests/browser.js |
| RR-REQ-031 | S4 | Block a storage write. Expect a save alert and the same snapshot. Restore writes and retry once. | Storage | Passed locally · tests/browser.js |
| RR-REQ-032 | S4 | Load version 99 and check it survives. Reject lock requests and confirm temporary play and warning. | Storage | Passed locally · tests/browser.js |
| RR-REQ-033 | S4 | Expand two-card partial saves, keep completed scores, then interleave a version 1 tab with a version 2 pet selection. The older tab cannot replace that selection. | Storage | Passed locally · tests/browser.js, tests/rules.js and tests/compat.js |
| RR-REQ-034 | S2 | Collect the last pet then force an egg draw with all 400 owned. Expect a gem payout. | Rewards | Passed locally · tests/pets.js |
| RR-REQ-035 | S3 | Change saved pieces, color and tone. Check unchanged score and profile retention on the next run. | Collection | Passed locally · tests/browser.js |
| RR-REQ-036 | S1 | Toggle twice. Expect the accessible action to alternate and the saved snapshot to stay unchanged. | Presentation | Passed locally · tests/browser.js |
