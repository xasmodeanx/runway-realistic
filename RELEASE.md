# Runway Realistic distribution

Keep the editable project on `main` and the published files on `gh-pages` in the same repository. Release only the approved distribution files. Never merge the full source tree into the Pages branch. A source commit alone does not update the live game.

The public repository is `xasmodeanx/runway-realistic`. The [play link](https://xasmodeanx.github.io/runway-realistic/) serves the root of `gh-pages`. The current documented release is `fdb57d286f650e4d0a2e2c2ba2fb9512a9a42308`. Its `index.html` matches the standalone `Runway Realistic.html` with SHA-256 `a264994ee372c028469f717bfe2cc4020da10db9dd5d1c401df980966ae27526`.

The shipped page embeds the game rules, catalogue, UI, SVG artwork and CSS. It has no external runtime packages. The branch also contains `.nojekyll`, `README.md` and `AGENTS.md`. The older HTML under tests is a compatibility fixture. Keep it out of the deployed site.

## Before an approved release

1. Confirm the target branch, expected remote revision and publication scope. A push to the Pages branch can immediately change the live game. Complete the [baseline review](AGENTS.md) first.
2. Build from a clean candidate. Compare the output byte for byte, inventory shipped components and dependencies, run the full [acceptance plan](docs/engineering/VERIFICATION.md) and inspect a clean offline launch. Review changes in save compatibility and any open device checks.
3. Review the complete outgoing history and public files for unintended content. Stage only the approved distribution. Check the public player and contributor guides against the actual build. Preserve the prior revision and file digest.
4. After publication verify the remote commit, fresh anonymous download, status, digest, clean checkout and browser smoke journey. Record the actual checks and new public revision here and in [verification](docs/engineering/VERIFICATION.md). A successful push alone does not prove deployment.

## Recovery

If the deployed bytes differ, pause further publication and compare the live file, intended artifact, branch and Pages build. Preserve local saves. A previous release may reject a newer schema. Test restoration with disposable old and new saves before an authorized corrective commit. Prefer a compatible fix when rollback would strand progress. Recheck the URL, digest and resume path after recovery. See [maintenance](SUSTAINMENT.md).
