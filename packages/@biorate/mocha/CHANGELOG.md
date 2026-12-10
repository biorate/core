# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.5](https://github.com/biorate/core/compare/%40biorate%2Fmocha%402.1.4...%40biorate%2Fmocha%402.1.5) (2026-12-10)

**Note:** Version bump only for package @biorate/mocha

## [2.1.4](https://github.com/biorate/core/compare/%40biorate%2Fmocha%402.1.3...%40biorate%2Fmocha%402.1.4) (2026-11-15)

**Note:** Version bump only for package @biorate/mocha

## [2.1.3](https://github.com/biorate/core/compare/%40biorate%2Fmocha%402.1.2...%40biorate%2Fmocha%402.1.3) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.1.2](https://github.com/biorate/core/compare/@biorate/mocha@2.1.1...@biorate/mocha@2.1.2) (2026-06-26)

**Note:** Version bump only for package @biorate/mocha

## [2.1.1](https://github.com/biorate/core/compare/@biorate/mocha@2.1.0...@biorate/mocha@2.1.1) (2026-06-26)

**Note:** Version bump only for package @biorate/mocha

# [2.1.0](https://github.com/biorate/core/compare/@biorate/mocha@2.0.1...@biorate/mocha@2.1.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/mocha@2.0.0...@biorate/mocha@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/mocha

# [2.0.0](https://github.com/biorate/core/compare/@biorate/mocha@1.141.1...@biorate/mocha@2.0.0) (2026-05-14)

### Bug Fixes

