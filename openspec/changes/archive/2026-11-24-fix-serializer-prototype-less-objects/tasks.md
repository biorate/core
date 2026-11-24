# Tasks

## 1. Serializer fix

- [x] 1.1 In `packages/@biorate/unimock/src/serializer.ts`, replace the class-registry gate `getClass(value.constructor.name) && value.constructor.name !== 'Object'` with a guard that treats a missing or non-function `constructor` as "not a registered class" (fall through to the plain-object branch).

## 2. Tests

- [x] 2.1 Add unit test: serialize → deserialize round-trip of `Object.create(null)` with own enumerable fields yields an `object` entry and equal field values.
- [x] 2.2 Add unit test: recording a mocked call with a nested prototype-less object (emitter `_events`-shaped) completes without `TypeError` and the entry is stored.
- [x] 2.3 Add unit test: an object with an own non-function `constructor` property does not throw and serializes as a plain object.

## 3. Verification & docs

- [x] 3.1 `pnpm --filter @biorate/unimock run build` — clean type check.
- [x] 3.2 `pnpm --filter @biorate/unimock run test:unit` — full unit suite green; run the new tests explicitly.
- [x] 3.3 Update `packages/@biorate/unimock/AGENTS.md` serialization section (prototype-less objects → plain-object branch).
