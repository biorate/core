# unimock-replay Specification

## Purpose

Defines the replay-mode behavior contract of `@biorate/unimock`: how wrapped calls are served from snapshots, and how faithfully replay mirrors the observable contract of record mode.

## Requirements

### Requirement: Async fidelity of replayed calls

When a wrapped method or static returned a promise at record time, its replay in replay mode SHALL also return a promise that resolves to the recorded result (and rejects with the recorded error). A caller written as `method(args).then(...)` or `await method(args)` SHALL observe the same contract in both modes. This applies to prototype methods, wrapped statics, and method calls through `MockHandler`.

#### Scenario: Static call returns a promise in both modes

- **WHEN** a wrapped static that resolves to an object in record mode is called in replay mode
- **THEN** the returned value is a promise resolving to the recorded result, and `.then` chaining on the call works identically to record mode

#### Scenario: Recorded error surfaces as rejection in replay

- **WHEN** a recorded call failed in record mode and is replayed in replay mode for an entry recorded as async
- **THEN** the replayed call returns a rejected promise carrying the recorded error, matching the record-time rejection semantics

#### Scenario: Callback replay combines with async result

- **WHEN** an async-flagged entry has recorded callback invocations and is replayed
- **THEN** the returned promise resolves only after the recorded callback invocations have been replayed

### Requirement: Legacy entries keep synchronous replay

Snapshot entries recorded before this change (without the async flag) SHALL continue to replay with unchanged synchronous behavior. The snapshot format change SHALL be additive: no existing tags, call keys, or entry shapes change, and old snapshot files remain readable.

#### Scenario: Existing snapshot replays unchanged

- **WHEN** a snapshot recorded by a previous package version is replayed after this change
- **THEN** calls return deserialized data synchronously exactly as before, and no errors are introduced by the missing async flag
