# Browser checks

Run commands from the project root with Node 24, Playwright 1.62.1 available to Node, and Google Chrome installed. The tests launch the Chrome channel in disposable contexts. Development used Windows and Chrome 157. Run the suites serially. Screenshots named `rr-*.png` and `album-*.png` in the system temporary folder can be replaced by another run.

| Command | Coverage |
|---|---|
| `node tests/rules.js` | Syntax, source checks, deterministic choices, legacy saves, current scoring, shop and advantages |
| `node tests/pets.js` | Catalogue, art, rarity, rewards, bonus and migration |
| `node tests/browser.js` | Offline file, keyboard, emulated touch, profile, win, retry, motion and storage failures |
| `node tests/book.js` | Offline collection, solo, selection, reload and event items |
| `node tests/compat.js` | Old and current tabs on one intercepted origin. No live server needed. |

The fixture `tests/fixtures/ecfc424.html` is the exact public `index.html` at `ecfc4242dbe0e9c5256e6879f322a54789ad5f2a`, Git blob `0aae34dfaafa52bd1cdd4450b810bc82e2d5daed`. Preserve those bytes. Rebuilding it from current source defeats the test.

Read the [manual plan](runway/QA_PLAN.md) for observation and recovery checks. Preserve the tested revision or candidate fingerprint with the results.

Start from the [engineering index](../../docs/engineering/index.md) and compare each observation to its [current case](../../docs/engineering/VERIFICATION.md#verification-cases).
