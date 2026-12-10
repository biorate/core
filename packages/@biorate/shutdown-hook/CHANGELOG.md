# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.6](https://github.com/biorate/core/compare/%40biorate%2Fshutdown-hook%402.1.5...%40biorate%2Fshutdown-hook%402.1.6) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [2.1.5](https://github.com/biorate/core/compare/%40biorate%2Fshutdown-hook%402.1.4...%40biorate%2Fshutdown-hook%402.1.5) (2026-12-10)

**Note:** Version bump only for package @biorate/shutdown-hook

## [2.1.4](https://github.com/biorate/core/compare/%40biorate%2Fshutdown-hook%402.1.3...%40biorate%2Fshutdown-hook%402.1.4) (2026-11-15)

**Note:** Version bump only for package @biorate/shutdown-hook

## [2.1.3](https://github.com/biorate/core/compare/%40biorate%2Fshutdown-hook%402.1.2...%40biorate%2Fshutdown-hook%402.1.3) (2026-10-15)

**Note:** Version bump only for package @biorate/shutdown-hook

## [2.1.2](https://github.com/biorate/core/compare/@biorate/shutdown-hook@2.1.1...@biorate/shutdown-hook@2.1.2) (2026-06-26)

**Note:** Version bump only for package @biorate/shutdown-hook

## [2.1.1](https://github.com/biorate/core/compare/@biorate/shutdown-hook@2.1.0...@biorate/shutdown-hook@2.1.1) (2026-06-26)

**Note:** Version bump only for package @biorate/shutdown-hook

# [2.1.0](https://github.com/biorate/core/compare/@biorate/shutdown-hook@2.0.1...@biorate/shutdown-hook@2.1.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/shutdown-hook@2.0.0...@biorate/shutdown-hook@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/shutdown-hook

# [2.0.0](https://github.com/biorate/core/compare/@biorate/shutdown-hook@1.159.0...@biorate/shutdown-hook@2.0.0) (2026-05-14)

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

# [1.159.0](https://github.com/biorate/core/compare/@biorate/shutdown-hook@1.158.0...@biorate/shutdown-hook@1.159.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [1.158.0](https://github.com/biorate/core/compare/@biorate/shutdown-hook@1.157.0...@biorate/shutdown-hook@1.158.0) (2026-02-13)

### Features

- vitest-intergation ([78368a5](https://github.com/biorate/core/commit/78368a534c0f55685d9b91b046100c98316f30c9))

# 1.157.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

# 1.156.0 (2025-09-18)

### Features

- **shutdown-hook :** shutdown on uncaughtException and unhandledRejection ([5d9ad7f](https://github.com/biorate/core/commit/5d9ad7f3afd386c1175172bda90b3d55372b019a))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

## 1.42.1 (2023-09-04)

### Bug Fixes

- **shutdown-hook:** process.exit on client onShutdown fixed ([df0caf6](https://github.com/biorate/core/commit/df0caf613a72abe67e56c854b58a90196a4e30e4))

## 1.30.12 (2023-07-18)

### Bug Fixes

- **shutdown-hook:** process.exit fix ([2d8408d](https://github.com/biorate/core/commit/2d8408d23f1a3422f2c7e39d1bcec6f23e9824a4))

# 1.29.0 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## 1.28.2 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([b4d2816](https://github.com/biorate/core/commit/b4d28162e3848e27a59417f41f2567f2402223de))

## 1.28.1 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** log uncaughtException or unhandledRejection ([74bc207](https://github.com/biorate/core/commit/74bc207e7523f02462788acaa482a41a914b329c))

# 1.28.0 (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## 1.27.1 (2023-04-17)

### Bug Fixes

- **shutdown-hook:** doc update ([fe7d6c1](https://github.com/biorate/core/commit/fe7d6c129762f76e7eb75a97f709869ad0771e0a))

# 1.27.0 (2023-04-17)

### Features

- **shutdown-hook:** exit event handle ([c6792e6](https://github.com/biorate/core/commit/c6792e660ee0263f9484f77716daa9bac93f4810))

# 1.26.0 (2023-04-14)

### Features

- **shutdown-hook:** add new module ([541653c](https://github.com/biorate/core/commit/541653cba1df6f65d6dd763aeef8053055bfedc2))

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

### Features

- **shutdown-hook :** shutdown on uncaughtException and unhandledRejection ([5d9ad7f](https://github.com/biorate/core/commit/5d9ad7f3afd386c1175172bda90b3d55372b019a))

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/shutdown-hook

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/shutdown-hook

## [1.42.1](https://github.com/biorate/core/compare/v1.42.0...v1.42.1) (2023-09-04)

### Bug Fixes

- **shutdown-hook:** process.exit on client onShutdown fixed ([df0caf6](https://github.com/biorate/core/commit/df0caf613a72abe67e56c854b58a90196a4e30e4))

## [1.30.12](https://github.com/biorate/core/compare/v1.30.11...v1.30.12) (2023-07-18)

### Bug Fixes

- **shutdown-hook:** process.exit fix ([2d8408d](https://github.com/biorate/core/commit/2d8408d23f1a3422f2c7e39d1bcec6f23e9824a4))

# [1.29.0](https://github.com/biorate/core/compare/v1.28.2...v1.29.0) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## [1.28.2](https://github.com/biorate/core/compare/v1.28.1...v1.28.2) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([b4d2816](https://github.com/biorate/core/commit/b4d28162e3848e27a59417f41f2567f2402223de))

## [1.28.1](https://github.com/biorate/core/compare/v1.28.0...v1.28.1) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** log uncaughtException or unhandledRejection ([74bc207](https://github.com/biorate/core/commit/74bc207e7523f02462788acaa482a41a914b329c))

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## [1.27.1](https://github.com/biorate/core/compare/v1.27.0...v1.27.1) (2023-04-17)

### Bug Fixes

- **shutdown-hook:** doc update ([fe7d6c1](https://github.com/biorate/core/commit/fe7d6c129762f76e7eb75a97f709869ad0771e0a))

# [1.27.0](https://github.com/biorate/core/compare/v1.26.0...v1.27.0) (2023-04-17)

### Features

- **shutdown-hook:** exit event handle ([c6792e6](https://github.com/biorate/core/commit/c6792e660ee0263f9484f77716daa9bac93f4810))

# [1.26.0](https://github.com/biorate/core/compare/v1.25.5...v1.26.0) (2023-04-14)

### Features

- **shutdown-hook:** add new module ([541653c](https://github.com/biorate/core/commit/541653cba1df6f65d6dd763aeef8053055bfedc2))
