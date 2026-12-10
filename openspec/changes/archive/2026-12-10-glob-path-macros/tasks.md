# Tasks

## 1. Macro resolution in glob expansion

- [x] 1.1 In `packages/@biorate/hygen/src/render.ts` (`expandGlobBatch`), pipe the rendered relative path through `resolvePathMacros(renderedRel, args, config, match)` after `renderTemplate`, naming the matched file in error attribution; update the function's TSDoc to state macros resolve in glob-expanded paths. Verify: `pnpm --filter @biorate/hygen run build` passes.
- [x] 1.2 Rename the Windows-illegal fixture: `git mv 'packages/@biorate/hygen/tests/fixtures/glob/_templates/gl/shape/parts/README-<%= name %>.t' '.../README-$name$.t'` (body unchanged). Verify: `git ls-files | grep '[<>]'` returns nothing.

## 2. Tests

- [x] 2.1 Update `packages/@biorate/hygen/tests/glob.spec.ts` if needed so the existing `shapes destination paths…` test asserts `docs/manual/README-manual` via the renamed `$name$` fixture (expected: no assertion change, only fixture-dependent comments). Verify: `pnpm --filter @biorate/hygen run test`.
- [x] 2.2 Add a glob fixture `parts/$name$/note.t` and a spec case asserting a folder-segment macro resolves (`docs/manual/manual/note`). Verify: new test passes in `glob.spec.ts`.
- [x] 2.3 Add a spec case asserting a glob batch with an unresolvable `$unknown$` macro in a matched file name fails with `PathMacroResolutionError` in the log. Verify: new test passes.
- [x] 2.4 Add a spec case asserting EJS in `to:` and `$name$` in a matched file name combine into one correctly substituted destination path (Windows-safe: no `<%` in tracked file names). Verify: new test passes.

## 3. Documentation

- [x] 3.1 Update the `@biorate/hygen` README and the `docs/` user guide: `$IDENTIFIER$` macros documented for both mirroring and glob batches, with the Windows-portability note. Verify: text present in both files.

## 4. Integration verification

- [x] 4.1 Full package verification: `pnpm --filter @biorate/hygen run build && pnpm --filter @biorate/hygen run test` green; `npx tsc --noEmit -p packages/@biorate/hygen` (or the package's type-check script) clean.
- [x] 4.2 Confirm the change scope: `git status` shows only `render.ts`, glob fixtures/tests, docs, and the already-pending dependency-version edits; `openspec validate glob-path-macros` passes.

## Workflow follow-up

- Commit and push after user confirmation (per repo rules, no commits without an explicit request).
- Run `/opsx-archive` when the change is finalized.
