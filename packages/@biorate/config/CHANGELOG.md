# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.7](https://github.com/biorate/core/compare/%40biorate%2Fconfig%403.2.6...%40biorate%2Fconfig%403.2.7) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [3.2.6](https://github.com/biorate/core/compare/%40biorate%2Fconfig%403.2.5...%40biorate%2Fconfig%403.2.6) (2026-12-10)

**Note:** Version bump only for package @biorate/config

## [3.2.5](https://github.com/biorate/core/compare/%40biorate%2Fconfig%403.2.4...%40biorate%2Fconfig%403.2.5) (2026-11-15)

**Note:** Version bump only for package @biorate/config

## [3.2.4](https://github.com/biorate/core/compare/%40biorate%2Fconfig%403.2.3...%40biorate%2Fconfig%403.2.4) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [3.2.3](https://github.com/biorate/core/compare/@biorate/config@3.2.2...@biorate/config@3.2.3) (2026-06-26)

**Note:** Version bump only for package @biorate/config

## [3.2.2](https://github.com/biorate/core/compare/@biorate/config@3.2.1...@biorate/config@3.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [3.2.1](https://github.com/biorate/core/compare/@biorate/config@3.2.0...@biorate/config@3.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/config

# [3.2.0](https://github.com/biorate/core/compare/@biorate/config@3.1.0...@biorate/config@3.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [3.1.0](https://github.com/biorate/core/compare/@biorate/config@3.0.1...@biorate/config@3.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [3.0.1](https://github.com/biorate/core/compare/@biorate/config@3.0.0...@biorate/config@3.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/config

# [3.0.0](https://github.com/biorate/core/compare/@biorate/config@2.2.2...@biorate/config@3.0.0) (2026-05-14)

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

## [2.2.2](https://github.com/biorate/core/compare/@biorate/config@2.2.1...@biorate/config@2.2.2) (2026-05-04)

**Note:** Version bump only for package @biorate/config

## [2.2.1](https://github.com/biorate/core/compare/@biorate/config@2.2.0...@biorate/config@2.2.1) (2026-05-04)

**Note:** Version bump only for package @biorate/config

# [2.2.0](https://github.com/biorate/core/compare/@biorate/config@2.1.0...@biorate/config@2.2.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/config@2.0.0...@biorate/config@2.1.0) (2026-02-13)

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

### Bug Fixes

