# Design

## Context

The fork has two independent path-substitution mechanisms. Mirrored targets (`ops/add.ts` → `targetPath`) strip the template suffix and then run `resolvePathMacros` (`src/path-macros.ts`), a segment-wise `$IDENTIFIER$` substitution designed to be Windows-safe. Glob batches (`src/render.ts`, `expandGlobBatch`) render the matched file's relative path with `renderTemplate` only — EJS tags are the sole substitution there. The Windows-breaking fixture `README-<%= name %>.t` exists because the glob spec asserts file-name substitution. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- Make `$IDENTIFIER$` macros work in glob-expanded destination paths, reusing the existing resolution code and error type.
- Remove all Windows-illegal characters from tracked fixture names.
- Keep both mechanisms backwards compatible (EJS in glob paths continues to work; macro-free paths are untouched).

**Non-Goals:**

- No change to the macro dictionary, locals precedence, or mirror-mode behavior.
- No new CLI flags or frontmatter attributes.
- No general audit of other packages' fixture names (only the glob fixture uses illegal characters).

## Decisions

1. **Single integration point in `render.ts`.** In `expandGlobBatch`, after `const renderedRel = renderTemplate(rel, args, config, file);`, pipe the result through `resolvePathMacros(renderedRel, args, config, file)`. Rationale: the ordering "EJS first, then macros" is already documented for mirrored paths (suffix stripped, then macros); reusing the same function keeps one contract and one error (`PathMacroResolutionError`). Alternative considered: teaching `renderTemplate` about macros — rejected, it would entangle the EJS engine with path logic.

2. **Error attribution to the spec template.** `resolvePathMacros` reports the template file; for glob batches the matched file (not the batch spec) carries the macro, so the error names the matched file (`file` argument = `match`). The batch spec is named in the action context already logged by the runner.

3. **Fixture rename to `README-$name$.t`.** `git mv` preserves history; `$` is a legal filename character on all three platforms. The fixture body keeps `readme for <%= name %>` so content rendering stays covered. The existing assertion `docs/manual/README-manual` (glob.spec.ts:65) remains valid because `$name$` resolves to `manual` — the test file itself needs no change for this case.

4. **New coverage without new fixtures where possible.** Folder-segment macros use one new fixture (`parts/$name$/note.t` → `docs/manual/manual/note`); the unresolvable-macro case reuses the `conflict` fixture style (a spec expecting `PathMacroResolutionError` in the error message, mirroring the existing `GlobMirrorConflictError` test).

## Risks / Trade-offs

- [A `$` in a legitimate EJS-rendered path] → macros run after EJS; a literal `$word$` surviving EJS would now be treated as a macro. Mitigation: same semantics as mirroring (documented, pre-existing behavior); if a literal is needed it can be produced via EJS (`$<%= 'word' %>$`).
- [Glob matching itself runs on `$name$` fixture names] → fast-glob patterns in test specs use `parts/**/*` and never reference `$`, so no escaping issue.
- [Windows checkout still broken until this lands] → the fix is in this repo's next release; until then Windows users use the documented sparse-checkout workaround.

## Migration Plan

No data or API migration. Ship as a patch/minor of `@biorate/hygen`; rollback is a plain revert.

## Open Questions

(none)
