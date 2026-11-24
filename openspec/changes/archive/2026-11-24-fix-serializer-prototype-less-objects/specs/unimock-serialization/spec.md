# Spec Delta

## ADDED Requirements

### Requirement: Prototype-less object serialization

When the serializer encounters a plain-data object whose `constructor` is `undefined` or not a function (e.g. an object created with a `null` prototype), it SHALL NOT throw. Such objects SHALL be serialized via the standard plain-object entry (own enumerable fields), so record mode completes and replay deserializes the same fields.

#### Scenario: Object without prototype round-trips

- **WHEN** an object created with `Object.create(null)` containing own enumerable fields is passed through serialize and deserialize
- **THEN** serialization succeeds without throwing, and deserialization returns an object with the same fields and values

#### Scenario: Prototype-less nested argument does not break recording

- **WHEN** a mocked call is recorded with an argument containing a nested prototype-less object (e.g. emitter `_events`-shaped data inside options)
- **THEN** the record path completes, the call entry is stored, and no `TypeError` mentioning `reading 'name'` is raised

### Requirement: Unchanged call keys and snapshot compatibility

The fix SHALL NOT change the serialization format tags, the shape of existing snapshot entries, or call-key computation. Snapshots recorded by previous package versions SHALL continue to replay with unchanged behavior.

#### Scenario: Existing snapshots remain valid

- **WHEN** a snapshot file recorded by a previous package version is loaded and replayed after this change
- **THEN** entries deserialize as before and call keys are computed identically
