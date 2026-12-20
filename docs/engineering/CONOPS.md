# Runway Realistic · Playing the game

- **Scope** New, returning and interrupted runs on cbf8b1f and the matching Pages game.
- **Status** current
- **Basis** [Player guide](../../README.md), [creator decisions](ROADMAP.md#decision-history) and [checks](VERIFICATION.md).
- **Format** 1

## Purpose and limits

| Goal | Scope | Exclusions |
| --- | --- | --- |
| Make an outfit that fits an event and see what earns 100 | One untimed local game. Play on GitHub Pages or open the downloaded HTML. Mix collections and compete with a computer rival. | No account, live opponent or transfer between locations. See [storage limits](CONSTRAINTS.md). |

## Scenarios

| Scenario ID | Actor | Conditions | Action | Observable result | Failure and recovery |
| --- | --- | --- | --- | --- | --- |
| S1 | Stylist | Fresh start or next event. The player is in the middle. | Read the theme. If prompted, bring a pet or go solo. Optionally buy one advantage. Tap a card or use 1–5 for hair, top, bottoms, shoes and accessory. Arrows choose first and last. | Five distinct cards per step. Any hair works. After hair a companion can highlight matches once. The fifth accepted piece ends the round. | Short on gems? Play free. A retry offer can repeat a pick. For interruptions see S4. |
| S2 | Stylist and observer | Five pieces selected | Compare both scores. Open My score for points and suggested swaps. Skip or replay a celebration. | 80 against 60 earns five gems and a retry. A matching item can turn 90 into 100. A perfect tie unlocks a level and a box without bonus gems. | Below 100, try the same level again. At 100, open the box and hatch any egg before advancing. Check the saved prize after a reload. |
| S3 | Returning collector | An unlocked look, pet or earned balance | Open My profile, mix pieces, tone and color or buy a look. Browse the book and compare items and powers. Choose an unlocked pet for a new round. | Profile changes persist separately. A pet can return next round. Its event item scores automatically. Rarity controls the length of the optional hint. | Locked pets stay silhouettes. Hatch to collect more. A full book pays gems. To change companion after hair, wait until the next run. |
| S4 | Player on a shared device or helper | A break, another tab, an old save or a warning | Return in the same browser profile and location. Check the current step, balance and prize before acting. | A readable save resumes. A stale click is dropped. Temporary play can continue with a warning. | For “Couldn’t save” during saved play, reload here and check step and balance before retrying. Keep a temporary game open. Do not clear the original data. See [recovery gaps](VERIFICATION.md#findings-and-gaps). |

### Who needs each cue

Follow S1–S4 through [audience](AUDIENCE.md), [voice](VOICE.md) and [validation](VERIFICATION.md#validation-cases).
