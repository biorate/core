# Proposal

## Why

Security quality gate blocks the release: `mongodb@5.9.2` (pinned in `packages/@biorate/mongodb`) is affected by CVE-2026-126837 / GHSA-qmhq-mh7j-xr7c (Critical 9.1 — SRV record validation allows redirecting database traffic to an attacker-controlled host, TLS does not mitigate). The fix is only in driver `>= 7.8.0`. The driver is a hard dependency of mongoose itself, so a driver-only bump is impossible: `mongoose@7.8.13` pins `mongodb@5.9.2` and `mongoose@8.24.x` uses driver `~6.20.0` (still in the affected range `< 7.8.0`). The only path that closes the finding is upgrading to the mongoose 9 line, which pulls driver `~7.8`+.

Additionally, `mongoose@7.8.12` is affected by CVE-2026-125119 / GHSA-gg4r-jv3p-qx3c (High 7.5 — connection-level `sanitizeFilter` silently not applied); fixed in `7.8.13`, and the mongoose 9 line includes that fix. Driver 5.x is EOL and also carries further advisories (CVE-2026-119179, High; CVE-2026-129929 / CVE-2026-129930, Moderate).

## What Changes

- Upgrade the MongoDB stack in `packages/@biorate/mongodb/package.json` (exact pins, per repo style):
  - `mongoose`: `7.8.12` → `9.12.3` (**BREAKING** — two majors; callbacks already unused, but API/typing changes apply)
  - `@typegoose/typegoose`: `11.8.1` → `13.6.0` (**BREAKING** — two majors; peer requirement `mongoose ~9.12.3` is satisfied exactly by `9.12.3`)
  - `mongodb`: `5.9.2` → `7.8.0` (**BREAKING** — two majors; satisfies the QG fixed version `7.8.0` and matches mongoose 9.12.3's `~7.8` range)
- Adapt `@biorate/mongodb` source/tests if the new majors require it (public surface: `createConnection`, `events.once(conn, 'open')`, `getModelForClass`, re-exports `mongodb` and `@typegoose/typegoose/lib/types`).
- Remove obsolete no-op connect options (`useNewUrlParser`, `useUnifiedTopology`) from `src/index.ts` docs example and test mocks in `@biorate/mongodb` and `@biorate/migrations`.
- No changes to consumers' code: `@biorate/migrations`, `@biorate/unimock`, `.tools/import-test` consume `@biorate/mongodb` via workspace links; they only need install + retest. Package versions are managed by `lerna version` — no manual version edits.
- Full verification pass: build, tests (with live mongod), linters, prettier, import smoke tests.

Out of scope: migration to driver `7.9.x` (blocked by typegoose 13.6.0 peer `~9.12.3`), `mongodb+srv://` usage audit in downstream consumer applications, root `typescript` bump beyond what compile verification demands.

## Capabilities

### New Capabilities

None. This is a dependency upgrade; the connector's externally observable behavior (connect, model access, CRUD via mongoose/typegoose) is unchanged and is already covered by existing tests. Change declares `skip_specs: true`.

### Modified Capabilities

None.

## Impact

- **Code**: `packages/@biorate/mongodb` (package.json, `src/index.ts` docs comment, tests); possibly `packages/@biorate/migrations` and `@biorate/mongodb` test mocks (legacy options cleanup).
- **Public API / types**: `export * from 'mongodb'` re-export changes with driver 5→7 (callback-style types removed upstream); `export * from '@typegoose/typegoose(/lib/types)'` changes with typegoose 11→13. Downstream TS consumers of these re-exports may need adjustments — flagged **BREAKING** for the next release of `@biorate/mongodb` (version bump handled by `lerna version`).
- **Dependencies**: lockfile update via `pnpm i`; node engine requirement of the new stack (`>= 20.19.0`) is satisfied by repo `engines.node >= 20.20.0`.
- **Risk noted, accepted**: repo pins `typescript@5.5.4`, typegoose 13 develops against `~5.9.3` (devDependency, not peer). Types are expected to compile; if they do not, the root TS bump becomes a follow-up decision — surfaced before implementation proceeds, not silently.
- **Tooling**: `@biorate/mongodb` tests require a live `mongod` on `localhost:27017` (installed locally, not run in CI); must be started before the test phase.
