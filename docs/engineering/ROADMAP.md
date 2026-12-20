# Runway Realistic · Progress and decisions

- **Scope** Current game at fdb57d2, source cbf8b1f and follow-up evidence.
- **Status** current
- **Basis** [Delivery](../../RELEASE.md), [prior outcomes](../../CHANGELOG.md) and [findings](VERIFICATION.md#findings-and-gaps).
- **Format** 1

## Where we are

| Goal | Phase | Exit check | Evidence | Next action |
| --- | --- | --- | --- | --- |
| Let players build different winning outfits and keep companions | Playable pet book shipped. Validate actual use. | Observe a fresh run, a retry, a perfect tie, a pet choice and a resumed profile. | [Results](VERIFICATION.md#results-and-evidence) support selected paths. Human validation is pending. | Check interruption risks first, then run the [participant trials](VERIFICATION.md#validation-cases). |

### Before development

See [assurance by obligation](VERIFICATION.md#assurance-by-obligation) for the evidence cut. At the next development request from the game’s author, reopen the linked findings and incomplete checks before selecting work. Listing a problem grants no change or release approval.

## Open work

| Priority | Item | Backlog link | Impact | Status | Owner | Next check |
| --- | --- | --- | --- | --- | --- | --- |
| Now | Preserve intent when a round resumes | [F1](VERIFICATION.md#findings-and-gaps) | Old selections can earn new points | Decision open | Game designer | Compare old and upgraded results before changing migration |
| Now | Verify save feedback and accessible recovery | [F2–F4](VERIFICATION.md#findings-and-gaps) | Repeated actions, stale cues or obscured labels | Open | UI maintainer | Replay the three failure paths with focus and saved data visible |
| Next | Check play and collecting with people | [F5](VERIFICATION.md#findings-and-gaps) | Pace, prices, scoring, device and assistive use remain unproven | Planned | Playtest lead | Observe S1–S4 without coaching |
| Next | Protect reward and retry checks | [F8](VERIFICATION.md#findings-and-gaps) | Some defects survive both rule suites | Coverage open | Test maintainer | Challenge loss, repeat purchase and save revision |
| Later | Confirm long-run color rewards | [F7](VERIFICATION.md#findings-and-gaps) | A new color can duplicate an old one | Decision open | Creator | Compare tints and win text around 360 |
| Later | Recheck validation bounds | [F6](VERIFICATION.md#findings-and-gaps) | Synthetic end of supported range | Open | Save maintainer | Before revising the schema, test its final accepted counters |

### Decision history

- `80ded1a` — The original two-card runway separated a five-gem rival win from a perfect score. Paid advantages, profile unlocks and a celebration made retries and wins different.

- `ecfc424` — One winning outfit made retries repetitive. Five options, multiple fits and feedback allow different winning routes. Rival limits prevent consecutive perfect rivals. The hatch has its own scene.

- `fdb57d2` — Repeat pets limited collecting. A permanent 400-pet book draws unowned pets, with reusable companions and one power activation per round. Close fits and event items allow 90 + 10. Version 2 protects the new selection from old tabs. See [compatibility](ARCHITECTURE.md).

The creator chose 100 categories with four rarities during design, superseding a suggested 200-pet collection. Bringing a pet in later rounds preserves the collection. One activation limits the hint within each run. See [RR-REQ-024](REQUIREMENTS.md#requirements) for the separate item bonus.
