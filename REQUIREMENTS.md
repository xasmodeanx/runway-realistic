# Runway Realistic rules

These rules describe new rounds. A match suits the event. Clothes from different collections can all fit. The simulated rival can also score 100. Score the outfit after any paid corrections. For the earlier save formats see [design](ARCHITECTURE.md). See [acceptance](VERIFICATION.md) and [source and test links](TRACEABILITY.md) for each rule.

| ID | Requirement | Plain meaning | Why |
|---|---|---|---|
| RR-REQ-001 | The game shall offer five distinct runway alternatives per pick. | Choose from five pieces as the doll runs. | Each turn needs a choice. |
| RR-REQ-002 | The game shall score each of five pieces as 20 for a fit, 10 for a close fit or zero for a miss in new rounds. | Five matches score 100. | A perfect outfit has a clear target. |
| RR-REQ-003 | The game shall vary the simulated rival’s name each round. | Race a different named doll. | The runway feels less repetitive. |
| RR-REQ-004 | The game shall award five bonus gems exactly when the player outscores the rival. | A tie earns zero bonus. | Reward the competition separately. |
| RR-REQ-005 | The game shall unlock the next level exactly when the player scores 100. | A perfect tie also advances. | Protect the outfit challenge. |
| RR-REQ-006 | The game shall launch the player into the air then dance on each 100 when motion is enabled. | Celebrate a perfect score with a jump and dance. | Make perfection feel special. |
| RR-REQ-007 | The game shall grant one prize box per perfect round. | Open it once, even after reloading. | Each level earns a prize. |
| RR-REQ-008 | The game shall reveal gems or a hatchable magical pet egg in each prize box. | Open a box to see its surprise. | Give a reason to keep playing. |
| RR-REQ-009 | The game shall add a profile customization for each level unlocked. | Keep unlocking colors and collect the six looks. | Grow a separate wardrobe. |
| RR-REQ-010 | An equipped pet shall offer one optional power activation per run. | Rarer powers reveal matches for longer. | Keep the other choices meaningful. |
| RR-REQ-011 | The shop shall exchange earned gems for profile outfits. | Buy a look to keep. | Give gems a lasting use. |
| RR-REQ-012 | The game shall offer five optional advantages before the first choice of each round. | Choose one or start free. | Allow strategy without requiring gems. |
| RR-REQ-013 | The game shall charge 45 gems for Sneak peek, 90 for Second chance, 150 for Style guide, 250 for Magic mirror and 500 for Fairy magic. | More powerful help costs more. | Let players save for a big advantage. |
| RR-REQ-014 | The rival shall score below 100 on the first new run and after a perfect rival score. | No back-to-back perfect rivals. | Give players a chance to win. |
| RR-REQ-015 | The game shall accept all hairstyles and at least two offered pieces at every other step. | Mix looks for the same event. | Several different looks can win. |
| RR-REQ-016 | The game shall explain each pick’s score after the round. | Open My score for points and possible swaps. | Show how to reach 100. |
| RR-REQ-017 | The game shall show an egg shaking and cracking on a dedicated screen when hatching with motion enabled. | Watch the shell split or skip ahead. | Make opening an egg feel special. |
| RR-REQ-018 | The game shall introduce the hatched pet with its name, story, favorite treat and hint ability. | Meet the pet before continuing. | Explain how it can help. |
| RR-REQ-019 | The collection book shall list 100 categories with a Regular, Rare, Ultra Rare and Legendary pet in each. | Explore 400 named pets. | Offer variety beyond the original three. |
| RR-REQ-020 | Each newly hatched pet shall be a permanent addition to the local collection. | Keep unlocked pets in the same browser save. | Reuse favorite companions. |
| RR-REQ-021 | A new egg shall contain a pet absent from the collection. | No repeat hatches. | Every egg expands the book. |
| RR-REQ-022 | Each new run with a collection shall require choosing one unlocked companion or going solo before the first outfit pick. | Pick from the book before dressing. | Know which pet is helping. |
| RR-REQ-023 | A selected pet shall provide an outfit item specific to that pet and the current event. | A princess brooch becomes a fairy flower. | A single item would not fit every theme. |
| RR-REQ-024 | The final score shall add 10 once for a matching pet item up to a maximum of 100. | 90 plus 10 unlocks the next level. | Let the companion help without bypassing the target. |
| RR-REQ-025 | Pet power shall show matches for up to the next one, two, three or four remaining clothing picks in ascending rarity order. | Activate after hair for the full benefit. | Give rarer pets stronger powers. |
| RR-REQ-026 | Players shall be able to finish a run offline with taps, keys 1–5 or left and right arrows for the outer cards. | One press makes one pick. | Support touch and keyboard play. |
| RR-REQ-027 | The game shall skip automatic victory and hatch motion under reduced motion and allow explicit playback. | Read the result immediately or watch on demand. | Respect motion preferences. |
| RR-REQ-028 | Skipping or replaying a celebration or hatch shall leave the saved result unchanged. | Watch again without gaining another reward. | Protect one-time awards. |
| RR-REQ-029 | The game shall resume saved progress in the same browser storage location. | Return to the same pick and collection. | Allow interruptions. |
| RR-REQ-030 | A stale tab shall cancel its pending action when it detects a newer save. | The newer choice wins. | Prevent duplicate spending or payouts. |
| RR-REQ-031 | The game shall preserve the last saved state on a failed write and allow a retry. | A failed pick can be made again. | Avoid silent progress loss. |
| RR-REQ-032 | The game shall warn about temporary play when safe storage is unavailable and leave unrecognized saves untouched. | Keep this tab open when saving is unavailable. | Protect progress from a different version. |
| RR-REQ-033 | The game shall preserve earlier completed scores and picked pieces during migration to version 2. | Resume old play without rescoring a finished outfit. | Protect returning players. |
| RR-REQ-034 | A full book shall yield gems in place of eggs. | All 400 pets complete the book. | Avoid empty prizes. |
| RR-REQ-035 | The game shall keep the saved profile separate from the scored outfit. | Mix owned looks and colors without affecting points. | Allow personal expression. |
| RR-REQ-036 | The game shall let a player toggle sound without spending gems or taking a turn. | Play quietly. | Give players control over sound. |
