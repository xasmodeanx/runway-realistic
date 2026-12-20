# Runway replay

Open a disposable copy in Chrome offline. Use 320 × 568, 390 × 844 and desktop widths. Run the browser script for deterministic rivals and rewards.

1. Check distinct theme, rival badge and five illustrated choices. Open Advantages at zero gems and return for free. Hold an arrow key and confirm just one choice. Tap the rest.
2. At 100 against 100 expect no bonus, a launch followed by dancing and one box. Replay once and check balance. Reload and open in two tabs. A stale opening must not add a reward. Hatch, equip clothes and resume on the next level. Pick hair, then use a pet to mark suitable tops.
3. At 80 against 60 expect five gems, advice and retry on the same level. Check affordable shop purchase and 500-gem advantage. Reload and check two fixes. Reduced motion shows the result without launch.
4. Check a gem payout after reload. Block a write and check retry from the same pick. Preserve an unknown save. Deny browser locks and check temporary play.
5. Inspect the character during flight and dance, especially both eyes and the crown. An earlier transform origin broke mirrored parts of the rival and an oversized jump clipped the crown. Inspect both actors again after animation edits.

6. Use 1–5 and both arrows. Check several good combinations, a hint after hair and My score after a loss. Open an old partial save and confirm five options and retained picks. A finished old game keeps its score.
7. On a perfect result watch the full launch and dance before opening the box. Earlier opening could interrupt the dance. Skip and replay must not change rewards. Check motion disabled and explicit playback. Hatch, watch the shell split, read the pet facts and retry playback. Reload mid-reveal and check the saved pet remains available.

8. In the first book, bring the newly hatched pet before the next run. Compare a partially unlocked category with the full book. Check that a locked pet cannot be brought. Check a 90-point look reaching 100 with a pet, replay, saved activation, and an event change. Run tests/book.js and tests/pets.js for deterministic cases.
9. Run `node tests/compat.js` with the frozen version 1 fixture. Older tabs could overwrite new book state when the two formats shared a version. Verify the old tab falls back to temporary play and leaves the newer save unchanged.
10. Mute and unmute before play. Check the button name and unchanged save. Change tone, one profile piece and tint after a win. Check the scored outfit and prize are unchanged and the profile survives a new run.
11. Check the first box guarantees an egg, a later box can pay gems and a full book pays gems. Test a close fit, a matching 90 + 10, no bonus for solo or a wrong event and the 100 cap.

Record the build, device, viewport, inputs and observed result. Separately check the host and download in clean profiles. Check focus order and spoken notices with a screen reader. Physical phone use and first-time player comprehension require observation.

## Additional replays

Start from the [engineering index](../../../docs/engineering/index.md). Compare [cases and findings](../../../docs/engineering/VERIFICATION.md#findings-and-gaps). Use only a fresh, disposable profile for the exercises below. Keep fault injection on an offline copy. The public play check needs ordinary controls only.

- **Delivery and solo.** Open the public link from the player guide. Press 1 and reload. Choose four pieces suitable for Princess Party. Check score, named rival, bonus, celebration, prize and next level. In the open book, scope Go solo to the dialog. The background button is obscured. Open the download offline and compare progress.
- **RR-T043.** In a fresh offline page console run the following. The reload restores an unfinished version 1 round. Inspect `[state.look, resultOf(state), rivalOf(state)]`. Press 1 three times, waiting at least half a second between presses. Compare with a separate copy whose initial look is `[2,0,0,0,0]`. Inspect both totals and the box. No partial score policy has been settled.

```js
{
  const old = {...start(()=>.3), version:1, pairs:Array(5).fill([0,2]),
    look:[2,0], rival:[2,0,0,0,0]};
  delete old.book;
  delete old.ready;
  delete old.charmTheme;
  console.log(resultOf(old), rivalOf(old));
  localStorage.setItem(key, JSON.stringify(old));
  location.reload();
}
```

- **RR-T044.** At bottoms in a disposable offline run, install a one-time display fault with `{const paint=render; render=()=>{render=paint; throw Error('display test')}}`. Pick once. Compare the alert and visible slot with `JSON.parse(localStorage.getItem(key)).look.length`. Reload before acting again. Check which slot resumes. Separately, in another fresh run, make `Storage.prototype.setItem` throw once before writing, restore it, verify the old save and retry the pick once.
- **RR-T045.** Open A, press 1, then open B at the same file. In B press 5. Wait half a second, press 2 in A. Compare its slot, saved picks, `#notice`, `#spoken`, focus and spoken output immediately and after four seconds. Check the next deliberate pick and reload.
- **RR-T046.** At 320 × 568 compare warning and card label rectangles after a write refusal and after loading a synthetic version 99. Check the last two cards by touch. Inspect the original JSON again.
- **RR-T047.** Use `{const s={...start(()=>.3),rev:1e12}; console.log(valid(s),valid(play(s,'pick',0)))}` in the offline console. Repeat at `1e12-1`. This exercise does not write the save.

Record failures separately. The stale click can be cancelled correctly while the live announcement is wrong.
