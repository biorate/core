# Design

## Context

`serialize()` (`packages/@biorate/unimock/src/serializer.ts`) checks the class-registry gate with `getClass(value.constructor.name) && value.constructor.name !== 'Object'`. For objects with a `null` prototype, `value.constructor` is `undefined`, so reading `.name` throws. The crash surfaces during record when Sequelize passes `enriched options` containing pg pool `EventEmitter._events` (prototype-less) into wrapped static methods. Consumers currently monkey-patch the exported `serialize` in test setup (catch TypeError → return `{t:'undefined'}`).

## Goals / Non-Goals

**Goals:**

- Prototype-less objects serialize via the existing plain-object branch without throwing.
- Zero change to snapshot format, tags, or call-key computation.

**Non-Goals:**

- Reconstructing prototype-less objects with a `null` prototype on deserialization (they come back as plain objects — acceptable, since they are recorded only for callback args, which are not invoked from stored args in replay).
- Changing `normalizeValueForHash` / call-key semantics.

## Decisions

1. **Guard in the class-registry condition only** — replace `getClass(value.constructor.name)` with a safe read: treat `value.constructor` that is not a function (including `undefined`) as "not a registered class", falling through to the plain-object branch.
   - Alternative considered: `value.constructor?.name` — rejected: optional chaining on a non-function `constructor` (e.g. a plain own property named `constructor`) would still call `getClass` on a non-string; the explicit `typeof === 'function'` check is stricter and covers the exotic case.
2. **No dedicated serialized tag** for prototype-less objects — plain-object entry suffices; adding a new tag would break the "no format change" contract for no consumer benefit.
3. **Fix in the package, not the workaround** — the consumer-side monkey-patch is removed in the consuming repo after upgrading; not part of this change.

## Risks / Trade-offs

- [Deserialized prototype-less objects lose their null prototype] → Acceptable: recorded `args` are not used for call keys and callback replay deserializes plain data; document in the unit test.
- [Proxy objects throwing on property access] → Out of scope; the guard does not add new property reads beyond `constructor` (same single read as before).

## Migration Plan

- Patch release of `@biorate/unimock` (no API/format change). Consumers drop the test-setup shortcut referencing `getClass(value.constructor.name)` after upgrading.

## Open Questions

(none)
