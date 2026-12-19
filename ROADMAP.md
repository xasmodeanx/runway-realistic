# Progress and next checks

## Where we are

The editable game, tests and living documents belong together on `main` in the public Runway Realistic repository. GitHub Pages serves the separate `gh-pages` branch. Maintain the baseline with every change. Before each commit, verify the offline build, all 36 rules and their checks, regression results and independent review against the same candidate. The next product check is first-time player observation.

The playable [pet book build](VERIFICATION.md) is on GitHub Pages at gh-pages revision `fdb57d2`. Its six themes cycle with new five-card offers. A collector can turn a 90 into 100 with a matching item, see the launch and dance, claim a prize and choose a companion again on the next runway.

## What changed and why

| Public revision | Decision and consequence |
|---|---|
| `80ded1a` | The original two-card runway separated a five-gem rival win from a perfect score. Paid advantages, profile unlocks and a celebration made retries and wins different. |
| `ecfc424` | One winning outfit made retries repetitive. Five options, multiple fits and feedback allow different winning routes. Rival limits prevent consecutive perfect rivals. The hatch has its own scene. |
| `fdb57d2` | Repeat pets limited collecting. A permanent 400-pet book draws unowned pets, with reusable companions and one power activation per round. Close fits and event items allow 90 + 10. Version 2 protects the new selection from old tabs. See [compatibility](ARCHITECTURE.md). |

## Open validation

1. Watch a new player identify the theme, pick a winning look, explain the two awards, retry and spend gems. Ask whether the pace and prices feel right.
2. Watch a collector find a favorite, predict its item and use its power on a later theme. Check the cap and whether going solo makes sense.
3. Repeat S1–S4 on a physical phone and with assistive output. Check focus, announcements, touch targets and legibility during the dance and hatch.

Record device, build and observations in [verification](VERIFICATION.md). Automated checks cover rules and selected browser paths. Player enjoyment and device accessibility remain open.
