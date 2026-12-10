# hygen-generator Specification

## Purpose

The `@biorate/hygen` package — a hygen generator fork in the monorepo standard: generates files from templates in the project's `_templates` directory (adding new files, injecting into existing ones, running shell commands) via a CLI and an embeddable API.

## Requirements

### Requirement: Template directory resolution

The generator SHALL locate the `_templates` directory starting from the current working directory and walking up the tree; the `HYGEN_TMPLS` environment variable MUST take priority over local lookup.

#### Scenario: Local templates found

- **WHEN** a `_templates` directory exists in the cwd or in an ancestor of the cwd
- **THEN** the generator uses it and reports `Loaded templates: _templates`

#### Scenario: HYGEN_TMPLS priority

- **WHEN** `HYGEN_TMPLS` is set and a local `_templates` exists
- **THEN** the directory from `HYGEN_TMPLS` is used

### Requirement: Folder structure maps to a command

The generator SHALL interpret `hygen <generator> <action>` as rendering all files of the `_templates/<generator>/<action>/` directory; the `action:file` subcommand SHALL select files by name or regular expression.

#### Scenario: All action files rendered

- **WHEN** `hygen worker new` is executed with `_templates/worker/new/*.ejs.t` present
- **THEN** every template in the directory is rendered and applied

#### Scenario: Subcommand selection by regex

- **WHEN** `hygen worker new:se` is executed
- **THEN** only the file whose name matches `se.*` is rendered (e.g. `setup.ejs.t`)

### Requirement: EJS rendering with frontmatter

Each template SHALL consist of YAML frontmatter and an EJS body; the frontmatter MUST be processed by the same engine (variables available in the metadata). The `to` field is the only required one and defines the target path of the created file; nested directories are created automatically. The interpolation `<%= expr %>` SHALL substitute the expression value without HTML escaping — source code is generated, not markup.

#### Scenario: File creation via `to`

- **WHEN** a template contains `to: app/workers/<%= name %>.js` and the parameter `name=jobrunner`
- **THEN** the file `app/workers/jobrunner.js` is created with the rendered body

#### Scenario: Case conversion via helpers

- **WHEN** a template uses `h.changeCase.paramCase(name)` with `name=HelloWorld`
- **THEN** `hello-world` is substituted in the result

#### Scenario: Expression value contains markup characters

- **WHEN** the expression `<%= expr %>` evaluates to the string `a > b && c < d`
- **THEN** the result contains `a > b && c < d` verbatim, without `&gt;`/`&amp;`

### Requirement: Injection into existing files

When `inject: true`, the generator SHALL insert the template body into an existing file at the position defined by one of the mutually exclusive anchors: `before`, `after`, `prepend`, `append`, `line_at`; `skip_if` MUST abort the injection when the given text/regex is present in the file; `skip_if_not: true` MUST invert the `skip_if` condition (injection runs only on a match). If none of the anchors is found in the file, the generator MUST report an error (a `BaseError` subclass); the operation is NOT considered successful and the file remains unchanged.

#### Scenario: Insert after an anchor

- **WHEN** a template with `to: package.json`, `inject: true`, `after: dependencies` is applied to an existing file
- **THEN** the body is inserted immediately after the `dependencies` line

#### Scenario: Double-injection guard

- **WHEN** a template with `skip_if: react-native-fs` is applied again and the text is already present
- **THEN** the injection is skipped and the file is unchanged

#### Scenario: Inverted skip_if

- **WHEN** a template contains `skip_if: X` with `skip_if_not: true`, and the text `X` is present in the file
- **THEN** the injection runs; if `X` is absent, it is skipped

#### Scenario: Anchor not found

- **WHEN** none of the anchors (`before`/`after`/`line_at`) matched the file contents
- **THEN** an error of a `BaseError` subclass is thrown, the file is unchanged, and the run fails

### Requirement: Interactive prompts

The generator SHALL execute the action's hook module — `hooks.*` (class-based) or the
legacy `prompt.*`/`index.*` — and provide its results as template variables; CLI
flags `--flag VALUE` and positional arguments MUST also become variables.

#### Scenario: Prompt fills a variable

- **WHEN** the generator directory contains `prompt.js` and `hygen mygen with-prompt` is executed
- **THEN** the user's answer is available to templates as a variable

#### Scenario: Hooks class prompt section fills a variable

- **WHEN** the action folder contains `hooks.ts` with a `prompt` section and
  `hygen mygen with-prompt` is executed
- **THEN** the answers returned by that section are available to templates as
  variables

### Requirement: Shell command execution

A template with `shell: <command>` frontmatter SHALL cause the command to be executed via a configurable `exec` hook (`execa.shell` by default), with the template body piped to stdin when present.

#### Scenario: Command after generation

- **WHEN** a template contains `shell: npm install`
- **THEN** the command is executed in the cwd after the other operations are applied

### Requirement: Error handling per the monorepo standard

All generator runtime errors (a rendering error, a missing injection target, a shell command failure) SHALL be thrown as instances of classes derived from `BaseError` from `@biorate/errors`, with a parameterized message.

#### Scenario: Template rendering error

- **WHEN** a template contains an EJS syntax error
- **THEN** an error of a `BaseError` subclass is thrown, not a "raw" `Error`

