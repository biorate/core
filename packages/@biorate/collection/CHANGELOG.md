# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.6](https://github.com/biorate/core/compare/%40biorate%2Fcollection%403.2.5...%40biorate%2Fcollection%403.2.6) (2026-12-10)

### Bug Fixes

- **deps:** pin dependencies to actually resolved lockfile versions ([efeb79f](https://github.com/biorate/core/commit/efeb79f88f44df9decf6362200de3754b4610141))

## [3.2.5](https://github.com/biorate/core/compare/%40biorate%2Fcollection%403.2.4...%40biorate%2Fcollection%403.2.5) (2026-12-10)

**Note:** Version bump only for package @biorate/collection

## [3.2.4](https://github.com/biorate/core/compare/%40biorate%2Fcollection%403.2.3...%40biorate%2Fcollection%403.2.4) (2026-11-15)

**Note:** Version bump only for package @biorate/collection

## [3.2.3](https://github.com/biorate/core/compare/%40biorate%2Fcollection%403.2.2...%40biorate%2Fcollection%403.2.3) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [3.2.2](https://github.com/biorate/core/compare/@biorate/collection@3.2.1...@biorate/collection@3.2.2) (2026-06-26)

### Bug Fixes

- deps, docs ([7e76b7b](https://github.com/biorate/core/commit/7e76b7b09ccc2047469b2377804d3cbac1633f1a))

## [3.2.1](https://github.com/biorate/core/compare/@biorate/collection@3.2.0...@biorate/collection@3.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/collection

# [3.2.0](https://github.com/biorate/core/compare/@biorate/collection@3.1.0...@biorate/collection@3.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [3.1.0](https://github.com/biorate/core/compare/@biorate/collection@3.0.1...@biorate/collection@3.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [3.0.1](https://github.com/biorate/core/compare/@biorate/collection@3.0.0...@biorate/collection@3.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/collection

# [3.0.0](https://github.com/biorate/core/compare/@biorate/collection@2.2.0...@biorate/collection@3.0.0) (2026-05-14)

### Bug Fixes

- lint ([a0d70e0](https://github.com/biorate/core/commit/a0d70e04d9116c27b3fa024dac1c86493b60d194))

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

# [2.2.0](https://github.com/biorate/core/compare/@biorate/collection@2.1.0...@biorate/collection@2.2.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/collection@2.0.0...@biorate/collection@2.1.0) (2026-02-13)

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

# 1.120.0 (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

# 1.28.0 (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## 1.27.2 (2023-04-20)

### Bug Fixes

- deps, types ([2394176](https://github.com/biorate/core/commit/2394176216c4aae850764868026bd6312e35dfd9))

# 1.24.0 (2023-02-01)

## 1.11.2 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## 1.11.1 (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# 1.11.0 (2022-09-21)

# 1.4.0 (2022-08-15)

# 1.3.0 (2022-08-14)

### Features

- **minio:** module added ([280c0eb](https://github.com/biorate/core/commit/280c0eb77d04fb3a916c658f81c397cdaf045084))

## 1.2.2 (2022-08-11)

## 1.2.1 (2022-07-18)

### Bug Fixes

- **collection:** initialize in list added ([bf145c9](https://github.com/biorate/core/commit/bf145c93b6ab120cc88e754e1fe653f4f27988f8))

# 1.2.0 (2022-07-10)

### Features

- **collection:** private members cleanup ([28ba5fa](https://github.com/biorate/core/commit/28ba5fa6b3c0e2235d36c3b4cbd01b16190e9a8f))

# 1.1.0 (2022-07-10)

### Features

- **collection:** observable restore, interface fix, private members removed ([a4fa9fc](https://github.com/biorate/core/commit/a4fa9fc644edb384afbfbdeb57bdd9724ecc6e20))

# 1.0.0 (2022-07-10)

### Bug Fixes

- **collection:** observable / mobx removed ([86e8c7c](https://github.com/biorate/core/commit/86e8c7c34f9fb86567330beb4bac73be143144b0))

### BREAKING CHANGES

- **collection:** collection - observable (mobx) functionality removed

## 0.30.19 (2022-07-10)

### Bug Fixes

- **collection:** index.d.ts ([a1c888d](https://github.com/biorate/core/commit/a1c888d60845e261c19f21a8427eca2a7d1acc20))

## 0.30.18 (2022-06-24)

### Bug Fixes

- **promentheus:** strict ([ed4695f](https://github.com/biorate/core/commit/ed4695ff837894d9333c98d7b04a30fb433952e5))

## 0.30.7 (2022-06-23)

## 0.30.6 (2022-06-23)

## 0.30.3 (2022-06-22)

### Bug Fixes

- **collection:** decorators naming fix ([721320c](https://github.com/biorate/core/commit/721320c7f59fbdec06342fa2dad14ecfbaab52e5))

## 0.30.2 (2022-06-22)

### Bug Fixes

- **collection:** index.d.ts types ([b9b7a15](https://github.com/biorate/core/commit/b9b7a151ba9c3d662a13e8d869c8bfc4e4fff72f))

## 0.30.1 (2022-06-20)

### Bug Fixes

- **collection:** d.ts fix ([33b5542](https://github.com/biorate/core/commit/33b55423e6b657d8ca93c6c20af21dbeedc71c0f))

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

# 0.18.0 (2022-02-05)

# 0.17.0 (2022-02-04)

## 0.16.1 (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# 0.16.0 (2022-02-01)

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

## 0.11.2 (2021-10-26)

### Bug Fixes

- **collection:** singletone decorator type fix ([12fe3db](https://github.com/biorate/core/commit/12fe3db3ea76c8dff81a05c772957f727773124e))

## 0.11.1 (2021-10-16)

# 0.11.0 (2021-10-16)

## 0.10.4 (2021-09-27)

## 0.10.2 (2021-09-27)

## 0.10.1 (2021-09-27)

# 0.10.0 (2021-09-24)

## 0.9.1 (2021-09-23)

# 0.9.0 (2021-09-23)

### Bug Fixes

- **collection:** build strategy ([40cdf7f](https://github.com/biorate/core/commit/40cdf7f7f62d28a989ce67d94a9125735a0c030d))

## 0.8.3 (2021-09-23)

## 0.8.1 (2021-09-07)

# 0.8.0 (2021-09-07)

## 0.7.2 (2021-07-28)

### Bug Fixes

- **collection:** set method into collection/item added ([32a9cb9](https://github.com/biorate/core/commit/32a9cb9d982b8ddfade279e094b1b9e3f55fda58))

## 0.7.1 (2021-07-02)

### Bug Fixes

- **collection:** item initialization field check fix ([03aa7bc](https://github.com/biorate/core/commit/03aa7bc2225003dafb1f84843de5a50483110c21))
- **modules:** tsconfig.json exclude path fix, .npmrc package-lock=false ([de509f8](https://github.com/biorate/core/commit/de509f8fd3091b07b076d69c19d380a4e38078f6))

# 0.7.0 (2021-05-19)

# 0.6.0 (2021-05-19)

### Features

- **collection:** ObservableList and ObservableItem added, tests, some docs ([241a3fb](https://github.com/biorate/core/commit/241a3fbd9f440f30a898493e49e48658c2ce3765))

## 0.5.3 (2021-05-18)

### Bug Fixes

- **collection:** default array value in List constructor ([069c731](https://github.com/biorate/core/commit/069c73176eb0579e587e142ca5ba0097151aba06))

## 0.5.2 (2021-05-18)

### Bug Fixes

- **core,modules:** ci lifecircle fix ([1237031](https://github.com/biorate/core/commit/1237031462e6a23c7d7462ffb437934b74950067))

## 0.5.1 (2021-05-18)

### Bug Fixes

- **core:** publish script fix ([d4260aa](https://github.com/biorate/core/commit/d4260aad2a17ec9bff4848822d0658024d86ca19))

# 0.5.0 (2021-05-18)

### Features

- **collection,tools:** added index.d.ts into **collection**, interfaces from **tools** exported ([6fcde6e](https://github.com/biorate/core/commit/6fcde6eae82ad0eb0c36ba31975cde542c469904))

# 0.4.0 (2021-05-17)

### Bug Fixes

- **collection:** cleanup, bindings into static props, doc ([22d7b53](https://github.com/biorate/core/commit/22d7b539aeb7db006e346c7c5feaa27b28cfba9d))
- **collection:** readonly static props in Item, doc in List ([030835b](https://github.com/biorate/core/commit/030835bc61f766368a06f73d4686704ab14dad43))

### Features

- **collection:** module added, tests added ([7b6c281](https://github.com/biorate/core/commit/7b6c281848b716fe623c114c85fd46685917186d))
- **tools:** symbol type support for define methods ([6121e60](https://github.com/biorate/core/commit/6121e60acd516ed97d69fb82073cc2648669586e))

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/collection

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/collection

# [1.28.0](https://github.com/biorate/core/compare/v1.27.7...v1.28.0) (2023-05-04)

### Features

- typescript5 migration ([3051757](https://github.com/biorate/core/commit/3051757e45d6895394b655a22066773f0cc30a9a))

## [1.27.2](https://github.com/biorate/core/compare/v1.27.1...v1.27.2) (2023-04-20)

### Bug Fixes

- deps, types ([2394176](https://github.com/biorate/core/commit/2394176216c4aae850764868026bd6312e35dfd9))

# [1.24.0](https://github.com/biorate/core/compare/v1.23.2...v1.24.0) (2023-02-01)

**Note:** Version bump only for package @biorate/collection

## [1.11.2](https://github.com/biorate/core/compare/v1.11.1...v1.11.2) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([5b83869](https://github.com/biorate/core/commit/5b8386953ce1d63783f380ca8fc36fb324a963b1))

## [1.11.1](https://github.com/biorate/core/compare/v1.11.0...v1.11.1) (2022-09-21)

### Bug Fixes

- **axios, kafka:** logic fixes ([d48fff0](https://github.com/biorate/core/commit/d48fff0ebc75566b59aff08e17372ac97b595b30))

# [1.11.0](https://github.com/biorate/core/compare/v1.10.0...v1.11.0) (2022-09-21)

**Note:** Version bump only for package @biorate/collection

# [1.4.0](https://github.com/biorate/core/compare/v1.3.2...v1.4.0) (2022-08-15)

**Note:** Version bump only for package @biorate/collection

# [1.3.0](https://github.com/biorate/core/compare/v1.2.2...v1.3.0) (2022-08-14)

### Features

- **minio:** module added ([280c0eb](https://github.com/biorate/core/commit/280c0eb77d04fb3a916c658f81c397cdaf045084))

## [1.2.2](https://github.com/biorate/core/compare/v1.2.1...v1.2.2) (2022-08-11)

**Note:** Version bump only for package @biorate/collection

## [1.2.1](https://github.com/biorate/core/compare/v1.2.0...v1.2.1) (2022-07-18)

### Bug Fixes

- **collection:** initialize in list added ([bf145c9](https://github.com/biorate/core/commit/bf145c93b6ab120cc88e754e1fe653f4f27988f8))

# [1.2.0](https://github.com/biorate/core/compare/v1.1.0...v1.2.0) (2022-07-10)

### Features

- **collection:** private members cleanup ([28ba5fa](https://github.com/biorate/core/commit/28ba5fa6b3c0e2235d36c3b4cbd01b16190e9a8f))

# [1.1.0](https://github.com/biorate/core/compare/v1.0.0...v1.1.0) (2022-07-10)

### Features

- **collection:** observable restore, interface fix, private members removed ([a4fa9fc](https://github.com/biorate/core/commit/a4fa9fc644edb384afbfbdeb57bdd9724ecc6e20))

# [1.0.0](https://github.com/biorate/core/compare/v0.30.19...v1.0.0) (2022-07-10)

### Bug Fixes

- **collection:** observable / mobx removed ([86e8c7c](https://github.com/biorate/core/commit/86e8c7c34f9fb86567330beb4bac73be143144b0))

### BREAKING CHANGES

- **collection:** collection - observable (mobx) functionality removed

## [0.30.19](https://github.com/biorate/core/compare/v0.30.18...v0.30.19) (2022-07-10)

### Bug Fixes

- **collection:** index.d.ts ([a1c888d](https://github.com/biorate/core/commit/a1c888d60845e261c19f21a8427eca2a7d1acc20))

## [0.30.18](https://github.com/biorate/core/compare/v0.30.17...v0.30.18) (2022-06-24)

### Bug Fixes

- **promentheus:** strict ([ed4695f](https://github.com/biorate/core/commit/ed4695ff837894d9333c98d7b04a30fb433952e5))

## [0.30.7](https://github.com/biorate/core/compare/v0.30.6...v0.30.7) (2022-06-23)

**Note:** Version bump only for package @biorate/collection

## [0.30.6](https://github.com/biorate/core/compare/v0.30.5...v0.30.6) (2022-06-23)

**Note:** Version bump only for package @biorate/collection

## [0.30.3](https://github.com/biorate/core/compare/v0.30.2...v0.30.3) (2022-06-22)

### Bug Fixes

- **collection:** decorators naming fix ([721320c](https://github.com/biorate/core/commit/721320c7f59fbdec06342fa2dad14ecfbaab52e5))

## [0.30.2](https://github.com/biorate/core/compare/v0.30.1...v0.30.2) (2022-06-22)

### Bug Fixes

- **collection:** index.d.ts types ([b9b7a15](https://github.com/biorate/core/commit/b9b7a151ba9c3d662a13e8d869c8bfc4e4fff72f))

## [0.30.1](https://github.com/biorate/core/compare/v0.30.0...v0.30.1) (2022-06-20)

### Bug Fixes

- **collection:** d.ts fix ([33b5542](https://github.com/biorate/core/commit/33b55423e6b657d8ca93c6c20af21dbeedc71c0f))

# [0.30.0](https://github.com/biorate/core/compare/v0.29.1...v0.30.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([6a6be03](https://github.com/biorate/core/commit/6a6be030a1e8923df4b03d518f08618e759d06fa))

## [0.29.1](https://github.com/biorate/core/compare/v0.29.0...v0.29.1) (2022-06-20)

**Note:** Version bump only for package @biorate/collection

# [0.29.0](https://github.com/biorate/core/compare/v0.28.3...v0.29.0) (2022-06-20)

### Bug Fixes

- \*.ts into npmignore ([f6e68b3](https://github.com/biorate/core/commit/f6e68b3a2291e7bfa013674db857db7879a26033))

# [0.28.0](https://github.com/biorate/core/compare/v0.27.3...v0.28.0) (2022-05-06)

**Note:** Version bump only for package @biorate/collection

# [0.27.0](https://github.com/biorate/core/compare/v0.26.0...v0.27.0) (2022-05-06)

**Note:** Version bump only for package @biorate/collection

# [0.26.0](https://github.com/biorate/core/compare/v0.25.0...v0.26.0) (2022-04-25)

**Note:** Version bump only for package @biorate/collection

# [0.25.0](https://github.com/biorate/core/compare/v0.24.0...v0.25.0) (2022-04-25)

### Features

- **schema-registry:** api fix ([8631389](https://github.com/biorate/core/commit/8631389036e4c0d1f0a9ec0ccab5a0a2800c4dab))

### BREAKING CHANGES

- **schema-registry:** api fix according axios fatch interface change

# [0.24.0](https://github.com/biorate/core/compare/v0.23.4...v0.24.0) (2022-04-25)

**Note:** Version bump only for package @biorate/collection

# [0.23.0](https://github.com/biorate/core/compare/v0.22.0...v0.23.0) (2022-04-11)

**Note:** Version bump only for package @biorate/collection

# [0.22.0](https://github.com/biorate/core/compare/v0.21.0...v0.22.0) (2022-04-08)

**Note:** Version bump only for package @biorate/collection

# [0.21.0](https://github.com/biorate/core/compare/v0.20.0...v0.21.0) (2022-04-08)

**Note:** Version bump only for package @biorate/collection

# [0.20.0](https://github.com/biorate/core/compare/v0.19.1...v0.20.0) (2022-04-08)

**Note:** Version bump only for package @biorate/collection

# [0.19.0](https://github.com/biorate/core/compare/v0.18.2...v0.19.0) (2022-04-07)

**Note:** Version bump only for package @biorate/collection

# [0.18.0](https://github.com/biorate/core/compare/v0.17.1...v0.18.0) (2022-02-05)

**Note:** Version bump only for package @biorate/collection

# [0.17.0](https://github.com/biorate/core/compare/v0.16.3...v0.17.0) (2022-02-04)

**Note:** Version bump only for package @biorate/collection

## [0.16.1](https://github.com/biorate/core/compare/v0.16.0...v0.16.1) (2022-02-01)

### Bug Fixes

- publishConfig added in package.json ([716a064](https://github.com/biorate/core/commit/716a06429e1a4325f50cf94b804f1d70d8a58cf5))

# [0.16.0](https://github.com/biorate/core/compare/v0.15.2...v0.16.0) (2022-02-01)

**Note:** Version bump only for package @biorate/collection

# [0.15.0](https://github.com/biorate/core/compare/v0.14.1...v0.15.0) (2022-01-31)

**Note:** Version bump only for package @biorate/collection

# [0.14.0](https://github.com/biorate/core/compare/v0.13.0...v0.14.0) (2021-12-31)

**Note:** Version bump only for package @biorate/collection

# [0.13.0](https://github.com/biorate/core/compare/v0.12.4...v0.13.0) (2021-12-31)

**Note:** Version bump only for package @biorate/collection

## [0.12.4](https://github.com/biorate/core/compare/v0.12.3...v0.12.4) (2021-12-25)

**Note:** Version bump only for package @biorate/collection

## [0.12.3](https://github.com/biorate/core/compare/v0.12.2...v0.12.3) (2021-12-25)

**Note:** Version bump only for package @biorate/collection

## [0.12.2](https://github.com/biorate/core/compare/v0.12.1...v0.12.2) (2021-12-25)

### Bug Fixes

- **all:** homepage and repository in package.json added ([532c5a0](https://github.com/biorate/core/commit/532c5a08ed8cd9c1590134699c074c2021bcbbff))

## [0.12.1](https://github.com/biorate/core/compare/v0.12.0...v0.12.1) (2021-12-25)

**Note:** Version bump only for package @biorate/collection

# [0.12.0](https://github.com/biorate/core/compare/v0.11.2...v0.12.0) (2021-12-25)

**Note:** Version bump only for package @biorate/collection

## [0.11.2](https://github.com/biorate/core/compare/v0.11.1...v0.11.2) (2021-10-26)

### Bug Fixes

- **collection:** singletone decorator type fix ([12fe3db](https://github.com/biorate/core/commit/12fe3db3ea76c8dff81a05c772957f727773124e))

## [0.11.1](https://github.com/biorate/core/compare/v0.11.0...v0.11.1) (2021-10-16)

**Note:** Version bump only for package @biorate/collection

# [0.11.0](https://github.com/biorate/core/compare/v0.10.4...v0.11.0) (2021-10-16)

**Note:** Version bump only for package @biorate/collection

## [0.10.4](https://github.com/biorate/core/compare/v0.10.3...v0.10.4) (2021-09-27)

**Note:** Version bump only for package @biorate/collection

## [0.10.2](https://github.com/biorate/core/compare/v0.10.1...v0.10.2) (2021-09-27)

**Note:** Version bump only for package @biorate/collection

## [0.10.1](https://github.com/biorate/core/compare/v0.10.0...v0.10.1) (2021-09-27)

**Note:** Version bump only for package @biorate/collection

# [0.10.0](https://github.com/biorate/core/compare/v0.9.3...v0.10.0) (2021-09-24)

**Note:** Version bump only for package @biorate/collection

## [0.9.1](https://github.com/biorate/core/compare/v0.9.0...v0.9.1) (2021-09-23)

**Note:** Version bump only for package @biorate/collection

# [0.9.0](https://github.com/biorate/core/compare/v0.8.4...v0.9.0) (2021-09-23)

### Bug Fixes

- **collection:** build strategy ([40cdf7f](https://github.com/biorate/core/commit/40cdf7f7f62d28a989ce67d94a9125735a0c030d))

## [0.8.3](https://github.com/biorate/core/compare/v0.8.2...v0.8.3) (2021-09-23)

**Note:** Version bump only for package @biorate/collection

## [0.8.1](https://github.com/biorate/core/compare/v0.8.0...v0.8.1) (2021-09-07)

**Note:** Version bump only for package @biorate/collection

# [0.8.0](https://github.com/biorate/core/compare/v0.7.2...v0.8.0) (2021-09-07)

### Bug Fixes

- **modules:** tsconfig.json exclude path fix, .npmrc package-lock=false ([de509f8](https://github.com/biorate/core/commit/de509f8fd3091b07b076d69c19d380a4e38078f6))

### Features

- **react-virtual-table:** release ([16bf69f](https://github.com/biorate/core/commit/16bf69f5a4bf6afda8edf8bd523ecd6c9c1ffe01))

## [0.7.2](https://github.com/biorate/core/compare/v0.7.1...v0.7.2) (2021-07-28)

### Bug Fixes

- **collection:** set method into collection/item added ([32a9cb9](https://github.com/biorate/core/commit/32a9cb9d982b8ddfade279e094b1b9e3f55fda58))

## [0.7.1](https://github.com/biorate/core/compare/v0.7.0...v0.7.1) (2021-07-02)

### Bug Fixes

- **collection:** item initialization field check fix ([03aa7bc](https://github.com/biorate/core/commit/03aa7bc2225003dafb1f84843de5a50483110c21))

# [0.7.0](https://github.com/biorate/core/compare/v0.6.0...v0.7.0) (2021-05-19)

**Note:** Version bump only for package @biorate/collection

# [0.6.0](https://github.com/biorate/core/compare/v0.5.3...v0.6.0) (2021-05-19)

### Features

- **collection:** ObservableList and ObservableItem added, tests, some docs ([241a3fb](https://github.com/biorate/core/commit/241a3fbd9f440f30a898493e49e48658c2ce3765))

## [0.5.3](https://github.com/biorate/core/compare/v0.5.2...v0.5.3) (2021-05-18)

### Bug Fixes

- **collection:** default array value in List constructor ([069c731](https://github.com/biorate/core/commit/069c73176eb0579e587e142ca5ba0097151aba06))

## [0.5.2](https://github.com/biorate/core/compare/v0.5.1...v0.5.2) (2021-05-18)

### Bug Fixes

- **core,modules:** ci lifecircle fix ([1237031](https://github.com/biorate/core/commit/1237031462e6a23c7d7462ffb437934b74950067))

## [0.5.1](https://github.com/biorate/core/compare/v0.5.0...v0.5.1) (2021-05-18)

### Bug Fixes

- **core:** publish script fix ([d4260aa](https://github.com/biorate/core/commit/d4260aad2a17ec9bff4848822d0658024d86ca19))

# [0.5.0](https://github.com/biorate/core/compare/v0.4.0...v0.5.0) (2021-05-18)

### Features

- **collection,tools:** added index.d.ts into **collection**, interfaces from **tools** exported ([6fcde6e](https://github.com/biorate/core/commit/6fcde6eae82ad0eb0c36ba31975cde542c469904))

# [0.4.0](https://github.com/biorate/core/compare/v0.3.0...v0.4.0) (2021-05-17)

### Bug Fixes

- **collection:** cleanup, bindings into static props, doc ([22d7b53](https://github.com/biorate/core/commit/22d7b539aeb7db006e346c7c5feaa27b28cfba9d))
- **collection:** readonly static props in Item, doc in List ([030835b](https://github.com/biorate/core/commit/030835bc61f766368a06f73d4686704ab14dad43))

### Features

- **collection:** module added, tests added ([7b6c281](https://github.com/biorate/core/commit/7b6c281848b716fe623c114c85fd46685917186d))
- **tools:** symbol type support for define methods ([6121e60](https://github.com/biorate/core/commit/6121e60acd516ed97d69fb82073cc2648669586e))
