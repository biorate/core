# unimock-serialization Specification

## Purpose

Defines the snapshot value serialization contract of `@biorate/unimock` for errors, registered class instances, and typed arrays: thrown errors round-trip with their class and own fields intact, instances of registered classes round-trip with `instanceof` support, `ArrayBuffer` views round-trip their bytes, and snapshots written by older package versions remain readable.

## Requirements

### Requirement: Error round-trip preserves own fields

When a value that is an `Error` is serialized, the snapshot entry SHALL include the error's own enumerable fields other than `name`, `message`, and `stack` (captured recursively with the standard value serializer), and deserialization SHALL restore those fields onto the reconstructed error. When `UNIMOCK_STRIP_REQUEST=1` is set, the serializer SHALL skip own fields named `request` exactly as it does for plain-object serialization.

#### Scenario: AxiosError with response survives record→replay

- **WHEN** a mockable method throws an error whose own fields include `response` (`{status: 401, data: {...}}`), `config`, and `code`, and the call is recorded and replayed
- **THEN** the replayed thrown error has `response.status === 401`, `response.data` content intact, and `code` restored

#### Scenario: Strip flag removes request field

- **WHEN** `UNIMOCK_STRIP_REQUEST=1` is set and an error with an own `request` field is serialized
- **THEN** the recorded snapshot entry contains no `request` field, and serialization does not fail on a cyclic `request` value

### Requirement: Class restoration via registry

The package SHALL expose public `registerClass(name, ctor)` and `unregisterClass(name)` functions backed by a shared registry pre-populated with the built-in error classes. On deserialization a recorded class name (`error` or `instance` entries) SHALL select the registered constructor; an unregistered or missing name SHALL fall back to the legacy behavior (generic `Error` for errors, plain object for instances).

#### Scenario: Registered class restores instanceof

- **WHEN** an error class is registered under the recorded error's `name` and the error is recorded and replayed
- **THEN** the replayed error is an `instanceof` the registered class

#### Scenario: Unregistered name falls back to generic Error

- **WHEN** an error whose `name` has no registered constructor is replayed from a snapshot
- **THEN** the replayed value is an `Error` instance with the recorded `name`, `message`, and `stack`

### Requirement: Registered class instance round-trip

An instance of a class registered at serialization time (and not handled by a dedicated branch such as errors, `Date`, `RegExp`, or typed arrays) SHALL serialize as an `instance` entry with the class name and its own enumerable fields. Deserialization SHALL restore the registered class on the prototype chain and assign the recorded fields without invoking the constructor. Unregistered classes SHALL keep the legacy plain-object behavior.

#### Scenario: Domain class instance in a result survives record→replay

- **WHEN** a class is registered via `registerClass('Money', Money)`, a recorded call returns `new Money(100, 'RUB')`, and the entry is replayed
- **THEN** the replayed value is an `instanceof Money` with the recorded field values

#### Scenario: Unregistered class keeps plain-object behavior

- **WHEN** a recorded call returns an instance of a class that is not registered
- **THEN** the replayed value is a plain object with the instance's own enumerable fields (legacy behavior), and no `instance` entry is written

#### Scenario: Constructor is not invoked on restore

- **WHEN** a registered class has a constructor that throws without arguments
- **THEN** deserialization still restores the instance state without calling the constructor

### Requirement: Typed array round-trip

The serializer SHALL serialize any non-Buffer `ArrayBuffer` view as a dedicated typed-array entry carrying its bytes (base64), and deserialization SHALL restore it as a `Uint8Array` with identical byte content. `Buffer` values SHALL continue to round-trip as `Buffer`, not as typed arrays.

#### Scenario: Uint8Array survives record→replay

- **WHEN** a recorded call returns a `Uint8Array` (e.g. PDF bytes) and the entry is replayed
- **THEN** the replayed value is a `Uint8Array` whose bytes are identical to the recorded ones

#### Scenario: Buffer round-trip unchanged

- **WHEN** a recorded call returns a `Buffer` and the entry is replayed
- **THEN** the replayed value is a `Buffer` with identical bytes

### Requirement: Legacy snapshot compatibility

Snapshot entries written by previous package versions (error payload without own-fields, no typed-array form) SHALL deserialize with unchanged behavior, and the format of call keys SHALL NOT change.

#### Scenario: Old error payload without own fields

- **WHEN** a snapshot entry recorded by a previous version contains an error payload with only `name`, `message`, and `stack`
- **THEN** deserialization produces a generic `Error` with that `name`, `message`, and `stack`, identical to previous behavior

### Requirement: Prototype-less object serialization

When the serializer encounters a plain-data object whose `constructor` is `undefined` or not a function (e.g. an object created with a `null` prototype), it SHALL NOT throw. Such objects SHALL be serialized via the standard plain-object entry (own enumerable fields), so record mode completes and replay deserializes the same fields.

#### Scenario: Object without prototype round-trips

- **WHEN** an object created with `Object.create(null)` containing own enumerable fields is passed through serialize and deserialize
- **THEN** serialization succeeds without throwing, and deserialization returns an object with the same fields and values

#### Scenario: Prototype-less nested argument does not break recording

- **WHEN** a mocked call is recorded with an argument containing a nested prototype-less object (e.g. emitter `_events`-shaped data inside options)
- **THEN** the record path completes, the call entry is stored, and no `TypeError` mentioning `reading 'name'` is raised

### Requirement: Unchanged call keys and snapshot compatibility under the prototype-less fix

The prototype-less fix SHALL NOT change the serialization format tags, the shape of existing snapshot entries, or call-key computation. Snapshots recorded by previous package versions SHALL continue to replay with unchanged behavior.

#### Scenario: Existing snapshots remain valid

- **WHEN** a snapshot file recorded by a previous package version is loaded and replayed after this change
- **THEN** entries deserialize as before and call keys are computed identically