### Requirement: CLI and embeddable API

The package SHALL provide: (1) the `hygen` CLI binary installed via the `bin` field; (2)
an embeddable API `runner(args, config)` with configurable `templates`, `cwd`, `logger`,
`createPrompter`, `exec`. The `--name` flag SHALL be rejected by default with a
descriptive error; it SHALL be accepted only under the legacy escape
(`HYGEN_LEGACY_NAME=1` environment variable or `RunnerConfig.legacyNameFlag`).

#### Scenario: Embedding in a custom binary

- **WHEN** a third-party application calls `runner(process.argv.slice(2), { templates, cwd, logger, createPrompter, exec })`
- **THEN** generation runs with the provided templates and configuration

#### Scenario: CLI after global installation

- **WHEN** the package is installed globally and `hygen init self` is executed in a project directory
- **THEN** a starter `_templates` directory with built-in templates is created

#### Scenario: Name flag rejected by default

- **WHEN** the CLI or embedder is invoked with a `--name` flag and no legacy escape is active
- **THEN** the run fails with an error that names the offending flag, shows the
  positional equivalent, and mentions the legacy escape

#### Scenario: Legacy escape via environment

- **WHEN** `HYGEN_LEGACY_NAME=1` is set and `--name` is used
- **THEN** the flag behaves as the pre-removal single-value name source

#### Scenario: Legacy escape via embedder config

- **WHEN** the embedder passes `legacyNameFlag: true` in `RunnerConfig` and `--name` is used
- **THEN** the flag behaves as the pre-removal single-value name source

#### Scenario: Positional name unaffected

- **WHEN** the name is passed as a positional argument (with or without comma lists)
- **THEN** resolution is identical to prior behavior, with no legacy escape involved

### Requirement: Monorepo package conventions compliance

The package SHALL build in three passes (`dist/cjs`, `dist/esm`, `dist/types`), export `main`/`module`/`types`/`exports`, include only `dist/**`, `README.md`, `LICENSE` in npm, and use exact dependency versions; the `@biorate/errors` dependency goes through `workspace:*`.

#### Scenario: Build and packaging

- **WHEN** `pnpm --filter @biorate/hygen run build` runs, followed by a packaging simulation
- **THEN** all three outputs are built; `src/`, `tests/`, `docs/` are not included in the package

### Requirement: CLI version output

The CLI SHALL support the `--version` and `-v` flags: print the package version and exit with code 0, without requiring a generator/action.

#### Scenario: Successful version output

- **WHEN** `hygen --version` is executed
- **THEN** the package version is printed and the process exits with code 0

### Requirement: Injection with file creation

When `inject: true` and `create_if_missing: true`, if the target file does not exist, the generator SHALL create it with the template body (per `to`); without this option a missing file MUST remain an operation error.

#### Scenario: File is created

- **WHEN** a template with `inject: true`, `create_if_missing: true`, `to: config/new.json` is applied where the file does not exist
- **THEN** the file is created with the template body

#### Scenario: Without the option, no file is created

- **WHEN** a template with `inject: true` (no `create_if_missing`) is applied where the file does not exist
- **THEN** the operation fails with an error and the file is not created

### Requirement: Replacement by anchor

When `replace: true`, the generator SHALL replace the first fragment of the file matching the `before`/`after` anchor (regex/text) with the template body; the option is mutually exclusive with `inject: true` — specifying both MUST be a template configuration error.

#### Scenario: Matched fragment replaced

- **WHEN** a template with `replace: true`, `after: "version": ".*"` is applied to an existing file
- **THEN** the matched fragment is replaced with the template body and the rest of the file is preserved

#### Scenario: Mutually exclusive options

- **WHEN** a template contains both `inject: true` and `replace: true`
- **THEN** a template configuration error is thrown (a `BaseError` subclass)

### Requirement: Documented public API

The package's public API SHALL carry TSDoc blocks (`@description`, plus `@param`/`@returns`/`@example` where useful) following the monorepo style, so that `pnpm run doc` (typedoc over `packages/@biorate/*/index.ts`) generates an API reference with meaningful descriptions. Exported types SHALL NOT use `any`.

#### Scenario: Typedoc generates documented API

- **WHEN** `pnpm run doc` is executed at the monorepo root
- **THEN** the generated API reference for `@biorate/hygen` contains descriptions for `runner`, the runner configuration types, and the error classes

#### Scenario: No arbitrary any in exported types

- **WHEN** the exported types of the package are inspected
- **THEN** none of them uses `any`; `unknown`, generics, or concrete types are used instead

### Requirement: Package documentation and fork attribution

The package README, the `docs/` user guide, and the repository root README SHALL document the package consistently and preserve fork attribution to jondot/hygen (v6.2.11, MIT) with a link to the upstream source.

#### Scenario: README documents embedding

- **WHEN** a reader opens the package README looking to use the generator from code
- **THEN** an embedding section with a working `runner()` example and links to the API reference and user guide is present

#### Scenario: User guide matches fork semantics

- **WHEN** the docs/ pages describing escaping or injection are read
- **THEN** they describe identity escaping and the anchor-not-found error behavior of this fork, and mention the fork attribution with the upstream source link