- lint ([a0d70e0](https://github.com/biorate/core/commit/a0d70e04d9116c27b3fa024dac1c86493b60d194))

- feat!: ESLint added with auto-fix for all packages ([d17b810](https://github.com/biorate/core/commit/d17b81046ef6b4be217b01ef059a5a828e590fac))

### Features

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

## [1.141.1](https://github.com/biorate/core/compare/@biorate/mocha@1.141.0...@biorate/mocha@1.141.1) (2026-04-20)

**Note:** Version bump only for package @biorate/mocha

# [1.141.0](https://github.com/biorate/core/compare/@biorate/mocha@1.140.0...@biorate/mocha@1.141.0) (2026-02-13)

### Features

- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

# 1.140.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- deps for nodejs v22 update ([5cfb39b](https://github.com/biorate/core/commit/5cfb39b9fe44911206f8ddc9f211324267fa70cb))
- tests ([51a593f](https://github.com/biorate/core/commit/51a593f301b185e24a39513d503fcb0608e477f8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

# 1.139.0 (2025-07-11)

### Bug Fixes

- axios tests and mocha deps ([04e0aba](https://github.com/biorate/core/commit/04e0abaac8e8505f9b8b5db91c7851182f50c0bc))

### Features

- **mocha:** deps update ([7aabf35](https://github.com/biorate/core/commit/7aabf35147fac058480800a04c92f6f56006d0aa))
- **mocha:** label decorator added ([bc00c89](https://github.com/biorate/core/commit/bc00c89a1753146738d80a61d56f6e342b160839))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

# 1.64.0 (2024-03-20)

# 1.58.0 (2024-02-05)

# 1.57.0 (2024-01-11)

### Features

- allure + run-context added ([bad339c](https://github.com/biorate/core/commit/bad339ca298cbafc3bea7351dd9df9028e63c98b))

# 1.53.0 (2024-01-10)

### Features

- **mocha:** Spec removed into mocha-spec module ([46c02fa](https://github.com/biorate/core/commit/46c02fad7fd5c35d945b0fbb36569ab9f9b58fe7))

# 1.52.0 (2024-01-10)

### Features

- **mocha:** Spec abstract class added ([60d7596](https://github.com/biorate/core/commit/60d7596ff7873c3f0590d9afe4ed1d9b4ff333e6))

# 1.51.0 (2023-12-11)

### Features

- **playwright:** types ([3c6e4bb](https://github.com/biorate/core/commit/3c6e4bb7efe379c047a1b21c7bd821a3bc5258f0))

# 1.49.0 (2023-12-11)

# 1.48.0 (2023-12-07)

### Features

- **mocha:** parallel tests ([e219566](https://github.com/biorate/core/commit/e219566a5d9b566f94e53fb99227146c2df90da6))

# 1.47.0 (2023-12-07)

### Features

- **mocha:** parallel tests ([b8626be](https://github.com/biorate/core/commit/b8626be52d2d15674dbae1a634d142f4ee85d38d))

# 1.46.0 (2023-12-07)

### Features

- **mocha:** parallel tests ([b956faf](https://github.com/biorate/core/commit/b956faf0ba512a589adfdc697b7190a3ffd23542))

## 1.45.1 (2023-11-30)

### Bug Fixes

- **mocha:** src add into npm ([edffa4d](https://github.com/biorate/core/commit/edffa4dd1f911ee865359d6d80147fc902d44faf))

# 1.45.0 (2023-11-30)

### Features

- **mocha:** module added ([af41dca](https://github.com/biorate/core/commit/af41dca35e6b2f99841bf1d64b2282dbbfde7763))
- **mocha:** module added ([954a82d](https://github.com/biorate/core/commit/954a82d6b411371ecca81bad855331200e608f80))

# [1.139.0](https://github.com/biorate/core/compare/v1.138.2...v1.139.0) (2025-07-11)

### Bug Fixes

- axios tests and mocha deps ([04e0aba](https://github.com/biorate/core/commit/04e0abaac8e8505f9b8b5db91c7851182f50c0bc))

### Features

- **mocha:** deps update ([7aabf35](https://github.com/biorate/core/commit/7aabf35147fac058480800a04c92f6f56006d0aa))
- **mocha:** label decorator added ([bc00c89](https://github.com/biorate/core/commit/bc00c89a1753146738d80a61d56f6e342b160839))

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/mocha

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/mocha

# [1.64.0](https://github.com/biorate/core/compare/v1.63.0...v1.64.0) (2024-03-20)

**Note:** Version bump only for package @biorate/mocha

# [1.58.0](https://github.com/biorate/core/compare/v1.57.0...v1.58.0) (2024-02-05)

**Note:** Version bump only for package @biorate/mocha

# [1.57.0](https://github.com/biorate/core/compare/v1.56.3...v1.57.0) (2024-01-11)

### Features

- allure + run-context added ([bad339c](https://github.com/biorate/core/commit/bad339ca298cbafc3bea7351dd9df9028e63c98b))

# [1.53.0](https://github.com/biorate/core/compare/v1.52.0...v1.53.0) (2024-01-10)

### Features

- **mocha:** Spec removed into mocha-spec module ([46c02fa](https://github.com/biorate/core/commit/46c02fad7fd5c35d945b0fbb36569ab9f9b58fe7))

# [1.52.0](https://github.com/biorate/core/compare/v1.51.1...v1.52.0) (2024-01-10)

### Features

- **mocha:** Spec abstract class added ([60d7596](https://github.com/biorate/core/commit/60d7596ff7873c3f0590d9afe4ed1d9b4ff333e6))

# [1.51.0](https://github.com/biorate/core/compare/v1.50.0...v1.51.0) (2023-12-11)

### Features

- **playwright:** types ([3c6e4bb](https://github.com/biorate/core/commit/3c6e4bb7efe379c047a1b21c7bd821a3bc5258f0))

# [1.49.0](https://github.com/biorate/core/compare/v1.48.0...v1.49.0) (2023-12-11)

**Note:** Version bump only for package @biorate/mocha

# [1.48.0](https://github.com/biorate/core/compare/v1.47.0...v1.48.0) (2023-12-07)

### Features

- **mocha:** parallel tests ([e219566](https://github.com/biorate/core/commit/e219566a5d9b566f94e53fb99227146c2df90da6))

# [1.47.0](https://github.com/biorate/core/compare/v1.46.0...v1.47.0) (2023-12-07)

### Features

- **mocha:** parallel tests ([b8626be](https://github.com/biorate/core/commit/b8626be52d2d15674dbae1a634d142f4ee85d38d))

# [1.46.0](https://github.com/biorate/core/compare/v1.45.1...v1.46.0) (2023-12-07)

### Features

- **mocha:** parallel tests ([b956faf](https://github.com/biorate/core/commit/b956faf0ba512a589adfdc697b7190a3ffd23542))

## [1.45.1](https://github.com/biorate/core/compare/v1.45.0...v1.45.1) (2023-11-30)

### Bug Fixes

- **mocha:** src add into npm ([edffa4d](https://github.com/biorate/core/commit/edffa4dd1f911ee865359d6d80147fc902d44faf))

# [1.45.0](https://github.com/biorate/core/compare/v1.44.1...v1.45.0) (2023-11-30)

### Features

- **mocha:** module added ([af41dca](https://github.com/biorate/core/commit/af41dca35e6b2f99841bf1d64b2282dbbfde7763))
- **mocha:** module added ([954a82d](https://github.com/biorate/core/commit/954a82d6b411371ecca81bad855331200e608f80))
