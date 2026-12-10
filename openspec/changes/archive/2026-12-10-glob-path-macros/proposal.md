# Proposal

## Why

Glob-batch templates currently support variable substitution in output file names only through EJS tags (`<%= expr %>`), which forces fixture and template files to carry `<` and `>` in their names. Such names are illegal on Windows, so any clone/checkout of the repository fails on Windows (the tracked fixture `README-<%= name %>.t` cannot be materialized). The fork already has a Windows-safe path-macro mechanism (`$IDENTIFIER$`, designed for mirrored targets) that would remove the need for EJS tags in path segments entirely — but it does not apply to glob-expanded paths.

## What Changes

- Extend the glob-batch expansion so that the rendered relative output path (after `base:` stripping and `stripExtensions:` removal) also resolves `$IDENTIFIER$` path macros from the run locals, with the same semantics as mirrored targets (segment-wise substitution, `PathMacroResolutionError` on an unresolvable identifier).
- Rename the Windows-breaking test fixture `packages/@biorate/hygen/tests/fixtures/glob/_templates/gl/shape/parts/README-<%= name %>.t` to `README-$name$.t` and update the glob spec to keep asserting the same output (`docs/manual/README-manual`).
- Add glob test coverage for: path macros in a folder segment, macros combined with EJS in the same path, and the unresolvable-macro error case.
- Update the package documentation (README / `docs/` user guide) so `$IDENTIFIER$` macros are documented for both mirroring and glob batches.
- No breaking changes: EJS rendering of glob paths remains supported; paths without `$` behave exactly as before.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `hygen-generator`: the "Glob-based batch file actions" requirement is extended — the rendered relative path of each matched file SHALL additionally resolve `$IDENTIFIER$` macros with the same semantics as mirroring; the "Template mirroring" requirement stays as-is and becomes the shared macro contract referenced by glob expansion. Documentation requirements extend macro documentation to cover glob batches.

## Impact

- `packages/@biorate/hygen/src/render.ts` (glob expansion, one call to the existing `resolvePathMacros` from `src/path-macros.ts`); docstrings in `render.ts` / `path-macros.ts`.
- `packages/@biorate/hygen/tests/glob.spec.ts` and glob fixtures (rename of one fixture file, new test cases).
- Package README and `docs/` user guide (macro documentation).
- Repository checkout on Windows is repaired as a side effect (no `<`/`>` in tracked file names).
- No dependency, API surface (exports), or build-contract changes.