#### Scenario: Root README lists the package

- **WHEN** the repository root README Modules list is inspected
- **THEN** it contains a `hygen` entry linking to the generated API reference

### Requirement: Project configuration file

The runner SHALL resolve project-level configuration from a prioritized family of
configuration file names, walking directories up from the current directory,
and merges the nearest match into the effective runner configuration. The merged
configuration MAY carry an optional `hooks` object with lifecycle methods that apply
to every generator run. The resolved file's export SHALL be normalized: named
exports take priority when present; otherwise a default export is used — a plain
object as-is, or a class instantiated with no constructor arguments. A class whose
prototype chain includes the exported `HygenConfig` base class SHALL be resolved
through the base class conversion (fields plus bound prototype hook methods and the
configured `helpers` member). Any other class SHALL be resolved to the instance's
own enumerable properties (prototype members are not read). Own enumerable
properties outside the known project-config key set SHALL be ignored with a warning
naming the property (legacy class path). Instantiating a class whose constructor
requires arguments SHALL fail the run with a standardized error naming the config file.

#### Scenario: Single config file resolution

- **WHEN** a project contains only a `.hygen.js` at or above the current directory
- **THEN** the runner loads it and merges its exports into the runner configuration

#### Scenario: Candidate priority

- **WHEN** multiple configuration candidates exist in the same directory
  (`.hygen.js`, `.hygen.cjs`, `.hygen.mjs`, `.hygen.ts`)
- **THEN** the runner uses exactly one file, in the priority order
  `.hygen.js` → `.hygen.cjs` → `.hygen.mjs` → `.hygen.ts`

#### Scenario: Nearest directory wins

- **WHEN** configuration candidates exist in several directories along the
  path from the current directory to the filesystem root
- **THEN** the nearest directory containing any candidate determines the
  resolved file, and only that file is loaded

#### Scenario: No configuration file present

- **WHEN** no candidate exists in any walked directory
- **THEN** the runner proceeds with no project configuration and no error

#### Scenario: TypeScript configuration file

- **WHEN** the resolved file is `.hygen.ts`
- **THEN** the runner loads it as TypeScript (on-the-fly transpilation) and
  merges its exports into the runner configuration

#### Scenario: Explicit module systems

- **WHEN** the resolved file is `.hygen.cjs` (CommonJS) or `.hygen.mjs` (ESM)
- **THEN** the runner loads it with the corresponding module-system semantics,
  independent of the host project's `type` field

#### Scenario: Backward compatibility

- **WHEN** a project uses an existing `.hygen.js` configuration
- **THEN** resolution and merge behavior is unchanged from prior versions

#### Scenario: Project lifecycle hooks apply to every run

- **WHEN** the resolved project configuration exports a `hooks` object with
  `beforeAll` and `afterAll`
- **THEN** both run once around any generator run, regardless of the generator and
  action names

#### Scenario: Named exports take priority over a default export

- **WHEN** the resolved configuration file declares both named export fields and a
  default export
- **THEN** the named export fields are merged and the default export is ignored

#### Scenario: Default-exported plain object

- **WHEN** the resolved configuration file has no named exports and default-exports
  a plain object
- **THEN** the object's fields are merged into the runner configuration

#### Scenario: Default-exported class

- **WHEN** the resolved configuration file has no named exports and default-exports
  a class that does not extend `HygenConfig`
- **THEN** the runner instantiates it with no constructor arguments and merges the
  instance's own enumerable properties into the runner configuration; prototype
  methods and getters are not read, and class methods never become helpers

#### Scenario: Class with unknown own properties

- **WHEN** a default-exported config class instance exposes own enumerable
  properties outside the known project-config key set
- **THEN** the unknown properties are ignored and a warning naming each unknown
  property is logged

#### Scenario: Class with required constructor arguments

- **WHEN** a default-exported config class cannot be instantiated without
  constructor arguments
- **THEN** the run fails with a standardized error naming the configuration file

#### Scenario: Base-class config resolved through the base class

- **WHEN** the default export is a class extending `HygenConfig` with prototype hook methods and a `templates` field assigned in the constructor
- **THEN** the effective runner configuration carries the constructor-assigned field and lifecycle hooks bound to the instance, and the project hooks apply to every run

#### Scenario: Legacy class config keeps own-props resolution

- **WHEN** the default export is a class NOT extending `HygenConfig` whose own properties declare `helpers` and `hooks`
- **THEN** the instance's own enumerable properties are merged as before, prototype members are not read, and unknown own properties warn

#### Scenario: Base-class instance fields outside known keys

- **WHEN** a `HygenConfig` subclass declares an extra own field used as internal state
- **THEN** it does not leak into the runner configuration and no unknown-property warning is emitted for base-class instances

### Requirement: HygenConfig base class

The package SHALL export an abstract `HygenConfig` class whose constructor initializes all project-config fields available to the base class with neutral defaults and whose prototype declares no-op lifecycle hook methods (`beforeAll`, `beforeEach`, `afterEach`, `afterAll`). The class SHALL provide a conversion producing the project-config subset (fields plus bound hook methods) used by configuration resolution.

#### Scenario: Constructor initializes defaults

