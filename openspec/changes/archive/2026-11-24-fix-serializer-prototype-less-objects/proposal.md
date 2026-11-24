# Proposal

## Why

`serialize()` in `@biorate/unimock` reads `value.constructor.name` unconditionally when checking the class-registry gate. For prototype-less objects (`Object.create(null)` — e.g. pg pool `EventEmitter._events` carried inside Sequelize `enriched options`), `value.constructor` is `undefined` and serialization throws `TypeError: Cannot read properties of undefined (reading 'name')` during record. Consumers currently work around this with a test-side monkey-patch of the exported `serialize`.

## What Changes

- Guard the class-registry check in `serialize` so objects with a missing/non-function `constructor` no longer throw; they fall through to the legacy plain-object branch and serialize by their own enumerable fields.
- Add unit tests covering prototype-less object round-trip and regression of the original TypeError scenario.
- No format change: recorded snapshot entries for such objects use the existing `object` tag; call keys (computed by `normalizeValueForHash`) are unaffected.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `unimock-serialization`: add a requirement that prototype-less (and otherwise constructor-less) objects serialize via the plain-object branch without throwing; legacy snapshot compatibility and call-key format stay unchanged.

## Impact

- `packages/@biorate/unimock/src/serializer.ts` (class-registry gate at the `getClass(value.constructor.name)` check).
- `packages/@biorate/unimock/tests/unit/` — new regression tests.
- Package AGENTS.md serialization section updated.
- Consumers (payment test setup) can drop the `serialize` monkey-patch after upgrading.
