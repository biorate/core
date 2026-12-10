# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.11.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.10.1...%40biorate%2Fhygen%400.11.0) (2026-12-10)

### Features

- **hygen:** resolve $IDENTIFIER$ path macros in glob batches ([3e318fb](https://github.com/biorate/core/commit/3e318fb9022063e5217961d24aa84fe413e30274))

## [0.10.1](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.10.0...%40biorate%2Fhygen%400.10.1) (2026-11-20)

### Bug Fixes

- **hygen:** drop broken chalk.template call in logger.colorful ([object Function] prefix in help output) ([0c7ef61](https://github.com/biorate/core/commit/0c7ef61452267e61dc0a1eb16e766e0505b3d98d))

# [0.10.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.9.1...%40biorate%2Fhygen%400.10.0) (2026-11-20)

### Features

- **hygen:** global declarative params in project config + uniform instance-field params on hooks classes ([5251891](https://github.com/biorate/core/commit/5251891aa231f16eac8236748ceabb4fef92eb9a))

## [0.9.1](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.9.0...%40biorate%2Fhygen%400.9.1) (2026-11-19)

### Bug Fixes

- **hygen:** resolve params-schema descriptors under argCase-normalized flag keys ([96aad7f](https://github.com/biorate/core/commit/96aad7f963c8da549e60941815d1ea88ac484e99))

# [0.9.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.8.1...%40biorate%2Fhygen%400.9.0) (2026-11-19)

### Features

- **hygen:** required params reject empty values with prompt re-ask ([4e46de9](https://github.com/biorate/core/commit/4e46de9cafde5009edc7ccae38aaea97ae49714e))

## [0.8.1](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.8.0...%40biorate%2Fhygen%400.8.1) (2026-11-19)

### Bug Fixes

- **hygen:** robust project config resolution and cwd-relative templates ([ea00ba9](https://github.com/biorate/core/commit/ea00ba968caeedbe57db384273971d52b1370632))

# [0.8.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.6.0...%40biorate%2Fhygen%400.8.0) (2026-11-19)

### Features

- **hygen:** add HygenConfig base class for project configs ([7c69e71](https://github.com/biorate/core/commit/7c69e711a9e282bc1bf70943c547018893a56763))

# [0.6.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.5.2...%40biorate%2Fhygen%400.6.0) (2026-11-19)

### Features

- **hygen:** class-based project config and default-export normalization ([ae9107b](https://github.com/biorate/core/commit/ae9107b9d944bee9fa6d23c7016ce8ebf3786393))

## [0.5.2](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.5.1...%40biorate%2Fhygen%400.5.2) (2026-11-15)

**Note:** Version bump only for package @biorate/hygen

## [0.5.1](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.5.0...%40biorate%2Fhygen%400.5.1) (2026-11-14)

**Note:** Version bump only for package @biorate/hygen

# [0.5.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.4.0...%40biorate%2Fhygen%400.5.0) (2026-11-14)

### Bug Fixes

- **hygen:** type prompter stubs in tests ([417ce6c](https://github.com/biorate/core/commit/417ce6ca01629ecff98ebfd70ee7c0d34dc7c1aa))

### Features

- **hygen:** declarative params schema and argCase flag normalization ([d2a4357](https://github.com/biorate/core/commit/d2a4357ef754d987a2f467c5b9513dbe3b79db91))

# [0.4.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.3.0...%40biorate%2Fhygen%400.4.0) (2026-11-14)

### Bug Fixes

- **hygen:** resolve hook helpers lazily from CLI args ([e465ab3](https://github.com/biorate/core/commit/e465ab3783cd7931d3e13b9d66f78643ca913f47))

### BREAKING CHANGES

- **hygen:** hook ctx.h is resolved on first read from CLI arguments instead of at bootstrap from empty locals (behavior change relative to 0.3.0).

# [0.3.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.2.0...%40biorate%2Fhygen%400.3.0) (2026-11-14)

### Features

- **hygen:** lifecycle hooks (beforeAll/beforeEach/afterEach/afterAll) and class prompt section ([5c1a899](https://github.com/biorate/core/commit/5c1a89974f4c1482291dcd2b6edfcbb4635d729e))

# [0.2.0](https://github.com/biorate/core/compare/%40biorate%2Fhygen%400.1.0...%40biorate%2Fhygen%400.2.0) (2026-11-13)

### Features

- **hygen:** path macros in mirrored targets, widen Helpers to scalars ([130cf44](https://github.com/biorate/core/commit/130cf44d92cd170a56eb65c7fcf9b1bb80187f9b))

# 0.1.0 (2026-11-13)

### Bug Fixes

- **hygen:** run docs site build from demo script ([d1b2542](https://github.com/biorate/core/commit/d1b254271e412fec6e58406be8724ccd4f8314c9))

### Features

- **hygen:** add @biorate/hygen package (fork of jondot/hygen) ([5287755](https://github.com/biorate/core/commit/52877550319c7a638790103ea8488f788cb2714d))
- **hygen:** boosty-only donations with AS IS disclaimer, fix package homepage ([2a53b0f](https://github.com/biorate/core/commit/2a53b0f699a485830c8c9936235f2ada89debbc8))
- **hygen:** docs site (Docusaurus 3.x), fork-feature doc pages, IDEA plugin docs, donations, GitHub Pages deploy ([197cf4d](https://github.com/biorate/core/commit/197cf4dbe119f9a565bcc0f11995915992656e09))
- **hygen:** glob batches, content transforms, conditional skip ([2635573](https://github.com/biorate/core/commit/26355733adf5d582b1e2f3fb71e7507be5dbb58d))
- **hygen:** harden fork — fix [#450](https://github.com/biorate/core/issues/450)/[#387](https://github.com/biorate/core/issues/387)/[#404](https://github.com/biorate/core/issues/404), add inject features ([#115](https://github.com/biorate/core/issues/115)/[#84](https://github.com/biorate/core/issues/84)/[#106](https://github.com/biorate/core/issues/106)/[#117](https://github.com/biorate/core/issues/117)) ([423cf86](https://github.com/biorate/core/commit/423cf86f77ac2868f8d59f4026a1b3d459d233b9))
- **hygen:** interactive generator/action picker ([96eadd8](https://github.com/biorate/core/commit/96eadd896255417887f7de5f17e1132f83cc3ad7))
- **hygen:** project config file family (.hygen.js/.cjs/.mjs/.ts) ([cf139cc](https://github.com/biorate/core/commit/cf139cc04a5087182a7980983fef63c07bd37ff5))
- **hygen:** template composition — action/name lists, mirroring, keep-going ([c2d9998](https://github.com/biorate/core/commit/c2d99984b60047d2fdc914ad603527b924340ca3))

# Changelog

All notable changes to this project will be documented in this file.
