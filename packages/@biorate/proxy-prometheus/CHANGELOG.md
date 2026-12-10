# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.13](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.12...%40biorate%2Fproxy-prometheus%402.1.13) (2026-12-10)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.12](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.11...%40biorate%2Fproxy-prometheus%402.1.12) (2026-12-10)

### Bug Fixes

- **types:** explicit prom-client generic type args; repair stale snapshots, prettier and flaky color test ([fe52eba](https://github.com/biorate/core/commit/fe52ebaedff4e42a22a3e737ad803cd5ca6cefc1))

## [2.1.11](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.10...%40biorate%2Fproxy-prometheus%402.1.11) (2026-12-10)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.10](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.9...%40biorate%2Fproxy-prometheus%402.1.10) (2026-11-15)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.9](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.8...%40biorate%2Fproxy-prometheus%402.1.9) (2026-11-10)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.8](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.7...%40biorate%2Fproxy-prometheus%402.1.8) (2026-11-03)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.7](https://github.com/biorate/core/compare/%40biorate%2Fproxy-prometheus%402.1.6...%40biorate%2Fproxy-prometheus%402.1.7) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.1.6](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.5...@biorate/proxy-prometheus@2.1.6) (2026-09-01)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.5](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.4...@biorate/proxy-prometheus@2.1.5) (2026-06-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.4](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.3...@biorate/proxy-prometheus@2.1.4) (2026-06-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.3](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.2...@biorate/proxy-prometheus@2.1.3) (2026-06-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.1.2](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.1...@biorate/proxy-prometheus@2.1.2) (2026-06-26)

### Bug Fixes

- docs ([e7ef07a](https://github.com/biorate/core/commit/e7ef07ada7d3759a33ca65fbf7b5649f5116eab0))

## [2.1.1](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.1.0...@biorate/proxy-prometheus@2.1.1) (2026-06-18)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [2.1.0](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.0.2...@biorate/proxy-prometheus@2.1.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

## [2.0.2](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.0.1...@biorate/proxy-prometheus@2.0.2) (2026-05-18)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [2.0.1](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@2.0.0...@biorate/proxy-prometheus@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [2.0.0](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.159.3...@biorate/proxy-prometheus@2.0.0) (2026-05-14)

- feat!: ESLint added with auto-fix for all packages ([d17b810](https://github.com/biorate/core/commit/d17b81046ef6b4be217b01ef059a5a828e590fac))

### Features

- esm/cjs build ([9119647](https://github.com/biorate/core/commit/9119647796041c2030cbc3c8edb612159d364825))
- esm/cjs build ([4072a50](https://github.com/biorate/core/commit/4072a50de28e322b94b979716080bfad00e8f76d))
- esm/cjs build ([08f82c0](https://github.com/biorate/core/commit/08f82c0f5e3d94173249d47e2e0cf15dc0f01c6c))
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

## [1.159.3](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.159.2...@biorate/proxy-prometheus@1.159.3) (2026-05-04)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.159.2](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.159.1...@biorate/proxy-prometheus@1.159.2) (2026-05-04)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.159.1](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.159.0...@biorate/proxy-prometheus@1.159.1) (2026-04-21)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.159.0](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.5...@biorate/proxy-prometheus@1.159.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

## [1.158.5](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.4...@biorate/proxy-prometheus@1.158.5) (2026-04-10)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.158.4](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.3...@biorate/proxy-prometheus@1.158.4) (2026-04-10)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.158.3](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.2...@biorate/proxy-prometheus@1.158.3) (2026-03-24)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.158.2](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.1...@biorate/proxy-prometheus@1.158.2) (2026-03-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.158.1](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.158.0...@biorate/proxy-prometheus@1.158.1) (2026-03-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.158.0](https://github.com/biorate/core/compare/@biorate/proxy-prometheus@1.157.0...@biorate/proxy-prometheus@1.158.0) (2026-02-13)

### Features

- vitest-intergation ([78368a5](https://github.com/biorate/core/commit/78368a534c0f55685d9b91b046100c98316f30c9))

# 1.157.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))
- tests ([51a593f](https://github.com/biorate/core/commit/51a593f301b185e24a39513d503fcb0608e477f8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

## 1.156.2 (2025-09-18)

# 1.156.0 (2025-09-18)

## 1.152.1 (2025-09-05)

# 1.149.0 (2025-08-08)

# 1.139.0 (2025-07-11)

## 1.138.2 (2025-06-17)

## 1.138.1 (2025-06-16)

# 1.120.0 (2025-04-29)

# 1.117.0 (2025-04-21)

# 1.116.0 (2025-04-16)

# 1.115.0 (2025-04-15)

# 1.114.0 (2025-04-15)

# 1.112.0 (2025-04-14)

# 1.110.0 (2025-03-14)

# 1.104.0 (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

## 1.96.2 (2025-01-24)

## 1.96.1 (2025-01-16)

# 1.96.0 (2024-12-26)

## 1.95.1 (2024-12-26)

# 1.95.0 (2024-12-26)

## 1.93.1 (2024-12-19)

# 1.93.0 (2024-12-19)

## 1.91.5 (2024-12-06)

## 1.91.4 (2024-12-06)

## 1.91.3 (2024-12-06)

## 1.91.2 (2024-12-06)

## 1.91.1 (2024-12-06)

# 1.91.0 (2024-12-05)

# 1.90.0 (2024-12-05)

## 1.87.2 (2024-09-11)

# 1.86.0 (2024-09-05)

## 1.85.2 (2024-09-04)

### Bug Fixes

- **proxy-prometheus:** docs ([a2ea676](https://github.com/biorate/core/commit/a2ea67685dca69d2873fe880d6ae9ce63e7caf45))

## 1.85.1 (2024-09-04)

### Bug Fixes

- **proxy-prometheus:** types ([cf861e6](https://github.com/biorate/core/commit/cf861e6a0b04eaf2c9c837916dd52efcc4e981f2))

# 1.85.0 (2024-09-04)

### Features

- **proxy-prometheus:** release ([d2722f8](https://github.com/biorate/core/commit/d2722f871a57ce2985998ec3288df70abf7ae748))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.152.1](https://github.com/biorate/core/compare/v1.152.0...v1.152.1) (2025-09-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.149.0](https://github.com/biorate/core/compare/v1.148.2...v1.149.0) (2025-08-08)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.139.0](https://github.com/biorate/core/compare/v1.138.2...v1.139.0) (2025-07-11)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.138.2](https://github.com/biorate/core/compare/v1.138.1...v1.138.2) (2025-06-17)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.138.1](https://github.com/biorate/core/compare/v1.138.0...v1.138.1) (2025-06-16)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.117.0](https://github.com/biorate/core/compare/v1.116.0...v1.117.0) (2025-04-21)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.116.0](https://github.com/biorate/core/compare/v1.115.0...v1.116.0) (2025-04-16)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.115.0](https://github.com/biorate/core/compare/v1.114.0...v1.115.0) (2025-04-15)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.114.0](https://github.com/biorate/core/compare/v1.113.0...v1.114.0) (2025-04-15)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.112.0](https://github.com/biorate/core/compare/v1.111.0...v1.112.0) (2025-04-14)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.110.0](https://github.com/biorate/core/compare/v1.109.1...v1.110.0) (2025-03-14)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.104.0](https://github.com/biorate/core/compare/v1.102.1...v1.104.0) (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

# [1.103.0](https://github.com/biorate/core/compare/v1.102.1...v1.103.0) (2025-02-28)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.96.2](https://github.com/biorate/core/compare/v1.96.1...v1.96.2) (2025-01-24)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.96.1](https://github.com/biorate/core/compare/v1.96.0...v1.96.1) (2025-01-16)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.96.0](https://github.com/biorate/core/compare/v1.95.1...v1.96.0) (2024-12-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.95.1](https://github.com/biorate/core/compare/v1.95.0...v1.95.1) (2024-12-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.95.0](https://github.com/biorate/core/compare/v1.94.1...v1.95.0) (2024-12-26)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.93.1](https://github.com/biorate/core/compare/v1.93.0...v1.93.1) (2024-12-19)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.93.0](https://github.com/biorate/core/compare/v1.92.0...v1.93.0) (2024-12-19)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.91.5](https://github.com/biorate/core/compare/v1.91.4...v1.91.5) (2024-12-06)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.91.4](https://github.com/biorate/core/compare/v1.91.3...v1.91.4) (2024-12-06)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.91.3](https://github.com/biorate/core/compare/v1.91.2...v1.91.3) (2024-12-06)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.91.2](https://github.com/biorate/core/compare/v1.91.1...v1.91.2) (2024-12-06)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.91.1](https://github.com/biorate/core/compare/v1.91.0...v1.91.1) (2024-12-06)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.91.0](https://github.com/biorate/core/compare/v1.90.0...v1.91.0) (2024-12-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.90.0](https://github.com/biorate/core/compare/v1.89.0...v1.90.0) (2024-12-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.87.2](https://github.com/biorate/core/compare/v1.87.1...v1.87.2) (2024-09-11)

**Note:** Version bump only for package @biorate/proxy-prometheus

# [1.86.0](https://github.com/biorate/core/compare/v1.85.2...v1.86.0) (2024-09-05)

**Note:** Version bump only for package @biorate/proxy-prometheus

## [1.85.2](https://github.com/biorate/core/compare/v1.85.1...v1.85.2) (2024-09-04)

### Bug Fixes

- **proxy-prometheus:** docs ([a2ea676](https://github.com/biorate/core/commit/a2ea67685dca69d2873fe880d6ae9ce63e7caf45))

## [1.85.1](https://github.com/biorate/core/compare/v1.85.0...v1.85.1) (2024-09-04)

### Bug Fixes

- **proxy-prometheus:** types ([cf861e6](https://github.com/biorate/core/commit/cf861e6a0b04eaf2c9c837916dd52efcc4e981f2))

# [1.85.0](https://github.com/biorate/core/compare/v1.84.1...v1.85.0) (2024-09-04)

### Features

- **proxy-prometheus:** release ([d2722f8](https://github.com/biorate/core/commit/d2722f871a57ce2985998ec3288df70abf7ae748))