- **WHEN** a subclass calls `super()` and does not assign any field
- **THEN** the instance carries `templates` and `localsDefaults` as undefined, `argCase` as `'keep'`, and no helpers, without runtime errors

#### Scenario: Hook methods live on the prototype with live `this`

- **WHEN** a subclass overrides `beforeEach(ctx)` as a prototype method that reads an instance field, and a generator run executes
- **THEN** the hook is invoked with `this` bound to the config instance and the instance field is readable

#### Scenario: Direct instantiation is prevented

- **WHEN** code attempts to instantiate `HygenConfig` directly
- **THEN** compilation fails under `strict` TypeScript (abstract class), and the abstract class exports successfully from the package entry point

### Requirement: HygenConfig helpers member forms

A `HygenConfig` subclass MAY provide `helpers` as an own property map, a getter returning a map, or a factory method `(locals, config) => Helpers`; all three forms SHALL be honored when the configuration is resolved.

#### Scenario: Helpers as property, getter, and method

- **WHEN** three subclasses provide `helpers` respectively as an own property map, a getter returning a map, and a method `(locals, config) => Helpers`
- **THEN** in all three cases the effective runner configuration receives the produced helpers map

### Requirement: Template mirroring

The runner SHALL support opt-in mirroring: when a template declares `mirror: true` and
has no `to:`, its rendered body SHALL be written to the path mirroring the template's
location inside the action folder, with the template suffix resolved per the suffix
convention. Each path segment of the mirrored target MAY contain one or more macros of
the form `$IDENTIFIER$`; every macro SHALL be substituted with the string value of
`IDENTIFIER` from the run locals (prompt-hook answers, positional/flag `name`, CLI
args, and values exported by the config helpers factory), evaluated once per render
pass so a macro is always a scalar. An identifier with no resolvable value SHALL fail
the run with a standardized error naming the template file, the path segment and the
identifier. Template files whose segments contain no macros SHALL resolve exactly as
before.

#### Scenario: Mirror with default suffix rule

- **WHEN** a template `parts/header.ejs.t` declares `mirror: true` and no `to:`
- **THEN** the rendered body is written to `<cwd>/parts/header.ejs` (trailing `.t` stripped)

#### Scenario: Mirror with EJS suffix flag

- **WHEN** `HYGEN_MIRROR_EJS_SUFFIX=1` is set for the same template
- **THEN** the rendered body is written to `<cwd>/parts/header` (`.ejs.t` stripped)

#### Scenario: Explicit to wins

- **WHEN** a template declares both `to:` and `mirror: true`
- **THEN** the explicit `to:` target is used and `mirror` has no effect

#### Scenario: Mirror never applies to shell templates

- **WHEN** a template declares `sh` (shell execution) without `to:`
- **THEN** no file is created, regardless of `mirror`

#### Scenario: Nested template directories

- **WHEN** a mirrored template resides in nested subdirectories of the action folder
- **THEN** the target path reproduces that nesting under the current directory,
  creating missing directories

#### Scenario: Macro segment resolves from helpers

- **WHEN** a template resides at `<generator>/<action>/apps/$CLIENT_NAME$/src/index.ts.t`
  with `mirror: true`, and the config helpers factory exports `CLIENT_NAME`
- **THEN** the rendered body is written to `<cwd>/apps/<resolved CLIENT_NAME>/src/index.ts`

#### Scenario: Macro segment with surrounding literal text

- **WHEN** a mirrored template's path contains a segment `v$VERSION$-build`
  and `VERSION` resolves to `2`
- **THEN** the segment resolves to `v2-build` in the target path

#### Scenario: Unknown macro identifier fails the run

- **WHEN** a mirrored template's path contains a segment `$NOPE$` and no `NOPE`
  value exists in the run locals
- **THEN** the run fails with a standardized error naming the template file, the
  segment and the identifier `NOPE`, and no file is written by that action

#### Scenario: Macro is a scalar per pass under name expansion

- **WHEN** a mirrored template's path contains a segment `$name$` and the run
  expands names `a,b`
- **THEN** each pass resolves the segment with its own scalar `name`, producing
  `<cwd>/a/...` and `<cwd>/b/...` in two separate passes

### Requirement: Multiple actions per invocation

The runner SHALL accept a comma-separated list of actions in the action positional and
execute them sequentially in list order, each with its own prompt hook and render
pipeline.

#### Scenario: Sequential action execution

- **WHEN** the runner is invoked with actions `new,html`
- **THEN** the `new` action completes fully before the `html` action starts

#### Scenario: Per-action prompt hooks

- **WHEN** each listed action has its own prompt hook
- **THEN** each hook runs once for its action, and questions already answered via CLI
  flags are skipped

#### Scenario: Fail fast on error

- **WHEN** an action fails and `--keep-going` is not set
- **THEN** execution stops at the failing action and the result reports the failure

#### Scenario: Keep going

- **WHEN** `--keep-going` is set and an action fails
- **THEN** remaining actions still run and the result reports every failure

#### Scenario: Subaction scope

- **WHEN** `--subaction` is provided with a list of actions
- **THEN** the subaction filter applies within each listed action

### Requirement: Name expansion

The runner SHALL accept a comma-separated list of names in the name positional and
render every listed action once per name, completing each name across all actions before
starting the next name.

