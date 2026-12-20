# Working on Runway Realistic

This is a single-player fashion game. Work from `main` in `xasmodeanx/runway-realistic`. Keep game source, tests, fixtures and project documentation together. Only project-specific instructions belong here. Keep private tooling, its instructions and local review records outside the tracked files. Use a working branch and a pull request targeting `main` for subsequent changes. Publishing to `gh-pages` is a separate step.

Open **Runway Realistic.html** in Chrome. Tap a card or press 1–5. For a scoring example, four fits and a close fit give 90 points. Bringing a matching pet item raises that to 100. Check the [player guide](README.md) for controls and [verification](docs/engineering/VERIFICATION.md) for expected outcomes.

Always reconcile the entire living documentation baseline **before every commit**. Keep the decisions and affected records current as work proceeds. A pending update, missing check or unresolved inconsistency blocks the commit. Never commit first and plan a documentation follow-up.

1. Start with the [engineering index](docs/engineering/index.md), then check [current work](docs/engineering/ROADMAP.md) and the [project index](README.md). Check the actual branch, destination, local edits and intended scope. Preserve unrelated work. When the creator next starts development, recover the [open findings](docs/engineering/VERIFICATION.md#findings-and-gaps) and pending checks before choosing work.
2. Compare the change with S1–S4, audience, voice and constraints. Reconcile requirements, acceptance, architecture, source, tests, fixtures, browser plan, operating instructions and release history. Keep IDs stable. Update [traceability](TRACEABILITY.md) in both directions. Review unchanged records and record why they still apply. Keep future work separate from shipped behavior.
3. Edit source files. Run `node build.js` after runtime edits. Never edit generated HTML or the historical fixture by hand. Run `python -IB tools/baseline.py check` for links and `python -IB tools/baseline.py test` for an isolated rebuild and regression. See [setup](SUSTAINMENT.md).
4. Review the entire proposed change and history for secrets and unintended material. Stage only intended paths. Run `python -IB tools/baseline.py staged`. Have a separate reviewer compare that exact tree with the intended behavior, affected documents, evidence and tests. Resolve findings and repeat after edits.
5. After independent clearance, record it using `python -IB tools/baseline.py review --tree TREE_ID --note "Reviewer, scope, outcome and unchanged records"`. Keep the note local. Run `python -IB tools/baseline.py guard` before committing. Check the resulting tree against the reviewed tree. Never bypass a failed check. Recheck before any approved push or merge.

The check can find missing links and stale test evidence. It cannot decide whether a statement is true or whether review actually happened. A release requires separate authorization and [release checks](RELEASE.md).

## Engineering workflow

On every project turn, start with `docs/engineering/index.md`. Follow the links for this task to the governing decisions, checks and open findings. Before replying, compare the result with the request and check whether the affected records still agree. Update them within your authority. If the index is missing, use the README and existing project guidance. Flag gaps that affect the task and continue independent work.
