# Design

## Context

`packages/@biorate/mongodb` is a thin connector over mongoose + typegoose (`createConnection` + `events.once(conn, 'open')` + `getModelForClass`) that re-exports `mongodb`, `@typegoose/typegoose` and `@typegoose/typegoose/lib/types` as its public surface. Consumers inside the monorepo (`@biorate/migrations`, `@biorate/unimock`, `.tools/import-test`) use only the connector interfaces (`IMongoDBConfig`, `IMongoDBConnection`, `IMongoDBConnector`) and the `model` decorator — no direct driver/typegoose imports. See proposal.md for why the upgrade is required.

Verified facts (npm registry, 2026-12-14):

- `mongoose@9.12.3` → dependency `mongodb: ~7.8` (resolves `7.8.0`, the QG fixed version), `engines.node >= 20.19.0`.
- `@typegoose/typegoose@13.6.0` (latest 13.x) → peerDependencies `{ mongoose: ~9.12.3 }` — exact match with `9.12.3`.
- `mongoose@8.24.13` → `mongodb: ~6.20.0` — does NOT close CVE-2026-126837 (affected range `>= 3.3.3, < 7.8.0`), so it is not an option.
- Repo `engines`: `node >= 20.20.0` (local v24), `pnpm >= 10`; root `typescript` pinned `5.5.4`.

## Goals / Non-Goals

**Goals:**

- Close the security QG finding: installed `mongodb` driver version `>= 7.8.0`.
- Keep the connector's public API source-compatible where the majors allow; adapt the minimum.
- Full verification: build (cjs/esm/types), tests of all affected packages, linters, prettier, import smoke tests.
- Nothing silently dropped: every dependency relation touched by the upgrade is re-checked (peers, engines, lockfile, consumers).

**Non-Goals:**

- Driver `7.9.x` (typegoose 13.6.0 peer pins `mongoose ~9.12.3`; revisit when typegoose widens the peer range).
- `mongodb+srv://` audit of downstream applications (out of this repo).
- Root `typescript` upgrade as a goal in itself (only as fallback, see Risks).
- Refactoring the connector; behavior must stay as-is.

## Decisions

**D1 — Target versions: `mongoose@9.12.3` + `@typegoose/typegoose@13.6.0` + `mongodb@7.8.0`, exact pins.**
Rationale: the only combo where all three peer/dependency ranges align exactly (typegoose peer `~9.12.3`, mongoose dep `~7.8`) and the QG fixed version is reached.
Alternatives: (a) `mongoose@9.13.4` + `mongodb@7.9.1` — newer driver but peer mismatch against typegoose 13.6.0 (`~9.12.3`), rejected to keep the dependency graph clean; (b) `mongoose@8.24.13` — rejected, driver `~6.20` stays vulnerable; (c) pnpm override forcing driver 7 under mongoose 7 — rejected, unsupported combination, guaranteed breakage.

**D2 — Keep the direct `mongodb` dependency in `@biorate/mongodb`.**
The package does `export * from 'mongodb'`, so the driver must remain a declared dependency (pnpm strictness), pinned `7.8.0` to match mongoose's `~7.8` and the QG fix exactly.

**D3 — No manual version bumps.**
Package versions are managed by `npx lerna version` at release time (repo convention); only dependency ranges in `package.json` change.

**D4 — Legacy options cleanup is in scope.**
`useNewUrlParser` / `useUnifiedTopology` in `src/index.ts` doc-comment example, `packages/@biorate/mongodb/tests/__mocks__/index.ts` and `packages/@biorate/migrations/tests/__mocks__/index.ts` are long-standing no-ops; remove while touching the files (smallest change that leaves the docs truthful).

**D5 — Verification requires a local `mongod` on `localhost:27017`.**
Tests of `@biorate/mongodb`, `@biorate/migrations`, `@biorate/unimock` connect to `mongodb://localhost:27017/` and drop the database. CI does not run them (no mongo service in workflows), so a local mongod run is the only real verification. `mongod` is installed locally; start it for the test phase, stop after.

## Risks / Trade-offs

- [TS 5.5.4 vs typegoose 13 (developed against TS ~5.9)] → run `build:types` early as a probe; if type errors come from upstream `.d.ts`, decide with the author whether to bump root `typescript` (separate, visible change) or stop.
- [`export * from 'mongodb'` surface changes (driver 7 removed callback types)] → compile all consumers (`migrations`, `unimock`, import-test) + full `pnpm run build`; fix import adjustments in this change if the monorepo itself is affected; the npm-facing breaking change is recorded in the proposal and handled by lerna versioning.
- [typegoose 11→13 breaking changes in decorators/types] → connector uses only `getModelForClass`; `@model`/`ReturnModelType`/`@Prop` usage in tests and README examples must compile and pass snapshot tests; run the full test suite, not just unit checks.
- [Snapshot tests may capture engine-version-dependent output] → if snapshots differ solely due to driver internals, regenerate deliberately and review the diff before committing.
- [mongoose 9 engine floor `>= 20.19.0`] → repo engines `>= 20.20.0` — no action, only documented.

## Migration Plan

1. Bump the three pins in `packages/@biorate/mongodb/package.json`; `pnpm i` (lockfile refresh).
2. Compile probe: build `@biorate/mongodb` (cjs → esm → types). Resolve type fallout (own code first; root TS bump only by explicit decision).
3. Start local `mongod`; run tests of `@biorate/mongodb`, then `@biorate/migrations`, `@biorate/unimock` (transitive consumers).
4. Full quality gate: `pnpm run build`, `pnpm run lint`, `pnpm run format` (check), `import-test:cjs` / `import-test:esm`.
5. Re-scan dependencies: `pnpm why mongodb mongoose @typegoose/typegoose` — confirm single resolved version set, no stale `5.x`/`7.0.4` remnants in the lockfile.
6. Rollback: single revert of the package.json + lockfile change; no data migrations, no runtime state.

## Open Questions

None blocking. TypeScript 5.5.4 compatibility with typegoose 13 is an execute-time probe with a predefined decision path (see Risks).
