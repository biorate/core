# Proposal

## Why

Wrapped async methods return a live `Promise` in record mode but a bare deserialized value in replay mode (`replayCall`, `replayStaticCall`, `MockHandler#replayGet` all return synchronously). Code written naturally against the recorded contract — e.g. `GETReceiptV2.fetch({...}).then(res => res.data)` — works in record and throws `TypeError: ... is not a function` in replay. This is documented limitation #2 in the package AGENTS.md and caused a real divergence in the pos-receipt-search app.

## What Changes

- Record time: when a wrapped call's original returned a promise, store an additive `async: true` flag on the snapshot call entry (new optional `SnapshotCall` field, persisted like `refs` through `SnapshotStore.record()/get()/getAt()`).
- Replay time: for entries flagged `async`, `replayCall`, `replayStaticCall`, and `MockHandler`'s call branch return `Promise.resolve(<result>)` (combining replayed-callback promises as today); recorded errors surface as rejected promises instead of synchronous throws.
- Entries without the flag (legacy and v2 snapshots recorded before this change) keep the current synchronous replay behavior — existing snapshots do not break; consumers re-record to gain async fidelity.
- Documented limitation #2 is updated: MockHandler method-call replay now honors async fidelity; MockHandler property-getter replay stays synchronous (out of scope).

## Capabilities

### New Capabilities

- `unimock-replay`: replay-mode behavior contract of `@biorate/unimock` — result shapes, FIFO consumption, error surfacing, and mode fidelity between record and replay.

### Modified Capabilities

(none)

## Impact

- `packages/@biorate/unimock/src/method-wrapper.ts` (record flag capture + `replayCall`), `src/statics.ts` (same for `replayStaticCall`/`recordStaticResult`), `src/mock-handler.ts` (call branch of `#replayGet`), `src/snapshot-store.ts` (`assembleCall`/`record()`/`get()`/`getAt()` passthrough), `src/interfaces.ts` (`SnapshotCall.async?`).
- Snapshot format: additive optional field on `_t:'c'` entries; no call-key changes; legacy v1/v2 entries stay readable.
- Consumer apps with existing snapshots keep sync replay for old entries until re-recorded; no code changes required for `await`-style consumers.
- Package AGENTS.md limitation #2 and README updated.
