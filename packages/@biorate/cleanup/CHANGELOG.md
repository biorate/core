# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.2.7](https://github.com/biorate/core/compare/%40biorate%2Fcleanup%402.2.6...%40biorate%2Fcleanup%402.2.7) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [2.2.6](https://github.com/biorate/core/compare/%40biorate%2Fcleanup%402.2.5...%40biorate%2Fcleanup%402.2.6) (2026-12-10)

**Note:** Version bump only for package @biorate/cleanup

## [2.2.5](https://github.com/biorate/core/compare/%40biorate%2Fcleanup%402.2.4...%40biorate%2Fcleanup%402.2.5) (2026-11-15)

**Note:** Version bump only for package @biorate/cleanup

## [2.2.4](https://github.com/biorate/core/compare/%40biorate%2Fcleanup%402.2.3...%40biorate%2Fcleanup%402.2.4) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.2.3](https://github.com/biorate/core/compare/@biorate/cleanup@2.2.2...@biorate/cleanup@2.2.3) (2026-06-26)

### Bug Fixes

- deps, docs ([b6f4931](https://github.com/biorate/core/commit/b6f4931e8df1009398b6e0a717f1ae9fbbb940a5))

## [2.2.2](https://github.com/biorate/core/compare/@biorate/cleanup@2.2.1...@biorate/cleanup@2.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [2.2.1](https://github.com/biorate/core/compare/@biorate/cleanup@2.2.0...@biorate/cleanup@2.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/cleanup

# [2.2.0](https://github.com/biorate/core/compare/@biorate/cleanup@2.1.0...@biorate/cleanup@2.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/cleanup@2.0.0...@biorate/cleanup@2.1.0) (2026-05-16)

### Features

- **cleanup:** bin fixed ([7e8fe24](https://github.com/biorate/core/commit/7e8fe245c23360a7f32f9afdbb84d10a72d21354))

# [2.0.0](https://github.com/biorate/core/compare/@biorate/cleanup@1.172.0...@biorate/cleanup@2.0.0) (2026-05-14)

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

# [1.172.0](https://github.com/biorate/core/compare/@biorate/cleanup@1.171.0...@biorate/cleanup@1.172.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [1.171.0](https://github.com/biorate/core/compare/@biorate/cleanup@1.170.0...@biorate/cleanup@1.171.0) (2026-02-13)

### Features

- vitest-intergation ([635a66f](https://github.com/biorate/core/commit/635a66fe3c8e3b79b3103b33d77ec262fc99ffe2))
- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

# 1.170.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

## 1.169.1 (2026-01-22)

### Bug Fixes

- **cleanup:** doc ([cae7d7f](https://github.com/biorate/core/commit/cae7d7fd2535d772c5c671caf9f6e49ba551f6e3))

# 1.169.0 (2026-01-22)

### Features

- **cleanup:** bin file added ([7f1bbd9](https://github.com/biorate/core/commit/7f1bbd9f82515bd0e6314b62fe360cb62ab54ebb))

## 1.168.1 (2026-01-21)

### Bug Fixes

- **cleanup:** doc ([235729c](https://github.com/biorate/core/commit/235729c77b8937be6704f0faf07a310a5fb5a317))

# 1.168.0 (2026-01-21)

### Features

- **cleanup:** release ([3898c2b](https://github.com/biorate/core/commit/3898c2b280d214cf590c02837baca3b4405ee348))

## [1.169.1](https://github.com/biorate/core/compare/v1.169.0...v1.169.1) (2026-01-22)

### Bug Fixes

- **cleanup:** doc ([cae7d7f](https://github.com/biorate/core/commit/cae7d7fd2535d772c5c671caf9f6e49ba551f6e3))

# [1.169.0](https://github.com/biorate/core/compare/v1.168.1...v1.169.0) (2026-01-22)

### Features

- **cleanup:** bin file added ([7f1bbd9](https://github.com/biorate/core/commit/7f1bbd9f82515bd0e6314b62fe360cb62ab54ebb))

## [1.168.1](https://github.com/biorate/core/compare/v1.168.0...v1.168.1) (2026-01-21)

### Bug Fixes

- **cleanup:** doc ([235729c](https://github.com/biorate/core/commit/235729c77b8937be6704f0faf07a310a5fb5a317))

# [1.168.0](https://github.com/biorate/core/compare/v1.167.1...v1.168.0) (2026-01-21)

### Features

- **cleanup:** release ([3898c2b](https://github.com/biorate/core/commit/3898c2b280d214cf590c02837baca3b4405ee348))