#### Scenario: Name-outer expansion

- **WHEN** invoked with actions `model,controller` and names `a,b`
- **THEN** execution order is (model, a), (controller, a), (model, b), (controller, b)

#### Scenario: Scalar name in templates

- **WHEN** a run expands multiple names
- **THEN** every template render sees `name` as a scalar string of the current expansion

#### Scenario: Single name unchanged

- **WHEN** invoked with one name or no name positional
- **THEN** behavior is identical to single-run semantics

#### Scenario: Action not found in list

- **WHEN** a listed action folder does not exist
- **THEN** the error names the specific missing action from the list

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

### Requirement: Documented helper library usage

The package documentation SHALL show how external utility libraries and sibling packages
are exposed to templates through the project config file's `helpers` option, including
the plain-object form, the function form for per-run resolution, and the requirement that
libraries be installed dependencies of the project where the runner executes. It SHALL
document when the function form is invoked and that it must be re-entrant.

#### Scenario: Library exposed via config

- **WHEN** a reader looks up how to use lodash (or any installed library) in templates
- **THEN** the documentation shows a project config file exporting `helpers` with the
  library bound under a namespace, and the template calling it as `h.<namespace>`

#### Scenario: Missing library surfaced

- **WHEN** the documentation describes the function form of `helpers`
- **THEN** it shows per-run resolution with a friendly error when the library is not
  installed in the running project

#### Scenario: Sibling package example

- **WHEN** the documentation covers monorepo usage
- **THEN** it shows a sibling `@biorate/*` package exposed as a helper namespace

#### Scenario: Factory call timing documented

- **WHEN** a reader looks up the function form of `helpers`
- **THEN** the documentation states that it is invoked for every template render
  (frontmatter attributes and body) with that action's locals and lazily once per run
  with CLI arguments for hook contexts, and that it must not depend on per-template or
  prompt-provided values

### Requirement: Helpers factory invocation contract

The runner SHALL invoke a function-form `helpers` factory with the locals of each rendered action. For lifecycle hook contexts it SHALL invoke the factory lazily, at most once per run, with the run's CLI arguments including positionals under `_` and without the per-pair name. The runner MUST NOT invoke the factory with an empty locals object outside rendering.

#### Scenario: Eager-validation factory without hooks

- **WHEN** a config declares a function-form `helpers` factory that throws unless
  positional arguments are present, and the run declares no lifecycle hooks
- **THEN** the run renders normally and the factory is invoked only with the render
  locals of each action

#### Scenario: Hook helper resolution uses CLI arguments

- **WHEN** a lifecycle hook reads `ctx.h` during a run invoked with positional and
  flag arguments
- **THEN** the factory is invoked with those CLI arguments (including `_`) and the
  hook receives the built-in helpers merged with the factory result

#### Scenario: Helper factory is not invoked when unused

- **WHEN** no lifecycle hook reads `ctx.h` and the action's hooks class defines no
  `prompt` section
- **THEN** the factory is not invoked outside rendering

#### Scenario: One helper namespace per run

- **WHEN** several lifecycle hooks of the same run read `ctx.h`
- **THEN** the factory is invoked once for the run and every hook observes the same
  helper namespace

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

### Requirement: skipIfExists on file actions

A file-creating action (`to:`-based, mirroring, or glob-expanded) MAY declare `skipIfExists: true`. When the destination file already exists, the action SHALL be skipped without failure and without modifying the existing file. Without the attribute, existing-file behavior remains as currently defined (overwrite for `to:` actions).

#### Scenario: existing target with skipIfExists

- **WHEN** a file action with `skipIfExists: true` targets an existing file
- **THEN** the file is left untouched and the action outcome is reported as skipped, not failed

#### Scenario: skipIfExists interacts with keep-going

- **WHEN** a run with `--keep-going` contains a mix of skipped and successful file actions
- **THEN** skipped actions do not appear in `RunnerResult.failures` and later actions still run

### Requirement: Named content transforms

The runner configuration MAY define named transforms — functions `(content, locals) => string | Promise<string>` — under a `transforms` namespace, resolved like `helpers`. A file action (add, mirroring, or inject) MAY declare a `transform:` frontmatter attribute naming one transform or several separated by `|`. Transforms SHALL be applied after template rendering and before any operation writes or injects content, applied in the declared order.

#### Scenario: Prettier transform on a generated file

- **WHEN** a `.hygen.js` registers `transforms: { prettier }` and a template declares `transform: prettier`
- **THEN** the rendered file content is passed through the transform before being written

#### Scenario: Chained transforms apply in order

- **WHEN** a template declares `transform: stripLicense|prettier` with both names registered
- **THEN** the transforms run sequentially, each receiving the previous output

#### Scenario: Unknown transform name fails the action

- **WHEN** a template declares `transform: nonexistent` and no such transform is registered
- **THEN** the action fails with a typed error naming the missing transform and pointing to the `transforms` config

### Requirement: Transforms apply only to file actions

The `transform:` attribute SHALL be applied only to actions that produce or modify file content. A `sh:` action declaring `transform:` SHALL NOT have any transform applied; the runner SHALL emit a warning that the attribute is ignored for shell actions.

