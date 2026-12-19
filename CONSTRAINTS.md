# Operating limits

The standalone download and Pages deployment in [release](RELEASE.md) constrain RR-REQ-026 and RR-REQ-029. The shared origin, storage key and locking design in [architecture](ARCHITECTURE.md) constrain RR-REQ-007, RR-REQ-020 and RR-REQ-029 through RR-REQ-033. Device coverage reflects the [browser setup](tests/qa-browser/README.md).

| Scope | Limit and consequence | Recheck |
|---|---|---|
| S1–S4 · Distribution | The game must work from a single downloaded HTML file. GitHub Pages serves the root of gh-pages. Keep runtime assets inline and separate publication from development. | Rebuild and test offline after asset, host or build changes. Compare the published bytes on release. |
| S1, S3, S4 · Progress | One browser storage record per profile and origin, subject to browser policy. File storage can depend on the exact path. The hosted game and download have separate saves. Clearing site data can remove the collection. There is no account or cloud recovery. | Recheck persistence and shared tabs on browser, origin, schema or path changes. Preserve existing catalog IDs. |
| S2, S4 · Recovery | Durable progress depends on writable local storage and Web Locks. A tab can play temporarily without safe persistence. Local balance is player-controlled. No cross-player economy or trusted leaderboard is supported. | Exercise failed writes, unknown data, denied locks and stale tabs before changing save logic. |
| S1–S4 · Evidence | Desktop Chrome with emulated touch and small viewports covers the current automated browser checks. It cannot establish usability on a physical phone or with a screen reader. | Keep device, assistive and player observations open in the [roadmap](ROADMAP.md). |
