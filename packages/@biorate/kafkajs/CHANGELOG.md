# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.2.8](https://github.com/biorate/core/compare/%40biorate%2Fkafkajs%402.2.7...%40biorate%2Fkafkajs%402.2.8) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [2.2.7](https://github.com/biorate/core/compare/%40biorate%2Fkafkajs%402.2.6...%40biorate%2Fkafkajs%402.2.7) (2026-12-10)

### Bug Fixes

- **types:** explicit prom-client generic type args; repair stale snapshots, prettier and flaky color test ([fe52eba](https://github.com/biorate/core/commit/fe52ebaedff4e42a22a3e737ad803cd5ca6cefc1))

## [2.2.6](https://github.com/biorate/core/compare/%40biorate%2Fkafkajs%402.2.5...%40biorate%2Fkafkajs%402.2.6) (2026-12-10)

**Note:** Version bump only for package @biorate/kafkajs

## [2.2.5](https://github.com/biorate/core/compare/%40biorate%2Fkafkajs%402.2.4...%40biorate%2Fkafkajs%402.2.5) (2026-11-15)

**Note:** Version bump only for package @biorate/kafkajs

## [2.2.4](https://github.com/biorate/core/compare/%40biorate%2Fkafkajs%402.2.3...%40biorate%2Fkafkajs%402.2.4) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.2.3](https://github.com/biorate/core/compare/@biorate/kafkajs@2.2.2...@biorate/kafkajs@2.2.3) (2026-06-26)

**Note:** Version bump only for package @biorate/kafkajs

## [2.2.2](https://github.com/biorate/core/compare/@biorate/kafkajs@2.2.1...@biorate/kafkajs@2.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [2.2.1](https://github.com/biorate/core/compare/@biorate/kafkajs@2.2.0...@biorate/kafkajs@2.2.1) (2026-06-26)

### Bug Fixes

- docs ([e7ef07a](https://github.com/biorate/core/commit/e7ef07ada7d3759a33ca65fbf7b5649f5116eab0))

# [2.2.0](https://github.com/biorate/core/compare/@biorate/kafkajs@2.1.0...@biorate/kafkajs@2.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/kafkajs@2.0.1...@biorate/kafkajs@2.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/kafkajs@2.0.0...@biorate/kafkajs@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/kafkajs

# [2.0.0](https://github.com/biorate/core/compare/@biorate/kafkajs@1.159.2...@biorate/kafkajs@2.0.0) (2026-05-14)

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

## [1.159.2](https://github.com/biorate/core/compare/@biorate/kafkajs@1.159.1...@biorate/kafkajs@1.159.2) (2026-05-04)

**Note:** Version bump only for package @biorate/kafkajs

## [1.159.1](https://github.com/biorate/core/compare/@biorate/kafkajs@1.159.0...@biorate/kafkajs@1.159.1) (2026-05-04)

**Note:** Version bump only for package @biorate/kafkajs

# [1.159.0](https://github.com/biorate/core/compare/@biorate/kafkajs@1.158.1...@biorate/kafkajs@1.159.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

## [1.158.1](https://github.com/biorate/core/compare/@biorate/kafkajs@1.158.0...@biorate/kafkajs@1.158.1) (2026-03-24)

**Note:** Version bump only for package @biorate/kafkajs

# [1.158.0](https://github.com/biorate/core/compare/@biorate/kafkajs@1.157.0...@biorate/kafkajs@1.158.0) (2026-02-13)

### Features

- vitest-intergation ([635a66f](https://github.com/biorate/core/commit/635a66fe3c8e3b79b3103b33d77ec262fc99ffe2))
- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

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

# 1.120.0 (2025-04-29)

# 1.104.0 (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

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

## 1.76.3 (2024-07-11)

# 1.68.0 (2024-04-17)

### Features

- **rdkafka:** metrics ([abe0981](https://github.com/biorate/core/commit/abe09811b302ffdcdcfe11920ae0b8c32974b27a))

# 1.67.0 (2024-04-17)

### Features

- **kafkajs:** metrics ([863a009](https://github.com/biorate/core/commit/863a009703260a8a4c1291a9423215b6ce19a8ad))

## 1.65.4 (2024-03-26)

# 1.54.0 (2024-01-11)

## 1.42.2 (2023-09-07)

## 1.42.1 (2023-09-04)

## 1.38.4 (2023-08-11)

## 1.38.3 (2023-08-10)

## 1.38.2 (2023-08-10)

## 1.38.1 (2023-08-10)

## 1.30.12 (2023-07-18)

## 1.30.11 (2023-07-04)

## 1.30.10 (2023-07-04)

### Bug Fixes

- **prometheus:** settings ts errors fix ([addf8e7](https://github.com/biorate/core/commit/addf8e7b1dc1574457d4671dedfc5b7ef40dddea))

## 1.30.9 (2023-07-04)

## 1.30.8 (2023-07-03)

# 1.29.0 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## 1.28.2 (2023-05-05)

## 1.28.1 (2023-05-05)

# 1.28.0 (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## 1.27.2 (2023-04-20)

## 1.27.1 (2023-04-17)

# 1.27.0 (2023-04-17)

# 1.26.0 (2023-04-14)

# 1.24.0 (2023-02-01)

## 1.22.8 (2022-12-08)

### Bug Fixes

- **rdkafka:** prometheus metrics added ([0b507f3](https://github.com/biorate/core/commit/0b507f3990cd62dc6fed230a4c328a6dacc5c369))

## 1.22.7 (2022-12-07)

### Bug Fixes

- files merge in config in config-loader-merge, kafkajs consumer subscribe chunk method ([80d9fcd](https://github.com/biorate/core/commit/80d9fcd4d4655085aa6f3b79eb8cd92d0f22b661))
- **kafkajs:** monitoring ([dc7c134](https://github.com/biorate/core/commit/dc7c13478c110ffe72ffa0fad9645a27ecdb2969))
- **prometheus:** decorator bug fix ([730ac2f](https://github.com/biorate/core/commit/730ac2f6ab85e2d47c2bd724ad637d91cb07884c))

## 1.22.4 (2022-11-28)

### Bug Fixes

- **kafkajs:** docs ([d065324](https://github.com/biorate/core/commit/d065324d70e13a513109a502ac47d95abaead781))

## 1.22.3 (2022-11-28)

### Bug Fixes

- **kafkajs:** module added, rdkafka types fix ([7f610d6](https://github.com/biorate/core/commit/7f610d62105764bc97b3bc912332eca1f29286f4))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/kafkajs

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/kafkajs

## [1.152.1](https://github.com/biorate/core/compare/v1.152.0...v1.152.1) (2025-09-05)

**Note:** Version bump only for package @biorate/kafkajs

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

**Note:** Version bump only for package @biorate/kafkajs

# [1.104.0](https://github.com/biorate/core/compare/v1.102.1...v1.104.0) (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

# [1.103.0](https://github.com/biorate/core/compare/v1.102.1...v1.103.0) (2025-02-28)

**Note:** Version bump only for package @biorate/kafkajs

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/kafkajs

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/kafkajs

# [1.96.0](https://github.com/biorate/core/compare/v1.95.1...v1.96.0) (2024-12-26)

**Note:** Version bump only for package @biorate/kafkajs

## [1.95.1](https://github.com/biorate/core/compare/v1.95.0...v1.95.1) (2024-12-26)

**Note:** Version bump only for package @biorate/kafkajs

# [1.95.0](https://github.com/biorate/core/compare/v1.94.1...v1.95.0) (2024-12-26)

**Note:** Version bump only for package @biorate/kafkajs

## [1.93.1](https://github.com/biorate/core/compare/v1.93.0...v1.93.1) (2024-12-19)

**Note:** Version bump only for package @biorate/kafkajs

# [1.93.0](https://github.com/biorate/core/compare/v1.92.0...v1.93.0) (2024-12-19)

**Note:** Version bump only for package @biorate/kafkajs

## [1.91.5](https://github.com/biorate/core/compare/v1.91.4...v1.91.5) (2024-12-06)

**Note:** Version bump only for package @biorate/kafkajs

## [1.91.4](https://github.com/biorate/core/compare/v1.91.3...v1.91.4) (2024-12-06)

**Note:** Version bump only for package @biorate/kafkajs

## [1.91.3](https://github.com/biorate/core/compare/v1.91.2...v1.91.3) (2024-12-06)

**Note:** Version bump only for package @biorate/kafkajs

## [1.91.2](https://github.com/biorate/core/compare/v1.91.1...v1.91.2) (2024-12-06)

**Note:** Version bump only for package @biorate/kafkajs

## [1.91.1](https://github.com/biorate/core/compare/v1.91.0...v1.91.1) (2024-12-06)

**Note:** Version bump only for package @biorate/kafkajs

# [1.91.0](https://github.com/biorate/core/compare/v1.90.0...v1.91.0) (2024-12-05)

**Note:** Version bump only for package @biorate/kafkajs

# [1.90.0](https://github.com/biorate/core/compare/v1.89.0...v1.90.0) (2024-12-05)

**Note:** Version bump only for package @biorate/kafkajs

## [1.76.3](https://github.com/biorate/core/compare/v1.76.2...v1.76.3) (2024-07-11)

**Note:** Version bump only for package @biorate/kafkajs

# [1.68.0](https://github.com/biorate/core/compare/v1.67.0...v1.68.0) (2024-04-17)

### Features

- **rdkafka:** metrics ([abe0981](https://github.com/biorate/core/commit/abe09811b302ffdcdcfe11920ae0b8c32974b27a))

# [1.67.0](https://github.com/biorate/core/compare/v1.66.2...v1.67.0) (2024-04-17)

### Features

- **kafkajs:** metrics ([863a009](https://github.com/biorate/core/commit/863a009703260a8a4c1291a9423215b6ce19a8ad))

## [1.65.4](https://github.com/biorate/core/compare/v1.65.3...v1.65.4) (2024-03-26)

**Note:** Version bump only for package @biorate/kafkajs

# [1.54.0](https://github.com/biorate/core/compare/v1.53.3...v1.54.0) (2024-01-11)

**Note:** Version bump only for package @biorate/kafkajs

## [1.42.2](https://github.com/biorate/core/compare/v1.42.1...v1.42.2) (2023-09-07)

**Note:** Version bump only for package @biorate/kafkajs

## [1.42.1](https://github.com/biorate/core/compare/v1.42.0...v1.42.1) (2023-09-04)

**Note:** Version bump only for package @biorate/kafkajs

## [1.38.4](https://github.com/biorate/core/compare/v1.38.3...v1.38.4) (2023-08-11)

**Note:** Version bump only for package @biorate/kafkajs

## [1.38.3](https://github.com/biorate/core/compare/v1.38.2...v1.38.3) (2023-08-10)

**Note:** Version bump only for package @biorate/kafkajs

## [1.38.2](https://github.com/biorate/core/compare/v1.38.1...v1.38.2) (2023-08-10)

**Note:** Version bump only for package @biorate/kafkajs

## [1.38.1](https://github.com/biorate/core/compare/v1.38.0...v1.38.1) (2023-08-10)

**Note:** Version bump only for package @biorate/kafkajs

## [1.30.12](https://github.com/biorate/core/compare/v1.30.11...v1.30.12) (2023-07-18)

**Note:** Version bump only for package @biorate/kafkajs

## [1.30.11](https://github.com/biorate/core/compare/v1.30.10...v1.30.11) (2023-07-04)

**Note:** Version bump only for package @biorate/kafkajs

## [1.30.10](https://github.com/biorate/core/compare/v1.30.9...v1.30.10) (2023-07-04)

### Bug Fixes

- **prometheus:** settings ts errors fix ([addf8e7](https://github.com/biorate/core/commit/addf8e7b1dc1574457d4671dedfc5b7ef40dddea))

## [1.30.9](https://github.com/biorate/core/compare/v1.30.8...v1.30.9) (2023-07-04)

**Note:** Version bump only for package @biorate/kafkajs

## [1.30.8](https://github.com/biorate/core/compare/v1.30.7...v1.30.8) (2023-07-03)

**Note:** Version bump only for package @biorate/kafkajs

# [1.29.0](https://github.com/biorate/core/compare/v1.28.2...v1.29.0) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## [1.28.2](https://github.com/biorate/core/compare/v1.28.1...v1.28.2) (2023-05-05)

**Note:** Version bump only for package @biorate/kafkajs

## [1.28.1](https://github.com/biorate/core/compare/v1.28.0...v1.28.1) (2023-05-05)

**Note:** Version bump only for package @biorate/kafkajs

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## [1.27.2](https://github.com/biorate/core/compare/v1.27.1...v1.27.2) (2023-04-20)

**Note:** Version bump only for package @biorate/kafkajs

## [1.27.1](https://github.com/biorate/core/compare/v1.27.0...v1.27.1) (2023-04-17)

**Note:** Version bump only for package @biorate/kafkajs

# [1.27.0](https://github.com/biorate/core/compare/v1.26.0...v1.27.0) (2023-04-17)

**Note:** Version bump only for package @biorate/kafkajs

# [1.26.0](https://github.com/biorate/core/compare/v1.25.5...v1.26.0) (2023-04-14)

**Note:** Version bump only for package @biorate/kafkajs

# [1.24.0](https://github.com/biorate/core/compare/v1.23.2...v1.24.0) (2023-02-01)

**Note:** Version bump only for package @biorate/kafkajs

## [1.22.8](https://github.com/biorate/core/compare/v1.22.7...v1.22.8) (2022-12-08)

### Bug Fixes

- **rdkafka:** prometheus metrics added ([0b507f3](https://github.com/biorate/core/commit/0b507f3990cd62dc6fed230a4c328a6dacc5c369))

## [1.22.7](https://github.com/biorate/core/compare/v1.22.6...v1.22.7) (2022-12-07)

### Bug Fixes

- files merge in config in config-loader-merge, kafkajs consumer subscribe chunk method ([80d9fcd](https://github.com/biorate/core/commit/80d9fcd4d4655085aa6f3b79eb8cd92d0f22b661))
- **kafkajs:** monitoring ([dc7c134](https://github.com/biorate/core/commit/dc7c13478c110ffe72ffa0fad9645a27ecdb2969))
- **prometheus:** decorator bug fix ([730ac2f](https://github.com/biorate/core/commit/730ac2f6ab85e2d47c2bd724ad637d91cb07884c))

## [1.22.4](https://github.com/biorate/core/compare/v1.22.3...v1.22.4) (2022-11-28)

### Bug Fixes

- **kafkajs:** docs ([d065324](https://github.com/biorate/core/commit/d065324d70e13a513109a502ac47d95abaead781))

## [1.22.3](https://github.com/biorate/core/compare/v1.22.2...v1.22.3) (2022-11-28)

### Bug Fixes

- **kafkajs:** module added, rdkafka types fix ([7f610d6](https://github.com/biorate/core/commit/7f610d62105764bc97b3bc912332eca1f29286f4))