- **config:** tests ([05e3b13](https://github.com/biorate/core/commit/05e3b13f88b8894358892fd7f8d98f13d11fd2ce))

# 1.93.0 (2024-12-19)

### Features

- **config:** fix template default value ([20fcc27](https://github.com/biorate/core/commit/20fcc2760689ee2e5a90de0cf8e28beb32797414))

## 1.91.5 (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([609e939](https://github.com/biorate/core/commit/609e939dc4e5558191bef31e1ddcc635337dec76))

## 1.91.4 (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([c7f4c07](https://github.com/biorate/core/commit/c7f4c07f6fb02080e3f3f8dd90ad19e7f090029e))

## 1.91.3 (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([f11042f](https://github.com/biorate/core/commit/f11042ffb83adf67e33feea54f98148ef8bfb830))

## 1.91.2 (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([c3f9eef](https://github.com/biorate/core/commit/c3f9eeff88c02c7415a337e2d40cc62ea4daffdf))

## 1.91.1 (2024-12-06)

### Bug Fixes

- **config:** doc ([ad409ae](https://github.com/biorate/core/commit/ad409aeb5b1a5141e1410724a58e2db7a270c805))

# 1.91.0 (2024-12-05)

### Features

- **config:** add empty template ([62ae333](https://github.com/biorate/core/commit/62ae333924f234d526df391a99575cce7ae33471))

# 1.90.0 (2024-12-05)

### Features

- **config:** RegExp and Function (R{...}, F{...}) templates added ([ac7e6aa](https://github.com/biorate/core/commit/ac7e6aafc80b3a9957469379bd58d7c2946ee7be))

## 1.76.3 (2024-07-11)

### Bug Fixes

- **config:** README.md ([4495108](https://github.com/biorate/core/commit/4495108346ce8a1d3604560992c36827cd7d8a39))

## 1.65.4 (2024-03-26)

# 1.54.0 (2024-01-11)

## 1.42.2 (2023-09-07)

## 1.42.1 (2023-09-04)

## 1.38.4 (2023-08-11)

### Bug Fixes

- **config:** types fix ([0c0f606](https://github.com/biorate/core/commit/0c0f60680c8068ee22616c547493ee698fe7a05c))

## 1.38.3 (2023-08-10)

### Bug Fixes

- **config:** types ([60004a7](https://github.com/biorate/core/commit/60004a726301aad2a2c7a62157a9b702ada88993))

## 1.38.2 (2023-08-10)

### Bug Fixes

- **config:** types ([9722b70](https://github.com/biorate/core/commit/9722b7020f0906aceb2e3a440531cca06f7c2cc4))

## 1.38.1 (2023-08-10)

### Bug Fixes

- **config:** npmignore ([3292d09](https://github.com/biorate/core/commit/3292d09e1bd5e610210dff2b8ffacab62d58182c))

## 1.30.12 (2023-07-18)

# 1.29.0 (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## 1.28.2 (2023-05-05)

## 1.28.1 (2023-05-05)

# 1.28.0 (2023-05-04)

## 1.27.2 (2023-04-20)

## 1.27.1 (2023-04-17)

# 1.27.0 (2023-04-17)

# 1.26.0 (2023-04-14)

# 1.24.0 (2023-02-01)

## 1.11.2 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## 1.11.1 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# 1.11.0 (2022-09-21)

# 1.7.0 (2022-09-08)

### Features

- **config:** link template ([b1ea054](https://github.com/biorate/core/commit/b1ea054ebe6953e0fb7073cc1c6b273df06a7cf3))

# 1.6.0 (2022-09-08)

### Features

- **config-loader:** concept added ([0e58d55](https://github.com/biorate/core/commit/0e58d5509323aa0a0a7689642708788e2188db7b))

# 1.4.0 (2022-08-15)

## 1.2.2 (2022-08-11)

# 1.0.0 (2022-07-10)

## 0.30.19 (2022-07-10)

## 0.30.11 (2022-06-24)

### Bug Fixes

- **config:** npmignore fix ([1ef9a50](https://github.com/biorate/core/commit/1ef9a509fc5764dd6111e4fec0fbe9ae7f2e2a6f))

## 0.30.10 (2022-06-24)

### Bug Fixes

- **config:** strict types ([5c4a1fd](https://github.com/biorate/core/commit/5c4a1fd6f8008538fb13f6a303909730f7bc2d31))

## 0.30.9 (2022-06-23)

### Bug Fixes

- **config:** strict types ([d1e286e](https://github.com/biorate/core/commit/d1e286e9016938cb663ee8bcceb6c06b0dbfdb18))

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

## 0.18.2 (2022-03-18)

# 0.18.0 (2022-02-05)

## 0.17.1 (2022-02-04)

### Bug Fixes

- **config:** constructor tests fix ([7fe53b4](https://github.com/biorate/core/commit/7fe53b48d127dbcbf8f0cc7cc448a85819ef56ae))

# 0.17.0 (2022-02-04)

### Features

- **config:** remove constructor logic, add injectable ([69391d9](https://github.com/biorate/core/commit/69391d9aa250dd87b734df6e3d0a6b7937a2e69b))

## 0.16.1 (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# 0.16.0 (2022-02-01)

### Bug Fixes

- **config:** IConfig interface added ([b6e6bf1](https://github.com/biorate/core/commit/b6e6bf1fe267f0d87ad69581698ea72c90f5969d))

# 0.15.0 (2022-01-31)

# 0.14.0 (2021-12-31)

# 0.13.0 (2021-12-31)

## 0.12.4 (2021-12-25)

## 0.12.3 (2021-12-25)

## 0.12.2 (2021-12-25)

### Bug Fixes

- **all:** homepage and repository in package.json added ([532c5a0](https://github.com/biorate/core/commit/532c5a08ed8cd9c1590134699c074c2021bcbbff))

## 0.12.1 (2021-12-25)

# 0.12.0 (2021-12-25)

## 0.11.1 (2021-10-16)

# 0.11.0 (2021-10-16)

## 0.10.2 (2021-09-27)

### Bug Fixes

- **config:** d.ts annotation ([29e65c9](https://github.com/biorate/core/commit/29e65c9d12c0bb13f54a1ca34128d53c5b5b006d))

## 0.10.1 (2021-09-27)

# 0.10.0 (2021-09-24)

### Features

- **config:** release ([f7ba2b9](https://github.com/biorate/core/commit/f7ba2b91a8a5c766c4440dfc0243d42a7cc833b9))
- **config:** release ([0fce238](https://github.com/biorate/core/commit/0fce238c553057a6eec7fa3ddb2e2448d79eb3d2))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/config

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/config

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

**Note:** Version bump only for package @biorate/config

# [1.104.0](https://github.com/biorate/core/compare/v1.102.1...v1.104.0) (2025-02-28)

### Features

- migration to pnpm ([18c83a3](https://github.com/biorate/core/commit/18c83a30319fdfe0d9d2c5ebd94f5fba499e06cd))

# [1.103.0](https://github.com/biorate/core/compare/v1.102.1...v1.103.0) (2025-02-28)

**Note:** Version bump only for package @biorate/config

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/config

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/config

# [1.96.0](https://github.com/biorate/core/compare/v1.95.1...v1.96.0) (2024-12-26)

**Note:** Version bump only for package @biorate/config

## [1.95.1](https://github.com/biorate/core/compare/v1.95.0...v1.95.1) (2024-12-26)

**Note:** Version bump only for package @biorate/config

# [1.95.0](https://github.com/biorate/core/compare/v1.94.1...v1.95.0) (2024-12-26)

**Note:** Version bump only for package @biorate/config

## [1.93.1](https://github.com/biorate/core/compare/v1.93.0...v1.93.1) (2024-12-19)

### Bug Fixes

- **config:** tests ([05e3b13](https://github.com/biorate/core/commit/05e3b13f88b8894358892fd7f8d98f13d11fd2ce))

# [1.93.0](https://github.com/biorate/core/compare/v1.92.0...v1.93.0) (2024-12-19)

### Features

- **config:** fix template default value ([20fcc27](https://github.com/biorate/core/commit/20fcc2760689ee2e5a90de0cf8e28beb32797414))

## [1.91.5](https://github.com/biorate/core/compare/v1.91.4...v1.91.5) (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([609e939](https://github.com/biorate/core/commit/609e939dc4e5558191bef31e1ddcc635337dec76))

## [1.91.4](https://github.com/biorate/core/compare/v1.91.3...v1.91.4) (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([c7f4c07](https://github.com/biorate/core/commit/c7f4c07f6fb02080e3f3f8dd90ad19e7f090029e))

## [1.91.3](https://github.com/biorate/core/compare/v1.91.2...v1.91.3) (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([f11042f](https://github.com/biorate/core/commit/f11042ffb83adf67e33feea54f98148ef8bfb830))

## [1.91.2](https://github.com/biorate/core/compare/v1.91.1...v1.91.2) (2024-12-06)

### Bug Fixes

- **config:** types + regexpext ([c3f9eef](https://github.com/biorate/core/commit/c3f9eeff88c02c7415a337e2d40cc62ea4daffdf))

## [1.91.1](https://github.com/biorate/core/compare/v1.91.0...v1.91.1) (2024-12-06)

### Bug Fixes

- **config:** doc ([ad409ae](https://github.com/biorate/core/commit/ad409aeb5b1a5141e1410724a58e2db7a270c805))

# [1.91.0](https://github.com/biorate/core/compare/v1.90.0...v1.91.0) (2024-12-05)

### Features

- **config:** add empty template ([62ae333](https://github.com/biorate/core/commit/62ae333924f234d526df391a99575cce7ae33471))

# [1.90.0](https://github.com/biorate/core/compare/v1.89.0...v1.90.0) (2024-12-05)

### Features

- **config:** RegExp and Function (R{...}, F{...}) templates added ([ac7e6aa](https://github.com/biorate/core/commit/ac7e6aafc80b3a9957469379bd58d7c2946ee7be))

## [1.76.3](https://github.com/biorate/core/compare/v1.76.2...v1.76.3) (2024-07-11)

### Bug Fixes

- **config:** README.md ([4495108](https://github.com/biorate/core/commit/4495108346ce8a1d3604560992c36827cd7d8a39))

## [1.65.4](https://github.com/biorate/core/compare/v1.65.3...v1.65.4) (2024-03-26)

**Note:** Version bump only for package @biorate/config

# [1.54.0](https://github.com/biorate/core/compare/v1.53.3...v1.54.0) (2024-01-11)

**Note:** Version bump only for package @biorate/config

## [1.42.2](https://github.com/biorate/core/compare/v1.42.1...v1.42.2) (2023-09-07)

**Note:** Version bump only for package @biorate/config

## [1.42.1](https://github.com/biorate/core/compare/v1.42.0...v1.42.1) (2023-09-04)

**Note:** Version bump only for package @biorate/config

## [1.38.4](https://github.com/biorate/core/compare/v1.38.3...v1.38.4) (2023-08-11)

### Bug Fixes

- **config:** types fix ([0c0f606](https://github.com/biorate/core/commit/0c0f60680c8068ee22616c547493ee698fe7a05c))

## [1.38.3](https://github.com/biorate/core/compare/v1.38.2...v1.38.3) (2023-08-10)

### Bug Fixes

- **config:** types ([60004a7](https://github.com/biorate/core/commit/60004a726301aad2a2c7a62157a9b702ada88993))

## [1.38.2](https://github.com/biorate/core/compare/v1.38.1...v1.38.2) (2023-08-10)

### Bug Fixes

- **config:** types ([9722b70](https://github.com/biorate/core/commit/9722b7020f0906aceb2e3a440531cca06f7c2cc4))

## [1.38.1](https://github.com/biorate/core/compare/v1.38.0...v1.38.1) (2023-08-10)

### Bug Fixes

- **config:** npmignore ([3292d09](https://github.com/biorate/core/commit/3292d09e1bd5e610210dff2b8ffacab62d58182c))

## [1.30.12](https://github.com/biorate/core/compare/v1.30.11...v1.30.12) (2023-07-18)

**Note:** Version bump only for package @biorate/config

# [1.29.0](https://github.com/biorate/core/compare/v1.28.2...v1.29.0) (2023-05-05)

### Bug Fixes

- **shutdown-hook:** allSettled startegy ([acc63c9](https://github.com/biorate/core/commit/acc63c9758ea8af95ded947184379b741837d1de))

## [1.28.2](https://github.com/biorate/core/compare/v1.28.1...v1.28.2) (2023-05-05)

**Note:** Version bump only for package @biorate/config

## [1.28.1](https://github.com/biorate/core/compare/v1.28.0...v1.28.1) (2023-05-05)

**Note:** Version bump only for package @biorate/config

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

**Note:** Version bump only for package @biorate/config

## [1.27.2](https://github.com/biorate/core/compare/v1.27.1...v1.27.2) (2023-04-20)

**Note:** Version bump only for package @biorate/config

## [1.27.1](https://github.com/biorate/core/compare/v1.27.0...v1.27.1) (2023-04-17)

**Note:** Version bump only for package @biorate/config

# [1.27.0](https://github.com/biorate/core/compare/v1.26.0...v1.27.0) (2023-04-17)

**Note:** Version bump only for package @biorate/config

# [1.26.0](https://github.com/biorate/core/compare/v1.25.5...v1.26.0) (2023-04-14)

**Note:** Version bump only for package @biorate/config

# [1.24.0](https://github.com/biorate/core/compare/v1.23.2...v1.24.0) (2023-02-01)

**Note:** Version bump only for package @biorate/config

## [1.11.2](https://github.com/biorate/core/compare/v1.11.1...v1.11.2) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## [1.11.1](https://github.com/biorate/core/compare/v1.11.0...v1.11.1) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# [1.11.0](https://github.com/biorate/core/compare/v1.10.0...v1.11.0) (2022-09-21)

**Note:** Version bump only for package @biorate/config

# [1.7.0](https://github.com/biorate/core/compare/v1.6.0...v1.7.0) (2022-09-08)

### Features

- **config:** link template ([b1ea054](https://github.com/biorate/core/commit/b1ea054ebe6953e0fb7073cc1c6b273df06a7cf3))

# [1.6.0](https://github.com/biorate/core/compare/v1.5.1...v1.6.0) (2022-09-08)

### Features

- **config-loader:** concept added ([0e58d55](https://github.com/biorate/core/commit/0e58d5509323aa0a0a7689642708788e2188db7b))

# [1.4.0](https://github.com/biorate/core/compare/v1.3.2...v1.4.0) (2022-08-15)

**Note:** Version bump only for package @biorate/config

## [1.2.2](https://github.com/biorate/core/compare/v1.2.1...v1.2.2) (2022-08-11)

**Note:** Version bump only for package @biorate/config

# [1.0.0](https://github.com/biorate/core/compare/v0.30.19...v1.0.0) (2022-07-10)

**Note:** Version bump only for package @biorate/config

## [0.30.19](https://github.com/biorate/core/compare/v0.30.18...v0.30.19) (2022-07-10)

**Note:** Version bump only for package @biorate/config

## [0.30.11](https://github.com/biorate/core/compare/v0.30.10...v0.30.11) (2022-06-24)

### Bug Fixes

- **config:** npmignore fix ([1ef9a50](https://github.com/biorate/core/commit/1ef9a509fc5764dd6111e4fec0fbe9ae7f2e2a6f))

## [0.30.10](https://github.com/biorate/core/compare/v0.30.9...v0.30.10) (2022-06-24)

### Bug Fixes

- **config:** strict types ([5c4a1fd](https://github.com/biorate/core/commit/5c4a1fd6f8008538fb13f6a303909730f7bc2d31))

## [0.30.9](https://github.com/biorate/core/compare/v0.30.8...v0.30.9) (2022-06-23)

### Bug Fixes

- **config:** strict types ([d1e286e](https://github.com/biorate/core/commit/d1e286e9016938cb663ee8bcceb6c06b0dbfdb18))

## [0.30.7](https://github.com/biorate/core/compare/v0.30.6...v0.30.7) (2022-06-23)

**Note:** Version bump only for package @biorate/config

## [0.30.6](https://github.com/biorate/core/compare/v0.30.5...v0.30.6) (2022-06-23)

**Note:** Version bump only for package @biorate/config

## [0.30.5](https://github.com/biorate/core/compare/v0.30.4...v0.30.5) (2022-06-23)

**Note:** Version bump only for package @biorate/config

## [0.30.4](https://github.com/biorate/core/compare/v0.30.3...v0.30.4) (2022-06-23)

**Note:** Version bump only for package @biorate/config

## [0.30.2](https://github.com/biorate/core/compare/v0.30.1...v0.30.2) (2022-06-22)

**Note:** Version bump only for package @biorate/config

# [0.30.0](https://github.com/biorate/core/compare/v0.29.1...v0.30.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## [0.29.1](https://github.com/biorate/core/compare/v0.29.0...v0.29.1) (2022-06-20)

**Note:** Version bump only for package @biorate/config

# [0.29.0](https://github.com/biorate/core/compare/v0.28.3...v0.29.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))

# [0.28.0](https://github.com/biorate/core/compare/v0.27.3...v0.28.0) (2022-05-06)

**Note:** Version bump only for package @biorate/config

# [0.27.0](https://github.com/biorate/core/compare/v0.26.0...v0.27.0) (2022-05-06)

**Note:** Version bump only for package @biorate/config

# [0.26.0](https://github.com/biorate/core/compare/v0.25.0...v0.26.0) (2022-04-25)

**Note:** Version bump only for package @biorate/config

# [0.25.0](https://github.com/biorate/core/compare/v0.24.0...v0.25.0) (2022-04-25)

### Features

- **schema-registry:** api fix ([8631389](https://github.com/biorate/core/commit/8631389036e4c0d1f0a9ec0ccab5a0a2800c4dab))

### BREAKING CHANGES

- **schema-registry:** api fix according axios fatch interface change

# [0.24.0](https://github.com/biorate/core/compare/v0.23.4...v0.24.0) (2022-04-25)

**Note:** Version bump only for package @biorate/config

# [0.23.0](https://github.com/biorate/core/compare/v0.22.0...v0.23.0) (2022-04-11)

**Note:** Version bump only for package @biorate/config

# [0.22.0](https://github.com/biorate/core/compare/v0.21.0...v0.22.0) (2022-04-08)

**Note:** Version bump only for package @biorate/config

# [0.21.0](https://github.com/biorate/core/compare/v0.20.0...v0.21.0) (2022-04-08)

**Note:** Version bump only for package @biorate/config

# [0.20.0](https://github.com/biorate/core/compare/v0.19.1...v0.20.0) (2022-04-08)

**Note:** Version bump only for package @biorate/config

# [0.19.0](https://github.com/biorate/core/compare/v0.18.2...v0.19.0) (2022-04-07)

**Note:** Version bump only for package @biorate/config

## [0.18.2](https://github.com/biorate/core/compare/v0.18.1...v0.18.2) (2022-03-18)

**Note:** Version bump only for package @biorate/config

# [0.18.0](https://github.com/biorate/core/compare/v0.17.1...v0.18.0) (2022-02-05)

**Note:** Version bump only for package @biorate/config

## [0.17.1](https://github.com/biorate/core/compare/v0.17.0...v0.17.1) (2022-02-04)

### Bug Fixes

- **config:** constructor tests fix ([7fe53b4](https://github.com/biorate/core/commit/7fe53b48d127dbcbf8f0cc7cc448a85819ef56ae))

# [0.17.0](https://github.com/biorate/core/compare/v0.16.3...v0.17.0) (2022-02-04)

### Features

- **config:** remove constructor logic, add injectable ([69391d9](https://github.com/biorate/core/commit/69391d9aa250dd87b734df6e3d0a6b7937a2e69b))

## [0.16.1](https://github.com/biorate/core/compare/v0.16.0...v0.16.1) (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# [0.16.0](https://github.com/biorate/core/compare/v0.15.2...v0.16.0) (2022-02-01)

### Bug Fixes

- **config:** IConfig interface added ([b6e6bf1](https://github.com/biorate/core/commit/b6e6bf1fe267f0d87ad69581698ea72c90f5969d))

# [0.15.0](https://github.com/biorate/core/compare/v0.14.1...v0.15.0) (2022-01-31)

**Note:** Version bump only for package @biorate/config

# [0.14.0](https://github.com/biorate/core/compare/v0.13.0...v0.14.0) (2021-12-31)

**Note:** Version bump only for package @biorate/config

# [0.13.0](https://github.com/biorate/core/compare/v0.12.4...v0.13.0) (2021-12-31)

**Note:** Version bump only for package @biorate/config

## [0.12.4](https://github.com/biorate/core/compare/v0.12.3...v0.12.4) (2021-12-25)

**Note:** Version bump only for package @biorate/config

## [0.12.3](https://github.com/biorate/core/compare/v0.12.2...v0.12.3) (2021-12-25)

**Note:** Version bump only for package @biorate/config

## [0.12.2](https://github.com/biorate/core/compare/v0.12.1...v0.12.2) (2021-12-25)

### Bug Fixes

- **all:** homepage and repository in package.json added ([532c5a0](https://github.com/biorate/core/commit/532c5a08ed8cd9c1590134699c074c2021bcbbff))

## [0.12.1](https://github.com/biorate/core/compare/v0.12.0...v0.12.1) (2021-12-25)

**Note:** Version bump only for package @biorate/config

# [0.12.0](https://github.com/biorate/core/compare/v0.11.2...v0.12.0) (2021-12-25)

**Note:** Version bump only for package @biorate/config

## [0.11.1](https://github.com/biorate/core/compare/v0.11.0...v0.11.1) (2021-10-16)

**Note:** Version bump only for package @biorate/config

# [0.11.0](https://github.com/biorate/core/compare/v0.10.4...v0.11.0) (2021-10-16)

**Note:** Version bump only for package @biorate/config

## [0.10.2](https://github.com/biorate/core/compare/v0.10.1...v0.10.2) (2021-09-27)

### Bug Fixes

- **config:** d.ts annotation ([29e65c9](https://github.com/biorate/core/commit/29e65c9d12c0bb13f54a1ca34128d53c5b5b006d))

## [0.10.1](https://github.com/biorate/core/compare/v0.10.0...v0.10.1) (2021-09-27)

**Note:** Version bump only for package @biorate/config

# [0.10.0](https://github.com/biorate/core/compare/v0.9.3...v0.10.0) (2021-09-24)

### Features

- **config:** release ([f7ba2b9](https://github.com/biorate/core/commit/f7ba2b91a8a5c766c4440dfc0243d42a7cc833b9))
- **config:** release ([0fce238](https://github.com/biorate/core/commit/0fce238c553057a6eec7fa3ddb2e2448d79eb3d2))
