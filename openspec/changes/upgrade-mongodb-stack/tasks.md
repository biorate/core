# Tasks

## 1. Dependency upgrade

- [x] 1.1 In `packages/@biorate/mongodb/package.json` set exact pins: `mongoose: 9.12.3`, `@typegoose/typegoose: 13.6.0`, `mongodb: 7.8.0`; run `pnpm i` in the repo root and verify the lockfile resolves exactly one version of each (`pnpm why mongodb mongoose @typegoose/typegoose` shows no `5.x`/`7.0.4` remnants)
- [x] 1.2 Verify peer/engine alignment after install: `@typegoose/typegoose` peer `mongoose ~9.12.3` satisfied, no `ERR_PNPM_PEER_DEPIssues` blocking errors in `pnpm i` output; `engines.node >= 20.20.0` compatible with new floor `>= 20.19.0`

## 2. Source and test adaptation

- [x] 2.1 Remove obsolete no-op options `useNewUrlParser` / `useUnifiedTopology` from `packages/@biorate/mongodb/src/index.ts` doc-comment example, `packages/@biorate/mongodb/tests/__mocks__/index.ts`, `packages/@biorate/migrations/tests/__mocks__/index.ts`; verify with `grep -rn 'useNewUrlParser\|useUnifiedTopology' packages/` returning no matches
- [x] 2.2 Compile probe: `pnpm --filter @biorate/mongodb run build` (cjs → esm → types); if type errors originate from upstream `.d.ts` (TS 5.5.4 vs typegoose 13), stop and surface to the author before any root `typescript` bump — do not decide unilaterally
- [x] 2.3 Fix compile/test fallout in `@biorate/mongodb` and consumers (`@biorate/migrations`, `@biorate/unimock`, `.tools/import-test`) caused by driver 5→7 / typegoose 11→13 type surface changes; verify each touched package's own `build` passes

## 3. Verification (full quality gate)

- [x] 3.1 Start local `mongod` on `localhost:27017` and confirm connectivity (`mongosh --eval 'db.runCommand({ping: 1})'`); stop it after group 3
- [x] 3.2 Run tests: `pnpm --filter @biorate/mongodb run test`, then `pnpm --filter @biorate/migrations run test`, `pnpm --filter @biorate/unimock run test`; all green; if jest snapshots differ solely from driver internals, review the diff and regenerate deliberately
- [x] 3.3 Full build from root: `pnpm run build` — all packages compile, including `dist/types` pass of consumers
- [x] 3.4 Linters and formatter from root: `pnpm run lint` and `pnpm run format` (check mode) — zero errors; do not reformat untouched files
- [x] 3.5 Import smoke tests: `pnpm run import-test:cjs` and `pnpm run import-test:esm` — both pass with the new stack
- [x] 3.6 Dependency re-check: `pnpm why mongodb mongoose @typegoose/typegoose` — final confirmation of single-version graph; report installed versions in the summary

## 4. Completion

- [x] 4.1 Summarize: changed files, final resolved versions, test/lint/format/build results; flag the **BREAKING** re-export surface change for the next `lerna version` release notes; no commits — author commits manually

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied (`/opsx-archive`).
- Verify the archived result.
