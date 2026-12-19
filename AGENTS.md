# Working on Runway Realistic

This is a single-player fashion game. Read the [player guide](README.md) for scoring, saves and controls.

## Run and edit

Open index.html in Chrome. The file includes the CSS, game rules, SVG illustrations, stage and browser controls. It has no external runtime packages. Keep the file self-contained so a downloaded copy works offline.

For a disposable rules check in the game’s browser console, run `resultOf(play(start(() => 0.3), 'pick', 0))`. Expect 20. This creates a separate round in memory without changing the saved game.

## Test

Use a fresh browser profile. Check keyboard and touch input on a desktop and a 320 × 568 viewport. Pick once, reload and verify the second choice appears. Check both a perfect tie and an 80–60 win against the rules in the player guide. Replaying the dance must leave rewards unchanged. Open a box once, hatch any egg, change the profile and confirm the next round keeps it.

## Publish

GitHub Pages serves the root of the gh-pages branch. Keep .nojekyll and index.html at the root. Changes pushed to this branch can immediately become public. Verify the anonymous play link and compare the deployed HTML with the tested file.
