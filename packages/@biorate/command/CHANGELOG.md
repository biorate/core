# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.2.8](https://github.com/biorate/core/compare/%40biorate%2Fcommand%402.2.7...%40biorate%2Fcommand%402.2.8) (2026-12-10)

**Note:** Version bump only for package @biorate/command

## [2.2.7](https://github.com/biorate/core/compare/%40biorate%2Fcommand%402.2.6...%40biorate%2Fcommand%402.2.7) (2026-12-10)

**Note:** Version bump only for package @biorate/command

## [2.2.6](https://github.com/biorate/core/compare/%40biorate%2Fcommand%402.2.5...%40biorate%2Fcommand%402.2.6) (2026-11-15)

**Note:** Version bump only for package @biorate/command

## [2.2.5](https://github.com/biorate/core/compare/%40biorate%2Fcommand%402.2.4...%40biorate%2Fcommand%402.2.5) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.2.4](https://github.com/biorate/core/compare/@biorate/command@2.2.3...@biorate/command@2.2.4) (2026-06-26)

### Bug Fixes

- deps, docs ([b6f4931](https://github.com/biorate/core/commit/b6f4931e8df1009398b6e0a717f1ae9fbbb940a5))

## [2.2.3](https://github.com/biorate/core/compare/@biorate/command@2.2.2...@biorate/command@2.2.3) (2026-06-26)

**Note:** Version bump only for package @biorate/command

## [2.2.2](https://github.com/biorate/core/compare/@biorate/command@2.2.1...@biorate/command@2.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [2.2.1](https://github.com/biorate/core/compare/@biorate/command@2.2.0...@biorate/command@2.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/command

# [2.2.0](https://github.com/biorate/core/compare/@biorate/command@2.1.0...@biorate/command@2.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/command@2.0.1...@biorate/command@2.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/command@2.0.0...@biorate/command@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/command

# [2.0.0](https://github.com/biorate/core/compare/@biorate/command@1.159.2...@biorate/command@2.0.0) (2026-05-14)

- feat!: ESLint added with auto-fix for all packages ([d17b810](https://github.com/biorate/core/commit/d17b81046ef6b4be217b01ef059a5a828e590fac))

### Features

- esm/cjs build ([9119647](https://github.com/biorate/core/commit/9119647796041c2030cbc3c8edb612159d364825))
- esm/cjs build ([4072a50](https://github.com/biorate/core/commit/4072a50de28e322b94b979716080bfad00e8f76d))
- esm/cjs build ([5cbf41b](https://github.com/biorate/core/commit/5cbf41b6861669dfac9a167b050aa14a35866e40))
- esm/cjs build ([9e020ee](https://github.com/biorate/core/commit/9e020ee5cd52c107308bcb48d1b48f90dd5437d6))
- prettier format added ([c8a9562](https://github.com/biorate/core/commit/c8a9562fc853347807b3a8b60cfe993627f000d0))

### BREAKING CHANGES

- Added ESLint configuration and scripts to all packages. The module export format changed and tarballs optimized.

* Added .eslintignore to exclude dist/, node_modules/, test files
* Added lint and lint:fix scripts to all 54 packages
* Added lint and lint:fix commands to root package.json
* Fixed auto-fixable ESLint issues across all packages
* Updated lerna.json for lint workflow

## [1.159.2](https://github.com/biorate/core/compare/@biorate/command@1.159.1...@biorate/command@1.159.2) (2026-05-04)

**Note:** Version bump only for package @biorate/command

## [1.159.1](https://github.com/biorate/core/compare/@biorate/command@1.159.0...@biorate/command@1.159.1) (2026-05-04)

**Note:** Version bump only for package @biorate/command

# [1.159.0](https://github.com/biorate/core/compare/@biorate/command@1.158.0...@biorate/command@1.159.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [1.158.0](https://github.com/biorate/core/compare/@biorate/command@1.157.0...@biorate/command@1.158.0) (2026-02-13)

### Features

- vitest-intergation ([635a66f](https://github.com/biorate/core/commit/635a66fe3c8e3b79b3103b33d77ec262fc99ffe2))
- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

# 1.157.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- @types/node@24.10.12 up ([697a5fe](https://github.com/biorate/core/commit/697a5fec68b91b974243b271c5f073f6a3095477))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

## 1.156.2 (2025-09-18)

# 1.156.0 (2025-09-18)

# 1.120.0 (2025-04-29)

# 1.117.0 (2025-04-21)

### Bug Fixes

- **command:** index.d.ts ([f39168b](https://github.com/biorate/core/commit/f39168b381936ad510c1dc82959062977cc1389c))

# 1.116.0 (2025-04-16)

### Features

- **axios:** FakeREsponse and error FakeAxiosError in stubs ([1d43f41](https://github.com/biorate/core/commit/1d43f411bf0eacf0e0ebbd9b4c18cdbdf93aaaae))
- **command:** release ([eb36007](https://github.com/biorate/core/commit/eb36007311696b8f48ca5a413f5a793ab10c26ff))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/command

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/command

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

**Note:** Version bump only for package @biorate/command

# [1.117.0](https://github.com/biorate/core/compare/v1.116.0...v1.117.0) (2025-04-21)

### Bug Fixes

- **command:** index.d.ts ([f39168b](https://github.com/biorate/core/commit/f39168b381936ad510c1dc82959062977cc1389c))

# [1.116.0](https://github.com/biorate/core/compare/v1.115.0...v1.116.0) (2025-04-16)

### Features

- **axios:** FakeREsponse and error FakeAxiosError in stubs ([1d43f41](https://github.com/biorate/core/commit/1d43f411bf0eacf0e0ebbd9b4c18cdbdf93aaaae))
- **command:** release ([eb36007](https://github.com/biorate/core/commit/eb36007311696b8f48ca5a413f5a793ab10c26ff))