#### Scenario: Transform on a shell action warns and is ignored

- **WHEN** a template with `sh: some-command` also declares `transform: prettier`
- **THEN** the command executes normally, no transform runs, and the run log contains a warning that `transform` is ignored for `sh:` actions

#### Scenario: Transforms do not affect shell-only templates

- **WHEN** a run consists only of `sh:` actions
- **THEN** no transform resolution occurs and no warnings are emitted unless a `transform:` attribute is present

### Requirement: Declarative conditional action skipping

A template MAY declare a `skip:` frontmatter attribute. The attribute SHALL be rendered with the template engine like other attributes, using the run locals. Rendering yields strings, so the boolean spellings SHALL be recognised case-insensitively and whitespace-trimmed: a rendered value of empty string, `false`, or `'false'` is falsy and the action runs; `true`/`'true'` skips without a reason; any other non-empty value skips the action, no operations are executed for it, and that value is reported as the skip reason in the run log.

#### Scenario: Conditional test file

- **WHEN** a template declares `skip: <% if (wantTests) { %>false<% } else { %>no tests requested<% } %>` and the user answers `wantTests: false`
- **THEN** no file is created and the run log reports the action as skipped with reason `no tests requested`

#### Scenario: Rendered false runs the action

- **WHEN** the rendered `skip:` value is empty, `false`, or the string `'false'`
- **THEN** the action executes normally

#### Scenario: Skip applies to all action kinds

- **WHEN** a `skip:` attribute is declared on a `sh:` action or an inject action
- **THEN** the shell command is not executed / no injection is performed, and the action is reported as skipped

### Requirement: Three-state action outcome in the runner result

Every executed action SHALL resolve to one of three statuses: `ok`, `skipped`, or `failed`. `RunnerResult` SHALL expose per-action statuses. Skipped actions SHALL NOT appear in `RunnerResult.failures`, SHALL NOT abort fail-fast runs, and SHALL NOT prevent later actions from running under `--keep-going`.

#### Scenario: Skipped action does not fail the run

- **WHEN** a run contains one skipped action and one successful action
- **THEN** the run exits successfully, the result reports `skipped` for the first action and `ok` for the second, and `failures` is empty

#### Scenario: Fail-fast ignores skipped actions

- **WHEN** a skipped action precedes other actions in a default (fail-fast) run
- **THEN** subsequent actions still execute

#### Scenario: Failed and skipped are distinct

- **WHEN** a run with `--keep-going` contains one failed and one skipped action
- **THEN** `RunnerResult.failures` contains only the failed action, and the run summary distinguishes the two statuses

### Requirement: Interactive generator and action picker

When the CLI is invoked without positional arguments in an interactive terminal, the runner SHALL present a two-level picker: first the list of generators discovered in the templates root, then the list of actions within the selected generator. The selected generator and action SHALL be used for the run exactly as if passed positionally; all flags remain in effect.

#### Scenario: Two-level selection drives the run

- **WHEN** the user runs `hygen` with no arguments and picks generator `module` and action `new`
- **THEN** the run executes the `module/new` templates and prompts for the remaining inputs (name, etc.) as usual

#### Scenario: Multiple actions are selectable individually

- **WHEN** the chosen generator contains several action directories
- **THEN** the second picker level lists all of them and the user's single selection determines the action

#### Scenario: No generators found

- **WHEN** the templates root contains no generators and the picker is invoked
- **THEN** the CLI reports that no generators were found with guidance on creating `_templates`, instead of an empty menu

### Requirement: Non-interactive fallback for the picker

When stdout/stdin is not a TTY, the no-argument invocation SHALL NOT launch the picker; it SHALL fail with the existing missing-arguments error, extended to mention that the interactive picker requires a terminal.

#### Scenario: Piped invocation fails fast

- **WHEN** `hygen` is invoked with no arguments in a non-interactive environment (e.g. CI, piped stdio)
- **THEN** the run exits with the missing-arguments error without attempting any prompting

### Requirement: Action hooks file resolution

The runner SHALL look for an action hook module in the action folder in this
priority order: `hooks.ts`, `hooks.js`, `hooks.mjs`, `hooks.cjs`, then the legacy
`index.js`, `index.ts`, `prompt.cjs`, `prompt.js`, `prompt.ts`. The first existing
candidate SHALL be used and no other candidate SHALL be loaded.

#### Scenario: Hooks file wins over legacy prompt hook

- **WHEN** an action folder contains both `hooks.ts` and `prompt.js`
- **THEN** the runner loads `hooks.ts` and ignores `prompt.js`

#### Scenario: Module formats honored

- **WHEN** the action folder contains `hooks.cjs`, `hooks.mjs`, or `hooks.js`
- **THEN** the runner loads it with the module-system semantics of that extension

#### Scenario: Legacy hook unchanged

- **WHEN** an action folder contains only `prompt.js` or `index.js`
- **THEN** the runner treats it as before and runs no lifecycle methods

#### Scenario: No hook file

- **WHEN** an action folder contains no hook candidate
- **THEN** the run proceeds with CLI-supplied and prompted values only and no error

### Requirement: Action hooks class contract

