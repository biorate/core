# Design

## Context

Wrapped calls return live promises in record mode but plain deserialized values in replay mode. Verified on unimock 1.17.1 with a minimal `Axios`-shaped hierarchy: record returns `isPromise = true`, replay returns `[object Object]` and `fetch(...).then(...)` throws `TypeError`. Affected replay paths: `replayCall` (method-wrapper.ts), `replayStaticCall` (statics.ts), and the method-call branch of `MockHandler#replayGet` (mock-handler.ts). The fact "the original was async" is currently not recorded anywhere.

## Goals / Non-Goals

**Goals:**

- Replay honors the async contract of record for calls that were async at record time.
- Zero impact on entries recorded before the change; no call-key or tag changes.

**Non-Goals:**

- Async fidelity for `MockHandler` property-getter replay (property access returning a promise is not a supported record shape today).
- Wrapping synchronous methods' replay in promises (would change the observable contract of sync methods).
- Changing FIFO/last-wins consumption semantics.

## Decisions

1. **Record-time flag on the snapshot entry** — add optional `async?: boolean` to `SnapshotCall`, set when the wrapper took the promise branch (`isPromiseLike(result)` in `method-wrapper.wrap()`; passed through `recordResult` → `recordStaticResult` for statics). Replay reads the flag and returns `Promise.resolve(result)` / `Promise.reject(error)`.
   - Alternative considered: always return promises from replay — rejected: changes the contract of sync methods and breaks consumers relying on sync returns.
   - Alternative considered: infer asynchronicity at replay time — impossible without calling the original, which replay must not do.
2. **Plumbing mirrors `refs`** — `SnapshotStore.assembleCall()` gains an optional `async` parameter; `record()` persists `call.async ?? undefined`... explicit `false` is never written (absent = sync), `get()`/`getAt()` pass the field through as-is. `interfaces.ts` extends `SnapshotCall`.
3. **Callback replay composition** — where replay already combines `Promise.all(callbackPromises)`, the async flag resolves the final value through the same chain; when both callback promises exist and the flag is absent, current behavior is kept.
4. **Error path** — for async-flagged entries with a recorded error, replay returns `Promise.reject(deserialize(entry.error))` instead of a synchronous throw; sync entries keep the synchronous throw. This matches record semantics where an async original's failure is a rejection.

## Risks / Trade-offs

- [Consumers must re-record snapshots to benefit] → Additive format; old entries keep working synchronously; document in README migration note and AGENTS.md.
- [Double-await patterns (`await await`) in consumers] → Harmless; `await` on a resolved value is a no-op passthrough.
- [JSONL size] → One extra boolean only on async entries; negligible.
- [Vitest suite relies on sync static replay in places] → Existing tests use `await` (unaffected); run the full suite to catch exceptions.

## Migration Plan

- Minor version bump. Consumers: no code changes required; re-record snapshots to gain async fidelity. Update AGENTS.md limitation #2 (MockHandler call replay now async-faithful; property-getter replay remains sync) and README.

## Open Questions

(none)
