# Runway Realistic · Engineering guide

- **Scope** Playable source cbf8b1f and Pages fdb57d2, checked 19 December 2026 on Windows.
- **Status** current
- **Basis** [Game history](../../CHANGELOG.md), [release record](../../RELEASE.md) and [observations](VERIFICATION.md#results-and-evidence).
- **Format** 1

## Start here

| Task | Actor | First scenario |
| --- | --- | --- |
| Play a round | New stylist or helper | [S1 · Choose a look](CONOPS.md#scenarios) from the [player guide](../../README.md) |
| Check a score | Player or observer | [S2 · Compare scores](CONOPS.md#scenarios) |
| Choose a pet or change a profile | Returning stylist | [S3 · Keep a look](CONOPS.md#scenarios) |
| Resume safely | Player or maintainer | [S4 · Return to play](CONOPS.md#scenarios) |

### Earlier bookmarks

The eight former root guides now use the same filenames under `docs/engineering/`. To recover an old bookmark, use the map below or `git show cbf8b1f:NAME.md` for the original wording.

## Commands

| Directory | Prerequisites | Action | Expected signal | Failure and recovery |
| --- | --- | --- | --- | --- |
| Any browser | Online Chrome | Open the play link in the [README](../../README.md) | A fresh profile starts on Princess Party with five hairstyles | Check the [Pages branch and bytes](../../RELEASE.md). Retain the browser save. |
| Source root | Chrome, downloaded file | Follow the [offline download](../../README.md#runway-realistic) and open `Runway Realistic.html` offline and press 1 | Choose your top, 2 / 5, 20 outfit points on a fresh run | A saved run resumes elsewhere. Use a disposable profile to check a clean start. |
| Source root | Git and [test tools](../../SUSTAINMENT.md) | `python -IB tools/baseline.py check` | Count of linked rules | Check out main explicitly if only index.html is present. Fix the first broken record or anchor and rerun. |
| Source root | Node 24 | `node tests/rules.js` | Summary begins with 192 legacy cases | Read the first assertion. Compare the input board and event with the [case](VERIFICATION.md#verification-cases). |
| Source root | Python 3.10+, Node 24, Playwright 1.62.1 and Chrome | `python -IB tools/baseline.py test` | Five passing suites and the [released hash](../../RELEASE.md) for this baseline | Check tool versions, run the failing [suite](../../tests/qa-browser/README.md) alone and compare the embedded build. |
| Source root | Node and intentional game source edits | `node build.js` | Rewrites the local HTML only | Inspect source changes before rebuilding. Do not hand-edit generated files. |
| Source root | Reviewed changes staged in Git | `python -IB tools/baseline.py staged` | Exact tree ready for review | Follow [commit controls](../../AGENTS.md). Restage corrections and repeat checks. |

## Map

| Task | Authority | Implementation | Check |
| --- | --- | --- | --- |
| Set the player goal | [Scenarios](CONOPS.md) and [constraints](CONSTRAINTS.md) | `ui.js`, `book.js` | [End-to-end trials](VERIFICATION.md#validation-cases) |
| Explain an outcome | [Requirements](REQUIREMENTS.md) and [architecture](ARCHITECTURE.md) | [Source and assertion locations](../../TRACEABILITY.md) | [Cases and evidence](VERIFICATION.md) |
| Check wording and feedback | [Audience](AUDIENCE.md) and [voice](VOICE.md) | `ui.js`, `style.css`, `art.js` | [Browser plan](../../tests/qa-browser/runway/QA_PLAN.md) |
| Decide what comes next | [Roadmap](ROADMAP.md) | [Build and release](../../RELEASE.md) | [Findings](VERIFICATION.md#findings-and-gaps) |

## Open work

| Open item | Impact | Next check |
| --- | --- | --- |
| Partial saves and interrupted writes | A player may see a different score or repeat a saved pick | [F1 and F2](VERIFICATION.md#findings-and-gaps) |
| Accessible feedback | Keyboard focus and announcements can fall behind. Small screens can crowd labels. | [F3 and F4](VERIFICATION.md#findings-and-gaps) |
| Human and device evidence | Playability on actual phones and understanding of scoring are open | [Validation tasks](VERIFICATION.md#validation-cases) and [owners](ROADMAP.md#open-work) |
| Long runs and test coverage | Color repeats, invalid counters and undetected regressions | [F6–F8](VERIFICATION.md#findings-and-gaps) and [assurance](VERIFICATION.md#assurance-by-obligation) |