A `hooks.*` module SHALL export a class as its default export. The runner SHALL
construct one instance per action run and use it for every pair of that action, so
instance fields carry state across pairs. Every method SHALL be optional and MAY be
asynchronous.

#### Scenario: State carried across pairs

- **WHEN** `hooks.ts` increments an instance counter in `beforeEach` and the run
  expands two names
- **THEN** the second `beforeEach` sees the counter incremented by the first

#### Scenario: Minimal hooks class

- **WHEN** the class defines only `afterAll`
- **THEN** missing lifecycle methods are treated as no-ops and the run succeeds

### Requirement: Prompt section in the hooks class

When the hooks class defines `prompt({ prompter, args, h })`, the runner SHALL call
it in place of prompting for unresolved values, and its resolved object SHALL become
the template variables for the pair. The legacy `params`, `prompt`, and
question-array shapes SHALL keep their current behavior for legacy hook files.

#### Scenario: Prompt section supplies variables

- **WHEN** the hooks class returns `{ componentName: 'button' }` from its prompt
  section and a template uses `<%= componentName %>`
- **THEN** the rendered output contains `button`

### Requirement: Lifecycle unit and order

The runner SHALL call `beforeAll` once per run before the pair loops and `afterAll`
once per run after them. It SHALL call `beforeEach` before the pair's prompt phase
and `afterEach` after the pair's execution, passing the pair's results. Both pair
hooks SHALL receive the pair's `name` and `action`.

#### Scenario: Per-pair hooks around one pair

- **WHEN** a run expands one action and one name with all four methods defined
- **THEN** the call order is `beforeAll`, `beforeEach`, generation, `afterEach`,
  `afterAll`

#### Scenario: Pair hooks repeat per expansion

- **WHEN** a run expands one action over two names
- **THEN** `beforeEach` and `afterEach` run twice while `beforeAll` and `afterAll`
  run once

#### Scenario: afterEach receives results

- **WHEN** the pair created a file and `afterEach(ctx, results)` is defined
- **THEN** `results` contains the pair's operation outcomes

### Requirement: Lifecycle composition across levels

Project-level hooks SHALL wrap action-level hooks: `beforeAll` and `beforeEach` run
project hooks first, `afterEach` and `afterAll` run action hooks first.

#### Scenario: Both levels defined

- **WHEN** the project config declares `hooks.beforeEach` and the action declares
  `beforeEach`
- **THEN** the project hook runs before the action hook, and their `afterEach`
  counterparts run in reverse order

### Requirement: Lifecycle failure semantics

A failing `beforeAll` SHALL skip every pair of that level and the matching
`afterAll` SHALL still run. A failing `beforeEach` SHALL skip its pair while
`afterEach` still runs for both levels. A failing `afterEach` or `afterAll` SHALL
mark the run as failed. Hook failures SHALL be reported through the existing
`statuses`/`failures` model with the hook error message.

#### Scenario: beforeAll failure

- **WHEN** the action's `beforeAll` throws and the run expands two names
- **THEN** neither pair is generated, `afterAll` still runs, and the run fails

#### Scenario: beforeEach failure with keep-going

- **WHEN** `beforeEach` throws for one pair of a `--keep-going` run
- **THEN** that pair is recorded as failed while the remaining pairs still generate

#### Scenario: afterEach failure

- **WHEN** every pair generated successfully but `afterEach` throws
- **THEN** the run is reported as failed with the hook error message

### Requirement: Lifecycle hooks in dry mode

The runner SHALL call lifecycle hooks in `--dry` mode and SHALL expose the dry flag
to them, leaving side effects to the hook's own decision.

#### Scenario: Dry run still runs hooks

- **WHEN** `--dry` is passed and the action defines `beforeAll`
- **THEN** `beforeAll` runs and receives a context whose dry flag is true, while no
  files are written

### Requirement: Declarative action parameter schema

The class-based action hook module declares its parameter schema as a `params` instance field of the default-exported hooks class — an array of parameter descriptors, uniform with the project configuration's global `params` field. The legacy `static params` member remains supported for backwards compatibility; when both forms exist, the instance field SHALL win and the run SHALL emit a warning naming both declaration forms. Each descriptor declares a `type` of `'string'`, `'number'`, `'boolean'`, or a function, plus optional `required` (default `false`), `default`, and `message`. The engine MUST coerce CLI flag values to the declared type before the prompt phase. Prompt questions MUST be generated only for descriptors whose parameter was not supplied via flags. Every parameter value MUST be validated after the prompt phase. Actions whose hooks class declares no `params` schema MUST keep the existing prompting and argument behavior unchanged.

The runner SHALL treat a required parameter as missing when its merged (flag-supplied or prompted) value is `undefined`, an empty string, or a whitespace-only string; such a value SHALL fail with `ParamRequiredError` naming the parameter. A `required` string or number parameter prompted in an interactive terminal SHALL be re-asked in place with a "field is required" warning until a non-empty answer is supplied; the re-asked question preserves the parameter's message and initial (default) value. A `required` boolean parameter SHALL NOT be re-asked: the answered or default boolean is accepted as-is, so the empty confirm answer resolves to `false`. A non-required parameter SHALL keep its current behavior: an empty value is neither re-asked nor rejected. Values supplied via CLI flags SHALL be validated by the same empty-value rule as prompted answers.

