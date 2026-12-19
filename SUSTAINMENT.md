# Maintaining the game

The project maintainer owns the source, baseline, tests, recovery and delivery checks. A separate reviewer checks meaning against the candidate. The publisher verifies the approved distribution and play link. See [contributor instructions](AGENTS.md) and the [release guide](RELEASE.md).

## Restore and test

Clone the [source branch](https://github.com/xasmodeanx/runway-realistic/tree/main) explicitly using `git clone --branch main https://github.com/xasmodeanx/runway-realistic.git`. Work from the folder containing `build.js`. A checkout with only `index.html`, the two guides and `.nojekyll` contains the published game. The source checkout includes the compatibility fixture and needs no adjacent Pages checkout.

Use Windows, Git, Python 3.10 or newer, Node 24, Google Chrome and Playwright 1.62.1 with matching playwright-core. A clean development folder can use `npm install --no-save --ignore-scripts --package-lock=false playwright@1.62.1` or an existing installation available to Node. No browser automation dependency ships in the game. Verify versions with `node --version`, `python --version` and `node -p "require('playwright/package.json').version"`.

Run `python -IB tools/baseline.py test` from the editable root. Pass `--node PATH` when Node is outside PATH. The check copies only the declared project inputs into temporary storage. The staged variant reads exact Git blobs instead. Both rebuild in isolation, require identical output and run the [five suites](tests/qa-browser/README.md). Use trusted inputs only. A temporary directory does not sandbox executable code.

Review browser, Git, Python and Node compatibility after upgrades. Keep the Playwright and core versions paired. Check release provenance and the development dependency tree before updating. Exercise offline and reduced motion paths, storage failure, migration and the old-tab test after changes.

## Commit check

The guard requires local evidence for the exact branch, parent commits and Git tree. Changing staged bytes or the parent requires fresh tests and review. A new clone has no receipts. Run the [review sequence](AGENTS.md) again. The local receipt under the Git directory is a record of test results and an independent review note. Name the reviewer and their findings. The receipt grants no publication rights.

For an authorized source checkout, inspect existing hooks and `core.hooksPath` first. With no custom hooks, install the scripts in `.githooks` using `git config --local baseline.python "/absolute/path/to/python"` and `git config --local core.hooksPath .githooks`. Use forward slashes on Windows. Mark both hooks executable. Run `git hook run pre-commit` before review and expect a refusal. Confirm the commit hook after review. The merge hook always stops automatic merge commits. For an authorized merge, use --no-commit --no-ff, inspect the pending parents and review the exact merged tree before an explicit commit. Never overwrite existing hooks. Arrange an equivalent call to the guard in an existing hook chain. Local hooks can be bypassed and are not inherited by clones. Independent review remains required everywhere.

## When something fails

Stop the commit on any missing record, failure or mismatch. Preserve the evidence and reproduce in a disposable browser profile. Compare the browser, version, game hash, storage location and last successful action. Never clear a player’s data as a diagnostic step. For a suspected save regression, keep the original record in its browser, reproduce with synthetic data and run compatibility checks. For a deployment issue follow [recovery](RELEASE.md).
