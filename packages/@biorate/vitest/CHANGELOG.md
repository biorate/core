# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.4.7](https://github.com/biorate/core/compare/%40biorate%2Fvitest%402.4.6...%40biorate%2Fvitest%402.4.7) (2026-12-10)

**Note:** Version bump only for package @biorate/vitest

## [2.4.6](https://github.com/biorate/core/compare/%40biorate%2Fvitest%402.4.5...%40biorate%2Fvitest%402.4.6) (2026-11-15)

**Note:** Version bump only for package @biorate/vitest

## [2.4.5](https://github.com/biorate/core/compare/%40biorate%2Fvitest%402.4.4...%40biorate%2Fvitest%402.4.5) (2026-11-13)

**Note:** Version bump only for package @biorate/vitest

## [2.4.4](https://github.com/biorate/core/compare/%40biorate%2Fvitest%402.4.3...%40biorate%2Fvitest%402.4.4) (2026-11-11)

### Bug Fixes

- **vitest:** map [@id](https://github.com/id) decorator metadata to allureId export ([4a51189](https://github.com/biorate/core/commit/4a51189d829c07e0c4613f145ab954291f1dec74)), closes [#applyAllureMetadata](https://github.com/biorate/core/issues/applyAllureMetadata)

## [2.4.3](https://github.com/biorate/core/compare/%40biorate%2Fvitest%402.4.2...%40biorate%2Fvitest%402.4.3) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.4.2](https://github.com/biorate/core/compare/@biorate/vitest@2.4.1...@biorate/vitest@2.4.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [2.4.1](https://github.com/biorate/core/compare/@biorate/vitest@2.4.0...@biorate/vitest@2.4.1) (2026-06-26)

**Note:** Version bump only for package @biorate/vitest

# [2.4.0](https://github.com/biorate/core/compare/@biorate/vitest@2.3.0...@biorate/vitest@2.4.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [2.3.0](https://github.com/biorate/core/compare/@biorate/vitest@2.2.0...@biorate/vitest@2.3.0) (2026-05-27)

### Features

- **vitest:** [@only](https://github.com/only)IfEnv ([754932a](https://github.com/biorate/core/commit/754932a3f6f2faae875e3c17aba7a69912b117cf))

# [2.2.0](https://github.com/biorate/core/compare/@biorate/vitest@2.1.1...@biorate/vitest@2.2.0) (2026-05-27)

### Features

- **vitest:** [@only](https://github.com/only)IfEnv ([c9a8d2f](https://github.com/biorate/core/commit/c9a8d2f649320243b3a5cd16fc5cbe705d433221))

## [2.1.1](https://github.com/biorate/core/compare/@biorate/vitest@2.1.0...@biorate/vitest@2.1.1) (2026-05-26)

### Bug Fixes

- **vitest:** allure-context fix ([ace5066](https://github.com/biorate/core/commit/ace5066ff87affe2b27e6fdf44c86644e6ec4048))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/vitest@2.0.1...@biorate/vitest@2.1.0) (2026-05-16)

### Features

- **vitest:** decorators fix ([e6b783e](https://github.com/biorate/core/commit/e6b783e72d4a1d4a5070fcf8ca92394129cab666))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/vitest@2.0.0...@biorate/vitest@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/vitest

# [2.0.0](https://github.com/biorate/core/compare/@biorate/vitest@1.9.0...@biorate/vitest@2.0.0) (2026-05-14)

- feat!: ESLint added with auto-fix for all packages ([d17b810](https://github.com/biorate/core/commit/d17b81046ef6b4be217b01ef059a5a828e590fac))

### Features

- esm/cjs build ([8d6ba60](https://github.com/biorate/core/commit/8d6ba6036f044928cc369afc86b0d3b365896828))
- esm/cjs build ([9119647](https://github.com/biorate/core/commit/9119647796041c2030cbc3c8edb612159d364825))
- esm/cjs build ([4072a50](https://github.com/biorate/core/commit/4072a50de28e322b94b979716080bfad00e8f76d))
- esm/cjs build ([9e020ee](https://github.com/biorate/core/commit/9e020ee5cd52c107308bcb48d1b48f90dd5437d6))
- prettier format added ([c8a9562](https://github.com/biorate/core/commit/c8a9562fc853347807b3a8b60cfe993627f000d0))

### BREAKING CHANGES

- Added ESLint configuration and scripts to all packages. The module export format changed and tarballs optimized.

* Added .eslintignore to exclude dist/, node_modules/, test files
* Added lint and lint:fix scripts to all 54 packages
* Added lint and lint:fix commands to root package.json
* Fixed auto-fixable ESLint issues across all packages
* Updated lerna.json for lint workflow

# [1.9.0](https://github.com/biorate/core/compare/@biorate/vitest@1.8.0...@biorate/vitest@1.9.0) (2026-05-05)

### Features

- **vitest:** Steps fix ([3102041](https://github.com/biorate/core/commit/310204162068281f60b62aa209de6fb5c4439d8a))

# [1.8.0](https://github.com/biorate/core/compare/@biorate/vitest@1.7.0...@biorate/vitest@1.8.0) (2026-05-05)

### Features

- **vitest-spec:** conditional exports ([bacb504](https://github.com/biorate/core/commit/bacb504f4a98b659fb26ad8730402851c6974a4b))

# [1.7.0](https://github.com/biorate/core/compare/@biorate/vitest@1.6.0...@biorate/vitest@1.7.0) (2026-05-05)

### Features

- **vitest:** rebuild ([a2a1389](https://github.com/biorate/core/commit/a2a13897010b2e3000795c428cca1b5940dadcac))
- **vitest:** rebuild ([55b6694](https://github.com/biorate/core/commit/55b6694455f663153238b1b88f0bf6cd0ffd6d83))
- **vitest:** rebuild ([c18ae88](https://github.com/biorate/core/commit/c18ae88c5397654e4f3b8268bd551bbab7330665))

# [1.6.0](https://github.com/biorate/core/compare/@biorate/vitest@1.5.0...@biorate/vitest@1.6.0) (2026-05-05)

### Features

- **vitest:** mocha backward capability ([e06b71d](https://github.com/biorate/core/commit/e06b71d33d085a300dc92d212332a96629db78dc))

# [1.5.0](https://github.com/biorate/core/compare/@biorate/vitest@1.4.0...@biorate/vitest@1.5.0) (2026-05-04)

### Features

- deps ([0c6ffc0](https://github.com/biorate/core/commit/0c6ffc0579b51f59fd17bb330cd6745c5a592c66))

# [1.4.0](https://github.com/biorate/core/compare/@biorate/vitest@1.3.0...@biorate/vitest@1.4.0) (2026-04-23)

### Features

- **vitest-spec:** .npmignore ([d40350c](https://github.com/biorate/core/commit/d40350c87c7d37a31de66e708597dd3c3bb34d86))
- **vitest:** @biorate/mocha backward compatibility ([41ac35f](https://github.com/biorate/core/commit/41ac35fdad6bd3f3e47e816d048a4147af45d6ed))

# [1.3.0](https://github.com/biorate/core/compare/@biorate/vitest@1.2.3...@biorate/vitest@1.3.0) (2026-04-23)

### Features

- **vitest-spec:** release ([0902a5f](https://github.com/biorate/core/commit/0902a5f744c1c9d45d59715d43e89868809dfb03))
- **vitest:** errors ([370400d](https://github.com/biorate/core/commit/370400da5323b3788f753c48df414430950aefb8))
- **vitest:** errors ([4fee4d8](https://github.com/biorate/core/commit/4fee4d84e2cc1ec82e594b9ee061b9a477b23f72))
- **vitest:** lint ([dd207ff](https://github.com/biorate/core/commit/dd207ff369f9524d34cc327b985624dcec5cdfa4))
- **vitest:** Spec class added ([789588c](https://github.com/biorate/core/commit/789588ce60ce2eef55d2764a503959fde65bec02))
- **vitest:** Spec class removed ([bf50d47](https://github.com/biorate/core/commit/bf50d479c20252edd922121568860a6e8bf6b971))

## [1.2.3](https://github.com/biorate/core/compare/@biorate/vitest@1.2.2...@biorate/vitest@1.2.3) (2026-04-20)

### Bug Fixes

- doc ([49ffad4](https://github.com/biorate/core/commit/49ffad4934212c45903327afd2a5b11c42113c4d))

## [1.2.2](https://github.com/biorate/core/compare/@biorate/vitest@1.2.1...@biorate/vitest@1.2.2) (2026-04-20)

### Bug Fixes

- doc ([23e8a32](https://github.com/biorate/core/commit/23e8a32cc7b527b936c11dede7c4efaa6bc58c69))

## [1.2.1](https://github.com/biorate/core/compare/@biorate/vitest@1.2.0...@biorate/vitest@1.2.1) (2026-04-20)

### Bug Fixes

- doc ([9c581cf](https://github.com/biorate/core/commit/9c581cfe796dc63b849b0cf63a8f854aa12de41f))

# [1.2.0](https://github.com/biorate/core/compare/@biorate/vitest@1.1.0...@biorate/vitest@1.2.0) (2026-04-20)

### Features

- **vitest:** release ([cdd8f24](https://github.com/biorate/core/commit/cdd8f24044b30fb035fe761f8c05ab191f1b72e7))

# 1.1.0 (2026-04-20)

### Features

- **vitest:** release ([69e16ad](https://github.com/biorate/core/commit/69e16ad79bc28c83300f5caf53cd9f0f87f60a2f))
- **vitest:** release ([e8e29bc](https://github.com/biorate/core/commit/e8e29bc17e20ad764d026656c8f5ad856fafd8d3))
- **vitest:** release ([487a533](https://github.com/biorate/core/commit/487a533c7ab7c039ea03c00d386f6e533ce9dabc))
- **vitest:** release ([9a34b11](https://github.com/biorate/core/commit/9a34b11318c305b377f0787f15262f7366e8cd05))
- **vitest:** release ([f9bf671](https://github.com/biorate/core/commit/f9bf671f13520a4b84174a073b8e8dacbc40d48c))
- **vitest:** release ([e057f32](https://github.com/biorate/core/commit/e057f327edbb1d340a5b0d7c172b181c5f68704d))
- **vitest:** release ([0d68e81](https://github.com/biorate/core/commit/0d68e81755bdc6d372f331c73683f4f91f76309a))
- **vitest:** release ([9fd1413](https://github.com/biorate/core/commit/9fd14138e7cda84abc06a7ce3c3e788ab6b95321))
- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# Changelog

## 1.0.0

### Features

- Initial release
- OOP test decorators for Vitest
- Full Allure integration
- Support for test lifecycle hooks (beforeAll, afterAll, before, after)
- Test modifiers (skip, only, todo, timeout, repeats)
- Allure annotations (epic, feature, story, severity, owner, tags, labels, links, issues)
- Scenario pattern for reusable test steps
- Suite options (mode, timeout, retries)
- TypeScript support with full type safety
- Clean modular architecture
