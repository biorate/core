# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0](https://github.com/biorate/core/compare/%40biorate%2Fmongodb%402.1.7...%40biorate%2Fmongodb%403.0.0) (2026-12-14)

### Bug Fixes

- **mongodb:** upgrade stack to close CVE-2026-126837 (QG critical) ([7fb8ef3](https://github.com/biorate/core/commit/7fb8ef32d03d56928bc88d804f28591ed844dcee))

### BREAKING CHANGES

- **mongodb:** public re-exports of mongodb and @typegoose/typegoose
  now reflect driver v7 / typegoose v13 type surface (callback-style
  types removed upstream); next lerna version must bump
  @biorate/mongodb to a new major.

## [2.1.7](https://github.com/biorate/core/compare/%40biorate%2Fmongodb%402.1.6...%40biorate%2Fmongodb%402.1.7) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [2.1.6](https://github.com/biorate/core/compare/%40biorate%2Fmongodb%402.1.5...%40biorate%2Fmongodb%402.1.6) (2026-12-10)

**Note:** Version bump only for package @biorate/mongodb

## [2.1.5](https://github.com/biorate/core/compare/%40biorate%2Fmongodb%402.1.4...%40biorate%2Fmongodb%402.1.5) (2026-11-15)

**Note:** Version bump only for package @biorate/mongodb

## [2.1.4](https://github.com/biorate/core/compare/%40biorate%2Fmongodb%402.1.3...%40biorate%2Fmongodb%402.1.4) (2026-10-15)

**Note:** Version bump only for package @biorate/mongodb

## [2.1.3](https://github.com/biorate/core/compare/@biorate/mongodb@2.1.2...@biorate/mongodb@2.1.3) (2026-06-26)

**Note:** Version bump only for package @biorate/mongodb

## [2.1.2](https://github.com/biorate/core/compare/@biorate/mongodb@2.1.1...@biorate/mongodb@2.1.2) (2026-06-26)

**Note:** Version bump only for package @biorate/mongodb

## [2.1.1](https://github.com/biorate/core/compare/@biorate/mongodb@2.1.0...@biorate/mongodb@2.1.1) (2026-06-26)

### Bug Fixes

- docs ([e7ef07a](https://github.com/biorate/core/commit/e7ef07ada7d3759a33ca65fbf7b5649f5116eab0))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/mongodb@2.0.2...@biorate/mongodb@2.1.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

## [2.0.2](https://github.com/biorate/core/compare/@biorate/mongodb@2.0.1...@biorate/mongodb@2.0.2) (2026-05-18)

**Note:** Version bump only for package @biorate/mongodb

## [2.0.1](https://github.com/biorate/core/compare/@biorate/mongodb@2.0.0...@biorate/mongodb@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/mongodb

# [2.0.0](https://github.com/biorate/core/compare/@biorate/mongodb@1.159.2...@biorate/mongodb@2.0.0) (2026-05-14)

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

## [1.159.2](https://github.com/biorate/core/compare/@biorate/mongodb@1.159.1...@biorate/mongodb@1.159.2) (2026-05-04)

**Note:** Version bump only for package @biorate/mongodb

## [1.159.1](https://github.com/biorate/core/compare/@biorate/mongodb@1.159.0...@biorate/mongodb@1.159.1) (2026-05-04)

**Note:** Version bump only for package @biorate/mongodb

# [1.159.0](https://github.com/biorate/core/compare/@biorate/mongodb@1.158.1...@biorate/mongodb@1.159.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

## [1.158.1](https://github.com/biorate/core/compare/@biorate/mongodb@1.158.0...@biorate/mongodb@1.158.1) (2026-03-24)

**Note:** Version bump only for package @biorate/mongodb

# [1.158.0](https://github.com/biorate/core/compare/@biorate/mongodb@1.157.0...@biorate/mongodb@1.158.0) (2026-02-13)

### Features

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

## 1.65.4 (2024-03-26)

## 1.58.1 (2024-02-16)

### Bug Fixes

- **mongodb:** deps ([d4345fd](https://github.com/biorate/core/commit/d4345fdd96c4e4f2094f1bd6879ef8c1940f46f1))

# 1.54.0 (2024-01-11)

## 1.42.2 (2023-09-07)

## 1.42.1 (2023-09-04)

## 1.38.4 (2023-08-11)

## 1.38.3 (2023-08-10)

## 1.38.2 (2023-08-10)

## 1.38.1 (2023-08-10)

## 1.30.12 (2023-07-18)

# 1.29.0 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## 1.28.2 (2023-05-05)

## 1.28.1 (2023-05-05)

# 1.28.0 (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## 1.27.2 (2023-04-20)

### Bug Fixes

- deps, types ([fad95c1](https://github.com/biorate/core/commit/fad95c19b0b21205cf7d961b3fe01f3b919ed710))

## 1.27.1 (2023-04-17)

# 1.27.0 (2023-04-17)

# 1.26.0 (2023-04-14)

## 1.25.2 (2023-03-07)

### Bug Fixes

- **mongodb:** typegoose and mongodb modules exports ([6746e5b](https://github.com/biorate/core/commit/6746e5b1ecd395ffe0ffe9f7c4ec1d354558d3ca))

# 1.24.0 (2023-02-01)

## 1.20.1 (2022-11-10)

## 1.11.2 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## 1.11.1 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# 1.11.0 (2022-09-21)

## 1.7.1 (2022-09-08)

# 1.7.0 (2022-09-08)

# 1.6.0 (2022-09-08)

# 1.4.0 (2022-08-15)

## 1.2.2 (2022-08-11)

# 1.0.0 (2022-07-10)

## 0.30.19 (2022-07-10)

## 0.30.18 (2022-06-24)

## 0.30.17 (2022-06-24)

## 0.30.12 (2022-06-24)

### Bug Fixes

- **mongodb:** strict ([21cfcf4](https://github.com/biorate/core/commit/21cfcf4d2e74f5e7f5a69d3b4144da537634bee7))
- **mongodb:** strict ([4a06dae](https://github.com/biorate/core/commit/4a06daebeb07942c611c8fa994fb56fb465da6dc))

## 0.30.11 (2022-06-24)

## 0.30.10 (2022-06-24)

## 0.30.9 (2022-06-23)

### Bug Fixes

- **config:** strict types ([d1e286e](https://github.com/biorate/core/commit/d1e286e9016938cb663ee8bcceb6c06b0dbfdb18))

## 0.30.8 (2022-06-23)

## 0.30.7 (2022-06-23)

## 0.30.6 (2022-06-23)

## 0.30.5 (2022-06-23)

## 0.30.4 (2022-06-23)

## 0.30.2 (2022-06-22)

# 0.30.0 (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## 0.29.1 (2022-06-20)

# 0.29.0 (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))

## 0.28.3 (2022-05-07)

# 0.28.0 (2022-05-06)

## 0.27.3 (2022-05-06)

### Bug Fixes

- index.d.ts file added into mongodb, sequelize, schema-registry connectors ([8f142d3](https://github.com/biorate/core/commit/8f142d36e4face9d101e76f3954d565932a4c40f))

# 0.27.0 (2022-05-06)

### Features

- **sequelize:** module added ([0248d79](https://github.com/biorate/core/commit/0248d7948f1c7fdef776b0e83ac34ff651147515))

# 0.26.0 (2022-04-25)

### Bug Fixes

- keyword added ([f5314a9](https://github.com/biorate/core/commit/f5314a93b30fa6f25f1e59749560c9f562d52798))
- **mongodb:** props incapsulation ([ae65939](https://github.com/biorate/core/commit/ae659399a8f0632aa1d4551615674bf9439c0ea0))

### Features

- **mongodb:** module added ([d55b125](https://github.com/biorate/core/commit/d55b125c4f1e2f6e8804f5996a6ca4510081136e))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/mongodb

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/mongodb

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

**Note:** Version bump only for package @biorate/mongodb

# [1.104.0](https://github.com/biorate/core/compare/v1.102.1...v1.104.0) (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

# [1.103.0](https://github.com/biorate/core/compare/v1.102.1...v1.103.0) (2025-02-28)

**Note:** Version bump only for package @biorate/mongodb

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/mongodb

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/mongodb

# [1.96.0](https://github.com/biorate/core/compare/v1.95.1...v1.96.0) (2024-12-26)

**Note:** Version bump only for package @biorate/mongodb

## [1.95.1](https://github.com/biorate/core/compare/v1.95.0...v1.95.1) (2024-12-26)

**Note:** Version bump only for package @biorate/mongodb

# [1.95.0](https://github.com/biorate/core/compare/v1.94.1...v1.95.0) (2024-12-26)

**Note:** Version bump only for package @biorate/mongodb

## [1.93.1](https://github.com/biorate/core/compare/v1.93.0...v1.93.1) (2024-12-19)

**Note:** Version bump only for package @biorate/mongodb

# [1.93.0](https://github.com/biorate/core/compare/v1.92.0...v1.93.0) (2024-12-19)

**Note:** Version bump only for package @biorate/mongodb

## [1.91.5](https://github.com/biorate/core/compare/v1.91.4...v1.91.5) (2024-12-06)

**Note:** Version bump only for package @biorate/mongodb

## [1.91.4](https://github.com/biorate/core/compare/v1.91.3...v1.91.4) (2024-12-06)

**Note:** Version bump only for package @biorate/mongodb

## [1.91.3](https://github.com/biorate/core/compare/v1.91.2...v1.91.3) (2024-12-06)

**Note:** Version bump only for package @biorate/mongodb

## [1.91.2](https://github.com/biorate/core/compare/v1.91.1...v1.91.2) (2024-12-06)

**Note:** Version bump only for package @biorate/mongodb

## [1.91.1](https://github.com/biorate/core/compare/v1.91.0...v1.91.1) (2024-12-06)

**Note:** Version bump only for package @biorate/mongodb

# [1.91.0](https://github.com/biorate/core/compare/v1.90.0...v1.91.0) (2024-12-05)

**Note:** Version bump only for package @biorate/mongodb

# [1.90.0](https://github.com/biorate/core/compare/v1.89.0...v1.90.0) (2024-12-05)

**Note:** Version bump only for package @biorate/mongodb

## [1.76.3](https://github.com/biorate/core/compare/v1.76.2...v1.76.3) (2024-07-11)

**Note:** Version bump only for package @biorate/mongodb

## [1.65.4](https://github.com/biorate/core/compare/v1.65.3...v1.65.4) (2024-03-26)

**Note:** Version bump only for package @biorate/mongodb

## [1.58.1](https://github.com/biorate/core/compare/v1.58.0...v1.58.1) (2024-02-16)

### Bug Fixes

- **mongodb:** deps ([d4345fd](https://github.com/biorate/core/commit/d4345fdd96c4e4f2094f1bd6879ef8c1940f46f1))

# [1.54.0](https://github.com/biorate/core/compare/v1.53.3...v1.54.0) (2024-01-11)

**Note:** Version bump only for package @biorate/mongodb

## [1.42.2](https://github.com/biorate/core/compare/v1.42.1...v1.42.2) (2023-09-07)

**Note:** Version bump only for package @biorate/mongodb

## [1.42.1](https://github.com/biorate/core/compare/v1.42.0...v1.42.1) (2023-09-04)

**Note:** Version bump only for package @biorate/mongodb

## [1.38.4](https://github.com/biorate/core/compare/v1.38.3...v1.38.4) (2023-08-11)

**Note:** Version bump only for package @biorate/mongodb

## [1.38.3](https://github.com/biorate/core/compare/v1.38.2...v1.38.3) (2023-08-10)

**Note:** Version bump only for package @biorate/mongodb

## [1.38.2](https://github.com/biorate/core/compare/v1.38.1...v1.38.2) (2023-08-10)

**Note:** Version bump only for package @biorate/mongodb

## [1.38.1](https://github.com/biorate/core/compare/v1.38.0...v1.38.1) (2023-08-10)

**Note:** Version bump only for package @biorate/mongodb

## [1.30.12](https://github.com/biorate/core/compare/v1.30.11...v1.30.12) (2023-07-18)

**Note:** Version bump only for package @biorate/mongodb

# [1.29.0](https://github.com/biorate/core/compare/v1.28.2...v1.29.0) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## [1.28.2](https://github.com/biorate/core/compare/v1.28.1...v1.28.2) (2023-05-05)

**Note:** Version bump only for package @biorate/mongodb

## [1.28.1](https://github.com/biorate/core/compare/v1.28.0...v1.28.1) (2023-05-05)

**Note:** Version bump only for package @biorate/mongodb

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## [1.27.2](https://github.com/biorate/core/compare/v1.27.1...v1.27.2) (2023-04-20)

### Bug Fixes

- deps, types ([fad95c1](https://github.com/biorate/core/commit/fad95c19b0b21205cf7d961b3fe01f3b919ed710))

## [1.27.1](https://github.com/biorate/core/compare/v1.27.0...v1.27.1) (2023-04-17)

**Note:** Version bump only for package @biorate/mongodb

# [1.27.0](https://github.com/biorate/core/compare/v1.26.0...v1.27.0) (2023-04-17)

**Note:** Version bump only for package @biorate/mongodb

# [1.26.0](https://github.com/biorate/core/compare/v1.25.5...v1.26.0) (2023-04-14)

**Note:** Version bump only for package @biorate/mongodb

## [1.25.2](https://github.com/biorate/core/compare/v1.25.1...v1.25.2) (2023-03-07)

### Bug Fixes

- **mongodb:** typegoose and mongodb modules exports ([6746e5b](https://github.com/biorate/core/commit/6746e5b1ecd395ffe0ffe9f7c4ec1d354558d3ca))

# [1.24.0](https://github.com/biorate/core/compare/v1.23.2...v1.24.0) (2023-02-01)

**Note:** Version bump only for package @biorate/mongodb

## [1.20.1](https://github.com/biorate/core/compare/v1.20.0...v1.20.1) (2022-11-10)

**Note:** Version bump only for package @biorate/mongodb

## [1.11.2](https://github.com/biorate/core/compare/v1.11.1...v1.11.2) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## [1.11.1](https://github.com/biorate/core/compare/v1.11.0...v1.11.1) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# [1.11.0](https://github.com/biorate/core/compare/v1.10.0...v1.11.0) (2022-09-21)

**Note:** Version bump only for package @biorate/mongodb

## [1.7.1](https://github.com/biorate/core/compare/v1.7.0...v1.7.1) (2022-09-08)

**Note:** Version bump only for package @biorate/mongodb

# [1.7.0](https://github.com/biorate/core/compare/v1.6.0...v1.7.0) (2022-09-08)

**Note:** Version bump only for package @biorate/mongodb

# [1.6.0](https://github.com/biorate/core/compare/v1.5.1...v1.6.0) (2022-09-08)

**Note:** Version bump only for package @biorate/mongodb

# [1.4.0](https://github.com/biorate/core/compare/v1.3.2...v1.4.0) (2022-08-15)

**Note:** Version bump only for package @biorate/mongodb

## [1.2.2](https://github.com/biorate/core/compare/v1.2.1...v1.2.2) (2022-08-11)

**Note:** Version bump only for package @biorate/mongodb

# [1.0.0](https://github.com/biorate/core/compare/v0.30.19...v1.0.0) (2022-07-10)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.19](https://github.com/biorate/core/compare/v0.30.18...v0.30.19) (2022-07-10)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.18](https://github.com/biorate/core/compare/v0.30.17...v0.30.18) (2022-06-24)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.17](https://github.com/biorate/core/compare/v0.30.16...v0.30.17) (2022-06-24)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.12](https://github.com/biorate/core/compare/v0.30.11...v0.30.12) (2022-06-24)

### Bug Fixes

- **mongodb:** strict ([21cfcf4](https://github.com/biorate/core/commit/21cfcf4d2e74f5e7f5a69d3b4144da537634bee7))
- **mongodb:** strict ([4a06dae](https://github.com/biorate/core/commit/4a06daebeb07942c611c8fa994fb56fb465da6dc))

## [0.30.11](https://github.com/biorate/core/compare/v0.30.10...v0.30.11) (2022-06-24)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.10](https://github.com/biorate/core/compare/v0.30.9...v0.30.10) (2022-06-24)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.9](https://github.com/biorate/core/compare/v0.30.8...v0.30.9) (2022-06-23)

### Bug Fixes

- **config:** strict types ([d1e286e](https://github.com/biorate/core/commit/d1e286e9016938cb663ee8bcceb6c06b0dbfdb18))

## [0.30.8](https://github.com/biorate/core/compare/v0.30.7...v0.30.8) (2022-06-23)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.7](https://github.com/biorate/core/compare/v0.30.6...v0.30.7) (2022-06-23)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.6](https://github.com/biorate/core/compare/v0.30.5...v0.30.6) (2022-06-23)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.5](https://github.com/biorate/core/compare/v0.30.4...v0.30.5) (2022-06-23)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.4](https://github.com/biorate/core/compare/v0.30.3...v0.30.4) (2022-06-23)

**Note:** Version bump only for package @biorate/mongodb

## [0.30.2](https://github.com/biorate/core/compare/v0.30.1...v0.30.2) (2022-06-22)

**Note:** Version bump only for package @biorate/mongodb

# [0.30.0](https://github.com/biorate/core/compare/v0.29.1...v0.30.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## [0.29.1](https://github.com/biorate/core/compare/v0.29.0...v0.29.1) (2022-06-20)

**Note:** Version bump only for package @biorate/mongodb

# [0.29.0](https://github.com/biorate/core/compare/v0.28.3...v0.29.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))

## [0.28.3](https://github.com/biorate/core/compare/v0.28.2...v0.28.3) (2022-05-07)

**Note:** Version bump only for package @biorate/mongodb

# [0.28.0](https://github.com/biorate/core/compare/v0.27.3...v0.28.0) (2022-05-06)

**Note:** Version bump only for package @biorate/mongodb

## [0.27.3](https://github.com/biorate/core/compare/v0.27.2...v0.27.3) (2022-05-06)

### Bug Fixes

- index.d.ts file added into mongodb, sequelize, schema-registry connectors ([8f142d3](https://github.com/biorate/core/commit/8f142d36e4face9d101e76f3954d565932a4c40f))

# [0.27.0](https://github.com/biorate/core/compare/v0.26.0...v0.27.0) (2022-05-06)

### Features

- **sequelize:** module added ([0248d79](https://github.com/biorate/core/commit/0248d7948f1c7fdef776b0e83ac34ff651147515))

# [0.26.0](https://github.com/biorate/core/compare/v0.25.0...v0.26.0) (2022-04-25)

### Bug Fixes

- keyword added ([f5314a9](https://github.com/biorate/core/commit/f5314a93b30fa6f25f1e59749560c9f562d52798))
- **mongodb:** props incapsulation ([ae65939](https://github.com/biorate/core/commit/ae659399a8f0632aa1d4551615674bf9439c0ea0))

### Features

- **mongodb:** module added ([d55b125](https://github.com/biorate/core/commit/d55b125c4f1e2f6e8804f5996a6ca4510081136e))
