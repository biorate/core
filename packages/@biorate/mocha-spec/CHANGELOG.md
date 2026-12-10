# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.2.5](https://github.com/biorate/core/compare/%40biorate%2Fmocha-spec%402.2.4...%40biorate%2Fmocha-spec%402.2.5) (2026-12-10)

**Note:** Version bump only for package @biorate/mocha-spec

## [2.2.4](https://github.com/biorate/core/compare/%40biorate%2Fmocha-spec%402.2.3...%40biorate%2Fmocha-spec%402.2.4) (2026-11-15)

**Note:** Version bump only for package @biorate/mocha-spec

## [2.2.3](https://github.com/biorate/core/compare/%40biorate%2Fmocha-spec%402.2.2...%40biorate%2Fmocha-spec%402.2.3) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.2.2](https://github.com/biorate/core/compare/@biorate/mocha-spec@2.2.1...@biorate/mocha-spec@2.2.2) (2026-06-26)

**Note:** Version bump only for package @biorate/mocha-spec

## [2.2.1](https://github.com/biorate/core/compare/@biorate/mocha-spec@2.2.0...@biorate/mocha-spec@2.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/mocha-spec

# [2.2.0](https://github.com/biorate/core/compare/@biorate/mocha-spec@2.1.0...@biorate/mocha-spec@2.2.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/mocha-spec@2.0.1...@biorate/mocha-spec@2.1.0) (2026-05-18)

### Features

