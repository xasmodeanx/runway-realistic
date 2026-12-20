# Maintaining the game

The project maintainer owns the source, baseline, tests, recovery and delivery checks. A separate reviewer checks meaning against the candidate. The publisher verifies the approved distribution and play link. See [contributor instructions](AGENTS.md) and the [release guide](RELEASE.md).

Start with the [engineering index](docs/engineering/index.md). From any source subdirectory resolve project paths from the directory printed by `git rev-parse --show-toplevel`. In a separate distribution checkout, follow its own guide for play and testing. Use the editable source checkout for engineering changes.

## Restore and test

Clone the [source branch](https://github.com/xasmodeanx/runway-realistic/tree/main) explicitly using `git clone --branch main https://github.com/xasmodeanx/runway-realistic.git`. Work from the folder containing `build.js`. A checkout with only `index.html`, the two guides and `.nojekyll` contains the published game. The source checkout includes the compatibility fixture and needs no adjacent Pages checkout.

Use Windows, Git, Python 3.10 or newer, Node 24, Google Chrome and Playwright 1.62.1 with matching playwright-core. A clean development folder can use `npm install --no-save --ignore-scripts --package-lock=false playwright@1.62.1` or an existing installation available to Node. No browser automation dependency ships in the game. Verify versions with `node --version`, `python --version` and `node -p "require('playwright/package.json').version"`.

Run `python -IB tools/baseline.py test` from the editable root. Pass `--node PATH` when Node is outside PATH. The check copies only the declared project inputs into temporary storage. The staged variant reads exact Git blobs instead. Both rebuild in isolation, require identical output and run the [five suites](tests/qa-browser/README.md). Use trusted inputs only. A temporary directory does not sandbox executable code.

Review browser, Git, Python and Node compatibility after upgrades. Keep the Playwright and core versions paired. Check release provenance and the development dependency tree before updating. Exercise offline and reduced motion paths, storage failure, migration and the old-tab test after changes.

## Recheck the baseline

Use the full source history. Run `git ls-tree -r --name-only cbf8b1f` for the 36 starting files. Review local edits separately before replacing anything. For this conversion the earlier working copy had 46 files including eight proposed pointers. It covered the same runtime. The implementation review used source, the build, fixtures, storage paths and hosted and offline play before comparing inherited claims. The project instructions and earlier design decisions were already known. Independent checks included a fresh reading of the guide and separate boundary probes.

- Start from `git show cbf8b1f:REQUIREMENTS.md`. Extract the 36 first-column IDs in order and cross-check that revision’s verification rows. Append 037 for requested playback, 038 for retry, 039 for untouched saves and 040 for picked pieces, with the full RR-REQ prefix. See [lineage](docs/engineering/REQUIREMENTS.md#history) for both parts and original text. Compare the [expected list](docs/evidence/expected-ids.txt) independently. Its 40 UTF-8 lines with final LF have SHA-256 `0ed749b7514ec9c1560fef25d3d73905a723eb7231438d620493dcce4dac0823`. Never derive it from the new tables. Review ID changes against decisions before changing the list or checker.
- Root AGENTS.md governs source, docs, tests and tools. No nested source override was found. The separate distribution has its own instructions and play guide. Keep those for players. The eight original root engineering guides moved under [engineering](docs/engineering/index.md). All current callers use those paths. Old unpinned bookmarks may break. Use the same filename there or inspect the starting revision. Keep [prior verification](docs/history/pet-book.md) for the earlier evidence and limits.
- README owns player instructions. Keep this maintenance procedure, the release procedure, change history, source and assertion index, test setup and browser plan for their separate tasks. Follow the links in [README](README.md) from the root and from nested tests using the Git root. Check incoming links, heading targets and active tool inputs. Compare source, generated file, earlier fixture, all five tests, hooks and Git settings with the base. Reapply the conversion plan to the same inputs. Expect an identical tree with no further edits.
- Run `python -IB tools/baseline.py check` in a disposable source copy. Substitute RR-REQ-999 for 040 in the expected list alone, break a same-page anchor, then break a nested guide link, restoring after each. Require each fault to stop the check and the restored copy to pass. Also review the meaning of the assertions.

### Challenge the assertions

These are isolated fault probes on cbf8b1f with Node 24.24.0. Keep originals untouched. In a disposable copy run `node tests/rules.js` and `node tests/pets.js`, then the [VM cases](docs/engineering/VERIFICATION.md#procedure-and-environment). Change one condition at a time in the copy of game.js. Rerun, restore and rerun again. Both pure suites passed before and after restoration. Browser suites were outside the mutations.

| Fault | What caught it | Restored observation |
| --- | --- | --- |
| Also award five when book is true and the player scores less than the rival | Both pure suites passed. RR-T004 with .3 draws and indices 0,4,4,4,4 saw five gems on a 20–60 loss. | Zero gems |
| Remove the already-owned check from buy | Both passed. RR-T042 saw duplicate IDs and zero balance. Exact-price tests lack funds for a second purchase. | Same object, IDs [7] or [8], balances 25 or 40 |
| Return the old revision instead of incrementing it | Both passed. Compare rev around the successful retry in RR-T038 or a single first pick. | Revision 0→1 |
| Allow a second box opening or bypass completed-score preservation | The rules suite rejected each change at its unchanged-object assertion. | Both actions retained the protected snapshot |

## Commit check

The guard requires local evidence for the exact branch, parent commits and Git tree. Changing staged bytes or the parent requires fresh tests and review. A new clone has no receipts. Run the [review sequence](AGENTS.md) again. The local receipt under the Git directory is a record of test results and an independent review note. Name the reviewer and their findings. The receipt grants no publication rights.

For an authorized source checkout, inspect existing hooks and `core.hooksPath` first. With no custom hooks, install the scripts in `.githooks` using `git config --local baseline.python "/absolute/path/to/python"` and `git config --local core.hooksPath .githooks`. Use forward slashes on Windows. Mark both hooks executable. Run `git hook run pre-commit` before review and expect a refusal. Confirm the commit hook after review. The merge hook always stops automatic merge commits. For an authorized merge, use --no-commit --no-ff, inspect the pending parents and review the exact merged tree before an explicit commit. Never overwrite existing hooks. Arrange an equivalent call to the guard in an existing hook chain. Local hooks can be bypassed and are not inherited by clones. Independent review remains required everywhere.

## When something fails

Stop the commit on any missing record, failure or mismatch. Preserve the evidence and reproduce in a disposable browser profile. Compare the browser, version, game hash, storage location and last successful action. Never clear a player’s data as a diagnostic step. For a suspected save regression, keep the original record in its browser, reproduce with synthetic data and run compatibility checks. For a deployment issue follow [recovery](RELEASE.md).