#### Scenario: Coercion of CLI flag values

- **WHEN** a generator action declares `static params = [{ name: 'count', type: 'number' }]` on its hooks class and is run with `--count 5`
- **THEN** the template and hook contexts receive `count` as the number `5`

#### Scenario: Coercion failure names the parameter

- **WHEN** a generator action declares `static params = [{ name: 'count', type: 'number' }]` on its hooks class and is run with `--count abc`
- **THEN** the run fails with an error naming `count` and the expected type `number`

#### Scenario: Missing required parameter triggers a prompt

- **WHEN** a generator action declares `static params = [{ name: 'name', type: 'string', required: true, message: 'Component name?' }]` on its hooks class and is run without `--name`
- **THEN** the engine prompts once with the message `Component name?` and the answered value is validated and passed to the template

#### Scenario: Supplied parameters are not asked again

- **WHEN** a generator action declares `static params` with `name` and `count` on its hooks class and is run with `--name user --count 2`
- **THEN** no prompt questions are generated for `name` or `count`

#### Scenario: Empty Enter on a required string parameter re-asks with a warning

- **WHEN** a required string parameter is prompted in an interactive terminal and the user answers with an empty input
- **THEN** the same question is asked again with a warning naming the field as required, and the run does not proceed until a non-empty answer is given

#### Scenario: Whitespace-only answer counts as empty

- **WHEN** a required string parameter receives an answer consisting only of whitespace (prompted or via flag)
- **THEN** the value is treated as empty and the parameter is re-asked (TTY) or fails with `ParamRequiredError`

#### Scenario: Empty CLI flag for a required parameter fails

- **WHEN** the CLI supplies `--param=""` for a required parameter
- **THEN** validation fails with `ParamRequiredError` naming the parameter instead of accepting the empty string

#### Scenario: Required boolean accepts the answered value without re-asking

- **WHEN** a required boolean parameter is prompted and the user presses Enter (empty answer)
- **THEN** the answered/default boolean (`false` when unset) is accepted and no re-asking occurs

#### Scenario: Non-required parameter accepts an empty value

- **WHEN** a non-required string parameter receives an empty answer
- **THEN** the empty value is accepted without a warning and without re-asking

#### Scenario: Re-asked question preserves message and default

- **WHEN** a required parameter with a `message` and a `default` is re-asked after an empty answer
- **THEN** the re-asked question shows the same message and pre-fills the same default as the initial value

#### Scenario: Instance params field shadows a legacy static member with a warning

- **WHEN** a hooks class declares both an instance `params` field and a legacy `static params` member
- **THEN** the instance field's descriptors drive the parameter phase and the run logs a warning naming both declaration forms

#### Scenario: Legacy static params keeps working

- **WHEN** a hooks class declares only the legacy `static params` member
- **THEN** the schema behaves exactly as declared by the static member, with no warning

### Requirement: Descriptor types and resolution

Each parameter descriptor MUST declare a `type` of `'string'`, `'number'`, `'boolean'`, or a function, plus optional `required` (default `false`), `default`, and `message`. A function `type` MUST resolve the parameter value to its return value (invoked with the raw input), with thrown errors surfaced under the parameter name. An unrecognized string `type` MUST fail when the action's hooks are loaded, naming the parameter and the unknown type.

#### Scenario: Function type resolves the parameter value

- **WHEN** a generator action declares `static params = [{ name: 'stamp', type: (raw) => new Date(raw) }]` on its hooks class and is run with `--stamp 2026-01-01`
- **THEN** the template context receives `stamp` as the `Date` produced by the function

#### Scenario: Unknown string type fails at hook load

- **WHEN** a generator action declares `static params = [{ name: 'x', type: 'flaoty' }]` on its hooks class
- **THEN** loading the action's hooks fails with an error naming the parameter `x` and the unknown type `flaoty`

#### Scenario: Actions without params keep existing behavior

- **WHEN** a generator action's hooks class declares no `static params`
- **THEN** prompting and argument handling for that action are byte-identical to the behavior before this change

### Requirement: Optional flag-key case normalization

The runner configuration MAY declare `argCase` controlling how CLI flag keys are normalized before they become template locals and hook `args` keys. The value MUST be `'keep'` (default — keys preserved exactly as parsed) or `'upper-underscore'` (hyphenated and camel-cased keys normalized to `UPPER_UNDERSCORE`). Reserved keys (`_`, `ts`, `name`, `generator`, `action`) MUST NOT be affected by the normalization.

#### Scenario: Default keeps flag keys unchanged

- **WHEN** the runner configuration does not declare `argCase` and the CLI receives `--my-flag hello`
- **THEN** templates and hooks see the key `my-flag` exactly as parsed

#### Scenario: Upper-underscore normalization

- **WHEN** the runner configuration declares `argCase: 'upper-underscore'` and the CLI receives `--my-flag hello`
- **THEN** templates and hooks see the key `MY_FLAG` with the value `hello`

#### Scenario: Reserved keys are never normalized

- **WHEN** the runner configuration declares `argCase: 'upper-underscore'` and a run executes normally
- **THEN** the reserved keys (`_`, `ts`, `name`, `generator`, `action`) keep their existing names in the template context
