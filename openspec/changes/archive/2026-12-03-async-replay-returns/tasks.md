# Tasks

## 1. Format and plumbing

- [x] 1.1 `src/interfaces.ts`: add optional `async?: boolean` to `SnapshotCall`.
- [x] 1.2 `src/snapshot-store.ts`: extend `assembleCall()` with an optional `async` passthrough (omit when absent, like `refs`); thread it through `record()`, `get()`, `getAt()`.

## 2. Record side

- [x] 2.1 `src/method-wrapper.ts`: in `wrap()`'s promise branch (`isPromiseLike(result)`), pass `async: true` into the recorded call; synchronous branch records without the flag.
- [x] 2.2 `src/statics.ts`: thread the async fact through `recordResult` → `recordStaticResult` so wrapped statics recorded from the promise branch persist `async: true`.

## 3. Replay side

- [x] 3.1 `src/method-wrapper.ts` `replayCall`: when `entry.async`, return `Promise.resolve(result)` (or `Promise.all(callbackPromises).then(() => result)`); recorded error → `Promise.reject(deserialize(entry.error))`. Non-flagged entries keep current behavior.
- [x] 3.2 `src/statics.ts` `replayStaticCall`: same flag handling as 3.1.
- [x] 3.3 `src/mock-handler.ts` `#replayGet` method-call branch: same flag handling (property-getter branch intentionally unchanged).

## 4. Tests

- [x] 4.1 Unit: static record → replay returns a promise resolving to the recorded result; `.then` chaining works in replay (regression for the `fetch(...).then` TypeError).
- [x] 4.2 Unit: prototype method record → replay async fidelity; sync method stays synchronous.
- [x] 4.3 Unit: MockHandler call branch async fidelity.
- [x] 4.4 Unit: recorded async error replays as rejected promise; legacy entry without the flag replays synchronously.

## 5. Verification & docs

- [x] 5.1 `pnpm --filter @biorate/unimock run build` — clean type check.
- [x] 5.2 `pnpm --filter @biorate/unimock run test:unit` — full suite green.
- [x] 5.3 Update `packages/@biorate/unimock/AGENTS.md` (limitation #2: call replay is async-faithful; property-getter replay stays sync) and README (additive `async` field, re-record note).
