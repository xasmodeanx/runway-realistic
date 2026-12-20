# Runway Realistic

[Play online](https://xasmodeanx.github.io/runway-realistic/) to start right away.

**Play offline** on a computer. Open the [game file on GitHub](https://github.com/xasmodeanx/runway-realistic/blob/main/Runway%20Realistic.html), choose **Download raw file** (the down arrow), then open **Runway Realistic.html** in Chrome.

## Your first runway

You’re in the center. Dress for the event at the top. Take your time. Tap one of five cards or press 1–5. The left and right arrows pick the first and last cards right away.

Pick hair, a top, bottoms, shoes and an accessory. Any hair works. At least two cards fit each other step. Mix your favorites! A petal skirt works at Princess Party and in Fairy Forest.

- **How do I get 100?** A fit earns 20, a close fit earns 10 and a miss earns zero. Five fits make 100. Open **My score** to see each piece and possible swaps.
- **Did I win gems?** Beat your computer rival for five gems. At 80 against 60 you earn five gems and try the level again. Rivals can get 100, but never twice in a row in new rounds.
- **Did I level up?** At 100 you launch and dance. A perfect tie still unlocks the level and a box, with no rival bonus. Choose **Open prize box**, then **Hatch egg** if you get one. With reduced motion you can choose **Play dance** or **Replay hatch**.

## Bring a pet

Your first box holds an egg. Later boxes give gems or a new pet. Collect all 400 across 100 categories and every new box pays gems.

Before hair, tap an unlocked pet to preview it. Choose **Bring** with its name or **Go solo**. Bring your favorite again next time. Its item fits the event and adds 10 automatically, up to 100. Four fits and a close fit give 90 solo or 100 with your pet.

After hair, tap **Pet power** once when available. Regular pets mark matches for one pick, Rare for two, Ultra Rare for three and Legendary for four, up to the picks left.

Play free or spend gems you earned on one advantage before your first pick. Shop looks and unlocked colors stay on your profile.

## Come back to play

When saving is available, the game saves each pick automatically. Wait for the next step or the result before closing. Come back to your last saved step.

The website and the downloaded file save separately. Go back to the same website or open the same file in the same folder. Use the same browser profile. Anyone sharing that save can continue your round, change your look or spend your gems. Clearing browser data can erase progress.

- **Playing without saving?** Keep this tab open. Closing it can lose your progress.
- **“Couldn’t save” during a saved game?** Reload in the same place. Check your next piece and gems before trying again.
- **Another tab changed the game?** Your last tap didn’t count. The game shows the newer choices. Check which piece comes next before tapping again.

## Project guide

[Engineering index](docs/engineering/index.md) · [First play scenario](docs/engineering/CONOPS.md#scenarios)

Use the [main branch](https://github.com/xasmodeanx/runway-realistic/tree/main) for editable source, tests and living documentation. To get that branch directly, run `git clone --branch main https://github.com/xasmodeanx/runway-realistic.git`. GitHub Pages serves the [distribution branch](https://github.com/xasmodeanx/runway-realistic/tree/gh-pages).

Run `node build.js` to regenerate the offline file. See [contributor instructions](AGENTS.md) for checks and [browser setup](tests/qa-browser/README.md) for test tools. A local rebuild does not publish the game.

| Question | Start here |
|---|---|
| Who plays, and what do they experience? | [Scenarios](docs/engineering/CONOPS.md) · [Players](docs/engineering/AUDIENCE.md) · [Voice](docs/engineering/VOICE.md) |
| What must work? | [Limits](docs/engineering/CONSTRAINTS.md) · [Requirements](docs/engineering/REQUIREMENTS.md) · [Design](docs/engineering/ARCHITECTURE.md) |
| How do we check it? | [Traceability](TRACEABILITY.md) · [Verification](docs/engineering/VERIFICATION.md) · [Browser plan](tests/qa-browser/runway/QA_PLAN.md) |
| What shipped and what remains? | [Roadmap](docs/engineering/ROADMAP.md) · [Changes](CHANGELOG.md) · [Release](RELEASE.md) · [Maintenance](SUSTAINMENT.md) |
