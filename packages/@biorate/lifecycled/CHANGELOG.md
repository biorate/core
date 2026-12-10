# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.7](https://github.com/biorate/core/compare/%40biorate%2Flifecycled%403.2.6...%40biorate%2Flifecycled%403.2.7) (2026-12-10)

**Note:** Version bump only for package @biorate/lifecycled

## [3.2.6](https://github.com/biorate/core/compare/%40biorate%2Flifecycled%403.2.5...%40biorate%2Flifecycled%403.2.6) (2026-12-10)

**Note:** Version bump only for package @biorate/lifecycled

## [3.2.5](https://github.com/biorate/core/compare/%40biorate%2Flifecycled%403.2.4...%40biorate%2Flifecycled%403.2.5) (2026-11-15)

**Note:** Version bump only for package @biorate/lifecycled

## [3.2.4](https://github.com/biorate/core/compare/%40biorate%2Flifecycled%403.2.3...%40biorate%2Flifecycled%403.2.4) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [3.2.3](https://github.com/biorate/core/compare/@biorate/lifecycled@3.2.2...@biorate/lifecycled@3.2.3) (2026-06-26)

### Bug Fixes

- deps, docs ([900bf80](https://github.com/biorate/core/commit/900bf800dd0d1609b285646e1825c69cca7ccac2))

## [3.2.2](https://github.com/biorate/core/compare/@biorate/lifecycled@3.2.1...@biorate/lifecycled@3.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [3.2.1](https://github.com/biorate/core/compare/@biorate/lifecycled@3.2.0...@biorate/lifecycled@3.2.1) (2026-06-26)

### Bug Fixes

- docs ([e7ef07a](https://github.com/biorate/core/commit/e7ef07ada7d3759a33ca65fbf7b5649f5116eab0))

# [3.2.0](https://github.com/biorate/core/compare/@biorate/lifecycled@3.1.0...@biorate/lifecycled@3.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [3.1.0](https://github.com/biorate/core/compare/@biorate/lifecycled@3.0.1...@biorate/lifecycled@3.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [3.0.1](https://github.com/biorate/core/compare/@biorate/lifecycled@3.0.0...@biorate/lifecycled@3.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/lifecycled

# [3.0.0](https://github.com/biorate/core/compare/@biorate/lifecycled@2.2.0...@biorate/lifecycled@3.0.0) (2026-05-14)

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

# [2.2.0](https://github.com/biorate/core/compare/@biorate/lifecycled@2.1.0...@biorate/lifecycled@2.2.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/lifecycled@2.0.0...@biorate/lifecycled@2.1.0) (2026-02-13)

### Features

- vitest-intergation ([635a66f](https://github.com/biorate/core/commit/635a66fe3c8e3b79b3103b33d77ec262fc99ffe2))
- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

# 2.0.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

# 1.156.0 (2025-09-18)

# 1.120.0 (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

# 1.54.0 (2024-01-11)

## 1.42.2 (2023-09-07)

### Bug Fixes

- **lifecycled:** regexp bug, invoke call optimization ([81d39b6](https://github.com/biorate/core/commit/81d39b6df2a6aa32633cef678f05e2e0435e7bf0))

## 1.42.1 (2023-09-04)

## 1.30.12 (2023-07-18)

# 1.29.0 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## 1.28.2 (2023-05-05)

## 1.28.1 (2023-05-05)

# 1.28.0 (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## 1.27.1 (2023-04-17)

# 1.27.0 (2023-04-17)

# 1.26.0 (2023-04-14)

### Features

- **shutdown-hook:** add new module ([7a67b35](https://github.com/biorate/core/commit/7a67b359f71ad153c32627c61c8ede4ce58b2d55))

# 1.24.0 (2023-02-01)

## 1.11.2 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## 1.11.1 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# 1.11.0 (2022-09-21)

# 1.4.0 (2022-08-15)

## 1.2.2 (2022-08-11)

# 1.0.0 (2022-07-10)

## 0.30.19 (2022-07-10)

## 0.30.7 (2022-06-23)

## 0.30.6 (2022-06-23)

## 0.30.5 (2022-06-23)

## 0.30.4 (2022-06-23)

### Bug Fixes

- **inversion, lifecicled:** strict ([9a6ecc6](https://github.com/biorate/core/commit/9a6ecc6069118adbe1913ff308f19f76b1109c7b))

## 0.30.2 (2022-06-22)

# 0.30.0 (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## 0.29.1 (2022-06-20)

# 0.29.0 (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))
- **lifecycled:** array to map for initialize and destructor ([cf8aa5a](https://github.com/biorate/core/commit/cf8aa5ad7e2a0eae3f021cd1272e706c2be70768))

# 0.28.0 (2022-05-06)

# 0.27.0 (2022-05-06)

# 0.26.0 (2022-04-25)

# 0.25.0 (2022-04-25)

### Features

- **schema-registry:** api fix ([8631389](https://github.com/biorate/core/commit/8631389036e4c0d1f0a9ec0ccab5a0a2800c4dab))

### BREAKING CHANGES

- **schema-registry:** api fix according axios fatch interface change

# 0.24.0 (2022-04-25)

# 0.23.0 (2022-04-11)

# 0.22.0 (2022-04-08)

# 0.21.0 (2022-04-08)

# 0.20.0 (2022-04-08)

# 0.19.0 (2022-04-07)

# 0.18.0 (2022-02-05)

# 0.17.0 (2022-02-04)

## 0.16.3 (2022-02-01)

### Bug Fixes

- **lifecycled:** "beforeunload" event subscribe fix, on -> addEventListener ([bfd9f01](https://github.com/biorate/core/commit/bfd9f01982ae7de5a3fc31a5c2d7bb3952220d46))

## 0.16.1 (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# 0.16.0 (2022-02-01)

## 0.15.2 (2022-01-31)

### Bug Fixes

- **lifecycled:** README.md doc ([8670904](https://github.com/biorate/core/commit/8670904c954ec01a77e20f0a0786fb22b6817771))

## 0.15.1 (2022-01-31)

### Bug Fixes

- **lifecycled:** index.d.ts types fix ([cc6cb96](https://github.com/biorate/core/commit/cc6cb96e8d88a8664820e9e2371d37127562dcc3))

# 0.15.0 (2022-01-31)

### Bug Fixes

- **lifecicled:** init/kill flow fix, callbacks added ([e2a4549](https://github.com/biorate/core/commit/e2a454917711dd185d635e4c6c83c68c99d0ace5))
- **lifecicled:** object arg in init/kill callbacks added ([0f961b5](https://github.com/biorate/core/commit/0f961b5c8ccc59210b6b8ecec4aafce67a857495))
- **lifecycled:** "on" decorator added ([aa8aed5](https://github.com/biorate/core/commit/aa8aed584360163d4059a2f93aaee370bc607168))
- **lifecycled:** catch removed ([ddc728d](https://github.com/biorate/core/commit/ddc728d59cba8f272c25dcb1988faf01788d8d5a))

### Features

- **lifecycled:** undeclared logic fix, "on" decorator added, tests refactoring ([6653805](https://github.com/biorate/core/commit/66538056ad2d7d30470a298f9f52613e08027b3a))

# 0.14.0 (2021-12-31)

# 0.13.0 (2021-12-31)

### Features

- **lifecycled:** decorator to function interface change ([985b920](https://github.com/biorate/core/commit/985b9208ba4907846786b7ac816a05b1a3ce7b71))

## 0.12.3 (2021-12-25)

### Bug Fixes

- **lifecycled:** index.d.ts added ([3e4087c](https://github.com/biorate/core/commit/3e4087ca655edf8a777f8b2db7d71e94d8c218d3))

## 0.12.2 (2021-12-25)

### Bug Fixes

- **all:** homepage and repository in package.json added ([532c5a0](https://github.com/biorate/core/commit/532c5a08ed8cd9c1590134699c074c2021bcbbff))

## 0.12.1 (2021-12-25)

# 0.12.0 (2021-12-25)

### Features

- **lifecycled:** added ([4f0c017](https://github.com/biorate/core/commit/4f0c017d595b5ab5124e1f911a0297adee88d4e9))

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/lifecycled

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/lifecycled

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/lifecycled

# [1.54.0](https://github.com/biorate/core/compare/v1.53.3...v1.54.0) (2024-01-11)

**Note:** Version bump only for package @biorate/lifecycled

## [1.42.2](https://github.com/biorate/core/compare/v1.42.1...v1.42.2) (2023-09-07)

### Bug Fixes

- **lifecycled:** regexp bug, invoke call optimization ([81d39b6](https://github.com/biorate/core/commit/81d39b6df2a6aa32633cef678f05e2e0435e7bf0))

## [1.42.1](https://github.com/biorate/core/compare/v1.42.0...v1.42.1) (2023-09-04)

**Note:** Version bump only for package @biorate/lifecycled

## [1.30.12](https://github.com/biorate/core/compare/v1.30.11...v1.30.12) (2023-07-18)

**Note:** Version bump only for package @biorate/lifecycled

# [1.29.0](https://github.com/biorate/core/compare/v1.28.2...v1.29.0) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## [1.28.2](https://github.com/biorate/core/compare/v1.28.1...v1.28.2) (2023-05-05)

**Note:** Version bump only for package @biorate/lifecycled

## [1.28.1](https://github.com/biorate/core/compare/v1.28.0...v1.28.1) (2023-05-05)

**Note:** Version bump only for package @biorate/lifecycled

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## [1.27.1](https://github.com/biorate/core/compare/v1.27.0...v1.27.1) (2023-04-17)

**Note:** Version bump only for package @biorate/lifecycled

# [1.27.0](https://github.com/biorate/core/compare/v1.26.0...v1.27.0) (2023-04-17)

**Note:** Version bump only for package @biorate/lifecycled

# [1.26.0](https://github.com/biorate/core/compare/v1.25.5...v1.26.0) (2023-04-14)

### Features

- **shutdown-hook:** add new module ([7a67b35](https://github.com/biorate/core/commit/7a67b359f71ad153c32627c61c8ede4ce58b2d55))

# [1.24.0](https://github.com/biorate/core/compare/v1.23.2...v1.24.0) (2023-02-01)

**Note:** Version bump only for package @biorate/lifecycled

## [1.11.2](https://github.com/biorate/core/compare/v1.11.1...v1.11.2) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## [1.11.1](https://github.com/biorate/core/compare/v1.11.0...v1.11.1) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# [1.11.0](https://github.com/biorate/core/compare/v1.10.0...v1.11.0) (2022-09-21)

**Note:** Version bump only for package @biorate/lifecycled

# [1.4.0](https://github.com/biorate/core/compare/v1.3.2...v1.4.0) (2022-08-15)

**Note:** Version bump only for package @biorate/lifecycled

## [1.2.2](https://github.com/biorate/core/compare/v1.2.1...v1.2.2) (2022-08-11)

**Note:** Version bump only for package @biorate/lifecycled

# [1.0.0](https://github.com/biorate/core/compare/v0.30.19...v1.0.0) (2022-07-10)

**Note:** Version bump only for package @biorate/lifecycled

## [0.30.19](https://github.com/biorate/core/compare/v0.30.18...v0.30.19) (2022-07-10)

**Note:** Version bump only for package @biorate/lifecycled

## [0.30.7](https://github.com/biorate/core/compare/v0.30.6...v0.30.7) (2022-06-23)

**Note:** Version bump only for package @biorate/lifecycled

## [0.30.6](https://github.com/biorate/core/compare/v0.30.5...v0.30.6) (2022-06-23)

**Note:** Version bump only for package @biorate/lifecycled

## [0.30.5](https://github.com/biorate/core/compare/v0.30.4...v0.30.5) (2022-06-23)

**Note:** Version bump only for package @biorate/lifecycled

## [0.30.4](https://github.com/biorate/core/compare/v0.30.3...v0.30.4) (2022-06-23)

### Bug Fixes

- **inversion, lifecicled:** strict ([9a6ecc6](https://github.com/biorate/core/commit/9a6ecc6069118adbe1913ff308f19f76b1109c7b))

## [0.30.2](https://github.com/biorate/core/compare/v0.30.1...v0.30.2) (2022-06-22)

**Note:** Version bump only for package @biorate/lifecycled

# [0.30.0](https://github.com/biorate/core/compare/v0.29.1...v0.30.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## [0.29.1](https://github.com/biorate/core/compare/v0.29.0...v0.29.1) (2022-06-20)

**Note:** Version bump only for package @biorate/lifecycled

# [0.29.0](https://github.com/biorate/core/compare/v0.28.3...v0.29.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))

# [0.28.0](https://github.com/biorate/core/compare/v0.27.3...v0.28.0) (2022-05-06)

**Note:** Version bump only for package @biorate/lifecycled

# [0.27.0](https://github.com/biorate/core/compare/v0.26.0...v0.27.0) (2022-05-06)

**Note:** Version bump only for package @biorate/lifecycled

# [0.26.0](https://github.com/biorate/core/compare/v0.25.0...v0.26.0) (2022-04-25)

**Note:** Version bump only for package @biorate/lifecycled

# [0.25.0](https://github.com/biorate/core/compare/v0.24.0...v0.25.0) (2022-04-25)

### Features

- **schema-registry:** api fix ([8631389](https://github.com/biorate/core/commit/8631389036e4c0d1f0a9ec0ccab5a0a2800c4dab))

### BREAKING CHANGES

- **schema-registry:** api fix according axios fatch interface change

# [0.24.0](https://github.com/biorate/core/compare/v0.23.4...v0.24.0) (2022-04-25)

**Note:** Version bump only for package @biorate/lifecycled

# [0.23.0](https://github.com/biorate/core/compare/v0.22.0...v0.23.0) (2022-04-11)

**Note:** Version bump only for package @biorate/lifecycled

# [0.22.0](https://github.com/biorate/core/compare/v0.21.0...v0.22.0) (2022-04-08)

**Note:** Version bump only for package @biorate/lifecycled

# [0.21.0](https://github.com/biorate/core/compare/v0.20.0...v0.21.0) (2022-04-08)

**Note:** Version bump only for package @biorate/lifecycled

# [0.20.0](https://github.com/biorate/core/compare/v0.19.1...v0.20.0) (2022-04-08)

**Note:** Version bump only for package @biorate/lifecycled

# [0.19.0](https://github.com/biorate/core/compare/v0.18.2...v0.19.0) (2022-04-07)

**Note:** Version bump only for package @biorate/lifecycled

# [0.18.0](https://github.com/biorate/core/compare/v0.17.1...v0.18.0) (2022-02-05)

**Note:** Version bump only for package @biorate/lifecycled

# [0.17.0](https://github.com/biorate/core/compare/v0.16.3...v0.17.0) (2022-02-04)

**Note:** Version bump only for package @biorate/lifecycled

## [0.16.3](https://github.com/biorate/core/compare/v0.16.2...v0.16.3) (2022-02-01)

### Bug Fixes

- **lifecycled:** "beforeunload" event subscribe fix, on -> addEventListener ([bfd9f01](https://github.com/biorate/core/commit/bfd9f01982ae7de5a3fc31a5c2d7bb3952220d46))

## [0.16.1](https://github.com/biorate/core/compare/v0.16.0...v0.16.1) (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# [0.16.0](https://github.com/biorate/core/compare/v0.15.2...v0.16.0) (2022-02-01)

**Note:** Version bump only for package @biorate/lifecycled

## [0.15.2](https://github.com/biorate/core/compare/v0.15.1...v0.15.2) (2022-01-31)

### Bug Fixes

- **lifecycled:** README.md doc ([8670904](https://github.com/biorate/core/commit/8670904c954ec01a77e20f0a0786fb22b6817771))

## [0.15.1](https://github.com/biorate/core/compare/v0.15.0...v0.15.1) (2022-01-31)

### Bug Fixes

- **lifecycled:** index.d.ts types fix ([cc6cb96](https://github.com/biorate/core/commit/cc6cb96e8d88a8664820e9e2371d37127562dcc3))

# [0.15.0](https://github.com/biorate/core/compare/v0.14.1...v0.15.0) (2022-01-31)

### Bug Fixes

- **lifecicled:** init/kill flow fix, callbacks added ([e2a4549](https://github.com/biorate/core/commit/e2a454917711dd185d635e4c6c83c68c99d0ace5))
- **lifecicled:** object arg in init/kill callbacks added ([0f961b5](https://github.com/biorate/core/commit/0f961b5c8ccc59210b6b8ecec4aafce67a857495))
- **lifecycled:** "on" decorator added ([aa8aed5](https://github.com/biorate/core/commit/aa8aed584360163d4059a2f93aaee370bc607168))
- **lifecycled:** catch removed ([ddc728d](https://github.com/biorate/core/commit/ddc728d59cba8f272c25dcb1988faf01788d8d5a))

### Features

- **lifecycled:** undeclared logic fix, "on" decorator added, tests refactoring ([6653805](https://github.com/biorate/core/commit/66538056ad2d7d30470a298f9f52613e08027b3a))

# [0.14.0](https://github.com/biorate/core/compare/v0.13.0...v0.14.0) (2021-12-31)

**Note:** Version bump only for package @biorate/lifecycled

# [0.13.0](https://github.com/biorate/core/compare/v0.12.4...v0.13.0) (2021-12-31)

### Features

- **lifecycled:** decorator to function interface change ([985b920](https://github.com/biorate/core/commit/985b9208ba4907846786b7ac816a05b1a3ce7b71))

## [0.12.3](https://github.com/biorate/core/compare/v0.12.2...v0.12.3) (2021-12-25)

### Bug Fixes

- **lifecycled:** index.d.ts added ([3e4087c](https://github.com/biorate/core/commit/3e4087ca655edf8a777f8b2db7d71e94d8c218d3))

## [0.12.2](https://github.com/biorate/core/compare/v0.12.1...v0.12.2) (2021-12-25)

### Bug Fixes

- **all:** homepage and repository in package.json added ([532c5a0](https://github.com/biorate/core/commit/532c5a08ed8cd9c1590134699c074c2021bcbbff))

## [0.12.1](https://github.com/biorate/core/compare/v0.12.0...v0.12.1) (2021-12-25)

**Note:** Version bump only for package @biorate/lifecycled

# [0.12.0](https://github.com/biorate/core/compare/v0.11.2...v0.12.0) (2021-12-25)

### Features

- **lifecycled:** added ([4f0c017](https://github.com/biorate/core/commit/4f0c017d595b5ab5124e1f911a0297adee88d4e9))