- lodash -> lodash-es migration ([8dcf797](https://github.com/biorate/core/commit/8dcf797dea695410ee0e4435ce50af919a87cb90))

## [2.0.1](https://github.com/biorate/core/compare/@biorate/mocha-spec@2.0.0...@biorate/mocha-spec@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/mocha-spec

# [2.0.0](https://github.com/biorate/core/compare/@biorate/mocha-spec@1.142.0...@biorate/mocha-spec@2.0.0) (2026-05-14)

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

# [1.142.0](https://github.com/biorate/core/compare/@biorate/mocha-spec@1.141.0...@biorate/mocha-spec@1.142.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [1.141.0](https://github.com/biorate/core/compare/@biorate/mocha-spec@1.140.0...@biorate/mocha-spec@1.141.0) (2026-02-13)

### Features

- vitest-intergation ([e279bf6](https://github.com/biorate/core/commit/e279bf608f398e53f90551f4d20fea94a4a80a7f))

# 1.140.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- deps for nodejs v22 update ([5cfb39b](https://github.com/biorate/core/commit/5cfb39b9fe44911206f8ddc9f211324267fa70cb))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))
- tests ([51a593f](https://github.com/biorate/core/commit/51a593f301b185e24a39513d503fcb0608e477f8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

# 1.139.0 (2025-07-11)

# 1.117.0 (2025-04-21)

# 1.115.0 (2025-04-15)

### Features

- **mocha-stub:** exactly options added ([e2357c3](https://github.com/biorate/core/commit/e2357c3410bdb28252acc2a7578f53fb0da5e35f))
- **mocha-stub:** exactly options added ([d695aed](https://github.com/biorate/core/commit/d695aed0dee56d454876f4638adbd75652ba5622))

## 1.110.2 (2025-03-19)

### Bug Fixes

- **mocha-spec:** supertest api method ([63a9a5d](https://github.com/biorate/core/commit/63a9a5d5988e25041d90d24adde3a4cb3e9b5350))

## 1.110.1 (2025-03-18)

### Bug Fixes

- **mocha-spec:** deps ([104aea0](https://github.com/biorate/core/commit/104aea0992720546e8a4b9eba95c10b61d4ada7c))

## 1.109.1 (2025-03-13)

### Bug Fixes

- **mocha-spec:** types ([6ad4159](https://github.com/biorate/core/commit/6ad415978337dc5e4f0edd149d3b3b2110511512))

# 1.109.0 (2025-03-13)

### Features

- **mocha-spec:** deps -> devDeps, chai, nock, sinon, supertest added into devDeps ([6168d1e](https://github.com/biorate/core/commit/6168d1e0b130de25c85bae934ca8b71d464f9d8e))

# 1.108.0 (2025-03-13)

### Features

- **mocha-spec:** api test helper added ([29be9e0](https://github.com/biorate/core/commit/29be9e01b66699975c57c58e9cfc7b794895c872))

## 1.102.1 (2025-02-28)

# 1.102.0 (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# 1.100.0 (2025-02-26)

# 1.64.0 (2024-03-20)

# 1.58.0 (2024-02-05)

# 1.57.0 (2024-01-11)

# 1.53.0 (2024-01-10)

### Features

- **mocha-spec:** module added ([42475c0](https://github.com/biorate/core/commit/42475c099d51eef3fa0c85c30ab18645a7f5f257))
- **mocha:** Spec removed into mocha-spec module ([46c02fa](https://github.com/biorate/core/commit/46c02fad7fd5c35d945b0fbb36569ab9f9b58fe7))

# [1.139.0](https://github.com/biorate/core/compare/v1.138.2...v1.139.0) (2025-07-11)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.117.0](https://github.com/biorate/core/compare/v1.116.0...v1.117.0) (2025-04-21)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.115.0](https://github.com/biorate/core/compare/v1.114.0...v1.115.0) (2025-04-15)

### Features

- **mocha-stub:** exactly options added ([e2357c3](https://github.com/biorate/core/commit/e2357c3410bdb28252acc2a7578f53fb0da5e35f))
- **mocha-stub:** exactly options added ([d695aed](https://github.com/biorate/core/commit/d695aed0dee56d454876f4638adbd75652ba5622))

## [1.110.2](https://github.com/biorate/core/compare/v1.110.1...v1.110.2) (2025-03-19)

### Bug Fixes

- **mocha-spec:** supertest api method ([63a9a5d](https://github.com/biorate/core/commit/63a9a5d5988e25041d90d24adde3a4cb3e9b5350))

## [1.110.1](https://github.com/biorate/core/compare/v1.110.0...v1.110.1) (2025-03-18)

### Bug Fixes

- **mocha-spec:** deps ([104aea0](https://github.com/biorate/core/commit/104aea0992720546e8a4b9eba95c10b61d4ada7c))

## [1.109.1](https://github.com/biorate/core/compare/v1.109.0...v1.109.1) (2025-03-13)

### Bug Fixes

- **mocha-spec:** types ([6ad4159](https://github.com/biorate/core/commit/6ad415978337dc5e4f0edd149d3b3b2110511512))

# [1.109.0](https://github.com/biorate/core/compare/v1.108.0...v1.109.0) (2025-03-13)

### Features

- **mocha-spec:** deps -> devDeps, chai, nock, sinon, supertest added into devDeps ([6168d1e](https://github.com/biorate/core/commit/6168d1e0b130de25c85bae934ca8b71d464f9d8e))

# [1.108.0](https://github.com/biorate/core/compare/v1.107.0...v1.108.0) (2025-03-13)

### Features

- **mocha-spec:** api test helper added ([29be9e0](https://github.com/biorate/core/commit/29be9e01b66699975c57c58e9cfc7b794895c872))

## [1.102.1](https://github.com/biorate/core/compare/v1.102.0...v1.102.1) (2025-02-28)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.102.0](https://github.com/biorate/core/compare/v1.101.0...v1.102.0) (2025-02-28)

### Features

- migration to pnpm ([462d120](https://github.com/biorate/core/commit/462d12068108fc6977906f4e379da6917aca42c3))

# [1.100.0](https://github.com/biorate/core/compare/v1.99.0...v1.100.0) (2025-02-26)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.64.0](https://github.com/biorate/core/compare/v1.63.0...v1.64.0) (2024-03-20)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.58.0](https://github.com/biorate/core/compare/v1.57.0...v1.58.0) (2024-02-05)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.57.0](https://github.com/biorate/core/compare/v1.56.3...v1.57.0) (2024-01-11)

**Note:** Version bump only for package @biorate/mocha-spec

# [1.53.0](https://github.com/biorate/core/compare/v1.52.0...v1.53.0) (2024-01-10)

### Features

- **mocha-spec:** module added ([42475c0](https://github.com/biorate/core/commit/42475c099d51eef3fa0c85c30ab18645a7f5f257))
- **mocha:** Spec removed into mocha-spec module ([46c02fa](https://github.com/biorate/core/commit/46c02fad7fd5c35d945b0fbb36569ab9f9b58fe7))
