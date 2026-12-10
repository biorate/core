# Spec Delta

## MODIFIED Requirements

### Requirement: Glob-based batch file actions

A template MAY declare a `glob:` frontmatter attribute selecting multiple template files, resolved relative to the template's generator directory. The glob action SHALL expand, at render time, into one rendered file action per matched file. Each matched file's relative path (after applying `base:` stripping and `stripExtensions:` removal) SHALL be rendered with the template engine and SHALL additionally resolve `$IDENTIFIER$` path macros segment-wise, with the same substitution semantics, locals source and error behavior as mirroring; each matched file's content SHALL be rendered with the template engine before being written. EJS expressions remain valid in matched file paths, so both substitution mechanisms can appear in the same path.

#### Scenario: Batch copy of a module directory

- **WHEN** a template declares `glob: module/**/*` with `to: src/{{name}}/` and the glob matches `module/service.t`, `module/index.t`
- **THEN** files `src/<name>/service.ts` and `src/<name>/index.ts` are created, each rendered from its matched template

#### Scenario: base and stripExtensions shape destination paths

- **WHEN** a glob action matches a file whose path is below the `base:` prefix and whose name ends with a listed `stripExtensions:` extension
- **THEN** the rendered destination keeps only the path below `base` with the listed extension removed, and file-name EJS expressions are evaluated against the run locals

#### Scenario: Path macros resolve in glob-expanded file names

- **WHEN** a glob batch matches a template file whose name contains a `$IDENTIFIER$` macro (for example `README-$name$.t`) with `stripExtensions` removing `.t`
- **THEN** the macro is substituted with the run-local value in the written file name (for example `README-manual`)

#### Scenario: Path macros resolve in glob-expanded folder segments

- **WHEN** a glob batch matches a file under a folder segment containing a `$IDENTIFIER$` macro
- **THEN** the segment is substituted in the destination path below the `to:` destination folder

#### Scenario: Combined EJS and macros in one destination path

- **WHEN** a glob spec renders EJS in its `to:` destination folder and a matched file's relative path carries a `$IDENTIFIER$` macro
- **THEN** both mechanisms contribute to one final destination path: the EJS-rendered folder plus the macro-resolved file name

#### Scenario: Unresolvable macro in glob path fails the run

- **WHEN** a matched file's path contains a `$IDENTIFIER$` macro with no resolvable value in the run locals
- **THEN** the run fails with the standardized macro-resolution error naming the template file, the path segment and the identifier

#### Scenario: glob conflicts with mirroring

- **WHEN** a template declares both `mirror: true` and a `glob:` attribute
- **THEN** the run fails with a configuration error explaining the incompatibility

#### Scenario: name lists multiply with glob matches

- **WHEN** a glob action runs with a comma-separated name list of two names
- **THEN** the glob is expanded once per name in the name-outer × action-inner order already defined for multi-action runs

#### Scenario: repository tracks no Windows-illegal file names

- **WHEN** the glob test fixtures are enumerated in version control
- **THEN** no tracked fixture path contains characters illegal on Windows (`<`, `>`), so the repository checks out on Windows, macOS and Linux

### Requirement: Documented path macros and name precedence

The package documentation SHALL document that frontmatter (including `to:`) is fully
EJS-rendered — enabling macro-built output paths — SHALL document the `$IDENTIFIER$`
path macros for both mirroring and glob batches (noting that macro-based names are
portable across Windows, macOS and Linux), and SHALL document the `name`
variable precedence chain.

#### Scenario: Macro-built output path

- **WHEN** documentation describes building output paths
- **THEN** it shows `to:` with EJS expressions building nested directories

#### Scenario: Macros documented for mirroring and glob batches

- **WHEN** documentation describes `$IDENTIFIER$` path macros
- **THEN** it shows usage in mirrored template names and in glob-matched file names, and notes that macros avoid characters illegal on Windows file names

#### Scenario: Name precedence documented
