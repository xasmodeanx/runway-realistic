# Runway Realistic · Operating limits

- **Scope** S1–S4, standalone file and GitHub Pages at the checked revisions.
- **Status** current
- **Basis** [Release inventory](../../RELEASE.md), [storage contract](ARCHITECTURE.md#storage) and [observations](VERIFICATION.md).
- **Format** 1

## Constraints

| ID | Limit and applicability | Basis | Affected work | Recheck |
| --- | --- | --- | --- | --- |
| C1 | S1–S4. The download needs a single self-contained HTML file. | Offline delivery decision, `build.js` and the [release route](../../RELEASE.md) | RR-REQ-026, assets, build and deployment | After host or asset changes compare served bytes and open offline. |
| C2 | S1, S3, S4. A browser profile and origin share one local record. The file path can matter. Clearing data may erase it. | `ui.js` storage key. Hosted level 2 and offline level 1 in one test profile. | RR-REQ-020, RR-REQ-029, RR-REQ-033, RR-REQ-040. No trusted balance or cloud recovery. | Check migrations, identifier order, profile and origin changes before a move. |
| C3 | S2 and S4. Safe saving requires available Web Locks and writable storage. | `ui.js` lock, restore and act. See [failure cases](VERIFICATION.md#verification-cases). | RR-REQ-007, RR-REQ-030 through RR-REQ-032, RR-REQ-038 and RR-REQ-039 | Test conflicting tabs, busy startup, denied writes and unknown versions after storage changes. |
| C4 | S1–S4. Emulated touch and browser DOM observations limit usability claims. | [Browser setup](../../tests/qa-browser/README.md) and [open trials](VERIFICATION.md#validation-cases) | RR-REQ-006, RR-REQ-016, RR-REQ-026, RR-REQ-027, RR-REQ-030 | Revisit on real devices and with assistive output before accepting those experiences. |
