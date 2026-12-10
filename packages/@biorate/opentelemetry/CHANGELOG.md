# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.5.3](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.5.2...%40biorate%2Fopentelemetry%402.5.3) (2026-12-10)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.5.2](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.5.1...%40biorate%2Fopentelemetry%402.5.2) (2026-12-10)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.5.1](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.5.0...%40biorate%2Fopentelemetry%402.5.1) (2026-11-15)

**Note:** Version bump only for package @biorate/opentelemetry

# [2.5.0](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.4.3...%40biorate%2Fopentelemetry%402.5.0) (2026-11-10)

### Features

- vulnerabilities fix ([5575f2e](https://github.com/biorate/core/commit/5575f2eb7329e574e7ace4e983f8992602cf216d))

## [2.4.3](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.4.2...%40biorate%2Fopentelemetry%402.4.3) (2026-10-15)

### Bug Fixes

- doc ([16f2ede](https://github.com/biorate/core/commit/16f2ede9347ab84689a72f4cc6fdb38687142c25))

## [2.4.2](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.4.1...%40biorate%2Fopentelemetry%402.4.2) (2026-10-12)

### Bug Fixes

- **opentelemetry:** build types ([697f279](https://github.com/biorate/core/commit/697f2797fc6859d87afe50bb5a937677fa1833c5))

## [2.4.1](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.4.0...%40biorate%2Fopentelemetry%402.4.1) (2026-10-09)

### Bug Fixes

- **opentelemetry:** metricReaders -> metricReader ([26999b9](https://github.com/biorate/core/commit/26999b9b9758978d7a43d3ea50f26f36f5fef26c))

# [2.4.0](https://github.com/biorate/core/compare/%40biorate%2Fopentelemetry%402.2.4...%40biorate%2Fopentelemetry%402.4.0) (2026-10-09)

### Bug Fixes

- **opentelemetry:** metricReader -> metricReader ([9fbed39](https://github.com/biorate/core/commit/9fbed3958fba12b8b215b2c29bab0f01b843e3b1))

### Features

- **opentelemetry:** span processor optimisation ([e7947c1](https://github.com/biorate/core/commit/e7947c1d056bcabfb6916666a313bc4ab9147281))

# 2.3.0 (2026-10-09)

### Features

- **opentelemetry:** `OTEL_SPAN_PROCESSOR=batch|simple` (default `batch`) — batch export via BatchSpanProcessor with `OTEL_BSP_*` tuning
- **opentelemetry:** span attribute truncation via `OTEL_SPAN_ATTR_MAX_LENGTH` (default 2048), masking applied before truncation
- **opentelemetry:** `console` debug mode for `OTEL_SPAN_PROCESSOR` — prints spans to stdout via `ConsoleSpanExporter`, no OTLP collector needed
- **opentelemetry:** `OTEL_SPAN_PROCESSOR` is now case-insensitive and whitespace-trimmed, with fallback to `batch` on unknown/empty values (`resolveSpanProcessorMode`)

### Removed

- dead `traceExporter` option passed to NodeSDK (ignored when spanProcessors set)

### BREAKING CHANGES

- **opentelemetry:** `DataMaskingProcessor` constructor now takes a `SpanProcessor` (delegate) instead of a trace exporter.

## [2.2.4](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.2.3...@biorate/opentelemetry@2.2.4) (2026-07-06)

### Bug Fixes

- **opentelemetry:** micromatch import ([356d7ab](https://github.com/biorate/core/commit/356d7ab60389babde4f828940c222e70a42c9cce))

## [2.2.3](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.2.2...@biorate/opentelemetry@2.2.3) (2026-06-26)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.2.2](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.2.1...@biorate/opentelemetry@2.2.2) (2026-06-26)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.2.1](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.2.0...@biorate/opentelemetry@2.2.1) (2026-06-26)

**Note:** Version bump only for package @biorate/opentelemetry

# [2.2.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.1.0...@biorate/opentelemetry@2.2.0) (2026-06-26)

### Bug Fixes

- **opentelemetry:** docs ([44f4ff2](https://github.com/biorate/core/commit/44f4ff26aaac2dd158fcf2370f7a2a2237f5ca84))
- **opentelemetry:** docs ([f2ab68e](https://github.com/biorate/core/commit/f2ab68eb7042f0e04a273cd0fd37da0564bfab30))

### Features

- **opentelemetry:** exclude option added ([432048d](https://github.com/biorate/core/commit/432048d7fea17656e74bd85c6b518947c1d061eb))

# [2.1.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.0.4...@biorate/opentelemetry@2.1.0) (2026-06-17)

### Features

- **unimock:** redesign, stability reached, docs update, minor fixes in monoreposytory deps, lodash-es moved into peerDependencies ([558a27e](https://github.com/biorate/core/commit/558a27e2c36e93522340a8bf61ba00bccc4df589))

## [2.0.4](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.0.3...@biorate/opentelemetry@2.0.4) (2026-05-20)

### Bug Fixes

- **masquarade:** interfaces ([a6ec537](https://github.com/biorate/core/commit/a6ec5375fb088139f7403b5c625b335c1f634d4e))

## [2.0.3](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.0.2...@biorate/opentelemetry@2.0.3) (2026-05-20)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.0.2](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.0.1...@biorate/opentelemetry@2.0.2) (2026-05-18)

**Note:** Version bump only for package @biorate/opentelemetry

## [2.0.1](https://github.com/biorate/core/compare/@biorate/opentelemetry@2.0.0...@biorate/opentelemetry@2.0.1) (2026-05-16)

**Note:** Version bump only for package @biorate/opentelemetry

# [2.0.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.169.2...@biorate/opentelemetry@2.0.0) (2026-05-14)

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

## [1.169.2](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.169.1...@biorate/opentelemetry@1.169.2) (2026-05-04)

**Note:** Version bump only for package @biorate/opentelemetry

## [1.169.1](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.169.0...@biorate/opentelemetry@1.169.1) (2026-05-04)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.169.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.168.0...@biorate/opentelemetry@1.169.0) (2026-04-20)

### Features

- **vitest:** release ([81f70e9](https://github.com/biorate/core/commit/81f70e90db450e3a22fc38fb885081e14e10f2c2))

# [1.168.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.167.0...@biorate/opentelemetry@1.168.0) (2026-03-30)

### Features

- **opentelemetry:** deepJsonParse ([fa59bd9](https://github.com/biorate/core/commit/fa59bd973bf85082d2ccf5d9e8b1ad0533c7b811))

# [1.167.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.166.0...@biorate/opentelemetry@1.167.0) (2026-03-30)

### Features

- **opentelemetry:** JSON.parse empty data fix ([a150b20](https://github.com/biorate/core/commit/a150b2032c0c55e4c533ad6ffc8f3e5829308812))

# [1.166.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.165.0...@biorate/opentelemetry@1.166.0) (2026-03-23)

### Bug Fixes

- typescript vitest priority ([7f836ab](https://github.com/biorate/core/commit/7f836ab067a066d4e7e53b64f9382544987fb1e1))

### Features

- **opentelemetry:** deps ([01fe5c2](https://github.com/biorate/core/commit/01fe5c2e94e8d3baf9e29a58758ae9a192f0cdaf))

# [1.165.0](https://github.com/biorate/core/compare/@biorate/opentelemetry@1.164.0...@biorate/opentelemetry@1.165.0) (2026-02-13)

### Features

- vitest-intergation ([78368a5](https://github.com/biorate/core/commit/78368a534c0f55685d9b91b046100c98316f30c9))

# 1.164.0 (2026-02-10)

### Bug Fixes

- .npmrc ([51785c1](https://github.com/biorate/core/commit/51785c175101225ae3cef838967b401417e68126))
- root .mocharc .nycrc.json ([236c00d](https://github.com/biorate/core/commit/236c00d3b1db3c4417ab3c07206b812cbcb10000))
- root .mocharc .nycrc.json ([6e906e9](https://github.com/biorate/core/commit/6e906e962d10360051c97a11df8516784895c3d8))

### Features

- **config:** @{} = ${} template added ([744286f](https://github.com/biorate/core/commit/744286f5728828eb4b230d07c7c9872f442da6be))
- **config:** @{} = ${} template added ([904fe69](https://github.com/biorate/core/commit/904fe698a4e605e9bf381abcbbab5e4d189c5c8b))
- **opensearch:** types fix ([ff5b43a](https://github.com/biorate/core/commit/ff5b43acabf8b86186cc4d3fe4beb59378ac27e1))
- **opentelemetry:** mask fix ([a33fd2f](https://github.com/biorate/core/commit/a33fd2fe2bc1af359f4f5eb64ba57554a9de4ab9))
- update "main" value in package.json ([89de1e3](https://github.com/biorate/core/commit/89de1e3203bcd5123587d046c9277a304bbe4008))

# 1.163.0 (2025-10-27)

### Features

- SpanKind added into axios-prometheus and opentelemetry ([98670d7](https://github.com/biorate/core/commit/98670d70d80e982df4e61421d2cfeb23af80f618))

## 1.156.2 (2025-09-18)

## 1.156.1 (2025-09-18)

# 1.156.0 (2025-09-18)

# 1.155.0 (2025-09-09)

### Features

- **opentelemetry:** nestjs fix ([81059bb](https://github.com/biorate/core/commit/81059bb265d0e712fa598f1721cf13fdab056e3e))

# 1.152.0 (2025-09-01)

### Features

- **opentelemetry:** JSON.stringify to json-stringify-safe ([7a7254c](https://github.com/biorate/core/commit/7a7254cf30093d94505ecc389b91cd1154e17068))

# 1.151.0 (2025-08-08)

### Features

- **opentelemetry:** async method response fix ([4938c2c](https://github.com/biorate/core/commit/4938c2cc5420077a8e3d34c8110927af5a78c845))

# 1.150.0 (2025-08-08)

### Features

- **opentelemetry:** metadata copy ([4754a8c](https://github.com/biorate/core/commit/4754a8ca80424aa4e793463529025c509c5abc09))

## 1.148.2 (2025-08-08)

## 1.148.1 (2025-08-08)

# 1.148.0 (2025-08-05)

# 1.147.0 (2025-08-05)

# 1.146.0 (2025-08-05)

# 1.145.0 (2025-08-05)

# 1.144.0 (2025-08-05)

### Features

- **masquerade:** processString method added ([d12e5ce](https://github.com/biorate/core/commit/d12e5ce95b075b39816e3c96f84b67062ce8f6fc))

# 1.143.0 (2025-08-05)

### Features

- masquerade ([375d40a](https://github.com/biorate/core/commit/375d40a60f3f364f469f9fd07e39cde72255505d))
- masquerade ([1f161e5](https://github.com/biorate/core/commit/1f161e5ed339c45d86f68a496a81e4c9390be453))

# 1.140.0 (2025-07-17)

### Bug Fixes

- **opentelemetry:** docker-compose - jaeger + otel-collector local integration ([f3bee4e](https://github.com/biorate/core/commit/f3bee4e6489bfbd098224ce69f5a922005df456f))

# 1.120.0 (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## 1.119.2 (2025-04-24)

### Bug Fixes

- **opentelemetry:** span decorator copy metadata ([027dc43](https://github.com/biorate/core/commit/027dc43e44001e590f592445469aab0c55b32391))

## 1.119.1 (2025-04-24)

### Bug Fixes

- **opentelemetry:** span decorator return descriptor ([017005a](https://github.com/biorate/core/commit/017005a685d2c0573710b64e8fea58e738266697))

# 1.119.0 (2025-04-22)

### Features

- **opentelemetry:** deps version up ([a7283f2](https://github.com/biorate/core/commit/a7283f2e0b6dba9a351be91e5d57f7a08f0fe813))
- **opentelemetry:** deps version up ([485445e](https://github.com/biorate/core/commit/485445eef0eba3ce823aa27fe9f5f80263f7ef08))

# 1.118.0 (2025-04-22)

### Features

- **opentelemetry:** deps version down ([e55e9fb](https://github.com/biorate/core/commit/e55e9fbc5beef0125e6f3726e282a4088641e00c))

## 1.117.2 (2025-04-21)

### Bug Fixes

- **opentelemetry:** index.d.ts ([dc27bf5](https://github.com/biorate/core/commit/dc27bf5c9e007eff1b830b2d190a70246a7ae83b))

## 1.117.1 (2025-04-21)

### Bug Fixes

- **opentelemetry:** OTEL_EXCLUDED_DETECTORS env added ([d6d0d00](https://github.com/biorate/core/commit/d6d0d008265f426521acce15fd65de76aeabab82))

# 1.117.0 (2025-04-21)

### Features

- **opentelemetry:** release ([56e8d97](https://github.com/biorate/core/commit/56e8d97ece2dcf7aecbf61246954af11ca709f7c))

# [1.163.0](https://github.com/biorate/core/compare/v1.162.0...v1.163.0) (2025-10-27)

### Features

- SpanKind added into axios-prometheus and opentelemetry ([98670d7](https://github.com/biorate/core/commit/98670d70d80e982df4e61421d2cfeb23af80f618))

## [1.156.2](https://github.com/biorate/core/compare/v1.156.1...v1.156.2) (2025-09-18)

**Note:** Version bump only for package @biorate/opentelemetry

## [1.156.1](https://github.com/biorate/core/compare/v1.156.0...v1.156.1) (2025-09-18)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.156.0](https://github.com/biorate/core/compare/v1.155.0...v1.156.0) (2025-09-18)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.155.0](https://github.com/biorate/core/compare/v1.154.0...v1.155.0) (2025-09-09)

### Features

- **opentelemetry:** nestjs fix ([81059bb](https://github.com/biorate/core/commit/81059bb265d0e712fa598f1721cf13fdab056e3e))

# [1.152.0](https://github.com/biorate/core/compare/v1.151.1...v1.152.0) (2025-09-01)

### Features

- **opentelemetry:** JSON.stringify to json-stringify-safe ([7a7254c](https://github.com/biorate/core/commit/7a7254cf30093d94505ecc389b91cd1154e17068))

# [1.151.0](https://github.com/biorate/core/compare/v1.150.0...v1.151.0) (2025-08-08)

### Features

- **opentelemetry:** async method response fix ([4938c2c](https://github.com/biorate/core/commit/4938c2cc5420077a8e3d34c8110927af5a78c845))

# [1.150.0](https://github.com/biorate/core/compare/v1.149.0...v1.150.0) (2025-08-08)

### Features

- **opentelemetry:** metadata copy ([4754a8c](https://github.com/biorate/core/commit/4754a8ca80424aa4e793463529025c509c5abc09))

## [1.148.2](https://github.com/biorate/core/compare/v1.148.1...v1.148.2) (2025-08-08)

**Note:** Version bump only for package @biorate/opentelemetry

## [1.148.1](https://github.com/biorate/core/compare/v1.148.0...v1.148.1) (2025-08-08)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.148.0](https://github.com/biorate/core/compare/v1.147.0...v1.148.0) (2025-08-05)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.147.0](https://github.com/biorate/core/compare/v1.146.0...v1.147.0) (2025-08-05)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.146.0](https://github.com/biorate/core/compare/v1.145.0...v1.146.0) (2025-08-05)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.145.0](https://github.com/biorate/core/compare/v1.144.0...v1.145.0) (2025-08-05)

**Note:** Version bump only for package @biorate/opentelemetry

# [1.144.0](https://github.com/biorate/core/compare/v1.143.0...v1.144.0) (2025-08-05)

### Features

- **masquerade:** processString method added ([d12e5ce](https://github.com/biorate/core/commit/d12e5ce95b075b39816e3c96f84b67062ce8f6fc))

# [1.143.0](https://github.com/biorate/core/compare/v1.142.0...v1.143.0) (2025-08-05)

### Features

- masquerade ([375d40a](https://github.com/biorate/core/commit/375d40a60f3f364f469f9fd07e39cde72255505d))
- masquerade ([1f161e5](https://github.com/biorate/core/commit/1f161e5ed339c45d86f68a496a81e4c9390be453))

# [1.140.0](https://github.com/biorate/core/compare/v1.139.0...v1.140.0) (2025-07-17)

### Bug Fixes

- **opentelemetry:** docker-compose - jaeger + otel-collector local integration ([f3bee4e](https://github.com/biorate/core/commit/f3bee4e6489bfbd098224ce69f5a922005df456f))

# [1.120.0](https://github.com/biorate/core/compare/v1.119.2...v1.120.0) (2025-04-29)

### Bug Fixes

- reflect-metadata indo peerDependencies ([f18682d](https://github.com/biorate/core/commit/f18682dfa53baa3efcb1a33cffa3695d06a7b24e))

## [1.119.2](https://github.com/biorate/core/compare/v1.119.1...v1.119.2) (2025-04-24)

### Bug Fixes

- **opentelemetry:** span decorator copy metadata ([027dc43](https://github.com/biorate/core/commit/027dc43e44001e590f592445469aab0c55b32391))

## [1.119.1](https://github.com/biorate/core/compare/v1.119.0...v1.119.1) (2025-04-24)

### Bug Fixes

- **opentelemetry:** span decorator return descriptor ([017005a](https://github.com/biorate/core/commit/017005a685d2c0573710b64e8fea58e738266697))

# [1.119.0](https://github.com/biorate/core/compare/v1.118.0...v1.119.0) (2025-04-22)

### Features

- **opentelemetry:** deps version up ([a7283f2](https://github.com/biorate/core/commit/a7283f2e0b6dba9a351be91e5d57f7a08f0fe813))
- **opentelemetry:** deps version up ([485445e](https://github.com/biorate/core/commit/485445eef0eba3ce823aa27fe9f5f80263f7ef08))

# [1.118.0](https://github.com/biorate/core/compare/v1.117.2...v1.118.0) (2025-04-22)

### Features

- **opentelemetry:** deps version down ([e55e9fb](https://github.com/biorate/core/commit/e55e9fbc5beef0125e6f3726e282a4088641e00c))

## [1.117.2](https://github.com/biorate/core/compare/v1.117.1...v1.117.2) (2025-04-21)

### Bug Fixes

- **opentelemetry:** index.d.ts ([dc27bf5](https://github.com/biorate/core/commit/dc27bf5c9e007eff1b830b2d190a70246a7ae83b))

## [1.117.1](https://github.com/biorate/core/compare/v1.117.0...v1.117.1) (2025-04-21)

### Bug Fixes

- **opentelemetry:** OTEL_EXCLUDED_DETECTORS env added ([d6d0d00](https://github.com/biorate/core/commit/d6d0d008265f426521acce15fd65de76aeabab82))

# [1.117.0](https://github.com/biorate/core/compare/v1.116.0...v1.117.0) (2025-04-21)

### Features

- **opentelemetry:** release ([56e8d97](https://github.com/biorate/core/commit/56e8d97ece2dcf7aecbf61246954af11ca709f7c))
