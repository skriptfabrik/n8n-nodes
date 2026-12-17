# Changelog

## [moco-0.8.2](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.8.1...moco-0.8.2) (2026-12-17)

### 🐛 Bug Fixes

- correct node attribute in codex files ([#1451](https://github.com/skriptfabrik/n8n-nodes/issues/1451)) ([a030894](https://github.com/skriptfabrik/n8n-nodes/commit/a0308949d6763e10c5a58bb87425fac5c1ee19a8))

## [moco-0.8.1](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.8.0...moco-0.8.1) (2026-12-02)

### 🐛 Bug Fixes

- add repository directory to all package manifests ([#1381](https://github.com/skriptfabrik/n8n-nodes/issues/1381)) ([da1d97b](https://github.com/skriptfabrik/n8n-nodes/commit/da1d97b2950ea66155ee2a898dc748beda4bf4fd))

## [moco-0.8.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.7.2...moco-0.8.0) (2026-12-01)

### ✨ New Features

- enhance multipart form handling for Readable streams and add tests [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([4deb766](https://github.com/skriptfabrik/n8n-nodes/commit/4deb766de1a5fc283d6b8efb6f790a0bdb0d0d4e))
- fail fast when dependencies are not up to date [#1](https://github.com/skriptfabrik/n8n-nodes/issues/1) ([baf5cb2](https://github.com/skriptfabrik/n8n-nodes/commit/baf5cb29d2b37fa3a7abfca471f3b8a33a675992))
- prepare n8n nodes for cloud readiness by inlining runtime dependencies [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([a08f0d8](https://github.com/skriptfabrik/n8n-nodes/commit/a08f0d80572acfbc41029d3e8cfc2b4f7d7c787e))

### 🐛 Bug Fixes

- add missing comma [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([9b06a09](https://github.com/skriptfabrik/n8n-nodes/commit/9b06a09988066e3248a4e88a8733e92050191f08))
- disable blockExoticSubdeps for xlsx package [#1](https://github.com/skriptfabrik/n8n-nodes/issues/1) ([b24d081](https://github.com/skriptfabrik/n8n-nodes/commit/b24d081e2c0c15efa3e5f1381e5de28d78b4c6ae))
- exit with error code [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([7e16620](https://github.com/skriptfabrik/n8n-nodes/commit/7e166200cbde457d4969a4644b90f3e7753199d9))
- frozen pnpm lockfile ([#1207](https://github.com/skriptfabrik/n8n-nodes/issues/1207)) ([2b67520](https://github.com/skriptfabrik/n8n-nodes/commit/2b675204948c6e07a05b9816e550a8369d9bd1da))
- lint failure due to missing itemIndex in NodeApiError [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([6a6607f](https://github.com/skriptfabrik/n8n-nodes/commit/6a6607f78741a3e1dfcaabdb600aad8794d21f5a))
- linter issues ([N8N-36](https://skriptfabrik.atlassian.net/browse/N8N-36)) ([6478ea3](https://github.com/skriptfabrik/n8n-nodes/commit/6478ea3ca42c962c2e98ee745e77c7713babb0c4))
- prevent regression and enhance buildRenderOptions to support additional options [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([8454d86](https://github.com/skriptfabrik/n8n-nodes/commit/8454d86d231a936c4b4fcd79c41b06d6bcbbef61))
- project update operation without currency field [#1136](https://github.com/skriptfabrik/n8n-nodes/issues/1136) ([aca0ec8](https://github.com/skriptfabrik/n8n-nodes/commit/aca0ec87642cd5b190db2e0714640c99403c7526))
- remove string equivalence check for assessment [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([1f08033](https://github.com/skriptfabrik/n8n-nodes/commit/1f0803381cb07f0271df93d78b65428ff79559db))
- remove unnecessary config from pnpm-workspace [#1](https://github.com/skriptfabrik/n8n-nodes/issues/1) ([0404264](https://github.com/skriptfabrik/n8n-nodes/commit/04042648b7e4e560461743b86d43cc99a09c373a))
- update pnpm lock and fix n8n-core patch file [#1](https://github.com/skriptfabrik/n8n-nodes/issues/1) ([424b566](https://github.com/skriptfabrik/n8n-nodes/commit/424b5661428ebe45fb2d8d5b6fb68e97f8fc0b81))
- use available buffer instead of creating a new one [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([ff917b2](https://github.com/skriptfabrik/n8n-nodes/commit/ff917b2082ccaa2a93e863445099a044e285c574))
- use private key id in jwt header [#1201](https://github.com/skriptfabrik/n8n-nodes/issues/1201) ([2f2e542](https://github.com/skriptfabrik/n8n-nodes/commit/2f2e54229d66bec11805c245faa68a1be0a707f1))
- use themed icon form ([#1363](https://github.com/skriptfabrik/n8n-nodes/issues/1363)) ([026c3e3](https://github.com/skriptfabrik/n8n-nodes/commit/026c3e32db37cac78d944c8acbb198d17030e522))

## [moco-0.7.2](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.7.1...moco-0.7.2) (2026-02-16)

### 🐛 Bug Fixes

- fix update deal operation (DWBN-2) ([707c831](https://github.com/skriptfabrik/n8n-nodes/commit/707c831964c50d9c2a17940cfbef6393efa05ceb))

## [moco-0.7.1](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.7.0...moco-0.7.1) (2026-01-20)

### 🐛 Bug Fixes

- hide deals fields if not needed (#1079) ([97f7629](https://github.com/skriptfabrik/n8n-nodes/commit/97f7629991c8250847116b0224a0ee1bf8bc6125))
- singularize MOCO resource identifiers (DWBN-2) ([24900e6](https://github.com/skriptfabrik/n8n-nodes/commit/24900e6b289aa266ea1b38e870c240f6906aa1ef))

## [moco-0.7.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.6.0...moco-0.7.0) (2026-01-19)

### ✨ New Features

- add "Deals" resource with operations to Moco node (DWBN-2) ([290d7fb](https://github.com/skriptfabrik/n8n-nodes/commit/290d7fb7460f661d3dceb5829326e117276e5bbf))

## [moco-0.6.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.5.1...moco-0.6.0) (2026-01-15)

### ✨ New Features

- use semantic release instead of release it ([N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35)) ([f7d18bd](https://github.com/skriptfabrik/n8n-nodes/commit/f7d18bde60af30895a9f0858043a041f4b83ab43))

### 🐛 Bug Fixes

- resolve luxon dependency ([N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35)) ([7a95b7b](https://github.com/skriptfabrik/n8n-nodes/commit/7a95b7b75a7de8595cec853da284d540e517f2b0))

## [moco-0.5.1](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.5.0...0.5.1)

### 👷 Continuous Integration

- use app token in publish workflow [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`be1ef15`](https://github.com/skriptfabrik/n8n-nodes/commit/be1ef15311dc90bd4a45952ea0030be617174b0a)

### 🔧 Maintenance And Housekeeping

- configure GitHub release name [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`7c1f474`](https://github.com/skriptfabrik/n8n-nodes/commit/7c1f474257075ff2725dfa3b1652df2a5360ecaf)
- remove .npmignore files [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`e3af091`](https://github.com/skriptfabrik/n8n-nodes/commit/e3af091fcca4cb5cb2b28cd39f5026f6605adf3f)

## [moco-0.5.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.4.0...moco-0.5.0)

### 👷 Continuous Integration

- add node package to release job name [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`74285d5`](https://github.com/skriptfabrik/n8n-nodes/commit/74285d56bf1ab15971aef705ce8cf2670223b209)
- add RELEASE_MODE env to release job [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`18e419f`](https://github.com/skriptfabrik/n8n-nodes/commit/18e419f97a378a23f0c9e069de49a4313cf1e1ea)

### ✨ New Features

- migrate from Nx to Turbo [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`b0e1cd1`](https://github.com/skriptfabrik/n8n-nodes/commit/b0e1cd108f0d75e82bba70a828dc0947e2bb07d3)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.119.1 @dependabot[bot] [`259c6cc`](https://github.com/skriptfabrik/n8n-nodes/commit/259c6ccbbea2e806cb2d0dd64ee25596297803f9)
- **moco:** bump n8n-workflow version to 1.117.1 @dependabot[bot] [`93ebc7b`](https://github.com/skriptfabrik/n8n-nodes/commit/93ebc7bca90c6a41178bbaa5e4fd1b0cfc037dd0)
- **moco:** bump n8n-nodes-base version to 1.120.1 @dependabot[bot] [`9f11d35`](https://github.com/skriptfabrik/n8n-nodes/commit/9f11d355a3ed485d1dd7867944af572a85a69462)
- **moco:** bump n8n-nodes-base version to 1.118.2 @dependabot[bot] [`28b7efc`](https://github.com/skriptfabrik/n8n-nodes/commit/28b7efc6c2f427d379ab9aa1510fa41167ec058c)
- add missing load options in moco activity:list description [N8N-34](https://skriptfabrik.atlassian.net/browse/N8N-34) @MaSpeng [`ec99eb9`](https://github.com/skriptfabrik/n8n-nodes/commit/ec99eb9d204bf0d415f805e4e0bcda212557a5ca)
- drop duplicate sort by option in moco activity:list description [N8N-34](https://skriptfabrik.atlassian.net/browse/N8N-34) @MaSpeng [`8cdcb3c`](https://github.com/skriptfabrik/n8n-nodes/commit/8cdcb3c5265521274b178168894d2e895e4c10b7)

### 🔧 Maintenance And Housekeeping

- bump n8n from 2.0.2 to 2.0.3 @dependabot[bot] [`786d571`](https://github.com/skriptfabrik/n8n-nodes/commit/786d57118d9c6484a14e20807888a152cd3df18e)
- bump nx from 22.1.1 to 22.1.3 @dependabot[bot] [`1a46fd3`](https://github.com/skriptfabrik/n8n-nodes/commit/1a46fd3e93bb2c979256d6bf1546bc894792ec0f)
- bump n8n from 1.120.4 to 1.122.5 @dependabot[bot] [`fa19740`](https://github.com/skriptfabrik/n8n-nodes/commit/fa1974012c7d4b684def035752818dc87075ab0f)
- bump n8n from 1.120.3 to 1.120.4 @dependabot[bot] [`14fe183`](https://github.com/skriptfabrik/n8n-nodes/commit/14fe183cb3e61a354ae4ac4cbfd15382f03a52d5)
- bump n8n-nodes-base version to 1.120.1 @dependabot[bot] [`263ab7c`](https://github.com/skriptfabrik/n8n-nodes/commit/263ab7c3ca3aee9b54da48647d39909230913098)
- bump n8n-nodes-base version to 1.118.2 @dependabot[bot] [`523d71f`](https://github.com/skriptfabrik/n8n-nodes/commit/523d71f523b0358be847e50314d3947949b4c0b1)
- bump nx dependencies to 22.1.1 @dependabot[bot] [`22fc14e`](https://github.com/skriptfabrik/n8n-nodes/commit/22fc14e7e4f47082879e482ef064ac0bdb9a2545)
- bump verdaccio from 6.2.1 to 6.2.2 @dependabot[bot] [`1ca3a34`](https://github.com/skriptfabrik/n8n-nodes/commit/1ca3a346cb162dec0f20d1ec703f238d3e23755e)
- bump nx dependencies to 22.1.3 @dependabot[bot] [`11918e6`](https://github.com/skriptfabrik/n8n-nodes/commit/11918e6b6a25f013f76eb91fc7a8dcfa5ff31374)
- bump @swc/core from 1.15.2 to 1.15.3 @dependabot[bot] [`3fceef0`](https://github.com/skriptfabrik/n8n-nodes/commit/3fceef025c96b5802569b735be827aac256eb5e3)
- bump verdaccio from 6.2.2 to 6.2.4 @dependabot[bot] [`edf6b53`](https://github.com/skriptfabrik/n8n-nodes/commit/edf6b53e7284e70c31cb1b4d0b5348307b941da4)
- bump nx from 22.0.4 to 22.1.1 @dependabot[bot] [`7035974`](https://github.com/skriptfabrik/n8n-nodes/commit/703597428594ca86a01963cce74189e2f1de610c)
- bump @commitlint/config-conventional from 20.0.0 to 20.2.0 @dependabot[bot] [`161d338`](https://github.com/skriptfabrik/n8n-nodes/commit/161d338db42c04d1b7081f4b527ab7b6f90d6e7a)
- bump n8n-workflow version to 1.119.1 @dependabot[bot] [`b5fff45`](https://github.com/skriptfabrik/n8n-nodes/commit/b5fff45547d19883f5c1d240ac42759c7b213384)
- bump @types/node version to 22.19.1 @dependabot[bot] [`230d56e`](https://github.com/skriptfabrik/n8n-nodes/commit/230d56e9b98408a5c7e3dcf3a13163ab266824c4)
- bump @types/node version to 22.19.1 @dependabot[bot] [`a2177f0`](https://github.com/skriptfabrik/n8n-nodes/commit/a2177f08ce3dad01b1aae1ef44295047cfbae080)
- configure release-it to skip npm checks [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`99e7e31`](https://github.com/skriptfabrik/n8n-nodes/commit/99e7e315be0233deefe95a62158dac515d26c8aa)
- bump actions/checkout from 5 to 6 @dependabot[bot] [`6acc72a`](https://github.com/skriptfabrik/n8n-nodes/commit/6acc72a0903bb091fcc3fd6118c5cc824a486106)
- bump ts-jest from 29.4.5 to 29.4.6 @dependabot[bot] [`a41296d`](https://github.com/skriptfabrik/n8n-nodes/commit/a41296daf0e43262cab5a6c6e870b779311544ef)
- bump pnpm from 10.20.0 to 10.23.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`a12a6fa`](https://github.com/skriptfabrik/n8n-nodes/commit/a12a6fa1b0254f6234c212a7714cf9f39dc3c83d)
- bump actions/setup-node from v4 to v6 [N8N-35](https://skriptfabrik.atlassian.net/browse/N8N-35) @schroedan [`24a43e3`](https://github.com/skriptfabrik/n8n-nodes/commit/24a43e355c356d94b5c02a70137643573f445ab0)
- bump n8n-workflow version to 1.117.1 @dependabot[bot] [`97e50aa`](https://github.com/skriptfabrik/n8n-nodes/commit/97e50aaa111a167edb6bf2fa4e234df9edcf067d)
- approve dependency builds [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`a7fffb3`](https://github.com/skriptfabrik/n8n-nodes/commit/a7fffb38e1591560fccfee80a7b8c040440c96ce)

## [moco-0.4.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.41...moco-0.4.0)

### 🔀 Merged Pull Requests

- **moco:** add comprehensive contact tests [`#1035`](https://github.com/skriptfabrik/n8n-nodes/pull/1035)
- **moco:** disable unsupported company filter for contacts list [`#1035`](https://github.com/skriptfabrik/n8n-nodes/pull/1035)
- **moco:** add complete contacts resource implementation [`#1035`](https://github.com/skriptfabrik/n8n-nodes/pull/1035)

### 👷 Continuous Integration

- update input GitHub workflow descriptions for manual invocation [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`7e23c85`](https://github.com/skriptfabrik/n8n-nodes/commit/7e23c850eda025a57f7dfbb115622a173bbf2d3a)
- update nx dependency update workflow [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`4bbefca`](https://github.com/skriptfabrik/n8n-nodes/commit/4bbefca199f002fc7b18c60f3ec43b02576dffea)
- update nx dependency update workflow [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`c7ab8f4`](https://github.com/skriptfabrik/n8n-nodes/commit/c7ab8f4cb681e7b3293d0629c204723b891c977b)
- update n8n dependency update workflow [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`25cef4b`](https://github.com/skriptfabrik/n8n-nodes/commit/25cef4bf8261f164d2e1c19bae5d126f9eae9c1a)
- update nx dependency update workflow [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`ea7e630`](https://github.com/skriptfabrik/n8n-nodes/commit/ea7e630ecba76b8db4e939a621f4130ac7d8ab55)
- update `devEngines` runtime version when updating `engine` version [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`56aa885`](https://github.com/skriptfabrik/n8n-nodes/commit/56aa88519ee13881d4cd56ad07712b5125425aae)
- revert - drop deprecated options from git-auto-commit-action [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`34a33e5`](https://github.com/skriptfabrik/n8n-nodes/commit/34a33e5978cbfa5e4429e3fb4fa05aadf5142c92)
- drop deprecated options from git-auto-commit-action [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`40552ac`](https://github.com/skriptfabrik/n8n-nodes/commit/40552ac6fb2bb1a9edb241437639ca40dcf49b89)
- update n8n dependency update workflow [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`02ac7ad`](https://github.com/skriptfabrik/n8n-nodes/commit/02ac7ad18605ede7148fcce3c877270bfb39682a)

### 🐛 Bug Fixes

- fix(kaufland-marketplace) test coverage [N8N-31](https://skriptfabrik.atlassian.net/browse/N8N-31) @xtrcode [`fb2c230`](https://github.com/skriptfabrik/n8n-nodes/commit/fb2c230d1c2c2c56da14aa41115ab1c98c78d3d9)
- **moco:** bump n8n-workflow version to 1.117.0 @dependabot[bot] [`43a2b54`](https://github.com/skriptfabrik/n8n-nodes/commit/43a2b549f699c7c4605a9387e64fdd2a810d2584)
- **moco:** bump n8n-workflow version to 1.116.0 @dependabot[bot] [`0595504`](https://github.com/skriptfabrik/n8n-nodes/commit/0595504a054bb720f18dbc5811eeb99d42507d4b)
- **moco:** bump n8n-workflow version to 1.115.0 @dependabot[bot] [`fe9e5e8`](https://github.com/skriptfabrik/n8n-nodes/commit/fe9e5e8a4c714d31e1851771322394bda267d291)
- **moco:** bump n8n-workflow version to 1.114.0 @dependabot[bot] [`b16c2fe`](https://github.com/skriptfabrik/n8n-nodes/commit/b16c2fec3dc4297bb31505bc01ef7d1e8a9993ac)
- **moco:** bump n8n-workflow version to 1.113.0 @dependabot[bot] [`bce6f57`](https://github.com/skriptfabrik/n8n-nodes/commit/bce6f5776f0325e3d4b5660f2c586e9dde56aeb9)
- **moco:** bump n8n-workflow version to 1.112.0 @dependabot[bot] [`0fd0336`](https://github.com/skriptfabrik/n8n-nodes/commit/0fd033624be422fa8f426d843065f792d3731989)
- **moco:** bump n8n-workflow version to 1.109.0 @dependabot[bot] [`956bb4b`](https://github.com/skriptfabrik/n8n-nodes/commit/956bb4b13ec0f319845f751408b8b75426102541)
- **moco:** bump n8n-nodes-base version to 1.118.1 @dependabot[bot] [`8acebeb`](https://github.com/skriptfabrik/n8n-nodes/commit/8acebebb4485511aa6f4130f2c91eb0fe121d1b2)
- **moco:** bump n8n-nodes-base version to 1.117.1 @dependabot[bot] [`b884faf`](https://github.com/skriptfabrik/n8n-nodes/commit/b884faf5a0cf3e0b230d3504db22ff6666395b91)
- **moco:** bump n8n-workflow version to 1.115.0 @dependabot[bot] [`46cc515`](https://github.com/skriptfabrik/n8n-nodes/commit/46cc51570a5932b38b8624a49ef4030ad1ee6a0e)
- **moco:** bump n8n-nodes-base version to 1.116.0 @dependabot[bot] [`8a1ab01`](https://github.com/skriptfabrik/n8n-nodes/commit/8a1ab01d92265fe0dfa058c04ee104b0445637b8)
- **moco:** bump n8n-nodes-base version to 1.116.0 @dependabot[bot] [`b2e2591`](https://github.com/skriptfabrik/n8n-nodes/commit/b2e25912e65bb4c90a0fac940cf0f9f910f9ecfa)
- **moco:** bump n8n-nodes-base version to 1.115.0 @dependabot[bot] [`48f32d0`](https://github.com/skriptfabrik/n8n-nodes/commit/48f32d098fa5ef132929f843e63d10259734241c)
- **moco:** bump n8n-nodes-base version to 1.114.1 @dependabot[bot] [`cf5240c`](https://github.com/skriptfabrik/n8n-nodes/commit/cf5240c88680e1b63c50220d36d0799a3df61d8b)
- **moco:** bump n8n-nodes-base version to 1.113.1 @dependabot[bot] [`521cd35`](https://github.com/skriptfabrik/n8n-nodes/commit/521cd357383f74b78976b834b4f98addc6b2351f)
- **moco:** bump n8n-nodes-base version to 1.110.2 @dependabot[bot] [`e7bb0d7`](https://github.com/skriptfabrik/n8n-nodes/commit/e7bb0d7f8ef5d2fa4de9b83e98e686e2ae04d0aa)
- **moco:** bump n8n-workflow version to 1.111.0 @dependabot[bot] [`5eb970f`](https://github.com/skriptfabrik/n8n-nodes/commit/5eb970f08573cb915229e45249eb9efbfa83c357)
- **moco:** bump n8n-workflow version to 1.110.0 @dependabot[bot] [`a0ec720`](https://github.com/skriptfabrik/n8n-nodes/commit/a0ec720df98f1e7971fd81d391e2d9cf922bcdb4)
- **moco:** bump n8n-workflow version to 1.109.0 @dependabot[bot] [`e24febe`](https://github.com/skriptfabrik/n8n-nodes/commit/e24febe80c20f251e0a8edc648b526ea7f57fd6d)
- **moco:** bump n8n-workflow version to 1.108.0 @dependabot[bot] [`deb401b`](https://github.com/skriptfabrik/n8n-nodes/commit/deb401b3a96cbe6f9d649e226fae1a3afa1b0bcc)
- **moco:** bump n8n-workflow version to 1.107.0 @dependabot[bot] [`716cf1a`](https://github.com/skriptfabrik/n8n-nodes/commit/716cf1a50ebf3887e67e9e81afc8b8c26b5510fb)
- **moco:** bump n8n-workflow version to 1.106.0 @dependabot[bot] [`545111c`](https://github.com/skriptfabrik/n8n-nodes/commit/545111c3a4f4ef07c9e8195a6cb155014237660b)
- **moco:** bump n8n-workflow version to 1.105.0 @dependabot[bot] [`501b24e`](https://github.com/skriptfabrik/n8n-nodes/commit/501b24e38f14f4ecf4f1907651074b92f24465b0)
- **moco:** bump n8n-workflow version to 1.103.3 @dependabot[bot] [`92622b8`](https://github.com/skriptfabrik/n8n-nodes/commit/92622b882e2aeb5fc216782f004d2b7b855cb2bc)
- **moco:** bump n8n-workflow version to 1.103.2 @dependabot[bot] [`fd1ef11`](https://github.com/skriptfabrik/n8n-nodes/commit/fd1ef116a3d99197d5b757142d9a819c9059dab7)
- **moco:** bump n8n-workflow version to 1.102.2 @MaSpeng [`736330a`](https://github.com/skriptfabrik/n8n-nodes/commit/736330a92a3c686923a819340f52e7c1fcc1fde6)
- **moco:** bump n8n-workflow version to 1.100.0 @dependabot[bot] [`6e0ea67`](https://github.com/skriptfabrik/n8n-nodes/commit/6e0ea673adf6fe788b8249c1823b9472cb9fcb2f)

### 🔧 Maintenance And Housekeeping

- bump nx from 22.0.1 to 22.0.2 @dependabot[bot] [`56e4c0c`](https://github.com/skriptfabrik/n8n-nodes/commit/56e4c0cd76b65f41bc80a432d167b0fd3a928383)
- bump nx from 21.5.2 to 21.5.3 @dependabot[bot] [`3ebbf50`](https://github.com/skriptfabrik/n8n-nodes/commit/3ebbf50e5e481960907c775def3a7306a41abef3)
- bump n8n from 1.103.1 to 1.105.4 @dependabot[bot] [`819e7ce`](https://github.com/skriptfabrik/n8n-nodes/commit/819e7ce99a4936802b64e77a293d098c3df5e989)
- bump @eslint/compat from 1.3.2 to 1.4.0 @dependabot[bot] [`582baa7`](https://github.com/skriptfabrik/n8n-nodes/commit/582baa7bd1014aa826c686f05dfbb0ffc258557b)
- bump n8n from 1.117.3 to 1.118.1 @dependabot[bot] [`1b37828`](https://github.com/skriptfabrik/n8n-nodes/commit/1b378285c05b2185d47f62357a7edbdc0b01aafe)
- bump n8n from 1.111.1 to 1.112.3 @dependabot[bot] [`330f3ae`](https://github.com/skriptfabrik/n8n-nodes/commit/330f3ae237c953540b6497d39583655a75c0f906)
- bump n8n from 1.112.3 to 1.112.6 @dependabot[bot] [`e3afece`](https://github.com/skriptfabrik/n8n-nodes/commit/e3afececee7b4b2d7383f645e34284815f97dd3e)
- bump n8n from 1.110.1 to 1.111.0 @dependabot[bot] [`0956c66`](https://github.com/skriptfabrik/n8n-nodes/commit/0956c66913e8f11c527db905e2761dfc19a59397)
- bump n8n from 1.118.2 to 1.119.2 @dependabot[bot] [`64dbdab`](https://github.com/skriptfabrik/n8n-nodes/commit/64dbdabb03aa73da30892e43dbbc7e21bc6ec3bc)
- bump n8n from 1.112.6 to 1.113.3 @dependabot[bot] [`ef491e8`](https://github.com/skriptfabrik/n8n-nodes/commit/ef491e8915a2dd69794b286dfd1f3d8cb0939701)
- bump n8n from 1.109.1 to 1.110.1 @dependabot[bot] [`fe962f0`](https://github.com/skriptfabrik/n8n-nodes/commit/fe962f082e9731d5892f4a8536e4cf3968990ab8)
- bump n8n from 1.115.2 to 1.115.3 @dependabot[bot] [`25253dc`](https://github.com/skriptfabrik/n8n-nodes/commit/25253dcd6a833511d01f3a43db177c740de1e4d7)
- Revert "bump n8n from 1.109.1 to 1.109.2" [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`71576e0`](https://github.com/skriptfabrik/n8n-nodes/commit/71576e051f544c518ec7df18c9f2060e10ad6f6e)
- bump n8n from 1.109.1 to 1.109.2 @dependabot[bot] [`7e0b05b`](https://github.com/skriptfabrik/n8n-nodes/commit/7e0b05b04cccccc5566fc659bb3ac77b9cec32d5)
- bump nx dependencies to 21.6.3 @dependabot[bot] [`573a2da`](https://github.com/skriptfabrik/n8n-nodes/commit/573a2dada0fc58b7f99ec87628b8b4fa8a7617e4)
- bump nx dependencies to 21.5.1 @dependabot[bot] [`2e83b11`](https://github.com/skriptfabrik/n8n-nodes/commit/2e83b11cf0cd2ab69149a91cd1856667260d6fff)
- bump n8n-nodes-base version to 1.116.0 @dependabot[bot] [`95c40f1`](https://github.com/skriptfabrik/n8n-nodes/commit/95c40f1552619481f7c405e71bb8cba8d85c1711)
- bump n8n-nodes-base version to 1.110.2 @dependabot[bot] [`87905e6`](https://github.com/skriptfabrik/n8n-nodes/commit/87905e64e0405dca052ac0f9611f0bcfbf970d34)
- bump n8n-nodes-base version to 1.110.1 @dependabot[bot] [`20e44d8`](https://github.com/skriptfabrik/n8n-nodes/commit/20e44d8a96ad462037ea2bb098f2fa1be9d69cc4)
- bump n8n from 1.115.3 to 1.116.2 @dependabot[bot] [`4f6e8e2`](https://github.com/skriptfabrik/n8n-nodes/commit/4f6e8e28f7d66f03078707d47721413fc430b75b)
- bump n8n from 1.113.3 to 1.114.4 @dependabot[bot] [`6fa8d9d`](https://github.com/skriptfabrik/n8n-nodes/commit/6fa8d9d36b90cf7b5ac9b7271d814e2b7a1dd9b1)
- bump n8n-nodes-base version to 1.109.0 @dependabot[bot] [`dc4c45a`](https://github.com/skriptfabrik/n8n-nodes/commit/dc4c45a2da2ddf7dbb509079d1fddcd0b6d6347d)
- bump n8n-nodes-base version to 1.103.3 @MaSpeng [`04b64af`](https://github.com/skriptfabrik/n8n-nodes/commit/04b64af79886dd3b0123579924a76ba7e8164f64)
- Revert "bump n8n-nodes-base version to 1.107.0" [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`77d50e6`](https://github.com/skriptfabrik/n8n-nodes/commit/77d50e6a26765efbfb458215c28db6f83169cc21)
- bump n8n-nodes-base version to 1.107.0 @dependabot[bot] [`95ab078`](https://github.com/skriptfabrik/n8n-nodes/commit/95ab078ac4bf18d57c8c9eae2a05ee634775611d)
- bump n8n-nodes-base version to 1.117.1 @dependabot[bot] [`bc70ed3`](https://github.com/skriptfabrik/n8n-nodes/commit/bc70ed3cf6a0245ea01e0457d6810733c3a1ef58)
- bump n8n-nodes-base version to 1.108.0 @dependabot[bot] [`733a995`](https://github.com/skriptfabrik/n8n-nodes/commit/733a995bd32e76c643b01b4e3880d6a11a5bb982)
- bump n8n from 1.106.3 to 1.108.1 @dependabot[bot] [`957248b`](https://github.com/skriptfabrik/n8n-nodes/commit/957248ba04d56114e0af7d22051c4a71f777fb3d)
- bump n8n from 1.111.0 to 1.111.1 @dependabot[bot] [`c4626aa`](https://github.com/skriptfabrik/n8n-nodes/commit/c4626aa28aab36cd3e4b3b04d9fd234a0b49bd81)
- bump n8n-nodes-base version to 1.111.2 @dependabot[bot] [`ac7c21c`](https://github.com/skriptfabrik/n8n-nodes/commit/ac7c21c948754d1563c7fec1ef9071d21d3c2dd8)
- bump n8n-nodes-base version to 1.113.2 @dependabot[bot] [`19419b7`](https://github.com/skriptfabrik/n8n-nodes/commit/19419b7f639db3ee7e4527753d2f74578123c471)
- bump n8n from 1.108.1 to 1.109.1 @dependabot[bot] [`5840593`](https://github.com/skriptfabrik/n8n-nodes/commit/5840593ff18bbb68c30aef077b1ca618ec0eab66)
- bump nx dependencies to 21.3.11 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`d1df965`](https://github.com/skriptfabrik/n8n-nodes/commit/d1df9653cc28338161acff3e23104f4d3bbf25d1)
- bump nx from 22.0.2 to 22.0.4 @dependabot[bot] [`c4ff815`](https://github.com/skriptfabrik/n8n-nodes/commit/c4ff815c6daae04aa1bc3fc955ca2afb7aa6bab3)
- bump n8n from 1.105.4 to 1.106.2 @dependabot[bot] [`d0188a4`](https://github.com/skriptfabrik/n8n-nodes/commit/d0188a462f7237d959771ba1b057cb4d6b9225a7)
- bump jest from 30.1.3 to 30.2.0 @dependabot[bot] [`ac63f85`](https://github.com/skriptfabrik/n8n-nodes/commit/ac63f8559f42fc6eb5f3b7b0a008bf3326dccf0d)
- bump nx and @nx/devkit @dependabot[bot] [`58aa87f`](https://github.com/skriptfabrik/n8n-nodes/commit/58aa87f736ea01030a1322c8e037d8bdb4f5ad07)
- bump jest from 30.0.4 to 30.0.5 @dependabot[bot] [`43e8028`](https://github.com/skriptfabrik/n8n-nodes/commit/43e80285ea1bcf6f43d2998940dff6541abd4cf6)
- bump n8n-nodes-base version to 1.114.1 @dependabot[bot] [`d3921aa`](https://github.com/skriptfabrik/n8n-nodes/commit/d3921aa8a2a59e53e0ff90fa6af99a287610022d)
- bump n8n from 1.116.2 to 1.117.3 @dependabot[bot] [`1b23950`](https://github.com/skriptfabrik/n8n-nodes/commit/1b2395050ebdf3c1d7ed5919293f76d1f2a27058)
- bump jest from 30.0.5 to 30.1.2 @dependabot[bot] [`03f0611`](https://github.com/skriptfabrik/n8n-nodes/commit/03f0611fbe8843318e9cb6df4ae275e39fc2bc4b)
- bump n8n from 1.118.1 to 1.118.2 @dependabot[bot] [`e112004`](https://github.com/skriptfabrik/n8n-nodes/commit/e112004e197f1f9e267abe4a2b2d845a0973f803)
- bump n8n from 1.119.2 to 1.120.3 @dependabot[bot] [`6d20293`](https://github.com/skriptfabrik/n8n-nodes/commit/6d202935ffb67d51249972554aeacfa769d2c30d)
- bump n8n-nodes-base version to 1.112.0 @dependabot[bot] [`ac67717`](https://github.com/skriptfabrik/n8n-nodes/commit/ac67717852bcf9d8e476a199cab1d7d612b9128a)
- bump n8n from 1.102.3 to 1.102.4 @dependabot[bot] [`4117352`](https://github.com/skriptfabrik/n8n-nodes/commit/411735280e1b0005ae798da028ec1536a2edeb71)
- bump n8n-nodes-base version to 1.109.0 @dependabot[bot] [`43ac75f`](https://github.com/skriptfabrik/n8n-nodes/commit/43ac75f801151442bb8a16ac6f6127b0c4e446f3)
- bump n8n-nodes-base version to 1.107.0 @dependabot[bot] [`bb19a70`](https://github.com/skriptfabrik/n8n-nodes/commit/bb19a706a1d8815c09f42b39d9bf7161ccdc9b60)
- bump n8n-nodes-base version to 1.106.0 @dependabot[bot] [`a525c95`](https://github.com/skriptfabrik/n8n-nodes/commit/a525c9529cd1ba8db246bd7c73327ccf6b155d42)
- bump n8n from 1.106.2 to 1.106.3 @dependabot[bot] [`b5138c0`](https://github.com/skriptfabrik/n8n-nodes/commit/b5138c08000367a8ed15197a5cd1b0029a730df7)
- bump verdaccio from 6.1.6 to 6.2.0 @dependabot[bot] [`7450c50`](https://github.com/skriptfabrik/n8n-nodes/commit/7450c509c771aac01e3732547e4a331c66253fde)
- bump jest from 30.1.2 to 30.1.3 @dependabot[bot] [`24094a6`](https://github.com/skriptfabrik/n8n-nodes/commit/24094a6797952b8e75ce9aea1f5606bdb44876fa)
- bump n8n-nodes-base version to 1.118.1 @dependabot[bot] [`e43304a`](https://github.com/skriptfabrik/n8n-nodes/commit/e43304aee35bf3202259907f818628b038c6a654)
- bump nx dependencies to 22.0.1 @dependabot[bot] [`c63df2d`](https://github.com/skriptfabrik/n8n-nodes/commit/c63df2de1d70c389582cbb873b290e17b229b141)
- bump n8n-nodes-base version to 1.116.0 @dependabot[bot] [`d03c860`](https://github.com/skriptfabrik/n8n-nodes/commit/d03c8608c8d89aeb58fab5caef87c2dacedf522f)
- bump nx dependencies to 21.6.4 @dependabot[bot] [`458bf44`](https://github.com/skriptfabrik/n8n-nodes/commit/458bf44a291f94e0355afbf6b6bc45dc0cd07393)
- bump nx dependencies to 21.4.1 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`03107aa`](https://github.com/skriptfabrik/n8n-nodes/commit/03107aae0b8bdb1aec8ce4241a4ee23bd0c10102)
- bump nx dependencies to 22.0.2 @dependabot[bot] [`a79a02a`](https://github.com/skriptfabrik/n8n-nodes/commit/a79a02af1bb6d90790c547170c25e5a5e6120b38)
- bump nx dependencies to 21.4.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`6c10eaa`](https://github.com/skriptfabrik/n8n-nodes/commit/6c10eaab9dba4df844a2945cffd25f205b91a377)
- bump eslint from 9.38.0 to 9.39.0 @dependabot[bot] [`d23c5fe`](https://github.com/skriptfabrik/n8n-nodes/commit/d23c5fe367b5296de78586db7662cf7a7bbdde97)
- bump n8n from 1.114.4 to 1.115.2 @dependabot[bot] [`cb1ff49`](https://github.com/skriptfabrik/n8n-nodes/commit/cb1ff49c7a2b8a8c8537f994319f78930d55a4f8)
- bump n8n-nodes-base version to 1.115.0 @dependabot[bot] [`afde349`](https://github.com/skriptfabrik/n8n-nodes/commit/afde349b36edc5944251cc0a36a4f914ef2c10bb)
- bump nx dependencies to 21.6.5 @dependabot[bot] [`d762256`](https://github.com/skriptfabrik/n8n-nodes/commit/d7622565316c158ebc00ae7df3a9d7fe7b85a14b)
- bump typescript from 5.9.2 to 5.9.3 @dependabot[bot] [`935b8a4`](https://github.com/skriptfabrik/n8n-nodes/commit/935b8a4139118a5edc0f05c194513d9cd2abcad1)
- bump typescript from 5.8.3 to 5.9.2 @dependabot[bot] [`78caff9`](https://github.com/skriptfabrik/n8n-nodes/commit/78caff9968bac7ec6f30288ca278505ae82e01dd)
- bump n8n from 1.102.4 to 1.103.1 @dependabot[bot] [`30c22de`](https://github.com/skriptfabrik/n8n-nodes/commit/30c22de47329bf8fd288a8354f64b1ebe6511466)
- bump @swc/core from 1.13.1 to 1.13.3 @dependabot[bot] [`9ae0d25`](https://github.com/skriptfabrik/n8n-nodes/commit/9ae0d256c0e4eb415700ca0fa7b7c34a74bb53a4)
- bump nx dependencies to 21.5.3 @dependabot[bot] [`74e3cd8`](https://github.com/skriptfabrik/n8n-nodes/commit/74e3cd86ce4222c482a98cffa2dedcec48fb5992)
- bump nx from 21.5.3 to 21.6.3 @dependabot[bot] [`97c1f3c`](https://github.com/skriptfabrik/n8n-nodes/commit/97c1f3c0a673711d7465b81b2db7c57f3040ac66)
- bump nx dependencies to 21.5.2 @dependabot[bot] [`31e40be`](https://github.com/skriptfabrik/n8n-nodes/commit/31e40be8b6c40a07ecec67987ddc889f46cff9e2)
- bump nx and @nx/devkit @dependabot[bot] [`d648963`](https://github.com/skriptfabrik/n8n-nodes/commit/d648963dfecef91a3a69925976e20cc330c65a30)
- bump nx from 21.4.1 to 21.5.1 @dependabot[bot] [`7cc357d`](https://github.com/skriptfabrik/n8n-nodes/commit/7cc357dab77c6d6fbe077d6752b5b0abf072c3cf)
- bump @types/node version to 22.19.1 @dependabot[bot] [`57c3cb0`](https://github.com/skriptfabrik/n8n-nodes/commit/57c3cb086e9d4e4ab17f0d1fa85797eacb8f8b60)
- bump @swc/core from 1.14.0 to 1.15.0 @dependabot[bot] [`f33f88f`](https://github.com/skriptfabrik/n8n-nodes/commit/f33f88fc9fb4f31ea082c4f91f02f6b00c8e5795)
- bump nx from 21.5.1 to 21.5.2 @dependabot[bot] [`2ec73ee`](https://github.com/skriptfabrik/n8n-nodes/commit/2ec73ee391a802b3e2452a5358ef455fcc2c2fa8)
- bump @types/node version to 22.18.8 @dependabot[bot] [`9a4f291`](https://github.com/skriptfabrik/n8n-nodes/commit/9a4f291dd1eb4bd74211bed8d4b1997e229a313f)
- bump nx and @nx/devkit @dependabot[bot] [`f3721bb`](https://github.com/skriptfabrik/n8n-nodes/commit/f3721bb4575c014c359db58d9baaae200e5c45fa)
- bump @swc-node/register from 1.10.10 to 1.11.1 @dependabot[bot] [`3bd18b1`](https://github.com/skriptfabrik/n8n-nodes/commit/3bd18b17a20f821bb653aca20e3154a68b1f8a1f)
- bump nx dependencies to 22.0.4 @dependabot[bot] [`3f20092`](https://github.com/skriptfabrik/n8n-nodes/commit/3f20092618e4a209308aad5f81762fbec7020aca)
- bump @types/node version to 22.16.5 @dependabot[bot] [`52c8823`](https://github.com/skriptfabrik/n8n-nodes/commit/52c8823eec760a1164d51592e40f43a428deadbc)
- bump @commitlint/cli from 19.8.1 to 20.0.0 @dependabot[bot] [`65a5e40`](https://github.com/skriptfabrik/n8n-nodes/commit/65a5e4064093b68627ddd7f6244632c9950e0a86)
- bump verdaccio from 6.2.0 to 6.2.1 @dependabot[bot] [`6d6c046`](https://github.com/skriptfabrik/n8n-nodes/commit/6d6c0468f7c6200f76de03da45bed2de46194219)
- bump @swc/core from 1.13.3 to 1.13.5 @dependabot[bot] [`bd5f826`](https://github.com/skriptfabrik/n8n-nodes/commit/bd5f8265325471217ec45a6657dd460d1536013e)
- bump @swc/core from 1.12.14 to 1.13.1 @dependabot[bot] [`cc2ef39`](https://github.com/skriptfabrik/n8n-nodes/commit/cc2ef392012e0bb06b6383f2fd3d4801a46c577d)
- bump nx from 21.6.3 to 21.6.4 @dependabot[bot] [`faa551d`](https://github.com/skriptfabrik/n8n-nodes/commit/faa551d5fa7966dfcc7d8d8ec0ffef3331b2ac27)
- bump nx from 21.6.4 to 21.6.5 @dependabot[bot] [`9b1c428`](https://github.com/skriptfabrik/n8n-nodes/commit/9b1c428a0c2c7b2c72d59818e82429a1b9ed180f)
- bump @swc/core from 1.13.5 to 1.14.0 @dependabot[bot] [`47625d5`](https://github.com/skriptfabrik/n8n-nodes/commit/47625d5c3092608c8833f5220abe911f7bef7e67)
- bump nx and @nx/devkit @dependabot[bot] [`66cf497`](https://github.com/skriptfabrik/n8n-nodes/commit/66cf497111b046ec676a2c2b05eb83098eb28290)
- bump @swc/core from 1.15.0 to 1.15.1 @dependabot[bot] [`cefa7e8`](https://github.com/skriptfabrik/n8n-nodes/commit/cefa7e8d751145b6828a875a85a67cf0cb51bad4)
- bump @types/node version to 22.18.3 @dependabot[bot] [`55921d3`](https://github.com/skriptfabrik/n8n-nodes/commit/55921d35651ac180d167849374a56376eb7951e0)
- bump @types/node version to 22.18.10 @dependabot[bot] [`98ca0b0`](https://github.com/skriptfabrik/n8n-nodes/commit/98ca0b0ed9a5f489a37e33fdb0eab73cdafe347a)
- bump nx from 21.6.5 to 22.0.1 @dependabot[bot] [`dac0df0`](https://github.com/skriptfabrik/n8n-nodes/commit/dac0df0f997e8ee13a93ecd4f3cb7cb73c0087f3)
- bump @swc/core from 1.15.1 to 1.15.2 @dependabot[bot] [`99c59b7`](https://github.com/skriptfabrik/n8n-nodes/commit/99c59b7ffd83aecc985e13b8d418b3448f607e63)
- bump eslint from 9.36.0 to 9.37.0 @dependabot[bot] [`fdfe53e`](https://github.com/skriptfabrik/n8n-nodes/commit/fdfe53e5bec2f344ea8043a375e995ef7a1a134f)
- bump @types/node version to 22.18.11 @dependabot[bot] [`8de3ae0`](https://github.com/skriptfabrik/n8n-nodes/commit/8de3ae0c7203e9eec9bbd953aaa1e8fa0ca56b7a)
- bump @types/node version to 22.18.6 @dependabot[bot] [`4a50199`](https://github.com/skriptfabrik/n8n-nodes/commit/4a5019941480d083091632b0868439f631eacdac)
- bump openapi-typescript from 7.9.1 to 7.10.1 @dependabot[bot] [`707b33d`](https://github.com/skriptfabrik/n8n-nodes/commit/707b33dc30b6017be5323f827bf88787855be210)
- bump n8n-nodes-base version to 1.104.3 @dependabot[bot] [`0b9699a`](https://github.com/skriptfabrik/n8n-nodes/commit/0b9699a3403e9673aae77d7a8ca36ec3ce84d901)
- bump n8n-nodes-base version to 1.113.1 @dependabot[bot] [`4456f59`](https://github.com/skriptfabrik/n8n-nodes/commit/4456f59a81d115f1fefdb07e8354b315d306348e)
- bump typescript-eslint from 8.37.0 to 8.39.0 @dependabot[bot] [`6fe30cd`](https://github.com/skriptfabrik/n8n-nodes/commit/6fe30cd8737c6a2e465e8daa91a15915199ec0cf)
- bump typescript-eslint from 8.46.0 to 8.46.1 @dependabot[bot] [`e318116`](https://github.com/skriptfabrik/n8n-nodes/commit/e3181169122090c8116ea7c465c3f8d56bc7e000)
- bump typescript-eslint from 8.45.0 to 8.46.0 @dependabot[bot] [`74b0b40`](https://github.com/skriptfabrik/n8n-nodes/commit/74b0b40c89e3851906e330bc65ff0b1ddf40887a)
- bump typescript-eslint from 8.39.1 to 8.40.0 @dependabot[bot] [`d8d4d88`](https://github.com/skriptfabrik/n8n-nodes/commit/d8d4d880964fba18958b623fa137cd0f360b1c22)
- bump typescript-eslint from 8.44.1 to 8.45.0 @dependabot[bot] [`8a6f67a`](https://github.com/skriptfabrik/n8n-nodes/commit/8a6f67a73bb0bf1deb916e8d12b30e8c0f33d775)
- bump @types/node version to 22.18.1 @dependabot[bot] [`24f44c8`](https://github.com/skriptfabrik/n8n-nodes/commit/24f44c81fd2242c7226c406f31b29f58b0a578e0)
- Revert "bump @types/node version to 22.18.1" [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`448ab10`](https://github.com/skriptfabrik/n8n-nodes/commit/448ab10ee78a311b6c6303ae0e67fb0e3f99d865)
- bump @types/node version to 22.18.1 @dependabot[bot] [`1bb6836`](https://github.com/skriptfabrik/n8n-nodes/commit/1bb6836806443b13d202a173ac7de08fe62f1b82)
- bump typescript-eslint from 8.39.0 to 8.39.1 @dependabot[bot] [`406e37d`](https://github.com/skriptfabrik/n8n-nodes/commit/406e37df5ac27d8245998e33c80e83adf23d8a74)
- bump typescript-eslint from 8.41.0 to 8.42.0 @dependabot[bot] [`2922522`](https://github.com/skriptfabrik/n8n-nodes/commit/292252284568f07f2b8f83a7ae2d12b4c0e69125)
- bump @types/node version to 22.19.0 @dependabot[bot] [`1735784`](https://github.com/skriptfabrik/n8n-nodes/commit/17357846f171127443cf85dfecee74d0cae69c9f)
- bump openapi-typescript from 7.8.0 to 7.9.0 @dependabot[bot] [`84ab95a`](https://github.com/skriptfabrik/n8n-nodes/commit/84ab95ad0523e260b2791745533fff179c7f1140)
- bump eslint from 9.37.0 to 9.38.0 @dependabot[bot] [`cc20be9`](https://github.com/skriptfabrik/n8n-nodes/commit/cc20be9dabee401c63a03a39557181d473ddce2e)
- bump openapi-typescript from 7.9.0 to 7.9.1 @dependabot[bot] [`9d858d6`](https://github.com/skriptfabrik/n8n-nodes/commit/9d858d635a6b6e611a2f85866d93e542428c63ae)
- bump typescript-eslint from 8.46.3 to 8.47.0 @dependabot[bot] [`dda626e`](https://github.com/skriptfabrik/n8n-nodes/commit/dda626e079ddd77c80138bab7021e283f8cc66f0)
- bump typescript-eslint from 8.46.1 to 8.46.2 @dependabot[bot] [`ab99714`](https://github.com/skriptfabrik/n8n-nodes/commit/ab99714d5fff4bbb5c2dc5b242dc6df24baa137f)
- bump @commitlint/cli from 20.0.0 to 20.1.0 @dependabot[bot] [`1733ced`](https://github.com/skriptfabrik/n8n-nodes/commit/1733ced872e3a76985d0f7b74af9ca8c7755abd5)
- bump eslint from 9.31.0 to 9.33.0 @dependabot[bot] [`2d2499f`](https://github.com/skriptfabrik/n8n-nodes/commit/2d2499f62028a069c6528d4be56b85817c437293)
- bump typescript-eslint from 8.46.2 to 8.46.3 @dependabot[bot] [`e9899db`](https://github.com/skriptfabrik/n8n-nodes/commit/e9899db60191e4f7473314b753065a067f37731d)
- bump @types/node version to 22.17.0 @MaSpeng [`1edcb5d`](https://github.com/skriptfabrik/n8n-nodes/commit/1edcb5d10101d80abde09e31f918df88acca7853)
- bump n8n-nodes-base version to 1.101.0 @dependabot[bot] [`582ddae`](https://github.com/skriptfabrik/n8n-nodes/commit/582ddae7647c27925491ea33ef8f05bd388e8515)
- bump jest-environment-node from 30.1.2 to 30.2.0 @dependabot[bot] [`32c4f8f`](https://github.com/skriptfabrik/n8n-nodes/commit/32c4f8ffb802cdf3000cef16172ff6af5de46efd)
- bump n8n-nodes-base version to 1.104.2 @dependabot[bot] [`cd25d37`](https://github.com/skriptfabrik/n8n-nodes/commit/cd25d370dd3eaaf3bc0550281e69e667fa8511a6)
- bump eslint from 9.34.0 to 9.35.0 @dependabot[bot] [`3ff3661`](https://github.com/skriptfabrik/n8n-nodes/commit/3ff36613b2bdfab7f62ab1a8d06c7b42deb18763)
- bump typescript-eslint from 8.43.0 to 8.44.0 @dependabot[bot] [`b5e3ce2`](https://github.com/skriptfabrik/n8n-nodes/commit/b5e3ce2c0783040f686dc2bb1b9195e0ab635381)
- bump eslint from 9.39.0 to 9.39.1 @dependabot[bot] [`3605c86`](https://github.com/skriptfabrik/n8n-nodes/commit/3605c86c8457ce9ef05f67b49f731ce196e55ea1)
- bump eslint from 9.33.0 to 9.34.0 @dependabot[bot] [`f537630`](https://github.com/skriptfabrik/n8n-nodes/commit/f53763047a0e2f8afead716b5675323be0abf8a6)
- bump verdaccio from 6.1.5 to 6.1.6 @dependabot[bot] [`241b911`](https://github.com/skriptfabrik/n8n-nodes/commit/241b9114b5db22aa982ff9753e4517e0fc79c872)
- bump eslint-plugin-n8n-nodes-base from 1.16.3 to 1.16.4 @dependabot[bot] [`eb54a63`](https://github.com/skriptfabrik/n8n-nodes/commit/eb54a6391a2e475c9eac50c80cf65f0e9975887c)
- bump n8n-workflow version to 1.115.0 @dependabot[bot] [`30a9439`](https://github.com/skriptfabrik/n8n-nodes/commit/30a9439c4be37c657f2eadaa8e8a64f7eae60d5c)
- bump canvas from 3.1.2 to 3.2.0 @dependabot[bot] [`543dc95`](https://github.com/skriptfabrik/n8n-nodes/commit/543dc9559f8b1ebbb5d05c9a33c4a1e9f01376ae)
- bump @eslint/compat from 1.4.0 to 1.4.1 @dependabot[bot] [`af3472d`](https://github.com/skriptfabrik/n8n-nodes/commit/af3472d5ee1b3cba1090aa82123fb3842b709d23)
- bump jest-util from 30.0.5 to 30.2.0 @dependabot[bot] [`b65125e`](https://github.com/skriptfabrik/n8n-nodes/commit/b65125ef5996fa8b6dfcae39ba190f2da74772e0)
- bump form-data from 4.0.4 to 4.0.5 @dependabot[bot] [`a1ba150`](https://github.com/skriptfabrik/n8n-nodes/commit/a1ba150216caaf5307f41c1a727166954b65a2a5)
- bump @eslint/js from 9.38.0 to 9.39.0 @dependabot[bot] [`339d8c1`](https://github.com/skriptfabrik/n8n-nodes/commit/339d8c1c91655116974a1fd7a9e1e7fec19e2699)
- bump n8n-workflow version to 1.114.0 @dependabot[bot] [`ac64913`](https://github.com/skriptfabrik/n8n-nodes/commit/ac64913fad674c487fd465934203ccc4a7e217da)
- bump n8n-workflow version to 1.111.0 @dependabot[bot] [`b36c62f`](https://github.com/skriptfabrik/n8n-nodes/commit/b36c62f462855e56d3f46f35f8b26befebcfee55)
- bump n8n-workflow version to 1.109.0 @dependabot[bot] [`31b60e2`](https://github.com/skriptfabrik/n8n-nodes/commit/31b60e2f196cada2f32d1fb6e0d70ffef681d88e)
- bump @types/node version to 22.18.0 @dependabot[bot] [`b7d3d48`](https://github.com/skriptfabrik/n8n-nodes/commit/b7d3d48bac476f11de4550453e359a45377c8e10)
- bump @types/node version to 22.18.10 @dependabot[bot] [`8e42417`](https://github.com/skriptfabrik/n8n-nodes/commit/8e4241722f0909d9becba60e59d0dc199840eed4)
- bump @types/node version to 22.18.6 @dependabot[bot] [`521c7c7`](https://github.com/skriptfabrik/n8n-nodes/commit/521c7c7cd9834bb33f5847aa59893fa36a483fec)
- bump @eslint/compat from 1.4.1 to 2.0.0 @dependabot[bot] [`23276fb`](https://github.com/skriptfabrik/n8n-nodes/commit/23276fb828b27264e394bea6f1c1cb06747031ef)
- bump actions/setup-node from 4 to 5 @dependabot[bot] [`53230a1`](https://github.com/skriptfabrik/n8n-nodes/commit/53230a179c92624ae8404c10ff2748812b169b5a)
- bump form-data from 4.0.3 to 4.0.4 @dependabot[bot] [`b0f3c72`](https://github.com/skriptfabrik/n8n-nodes/commit/b0f3c72fbb6613f6075a733e7b83758e4a316b14)
- bump ts-jest from 29.4.4 to 29.4.5 @dependabot[bot] [`040cd7a`](https://github.com/skriptfabrik/n8n-nodes/commit/040cd7aa62b78ee4f0d9b5fb20bb98f5d18b8fa4)
- bump jest-environment-node from 30.0.5 to 30.1.2 @dependabot[bot] [`0455ea0`](https://github.com/skriptfabrik/n8n-nodes/commit/0455ea06d65dd41b105ac26c17f6306ddde16737)
- bump @commitlint/config-conventional from 19.8.1 to 20.0.0 @dependabot[bot] [`50aeb84`](https://github.com/skriptfabrik/n8n-nodes/commit/50aeb84f1ba97fccf0c637b2945716a19914104d)
- bump actions/checkout from 4 to 5 @dependabot[bot] [`b2247b9`](https://github.com/skriptfabrik/n8n-nodes/commit/b2247b99afaf0f3f905b6b00c84efc1f2a384f6c)
- bump actions/setup-node from 5 to 6 @dependabot[bot] [`4988fc5`](https://github.com/skriptfabrik/n8n-nodes/commit/4988fc5fd6841a714d6e2f7d40e87109375442c1)
- bump eslint-config-prettier from 10.1.5 to 10.1.8 @dependabot[bot] [`e0550b5`](https://github.com/skriptfabrik/n8n-nodes/commit/e0550b5d778bab7837c3f2ccd3271deacc6d6e68)
- bump stefanzweifel/git-auto-commit-action from 6 to 7 @dependabot[bot] [`7d62175`](https://github.com/skriptfabrik/n8n-nodes/commit/7d621758fefc1c7b05d5226552e21e2e8c4cafcd)
- bump n8n-workflow version to 1.110.0 @dependabot[bot] [`33e2e3d`](https://github.com/skriptfabrik/n8n-nodes/commit/33e2e3d2f632ccde8f12dcbecd6443642252a1a4)
- bump @commitlint/config-nx-scopes from 19.8.1 to 20.0.0 @dependabot[bot] [`a1c3f32`](https://github.com/skriptfabrik/n8n-nodes/commit/a1c3f322ba0612868998ef244f90a8ce26018abd)
- bump @eslint/js from 9.39.0 to 9.39.1 @dependabot[bot] [`50e4397`](https://github.com/skriptfabrik/n8n-nodes/commit/50e43971d6e5f62a10d5bcd5cac0821e1e5c3bc5)
- bump @eslint/js from 9.37.0 to 9.38.0 @dependabot[bot] [`d51284f`](https://github.com/skriptfabrik/n8n-nodes/commit/d51284f0dc766a934086de03b50cd51e0f478869)
- bump ts-jest from 29.4.1 to 29.4.4 @dependabot[bot] [`182c976`](https://github.com/skriptfabrik/n8n-nodes/commit/182c97695df681a184dd8d6c5492f9365585d44b)
- bump @eslint/js from 9.34.0 to 9.35.0 @dependabot[bot] [`7b8396d`](https://github.com/skriptfabrik/n8n-nodes/commit/7b8396dbee22281a9edfc9c2ea9e257469801e2e)
- bump @eslint/js from 9.33.0 to 9.34.0 @dependabot[bot] [`385d067`](https://github.com/skriptfabrik/n8n-nodes/commit/385d067d924149e361a3d869d08def15321a0c6d)
- bump jest-environment-node from 30.0.4 to 30.0.5 @dependabot[bot] [`643da66`](https://github.com/skriptfabrik/n8n-nodes/commit/643da66ce26f1ee44fddabc4387909dc4688098c)
- bump @eslint/js from 9.31.0 to 9.33.0 @dependabot[bot] [`7f73359`](https://github.com/skriptfabrik/n8n-nodes/commit/7f733597c637d6443507440e38d0cd51329c4735)
- bump @eslint/compat from 1.3.1 to 1.3.2 @dependabot[bot] [`9e91398`](https://github.com/skriptfabrik/n8n-nodes/commit/9e913987afc331489de8e06afc4648985ab7e565)
- add `devEngines` configuration [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`b8b080b`](https://github.com/skriptfabrik/n8n-nodes/commit/b8b080ba598337b2421e8e03d8542c90031bf6d8)
- bump pnpm from 10.15.1 to 10.20.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`347ba22`](https://github.com/skriptfabrik/n8n-nodes/commit/347ba22c5a11d2b178feb2b9f866e22d430f50fd)
- bump pnpm to from 10.14.0 to 10.15.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`62c6733`](https://github.com/skriptfabrik/n8n-nodes/commit/62c67331b4bd8117ee6d4e921daa3e68a1e18842)
- update pnpm version [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`48ae536`](https://github.com/skriptfabrik/n8n-nodes/commit/48ae536da8e6f68dc41561b0d800f456b72e570e)
- bump @eslint/js from 9.36.0 to 9.37.0 @dependabot[bot] [`ecb3fb8`](https://github.com/skriptfabrik/n8n-nodes/commit/ecb3fb89ea6ab89807d304ad13720bff1f2fb408)
- allow builds from nx when installing dependencies [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`86ed896`](https://github.com/skriptfabrik/n8n-nodes/commit/86ed896cb613bbc53add5006e5fd135c2f5b687e)
- bump n8n-workflow version to 1.116.0 @dependabot[bot] [`af8c4ee`](https://github.com/skriptfabrik/n8n-nodes/commit/af8c4ee81fdab060d43411a11439ecca282134e7)
- bump node version in package.json to 22.21.0 @dependabot[bot] [`ce2a8d4`](https://github.com/skriptfabrik/n8n-nodes/commit/ce2a8d4361e87eeaac8bea2134f5f95a9a9f5e3a)
- [nx migration] 22-0-0-consolidate-release-tag-config @github-actions[bot] [`d5e4e6f`](https://github.com/skriptfabrik/n8n-nodes/commit/d5e4e6f1c0b25499c04c69191a7f82b4ca47b173)
- bump node version in package.json to 22.18.0 @dependabot[bot] [`b8fa282`](https://github.com/skriptfabrik/n8n-nodes/commit/b8fa282aab1f59ae49d74dd9bc75a8b58be79816)
- bump node version in package.json to 22.20.0 @dependabot[bot] [`dfb4d80`](https://github.com/skriptfabrik/n8n-nodes/commit/dfb4d8097fc3ed031f2eb511dbf718d9ae63944c)
- bump eslint from 9.35.0 to 9.36.0 @dependabot[bot] [`3013881`](https://github.com/skriptfabrik/n8n-nodes/commit/3013881ba833c1fdf7e1c7ba997bb2e910e5150d)
- bump node version in package.json to 22.19.0 @dependabot[bot] [`4854baa`](https://github.com/skriptfabrik/n8n-nodes/commit/4854baacf34dd0af714fa58cc882bbd5aad9e96d)
- Revert "bump node version in package.json to 22.19.0" [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`89dfead`](https://github.com/skriptfabrik/n8n-nodes/commit/89dfead7e421a9632e4aabd550460052cbfdae25)
- bump node version in package.json to 22.19.0 @dependabot[bot] [`8aa69d7`](https://github.com/skriptfabrik/n8n-nodes/commit/8aa69d74217032875a53b27b5285ee9200a28389)
- add pnpm to `engines` [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`e6ec1d9`](https://github.com/skriptfabrik/n8n-nodes/commit/e6ec1d9771a0db7f27c117a7c6fb45825b509072)
- bump n8n-workflow version to 1.117.0 @dependabot[bot] [`19c2cf4`](https://github.com/skriptfabrik/n8n-nodes/commit/19c2cf4222a52e16de21e9024fa7e84527d3f7da)
- bump node version in devcontainer to 22.21.0 @dependabot[bot] [`8d626be`](https://github.com/skriptfabrik/n8n-nodes/commit/8d626be89d65b5de0a20dd8cca80394e7e3f4c49)
- bump n8n-workflow version to 1.113.0 @dependabot[bot] [`828d059`](https://github.com/skriptfabrik/n8n-nodes/commit/828d05993d9ca358bc415f8dce41cfc82c4f79f0)
- bump node version in devcontainer to 22.18.0 @dependabot[bot] [`8a95560`](https://github.com/skriptfabrik/n8n-nodes/commit/8a95560b6785033af41b9ea588dc4072a551cd7d)
- bump n8n-workflow version to 1.112.0 @dependabot[bot] [`a63205e`](https://github.com/skriptfabrik/n8n-nodes/commit/a63205e1664764b5b40f167b0316378f846932ba)
- bump node version in devcontainer to 22.20.0 @dependabot[bot] [`fce6be3`](https://github.com/skriptfabrik/n8n-nodes/commit/fce6be3643dcd3f98510b5f4ff0c7aee428f1461)
- bump n8n-workflow version to 1.109.0 @dependabot[bot] [`c0db0fc`](https://github.com/skriptfabrik/n8n-nodes/commit/c0db0fc20f95753131828ea510c7bfe390fcc4df)
- bump n8n-workflow version to 1.108.0 @dependabot[bot] [`4ad2694`](https://github.com/skriptfabrik/n8n-nodes/commit/4ad269420fdfa7e1b344936b1003ba2fa860e8f4)
- bump n8n-workflow version to 1.107.0 @dependabot[bot] [`07e3ed7`](https://github.com/skriptfabrik/n8n-nodes/commit/07e3ed762cca6f971bc6e49213f03918ad72763e)
- bump node version in devcontainer to 22.19.0 @dependabot[bot] [`c0b71be`](https://github.com/skriptfabrik/n8n-nodes/commit/c0b71be71b7d18f98c8e27b83436de7de1afeeec)
- Revert "bump node version in devcontainer to 22.19.0" [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`013173f`](https://github.com/skriptfabrik/n8n-nodes/commit/013173f5147739187cd7ced1bb83bffdb521242f)
- bump node version in devcontainer to 22.19.0 @dependabot[bot] [`1ea1955`](https://github.com/skriptfabrik/n8n-nodes/commit/1ea19551999347686175361744b548cce7962927)
- bump n8n-workflow version to 1.106.0 @dependabot[bot] [`9190791`](https://github.com/skriptfabrik/n8n-nodes/commit/9190791ca4ad4b80e1f502136517b2437ec35ed1)
- bump n8n-workflow version to 1.105.0 @dependabot[bot] [`575e3f3`](https://github.com/skriptfabrik/n8n-nodes/commit/575e3f3822731bab3100d716ea310e451b8dd63f)
- bump n8n-workflow version to 1.103.3 @dependabot[bot] [`bf8d0c7`](https://github.com/skriptfabrik/n8n-nodes/commit/bf8d0c71abea4a2845ae9efaa0b0e4800fba29c5)
- bump n8n-workflow version to 1.103.2 @dependabot[bot] [`3baebd0`](https://github.com/skriptfabrik/n8n-nodes/commit/3baebd033df2733d524d05576413ef3a0a49d4de)
- bump n8n-workflow version to 1.102.2 @MaSpeng [`042a559`](https://github.com/skriptfabrik/n8n-nodes/commit/042a5594b8e8fcc41eabba3c5d4bd9a8af74f328)
- add `#` as issue prefix for commit linting [N8N-32](https://skriptfabrik.atlassian.net/browse/N8N-32) @MaSpeng [`e575ea9`](https://github.com/skriptfabrik/n8n-nodes/commit/e575ea9d54f5ca5fdc908fef62b5b601bcfc430f)
- bump pnpm from 9.4.0 to 10.13.1 [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`0322031`](https://github.com/skriptfabrik/n8n-nodes/commit/0322031da1e8505eae0aff0731bfe8614cceb4aa)
- bump n8n-workflow version to 1.100.0 @dependabot[bot] [`c6ab9e6`](https://github.com/skriptfabrik/n8n-nodes/commit/c6ab9e6dc1b1cce8b148693616606775fde4107f)
- allow builds from @sentry-internal/node-native-stacktrace [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`8d8a4d3`](https://github.com/skriptfabrik/n8n-nodes/commit/8d8a4d3b2aafe90877107f6df6333b7a75377cb7)
- allow builds from unrs-resolver when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`21dd857`](https://github.com/skriptfabrik/n8n-nodes/commit/21dd857b76b08ddc50faa97fe9d2b2df0dd6bd9a)
- allow builds from ssh2 when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`e030d1f`](https://github.com/skriptfabrik/n8n-nodes/commit/e030d1fd9cf947a9eb649804eb067287fa776c2f)
- allow builds from sqlite3 when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`19c12ca`](https://github.com/skriptfabrik/n8n-nodes/commit/19c12ca157bde9d33ee11d49f8df2609150f3f90)
- allow builds from protobufjs when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`63bf917`](https://github.com/skriptfabrik/n8n-nodes/commit/63bf9178fee8ae29d501146e3da9aa8339f310c2)
- allow builds from msgpackr-extract when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`9cca48b`](https://github.com/skriptfabrik/n8n-nodes/commit/9cca48b744bd0d5ebf8b6bcd77a227a1d1331a55)
- allow builds from eslint-plugin-n8n-nodes-base when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`ccddcb9`](https://github.com/skriptfabrik/n8n-nodes/commit/ccddcb918a00d7a2e3b5032f7984ecbf633abc81)
- allow builds from cpu-features when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`2a9754f`](https://github.com/skriptfabrik/n8n-nodes/commit/2a9754f535df21fcdbdb755a1834bcf432353852)
- allow builds from canvas when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`420c5d5`](https://github.com/skriptfabrik/n8n-nodes/commit/420c5d596a09c6d2f9f68ea93010e3b01c0a416f)
- allow builds from @swc/core when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`cf6a6d6`](https://github.com/skriptfabrik/n8n-nodes/commit/cf6a6d69ec86101809d6f8caee6b8176b0c1b59f)
- allow builds from @scarf/scarf when installing dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`1bc1785`](https://github.com/skriptfabrik/n8n-nodes/commit/1bc178543bd3b368d52cc7203a17d6e2854de211)
- add pnpm version to devcontainer configuration [N8N-33](https://skriptfabrik.atlassian.net/browse/N8N-33) @MaSpeng [`4a5e2f5`](https://github.com/skriptfabrik/n8n-nodes/commit/4a5e2f55455626c37f28c0a1ebc6e447bbbed3a7)

### 📚 Documentation Changes

- add contribution guidelines [N8N-32](https://skriptfabrik.atlassian.net/browse/N8N-32) @MaSpeng [`1baac40`](https://github.com/skriptfabrik/n8n-nodes/commit/1baac40bf78b40dbd40be462f4ba220b9c2e46e3)

### ✅ Changes to Test Assets

- **moco:** achieve 100% test coverage for contacts functionality (#1035) @Fabian Graf [`60a7f3f`](https://github.com/skriptfabrik/n8n-nodes/commit/60a7f3f815a9e2b309144ae1108bb885a2629e6b)

## [moco-0.3.41](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.40...moco-0.3.41)

### 👷 Continuous Integration

- install node-canvas build dependencies to be able install the repository dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`dfc190f`](https://github.com/skriptfabrik/n8n-nodes/commit/dfc190f1502db904e42518eabc0030a0cc3cf877)
- ignore nx dependencies to allow GitHub workflow to do its job [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`543aaa3`](https://github.com/skriptfabrik/n8n-nodes/commit/543aaa3a7856957a4f4a1449a452e77cdfd713c0)
- fix n8n dependency update workflow @MaSpeng [`164a8a5`](https://github.com/skriptfabrik/n8n-nodes/commit/164a8a5608fecd4fd5bb4f0aab5b115096131796)

### 🐛 Bug Fixes

- **moco:** company update and delete specification [N8N-30](https://skriptfabrik.atlassian.net/browse/N8N-30) @MaSpeng [`5c235df`](https://github.com/skriptfabrik/n8n-nodes/commit/5c235dffe29b4c18484c3e295764664ea74082b9)
- **moco:** bump n8n-workflow version to 1.99.1 @dependabot[bot] [`01f01e5`](https://github.com/skriptfabrik/n8n-nodes/commit/01f01e519d0279a84d95537cc2c977ebd6a1b117)
- **moco:** bump n8n-workflow version to 1.97.0 @dependabot[bot] [`217b90c`](https://github.com/skriptfabrik/n8n-nodes/commit/217b90c0baf296d695b65bddf0b97113730f49bb)
- **moco:** bump n8n-workflow version to 1.96.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`3f2dbbf`](https://github.com/skriptfabrik/n8n-nodes/commit/3f2dbbf84399ca1d044584087d71814084cf9387)
- **moco:** bump n8n-workflow version to 1.93.0 @dependabot[bot] [`6a17def`](https://github.com/skriptfabrik/n8n-nodes/commit/6a17defaeeabd173dc96d9f833116b2dbe45cfc4)
- **moco:** bump n8n-workflow version to 1.92.0 @dependabot[bot] [`40197ef`](https://github.com/skriptfabrik/n8n-nodes/commit/40197efa1883d861ad3fa33dcb1774e76a29c579)
- **moco:** bump n8n-workflow version to 1.91.0 @dependabot[bot] [`274487a`](https://github.com/skriptfabrik/n8n-nodes/commit/274487a35778601d8fd4b7a9ee5a5f00cd7beeb2)
- **moco:** bump n8n-workflow version to 1.90.0 @dependabot[bot] [`4f7180a`](https://github.com/skriptfabrik/n8n-nodes/commit/4f7180ab5f369d677e69fc676093b52174225463)
- **moco:** bump n8n-workflow version to 1.89.0 @dependabot[bot] [`ad63140`](https://github.com/skriptfabrik/n8n-nodes/commit/ad6314038d1d1c047b5fa9196000c3f432de3493)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.93.0 to 1.94.0 @dependabot[bot] [`202448e`](https://github.com/skriptfabrik/n8n-nodes/commit/202448e3ec6a4bb88beaf58d6b57e39e3f342ba1)
- bump n8n from 1.94.0 to 1.94.1 @dependabot[bot] [`bcebeb7`](https://github.com/skriptfabrik/n8n-nodes/commit/bcebeb78db425415d0c0ee0465c74814535a4f1d)
- bump n8n from 1.99.1 to 1.100.1 @dependabot[bot] [`97ee23f`](https://github.com/skriptfabrik/n8n-nodes/commit/97ee23faa305c311da19ead8b4909380a1358fa9)
- bump n8n from 1.100.1 to 1.102.3 @dependabot[bot] [`6675366`](https://github.com/skriptfabrik/n8n-nodes/commit/6675366d02cd899cab58c7b3a8ade41e6b557383)
- bump nx and @nx/devkit @dependabot[bot] [`e8a8bfe`](https://github.com/skriptfabrik/n8n-nodes/commit/e8a8bfe6e4be36c2f5b3017484b87c021a2a4bb5)
- bump n8n from 1.90.2 to 1.91.2 @dependabot[bot] [`d260305`](https://github.com/skriptfabrik/n8n-nodes/commit/d260305870a06c052b0ea4b534301dedb2770794)
- bump n8n from 1.95.3 to 1.98.1 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @dependabot[bot] [`709f082`](https://github.com/skriptfabrik/n8n-nodes/commit/709f0829825c249321aa006a67298833cdeab7c4)
- bump jest from 29.7.0 to 30.0.2 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`5be0c83`](https://github.com/skriptfabrik/n8n-nodes/commit/5be0c83ce91d2cabb19b5fa866455bc675ec6b7b)
- bump n8n from 1.91.3 to 1.92.2 @dependabot[bot] [`1583829`](https://github.com/skriptfabrik/n8n-nodes/commit/15838290236f1b5f6ffce87d0a78acbdb4cb2db5)
- bump n8n from 1.91.2 to 1.91.3 @dependabot[bot] [`3a19e60`](https://github.com/skriptfabrik/n8n-nodes/commit/3a19e6064adcd2196179b5666fac8485d81c415e)
- bump n8n from 1.95.2 to 1.95.3 @dependabot[bot] [`3d6c0e8`](https://github.com/skriptfabrik/n8n-nodes/commit/3d6c0e80e57350de687deb0d1eda2113196c5d64)
- bump jest from 30.0.3 to 30.0.4 @dependabot[bot] [`f3433d9`](https://github.com/skriptfabrik/n8n-nodes/commit/f3433d984611015726b9223f8c151f684d63046e)
- bump n8n from 1.92.2 to 1.93.0 @dependabot[bot] [`2b69208`](https://github.com/skriptfabrik/n8n-nodes/commit/2b69208f97d8b2129f993f01fa1ecce21512e48f)
- bump jest from 30.0.2 to 30.0.3 @dependabot[bot] [`9a1df38`](https://github.com/skriptfabrik/n8n-nodes/commit/9a1df38a1bf5b56fbb31deb15e55c5ee0df44a65)
- bump n8n from 1.98.1 to 1.99.1 @dependabot[bot] [`d1cc22f`](https://github.com/skriptfabrik/n8n-nodes/commit/d1cc22f874c9cadc96422e8c68753e24251c30fb)
- bump n8n-nodes-base version to 1.96.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`c6a673a`](https://github.com/skriptfabrik/n8n-nodes/commit/c6a673a6af829317c396c35d6d7b94fed0a7ea2b)
- bump n8n-nodes-base version to 1.93.1 @dependabot[bot] [`8ee8617`](https://github.com/skriptfabrik/n8n-nodes/commit/8ee86178cfef8ab1f329508853e0ff4b0faec787)
- bump n8n-nodes-base version to 1.93.0 @dependabot[bot] [`4e14f56`](https://github.com/skriptfabrik/n8n-nodes/commit/4e14f5698e653192e28856c86c9469d492795191)
- bump nx dependencies to 21.0.0 @dependabot[bot] [`a5e636b`](https://github.com/skriptfabrik/n8n-nodes/commit/a5e636bac323a7e3358f982a17790cc4f2b65064)
- bump nx dependencies from 21.2.0 to 21.2.1 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`764321c`](https://github.com/skriptfabrik/n8n-nodes/commit/764321cbf5fddf2a42195cef9daeebb3ae8b82cf)
- bump nx dependencies to 21.2.0 @dependabot[bot] [`501b849`](https://github.com/skriptfabrik/n8n-nodes/commit/501b8493e171b60cf3bd9127ddffb4f2cf9c8c78)
- bump nx dependencies to 21.1.2 @dependabot[bot] [`f2593cc`](https://github.com/skriptfabrik/n8n-nodes/commit/f2593ccade2ad6674c270b3aac45b55c9f3b2506)
- bump nx and @nx/devkit @dependabot[bot] [`03d7359`](https://github.com/skriptfabrik/n8n-nodes/commit/03d7359fa71ca94ffdc72f03619e6a0b63ecb585)
- bump eslint from 9.25.1 to 9.26.0 @dependabot[bot] [`ae71dec`](https://github.com/skriptfabrik/n8n-nodes/commit/ae71decaba759209e56518389abacca54dd88565)
- bump n8n from 1.94.1 to 1.95.2 @dependabot[bot] [`e0e2057`](https://github.com/skriptfabrik/n8n-nodes/commit/e0e20578f876b4c89a7e0e0507168dcc1eb63261)
- bump verdaccio from 6.1.2 to 6.1.4 @dependabot[bot] [`6a015bd`](https://github.com/skriptfabrik/n8n-nodes/commit/6a015bd97cdf0fc0426226f908bb79d4dcce7b51)
- update test to match stricter branch coverage [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`91bb34b`](https://github.com/skriptfabrik/n8n-nodes/commit/91bb34b4893727bdf6f0af3aebe3fdcd0cbcfdf2)
- bump @swc/core from 1.12.9 to 1.12.14 @dependabot[bot] [`739770a`](https://github.com/skriptfabrik/n8n-nodes/commit/739770a415da0f29faf22edaf43e2fe5413f5f8f)
- bump nx and @nx/devkit @dependabot[bot] [`417c287`](https://github.com/skriptfabrik/n8n-nodes/commit/417c28744d880da5e8b69a0d9d2a515d896aa9ca)
- bump @swc/core from 1.11.29 to 1.11.31 @dependabot[bot] [`455adf5`](https://github.com/skriptfabrik/n8n-nodes/commit/455adf5ace49733193bec12156853a89983be760)
- bump nx and @nx/devkit @dependabot[bot] [`7ab7731`](https://github.com/skriptfabrik/n8n-nodes/commit/7ab77314b684e96a2f467c1c32321caa6d29ea72)
- bump jest-environment-node from 29.7.0 to 30.0.2 @dependabot[bot] [`d5910c6`](https://github.com/skriptfabrik/n8n-nodes/commit/d5910c6e72901df76daf6da7add6b731d8c4ae9d)
- bump @swc/core from 1.12.5 to 1.12.6 @dependabot[bot] [`36da335`](https://github.com/skriptfabrik/n8n-nodes/commit/36da3359da8de6884e5bf502d5b48cf017c1c033)
- bump @swc/core from 1.11.31 to 1.12.5 @dependabot[bot] [`c5ececf`](https://github.com/skriptfabrik/n8n-nodes/commit/c5ececfdfb8b9ffeaa4e01f3b8cf80e2747afecd)
- bump eslint from 9.26.0 to 9.27.0 @dependabot[bot] [`dd43df6`](https://github.com/skriptfabrik/n8n-nodes/commit/dd43df64ebf43dfe5a3df10db39456c9f9505bf4)
- bump @swc/core from 1.12.6 to 1.12.9 @dependabot[bot] [`c257cc4`](https://github.com/skriptfabrik/n8n-nodes/commit/c257cc46ba764c65a79dfb86b4259c5f63d2ff79)
- bump eslint from 9.28.0 to 9.29.0 @dependabot[bot] [`b359fa7`](https://github.com/skriptfabrik/n8n-nodes/commit/b359fa7ef56a2ac3c5120c8c5c8cdc1baf00a5a5)
- bump @swc/core from 1.11.24 to 1.11.29 @dependabot[bot] [`37fa652`](https://github.com/skriptfabrik/n8n-nodes/commit/37fa652e35389470368592cbfd6f2e2c1d6d6d4b)
- bump @swc-node/register from 1.9.2 to 1.10.10 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`26456b1`](https://github.com/skriptfabrik/n8n-nodes/commit/26456b133dd71707e21313dcf0d21935e27b6e77)
- bump nx and @nx/devkit @dependabot[bot] [`40b3362`](https://github.com/skriptfabrik/n8n-nodes/commit/40b3362d93bc845e38c5b4ba2bb3efaf95806043)
- bump nx from 20.8.1 to 21.0.0 @dependabot[bot] [`3d5d11f`](https://github.com/skriptfabrik/n8n-nodes/commit/3d5d11f230209491783604a1f72d33a4638bd79c)
- bump verdaccio from 6.1.4 to 6.1.5 @dependabot[bot] [`058e3a2`](https://github.com/skriptfabrik/n8n-nodes/commit/058e3a24930233f046c776a884bc7abb3ae0a7ec)
- bump @types/node version to 22.15.34 @dependabot[bot] [`0b28fe4`](https://github.com/skriptfabrik/n8n-nodes/commit/0b28fe4633398d405f0e403ba1b68c0f68b8ff8f)
- bump @types/node version to 20.17.50 @dependabot[bot] [`cd5fa80`](https://github.com/skriptfabrik/n8n-nodes/commit/cd5fa802e63aa31504a78d0ef455300b3848f688)
- bump @types/node version to 20.17.48 @dependabot[bot] [`5f46f3b`](https://github.com/skriptfabrik/n8n-nodes/commit/5f46f3bf4b3b9c261f2afc4931a7e3e69b17d7e2)
- bump @types/node version to 20.17.47 @dependabot[bot] [`6b47784`](https://github.com/skriptfabrik/n8n-nodes/commit/6b47784e734695bf5bf612791b0aa2231a3fa745)
- bump @commitlint/cli from 19.8.0 to 19.8.1 @dependabot[bot] [`5eaac61`](https://github.com/skriptfabrik/n8n-nodes/commit/5eaac61d212a224f3bf42f71c1030d0892e6675e)
- bump @types/node version to 20.17.46 @dependabot[bot] [`3e75b86`](https://github.com/skriptfabrik/n8n-nodes/commit/3e75b863362e24a5de016752ea52769e39e77f82)
- bump nx from 21.1.3 to 21.2.0 @dependabot[bot] [`fbd0e36`](https://github.com/skriptfabrik/n8n-nodes/commit/fbd0e3626e6b9959271cc73153766cbd0d23bc88)
- bump @types/node version to 20.17.57 @dependabot[bot] [`f031e47`](https://github.com/skriptfabrik/n8n-nodes/commit/f031e47b9569669cb140e3140c04a25c271e52b7)
- bump typescript-eslint from 8.35.1 to 8.36.0 @dependabot[bot] [`6e9e658`](https://github.com/skriptfabrik/n8n-nodes/commit/6e9e6581ec56418e5e5965017372a0fc758445b6)
- bump nx from 21.0.3 to 21.1.2 @dependabot[bot] [`6cb9301`](https://github.com/skriptfabrik/n8n-nodes/commit/6cb9301c21335f358b01ac74143031fa82aaa487)
- bump typescript-eslint from 8.33.1 to 8.34.1 @dependabot[bot] [`dca824e`](https://github.com/skriptfabrik/n8n-nodes/commit/dca824ec2e133176a976b0bfb0e3d9267452596f)
- bump typescript-eslint from 8.35.0 to 8.35.1 @dependabot[bot] [`21a133b`](https://github.com/skriptfabrik/n8n-nodes/commit/21a133bb07caad8b6db70f1d987ec8d20fb5342c)
- bump typescript-eslint from 8.32.1 to 8.33.0 @dependabot[bot] [`c4e8649`](https://github.com/skriptfabrik/n8n-nodes/commit/c4e864907401f2da72edc57623230a23b7737c58)
- bump eslint from 9.29.0 to 9.30.0 @dependabot[bot] [`d4e1a6c`](https://github.com/skriptfabrik/n8n-nodes/commit/d4e1a6c798e3d526c94df9db7236c78535b9e5d2)
- bump n8n-nodes-base version to 1.100.1 @dependabot[bot] [`fc5880e`](https://github.com/skriptfabrik/n8n-nodes/commit/fc5880ed3cf5742d48d419219083ea9e9c025b36)
- bump openapi-typescript from 7.7.1 to 7.8.0 @dependabot[bot] [`69bb3a2`](https://github.com/skriptfabrik/n8n-nodes/commit/69bb3a27e8f5cad6eeff50dd0c0cf34e02a19fe7)
- bump @types/node version to 22.16.4 @dependabot[bot] [`0cc09c3`](https://github.com/skriptfabrik/n8n-nodes/commit/0cc09c30aff9fcd7d2a0e69c81edd88dfc876ce6)
- bump canvas from 2.11.2 to 3.1.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`5ccf9df`](https://github.com/skriptfabrik/n8n-nodes/commit/5ccf9df71e8d780244ef76d56bf23092d59e37dd)
- bump typescript-eslint from 8.32.0 to 8.32.1 @dependabot[bot] [`d40b44a`](https://github.com/skriptfabrik/n8n-nodes/commit/d40b44a4af16e083cf5b9453db718c5e3f72bda8)
- bump @types/node version to 20.19.0 @dependabot[bot] [`1184fc4`](https://github.com/skriptfabrik/n8n-nodes/commit/1184fc4de8a49a466577b67082218eb4777cc517)
- bump @types/node version to 22.15.32 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @dependabot[bot] [`bd3f720`](https://github.com/skriptfabrik/n8n-nodes/commit/bd3f720c5bbc96ce69f427801e8575c2a7cad4e5)
- bump n8n-nodes-base version to 1.90.1 @dependabot[bot] [`0683175`](https://github.com/skriptfabrik/n8n-nodes/commit/0683175489c49f4e3407613b4e83415b45f75f6b)
- bump eslint from 9.30.0 to 9.30.1 @dependabot[bot] [`d24837e`](https://github.com/skriptfabrik/n8n-nodes/commit/d24837e5023420fe56a10da02b4475955b334919)
- bump n8n-nodes-base version to 1.94.1 @dependabot[bot] [`75f1653`](https://github.com/skriptfabrik/n8n-nodes/commit/75f165324f5fffe6f8be729f17c0bb02c7cf1077)
- bump typescript-eslint from 8.33.0 to 8.33.1 @dependabot[bot] [`3d83521`](https://github.com/skriptfabrik/n8n-nodes/commit/3d8352141daabb663f2bc46e5692d4647918f378)
- bump n8n-nodes-base version to 1.98.0 @dependabot[bot] [`6457f8e`](https://github.com/skriptfabrik/n8n-nodes/commit/6457f8e25f31be16cfcd20a8d25105e1e3ef3fea)
- bump @eslint/js from 9.25.1 to 9.26.0 @dependabot[bot] [`647d6c6`](https://github.com/skriptfabrik/n8n-nodes/commit/647d6c687cb096e51dcd8e5cf8edf9c5fd80204b)
- bump typescript-eslint from 8.31.1 to 8.32.0 @dependabot[bot] [`592e1c2`](https://github.com/skriptfabrik/n8n-nodes/commit/592e1c22a8841208cfba3a75606fa038eae55225)
- bump eslint from 9.30.1 to 9.31.0 @dependabot[bot] [`184143d`](https://github.com/skriptfabrik/n8n-nodes/commit/184143d8a6ff3efdda874381472e627d43505d63)
- bump eslint from 9.27.0 to 9.28.0 @dependabot[bot] [`65f0c88`](https://github.com/skriptfabrik/n8n-nodes/commit/65f0c889e87d0d05e4af676a127ed05dca5c62ac)
- update tests to match updated typings [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f1c96e0`](https://github.com/skriptfabrik/n8n-nodes/commit/f1c96e049faa88740ff0a1a67d2ac3fe59cc57e8)
- bump n8n-nodes-base version to 1.92.0 @dependabot[bot] [`b6a6f7e`](https://github.com/skriptfabrik/n8n-nodes/commit/b6a6f7eae0d35fa0153ddd1e1388c847a560b006)
- bump n8n-nodes-base version to 1.91.1 @dependabot[bot] [`f925d6b`](https://github.com/skriptfabrik/n8n-nodes/commit/f925d6b8f2f55996c24853cdc7ac3f1cf2de7c26)
- bump n8n-nodes-base version to 1.97.1 @dependabot[bot] [`bc4140f`](https://github.com/skriptfabrik/n8n-nodes/commit/bc4140f35e17fe5051cdda489abdff7599b96867)
- bump n8n-nodes-base version to 1.90.2 @dependabot[bot] [`5da0542`](https://github.com/skriptfabrik/n8n-nodes/commit/5da054242d281fdd5f6dab5873d96950696e4b84)
- bump canvas from 3.1.0 to 3.1.2 @dependabot[bot] [`33c3560`](https://github.com/skriptfabrik/n8n-nodes/commit/33c35601c82d12f9ace8005e40a9c5c9ba35ccde)
- bump n8n-workflow version to 1.93.0 @dependabot[bot] [`0f3c080`](https://github.com/skriptfabrik/n8n-nodes/commit/0f3c080e1c7d9fd84f5c965fed4ae07b4f4cc0b5)
- bump n8n-workflow version to 1.92.0 @dependabot[bot] [`6db2186`](https://github.com/skriptfabrik/n8n-nodes/commit/6db2186d671ca4958d0e9964ef495028772466fc)
- bump n8n-workflow version to 1.90.0 @dependabot[bot] [`b108574`](https://github.com/skriptfabrik/n8n-nodes/commit/b108574225fb9ae64e0664ddd2c5b014534e3918)
- bump n8n-workflow version to 1.91.0 @dependabot[bot] [`7421218`](https://github.com/skriptfabrik/n8n-nodes/commit/74212186a679283e0db7abc3b891e67a3f15f589)
- bump n8n-workflow version to 1.89.0 @dependabot[bot] [`c35abc1`](https://github.com/skriptfabrik/n8n-nodes/commit/c35abc1a982e6c054597edaeaf8cf9719e64893d)
- bump @types/jest from 29.5.12 to 30.0.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`3e955ef`](https://github.com/skriptfabrik/n8n-nodes/commit/3e955ef882adfd2bec2922097f0420fa189f5535)
- bump openapi-typescript from 7.6.1 to 7.7.1 @dependabot[bot] [`64491c7`](https://github.com/skriptfabrik/n8n-nodes/commit/64491c733f05ddedd2550fae282ce6bbbfe025a3)
- bump jest-environment-node from 30.0.2 to 30.0.4 @dependabot[bot] [`5492f10`](https://github.com/skriptfabrik/n8n-nodes/commit/5492f10bdc9fa77e45bebbaafee33196ebff5610)
- bump @types/express from 4.17.21 to 5.0.3 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`a333ed1`](https://github.com/skriptfabrik/n8n-nodes/commit/a333ed1844ceb54ad519694485d66025dc70ce9c)
- bump form-data from 4.0.2 to 4.0.3 @dependabot[bot] [`c859acc`](https://github.com/skriptfabrik/n8n-nodes/commit/c859acccf9dad6a2044e6610bf45a9ad839ec2d6)
- bump ts-jest from 29.3.4 to 29.4.0 @dependabot[bot] [`530110d`](https://github.com/skriptfabrik/n8n-nodes/commit/530110d0364a7c503c1ba280407d932a5196174c)
- bump ts-jest from 29.3.2 to 29.3.3 @dependabot[bot] [`76fa43c`](https://github.com/skriptfabrik/n8n-nodes/commit/76fa43c4a10887c25c5e50737b6b5d66ddbbf038)
- bump n8n-nodes-base version to 1.94.1 @dependabot[bot] [`727bd12`](https://github.com/skriptfabrik/n8n-nodes/commit/727bd1282fb338e8c7ea03e6324a33ea5f6e7d77)
- bump ts-jest from 29.3.3 to 29.3.4 @dependabot[bot] [`3e13156`](https://github.com/skriptfabrik/n8n-nodes/commit/3e13156d03ca6907cadf113653dde023cbd3e4e2)
- bump moment-timezone from 0.5.48 to 0.6.0 @dependabot[bot] [`8e715c8`](https://github.com/skriptfabrik/n8n-nodes/commit/8e715c821db25d4224ffff3813c3c736ca13f3dc)
- bump jest-mock-extended from 3.0.7 to 4.0.0 @dependabot[bot] [`96fa7f0`](https://github.com/skriptfabrik/n8n-nodes/commit/96fa7f0e95ea8e3e65770e0716ef0ddb450021ae)
- bump @commitlint/config-nx-scopes from 19.8.0 to 19.8.1 @dependabot[bot] [`d7d89b2`](https://github.com/skriptfabrik/n8n-nodes/commit/d7d89b2b663efe7f3854a726bc6fafed68b0d60f)
- bump jsbarcode from 3.11.6 to 3.12.1 @dependabot[bot] [`242b944`](https://github.com/skriptfabrik/n8n-nodes/commit/242b9449d8288399e37c3515747c0487a6c316c6)
- bump eslint-config-prettier from 10.1.2 to 10.1.5 @dependabot[bot] [`e1fd35a`](https://github.com/skriptfabrik/n8n-nodes/commit/e1fd35a9e76737ad1f2e9ecd48580fbab399a4fd)
- replace GitHub dependabot reviewers with codeowners [INTERN-68](https://skriptfabrik.atlassian.net/browse/INTERN-68) @MaSpeng [`72d1403`](https://github.com/skriptfabrik/n8n-nodes/commit/72d1403b7a17fd99129a58f41958a19efa7bd69c)
- bump stefanzweifel/git-auto-commit-action from 5 to 6 @dependabot[bot] [`49132a8`](https://github.com/skriptfabrik/n8n-nodes/commit/49132a8fa42d195dc7d671c9b0acd04a0bf76796)
- bump @eslint/compat from 1.3.0 to 1.3.1 @dependabot[bot] [`880ad5b`](https://github.com/skriptfabrik/n8n-nodes/commit/880ad5b0de89798d43599c4f551ad17356dfba50)
- bump @commitlint/config-conventional from 19.8.0 to 19.8.1 @dependabot[bot] [`3beefc5`](https://github.com/skriptfabrik/n8n-nodes/commit/3beefc56cfa5c07be50c059893804dc6359e087c)
- bump @types/jsonwebtoken from 9.0.6 to 9.0.10 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`2d67070`](https://github.com/skriptfabrik/n8n-nodes/commit/2d67070c91001b3e14084c4bb82056fb4705f706)
- bump @eslint/js from 9.30.1 to 9.31.0 @dependabot[bot] [`63bc970`](https://github.com/skriptfabrik/n8n-nodes/commit/63bc970aaa32bd8cc77dcb14152e095e8f673fef)
- bump @eslint/js from 9.30.0 to 9.30.1 @dependabot[bot] [`16adcdc`](https://github.com/skriptfabrik/n8n-nodes/commit/16adcdc5a5b27189eca6ab431547f5811485b6f4)
- bump prettier from 3.6.0 to 3.6.2 @dependabot[bot] [`0fab3ba`](https://github.com/skriptfabrik/n8n-nodes/commit/0fab3ba583ae2f6a498953e0b08830b286896594)
- bump @eslint/js from 9.29.0 to 9.30.0 @dependabot[bot] [`5d1ec41`](https://github.com/skriptfabrik/n8n-nodes/commit/5d1ec4184523dfca06ca07d7bc5e0c45574a1031)
- bump prettier from 3.5.3 to 3.6.0 @dependabot[bot] [`4555434`](https://github.com/skriptfabrik/n8n-nodes/commit/455543465aeebf603e6518788f299fbc7459ae86)
- bump @eslint/js from 9.28.0 to 9.29.0 @dependabot[bot] [`b7718cf`](https://github.com/skriptfabrik/n8n-nodes/commit/b7718cf452d713307261d4fbbd608e601f3c5847)
- bump @eslint/compat from 1.2.9 to 1.3.0 @dependabot[bot] [`baed5cc`](https://github.com/skriptfabrik/n8n-nodes/commit/baed5cc35567b1bcfc0e1966d212da61363208eb)
- bump @eslint/js from 9.27.0 to 9.28.0 @dependabot[bot] [`1aa040f`](https://github.com/skriptfabrik/n8n-nodes/commit/1aa040fc9f00635762e86beeb4dc21d04d579550)
- bump @eslint/js from 9.26.0 to 9.27.0 @dependabot[bot] [`d4235a6`](https://github.com/skriptfabrik/n8n-nodes/commit/d4235a6bcd9dbba49cef140ac119e997501f2f84)
- bump @eslint/compat from 1.2.8 to 1.2.9 @dependabot[bot] [`16d9e24`](https://github.com/skriptfabrik/n8n-nodes/commit/16d9e24c59a8dcbfc44346c5ca72a8c70d822ee9)
- drop deprecated eslint__js types dependency [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`7403bfd`](https://github.com/skriptfabrik/n8n-nodes/commit/7403bfd9c8abcdb3fbd8fb33facae445154007fc)
- bump n8n-workflow version to 1.96.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`dda7a88`](https://github.com/skriptfabrik/n8n-nodes/commit/dda7a88d363bac8f695bca79d1b800a28410bbe2)
- apply codeowner responsibility suggestion [INTERN-68](https://skriptfabrik.atlassian.net/browse/INTERN-68) @MaSpeng [`fd9511a`](https://github.com/skriptfabrik/n8n-nodes/commit/fd9511a0579d8db8b268f39db6433c528f1d8f7a)
- update feature references in devcontainer configuration [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`df70e90`](https://github.com/skriptfabrik/n8n-nodes/commit/df70e90100c9febf215f1cca764ae4f6b513e0f5)
- [nx migration] release-version-config-changes @github-actions[bot] [`da81739`](https://github.com/skriptfabrik/n8n-nodes/commit/da81739b6ab1edae2b2af9a7dc6c5755ce6d05ff)
- [nx migration] remove-legacy-cache @github-actions[bot] [`af4e202`](https://github.com/skriptfabrik/n8n-nodes/commit/af4e20219e22ea13676910f7414fb88517a2bf64)
- bump n8n-workflow version to 1.99.1 @dependabot[bot] [`2eafa7b`](https://github.com/skriptfabrik/n8n-nodes/commit/2eafa7b02b837b15c7f6351732f247ad89890277)
- bump node version in devcontainer to 22.17.0 @dependabot[bot] [`e1fe406`](https://github.com/skriptfabrik/n8n-nodes/commit/e1fe406dd1098a95b940eb76dc79024e6cb71ab6)
- bump node version in package.json to 22.17.0 @dependabot[bot] [`01c84ac`](https://github.com/skriptfabrik/n8n-nodes/commit/01c84ac8b4103634181208c7f07e56b8f32c1229)
- bump n8n-workflow version to 1.97.0 @dependabot[bot] [`20782bd`](https://github.com/skriptfabrik/n8n-nodes/commit/20782bd200b31296e6c3ce63e56bfdbd8fe5a77b)
- bump node version in devcontainer to 22.16.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @dependabot[bot] [`2699d5f`](https://github.com/skriptfabrik/n8n-nodes/commit/2699d5fe76ae4f2e721aaa7bba4e871ef4b2bfc5)
- bump node version in package.json to 22.16.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @dependabot[bot] [`c24588a`](https://github.com/skriptfabrik/n8n-nodes/commit/c24588ab3178ea241b8b7631df4b14a9e7180bee)
- bump node version in devcontainer to 20.19.2 @dependabot[bot] [`fed6713`](https://github.com/skriptfabrik/n8n-nodes/commit/fed6713609640911256b7e3ab845a08910b3a0ee)
- bump node version in package.json to 20.19.2 @dependabot[bot] [`cbbec8d`](https://github.com/skriptfabrik/n8n-nodes/commit/cbbec8db82116734b7124f11664135d37faee73a)
- [nx migration] 21-1-0-add-ignore-entries-for-nx-rule-files @github-actions[bot] [`446d706`](https://github.com/skriptfabrik/n8n-nodes/commit/446d706e656f758aa0311634dd451903bc2b3b6a)
- allow INTERN- as issue prefix for commit linting [INTERN-68](https://skriptfabrik.atlassian.net/browse/INTERN-68) @MaSpeng [`6efd832`](https://github.com/skriptfabrik/n8n-nodes/commit/6efd832f89d45526429d4edb8b059db4f45b66ef)

## [moco-0.3.40](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.39...moco-0.3.40)

### 👷 Continuous Integration

- update n8n version update workflow (n8n-6) @MaSpeng [`b0a3c90`](https://github.com/skriptfabrik/n8n-nodes/commit/b0a3c9034e9b5ccbe8000a1f8216e3d5c846955e)

### 🐛 Bug Fixes

- **moco:** add n8n-workflow to dev dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`4576613`](https://github.com/skriptfabrik/n8n-nodes/commit/457661337a5fcc1582039769ce0947cba3b2f4dc)
- **moco:** update version range for n8n-workflow to ^1.86.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f5be7c2`](https://github.com/skriptfabrik/n8n-nodes/commit/f5be7c24836744d5f11b9633c9b6aa5192552798)
- **moco:** bump n8n-workflow version to 1.88.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`aa70e21`](https://github.com/skriptfabrik/n8n-nodes/commit/aa70e21c658bc9f50bbd36e75066793ebb3fa196)

### 🔧 Maintenance And Housekeeping

- bump n8n-nodes-base version to 1.89.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`592a170`](https://github.com/skriptfabrik/n8n-nodes/commit/592a170dfbd9336a4e53e4f6b24384de9d4ecd97)
- bump n8n from 1.88.0 to 1.89.2 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @dependabot[bot] [`bcd0ffc`](https://github.com/skriptfabrik/n8n-nodes/commit/bcd0ffc9b62292b8db7012a8083c03299ffeccef)
- bump nx dependencies to 20.8.1 @dependabot[bot] [`3a8a5e0`](https://github.com/skriptfabrik/n8n-nodes/commit/3a8a5e051e45eb88b859d06c18953f11a2576f1d)
- bump nx dependencies to 20.8.0 @dependabot[bot] [`214a9d6`](https://github.com/skriptfabrik/n8n-nodes/commit/214a9d65f659e0b3d935147713ad49d306fa71b0)
- bump nx from 20.7.2 to 20.8.0 @dependabot[bot] [`9adbe38`](https://github.com/skriptfabrik/n8n-nodes/commit/9adbe382722e001eee47f326a1ad710f81e9767e)
- bump nx from 20.8.0 to 20.8.1 @dependabot[bot] [`7d819f5`](https://github.com/skriptfabrik/n8n-nodes/commit/7d819f5fdb566c4c2aea7fdc656f2450acb62976)
- bump @swc/core from 1.11.22 to 1.11.24 @dependabot[bot] [`d98f8cf`](https://github.com/skriptfabrik/n8n-nodes/commit/d98f8cf35c021f5cf79a97ec372ae72071500e82)
- bump @swc/core from 1.11.21 to 1.11.22 @dependabot[bot] [`f351a9b`](https://github.com/skriptfabrik/n8n-nodes/commit/f351a9b57aaea6cd10734519525d30c1db9e86bb)
- bump @types/node version to 20.17.32 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`121a3f5`](https://github.com/skriptfabrik/n8n-nodes/commit/121a3f54813dfa5cb3e8f89823f84b0ed279c310)
- bump n8n-workflow version to 1.88.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`3519221`](https://github.com/skriptfabrik/n8n-nodes/commit/351922165f5adb9b6f2d704c2ca2a56790593833)
- bump eslint from 9.24.0 to 9.25.0 @dependabot[bot] [`0d96a61`](https://github.com/skriptfabrik/n8n-nodes/commit/0d96a615aa63251d9663507dd005db608a52dc36)
- bump typescript-eslint from 8.31.0 to 8.31.1 @dependabot[bot] [`2e90a89`](https://github.com/skriptfabrik/n8n-nodes/commit/2e90a8909a00b4431f2235bace63d5a1060780a6)
- bump typescript-eslint from 8.29.1 to 8.30.1 @dependabot[bot] [`a70394e`](https://github.com/skriptfabrik/n8n-nodes/commit/a70394ec683de352d8cf7b544656c56de94664d0)
- bump @eslint/js from 9.24.0 to 9.25.0 @dependabot[bot] [`5102ca5`](https://github.com/skriptfabrik/n8n-nodes/commit/5102ca545b67a98c72bf29230fcff6b1435867e7)
- update version range for n8n-workflow to ^1.86.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`0641c81`](https://github.com/skriptfabrik/n8n-nodes/commit/0641c816a5795de959ed7d1cb3465d2da85a5ca6)
- update version range for n8n-nodes-base to ^1.87.0 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f982dce`](https://github.com/skriptfabrik/n8n-nodes/commit/f982dce3cf5cf0991e01111f56fee0ccc71012ba)

## [moco-0.3.39](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.38...moco-0.3.39)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.86.0 @dependabot[bot] [`00453d5`](https://github.com/skriptfabrik/n8n-nodes/commit/00453d5bd15e1dd9f9f7fb109c1767125de44534)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.86.1 to 1.88.0 @dependabot[bot] [`ecac782`](https://github.com/skriptfabrik/n8n-nodes/commit/ecac782d8daef9b63f725604c7db2605e655cb1c)
- bump n8n-workflow version to 1.86.0 @dependabot[bot] [`7d13b78`](https://github.com/skriptfabrik/n8n-nodes/commit/7d13b7871a2d71866613f7552c820b6e082c0bce)
- bump n8n-nodes-base version to 1.87.0 @dependabot[bot] [`4ab0206`](https://github.com/skriptfabrik/n8n-nodes/commit/4ab0206be61ae25c5bc39a162abed8567315d46a)

## [moco-0.3.38](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.37...moco-0.3.38)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.84.0 @dependabot[bot] [`e0d375d`](https://github.com/skriptfabrik/n8n-nodes/commit/e0d375d1663a3d876c31b3e1a8d2d2eec75f5207)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.85.4 to 1.86.1 @dependabot[bot] [`26ca276`](https://github.com/skriptfabrik/n8n-nodes/commit/26ca276cfd9c465aced0015b5f2800fdfdcfe13c)
- bump nx dependencies to 20.7.1 @dependabot[bot] [`eb5290c`](https://github.com/skriptfabrik/n8n-nodes/commit/eb5290c178c0112e90097d57f1002ab1e1d3241a)
- bump nx dependencies to 20.7.2 @dependabot[bot] [`9499b2b`](https://github.com/skriptfabrik/n8n-nodes/commit/9499b2b1caa4d41c56c49889ad891b982631b1fc)
- bump typescript from 5.8.2 to 5.8.3 @dependabot[bot] [`0a86289`](https://github.com/skriptfabrik/n8n-nodes/commit/0a86289edf10e6c245cf160aff6159a3437e8311)
- bump nx from 20.6.1 to 20.7.1 @dependabot[bot] [`0bcb1bd`](https://github.com/skriptfabrik/n8n-nodes/commit/0bcb1bdf31d1018026b11f5e66d83b4aba96fc68)
- bump nx from 20.7.1 to 20.7.2 @dependabot[bot] [`9b15862`](https://github.com/skriptfabrik/n8n-nodes/commit/9b15862770e2fe3a07bec21656a3a87a73c6e9c2)
- bump @swc/core from 1.11.13 to 1.11.21 @dependabot[bot] [`6dde617`](https://github.com/skriptfabrik/n8n-nodes/commit/6dde617541928ba12639a42b19087ba781f30a17)
- bump verdaccio from 6.1.1 to 6.1.2 @dependabot[bot] [`ee96dbb`](https://github.com/skriptfabrik/n8n-nodes/commit/ee96dbb0fff5b8c3abdb7190761966abdf632fc0)
- bump @types/node version to 20.17.30 @dependabot[bot] [`40439ff`](https://github.com/skriptfabrik/n8n-nodes/commit/40439ff9509591f0293dd66fcdfd899a608487b3)
- bump @swc/helpers from 0.5.15 to 0.5.17 @dependabot[bot] [`246ad6c`](https://github.com/skriptfabrik/n8n-nodes/commit/246ad6c1a8e3034657485d8e4070a782be6b7971)
- bump eslint from 9.23.0 to 9.24.0 @dependabot[bot] [`33e5bb8`](https://github.com/skriptfabrik/n8n-nodes/commit/33e5bb821cd491678859154679d9ebc965205f5b)
- bump typescript-eslint from 8.29.0 to 8.29.1 @dependabot[bot] [`c12a102`](https://github.com/skriptfabrik/n8n-nodes/commit/c12a1028f150ef14013a9a5079fddee321d3ac58)
- bump ts-jest from 29.3.0 to 29.3.1 @dependabot[bot] [`553dbc8`](https://github.com/skriptfabrik/n8n-nodes/commit/553dbc8d7e0417e9eff02ead4793bb58f8263673)
- bump eslint-config-prettier from 10.1.1 to 10.1.2 @dependabot[bot] [`01cb030`](https://github.com/skriptfabrik/n8n-nodes/commit/01cb030935be0ad9d8935aa3c7654a1e2d5809e5)
- bump n8n-nodes-base version to 1.85.1 @dependabot[bot] [`929fd1a`](https://github.com/skriptfabrik/n8n-nodes/commit/929fd1a89742fba5af9a256f2e194d9e3d3f6f86)
- bump ts-jest from 29.3.1 to 29.3.2 @dependabot[bot] [`9115f95`](https://github.com/skriptfabrik/n8n-nodes/commit/9115f9542caca2bbfb21fb79623b249e7d445852)
- bump @eslint/js from 9.23.0 to 9.24.0 @dependabot[bot] [`82dfd55`](https://github.com/skriptfabrik/n8n-nodes/commit/82dfd55890bfa1bf5457590fd2b6682c13afd3b3)
- bump @eslint/compat from 1.2.7 to 1.2.8 @dependabot[bot] [`483a2c8`](https://github.com/skriptfabrik/n8n-nodes/commit/483a2c86089ea6b945a2365b11349005a535b81f)
- bump n8n-workflow version to 1.84.0 @dependabot[bot] [`2e2097a`](https://github.com/skriptfabrik/n8n-nodes/commit/2e2097a7f9517296d2056917b3b45fb3b1f2a23d)
- bump node version in devcontainer to 20.19.0 @dependabot[bot] [`80d4a05`](https://github.com/skriptfabrik/n8n-nodes/commit/80d4a0550da53eef7caf5ea7209532d832db69b4)
- bump node version in package.json to 20.19.0 @dependabot[bot] [`3231e75`](https://github.com/skriptfabrik/n8n-nodes/commit/3231e756d99b3cf2919435eca5f2d6b9bf283175)

## [moco-0.3.37](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.36...moco-0.3.37)

### 🐛 Bug Fixes

- **moco:** exchange NodeConnectionType with NodeConnectionsType [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`a5a5962`](https://github.com/skriptfabrik/n8n-nodes/commit/a5a596207bb8feeb38bf2935c354f00a35a84dc7)
- **moco:** bump n8n-workflow version to 1.83.0 @dependabot[bot] [`e753873`](https://github.com/skriptfabrik/n8n-nodes/commit/e7538739a498a7904642f681a651bd4f9960002c)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.84.1 to 1.85.4 @dependabot[bot] [`17b724f`](https://github.com/skriptfabrik/n8n-nodes/commit/17b724f152994ab3a139f9efe26999bdc6bd5f2a)
- bump verdaccio from 6.0.5 to 6.1.1 @dependabot[bot] [`7a54f51`](https://github.com/skriptfabrik/n8n-nodes/commit/7a54f51aa46a303dbff93d93a329d49db2255aec)
- bump @swc/core from 1.11.11 to 1.11.13 @dependabot[bot] [`06940e5`](https://github.com/skriptfabrik/n8n-nodes/commit/06940e52b8e458d91630ab6f0d6421694adb6be9)
- bump @types/node version to 20.17.28 @dependabot[bot] [`03c6a32`](https://github.com/skriptfabrik/n8n-nodes/commit/03c6a32366a9d4e719e48200249e8f1e91b5cb65)
- bump typescript-eslint from 8.26.1 to 8.28.0 @dependabot[bot] [`ea65fac`](https://github.com/skriptfabrik/n8n-nodes/commit/ea65fac43d12c77bf0131c5dc84285134318b9a1)
- bump eslint from 9.22.0 to 9.23.0 @dependabot[bot] [`15cb080`](https://github.com/skriptfabrik/n8n-nodes/commit/15cb08025033165ac4f02ebe96f6af91d3777294)
- bump n8n-nodes-base version to 1.84.0 @dependabot[bot] [`e083f27`](https://github.com/skriptfabrik/n8n-nodes/commit/e083f2762c21636e0a33cad4978b28170f0f0848)
- bump n8n-workflow version to 1.83.0 @dependabot[bot] [`f8c0bfc`](https://github.com/skriptfabrik/n8n-nodes/commit/f8c0bfc5bae07a5fe5a208d744f2e323ad752fa3)

## [moco-0.3.36](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.35...moco-0.3.36)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.82.0 @dependabot[bot] [`83e09ee`](https://github.com/skriptfabrik/n8n-nodes/commit/83e09ee2639e76d01d3fcf9f6efc4b97b9e96ac3)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.83.2 to 1.84.1 @dependabot[bot] [`27af27e`](https://github.com/skriptfabrik/n8n-nodes/commit/27af27eef9d79128066daee054196847d068e92c)
- bump @types/node version to 20.17.27 @dependabot[bot] [`fff384a`](https://github.com/skriptfabrik/n8n-nodes/commit/fff384ad6408c6a7899f6dc58d74ae3021a2eb70)
- bump moment-timezone from 0.5.47 to 0.5.48 @dependabot[bot] [`1016ded`](https://github.com/skriptfabrik/n8n-nodes/commit/1016dedd85e17db4838da3670e5ad846eb239305)
- bump ts-jest from 29.2.6 to 29.3.0 @dependabot[bot] [`c798bb1`](https://github.com/skriptfabrik/n8n-nodes/commit/c798bb1f4672c68d1bfd796412cc91a3eac72267)
- bump @eslint/eslintrc from 3.3.0 to 3.3.1 @dependabot[bot] [`8af0655`](https://github.com/skriptfabrik/n8n-nodes/commit/8af0655fbcb5e2375dc11bf475b22c7af85265b6)
- bump @eslint/js from 9.22.0 to 9.23.0 @dependabot[bot] [`0d222a9`](https://github.com/skriptfabrik/n8n-nodes/commit/0d222a9760369f0e002b2dad4c56e31d4e973536)
- bump n8n-workflow version to 1.82.0 @dependabot[bot] [`81ec503`](https://github.com/skriptfabrik/n8n-nodes/commit/81ec5039163c2881a0d0dcfd32c6ea83a9e5da4d)
- bump n8n-nodes-base version to 1.83.0 @dependabot[bot] [`1be12b4`](https://github.com/skriptfabrik/n8n-nodes/commit/1be12b4355562eec7bd984b1722c2181adea8d93)

## [moco-0.3.35](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.34...moco-0.3.35)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.81.1 @dependabot[bot] [`1f205f1`](https://github.com/skriptfabrik/n8n-nodes/commit/1f205f161c984b844ef835ee79a29a3d48897292)

### 🔧 Maintenance And Housekeeping

- bump nx dependencies to 20.6.1 @dependabot[bot] [`76ae3c7`](https://github.com/skriptfabrik/n8n-nodes/commit/76ae3c71934b9c8b8ada31f3e44fbf0aebbb08db)
- bump @swc/core from 1.11.10 to 1.11.11 @dependabot[bot] [`dc76cde`](https://github.com/skriptfabrik/n8n-nodes/commit/dc76cdeef4cba823ab9b31fd6b93a563ddccada5)
- bump nx from 20.6.0 to 20.6.1 @dependabot[bot] [`0745eb9`](https://github.com/skriptfabrik/n8n-nodes/commit/0745eb9d2f92b2dece25b74c3f705fde17b8d8b6)
- bump n8n from 1.82.3 to 1.83.2 @dependabot[bot] [`d4f5710`](https://github.com/skriptfabrik/n8n-nodes/commit/d4f5710c42d0c255ebe70ed29a0ca2e160f63872)
- bump n8n-workflow version to 1.81.1 @dependabot[bot] [`2a9c40c`](https://github.com/skriptfabrik/n8n-nodes/commit/2a9c40c1bc32108fc156b0c95df2e785b46d69c2)
- bump n8n-nodes-base version to 1.82.1 @dependabot[bot] [`2dc3b43`](https://github.com/skriptfabrik/n8n-nodes/commit/2dc3b43ea7c3c993166e3c3953c75938d1a90bc1)

## [moco-0.3.34](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.33...moco-0.3.34)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.80.1 @dependabot[bot] [`dc35575`](https://github.com/skriptfabrik/n8n-nodes/commit/dc35575a8ddf7a74228acc723b0ce642c6098035)

### 🔧 Maintenance And Housekeeping

- bump nx dependencies to 20.6.0 @dependabot[bot] [`3239394`](https://github.com/skriptfabrik/n8n-nodes/commit/3239394c854dbd2a7e07a342a87b727d320348f3)
- bump n8n from 1.82.1 to 1.82.3 @dependabot[bot] [`7504429`](https://github.com/skriptfabrik/n8n-nodes/commit/7504429772cef5d0c944c2d222485cd26e5b9137)
- bump nx from 20.5.0 to 20.6.0 @dependabot[bot] [`d5f0ab6`](https://github.com/skriptfabrik/n8n-nodes/commit/d5f0ab6a661db9e9ddcba427b43b610f65b017ed)
- bump @swc/core from 1.11.8 to 1.11.10 @dependabot[bot] [`d3ed277`](https://github.com/skriptfabrik/n8n-nodes/commit/d3ed2775cd7645cc0ade15045d8b39df612d21a1)
- bump n8n-workflow version to 1.80.1 @dependabot[bot] [`1803ffc`](https://github.com/skriptfabrik/n8n-nodes/commit/1803ffc76a4a8a3084e45816a23b5616cdd741a6)
- bump n8n-nodes-base version to 1.81.2 @dependabot[bot] [`e731158`](https://github.com/skriptfabrik/n8n-nodes/commit/e731158cc9a2a52f5db41d83582a8e50565d46a8)

## [moco-0.3.33](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.32...moco-0.3.33)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.80.0 @dependabot[bot] [`302ac86`](https://github.com/skriptfabrik/n8n-nodes/commit/302ac86e3bce8481af0a051556d8ff37c8932adb)

### 🔧 Maintenance And Housekeeping

- bump nx dependencies to 20.5.0 @dependabot[bot] [`dd52dfa`](https://github.com/skriptfabrik/n8n-nodes/commit/dd52dfac781b2cd2b87cf49c07beac9f1dd72bc3)
- bump n8n from 1.81.4 to 1.82.1 @dependabot[bot] [`525c103`](https://github.com/skriptfabrik/n8n-nodes/commit/525c1035d684cf8ef2784c40f1d09cca57b0c173)
- bump typescript from 5.7.3 to 5.8.2 @dependabot[bot] [`286ce63`](https://github.com/skriptfabrik/n8n-nodes/commit/286ce631151e09e8714c686e96b803655c263bd4)
- bump nx from 20.4.6 to 20.5.0 @dependabot[bot] [`a00ba8b`](https://github.com/skriptfabrik/n8n-nodes/commit/a00ba8b978a52d1105374e40f4fa10f876ff0f72)
- bump @commitlint/cli from 19.7.1 to 19.8.0 @dependabot[bot] [`4efee21`](https://github.com/skriptfabrik/n8n-nodes/commit/4efee212141556e4efa1fddc7754af261e43dd68)
- bump @swc/core from 1.11.6 to 1.11.8 @dependabot[bot] [`b76ec5c`](https://github.com/skriptfabrik/n8n-nodes/commit/b76ec5c88dbfb447e2fdd3c2bcbda9c3b7cea6c1)
- bump @types/node version to 20.17.24 @dependabot[bot] [`610e98d`](https://github.com/skriptfabrik/n8n-nodes/commit/610e98d4b7d01d979f416237be2d903b2e13dba6)
- bump eslint from 9.21.0 to 9.22.0 @dependabot[bot] [`aed7028`](https://github.com/skriptfabrik/n8n-nodes/commit/aed70281353cdb713fa197a3ce862c201d3e8307)
- bump typescript-eslint from 8.26.0 to 8.26.1 @dependabot[bot] [`1184515`](https://github.com/skriptfabrik/n8n-nodes/commit/11845150ecdb34d72df165d58d8b4d64f8670230)
- bump @commitlint/config-nx-scopes from 19.7.1 to 19.8.0 @dependabot[bot] [`7d25890`](https://github.com/skriptfabrik/n8n-nodes/commit/7d25890daeaaa0a72b89c0d78dcea39c0c8b51bd)
- bump n8n-nodes-base version to 1.81.1 @dependabot[bot] [`6d954f2`](https://github.com/skriptfabrik/n8n-nodes/commit/6d954f2606c7948d5f3a5ab9b4754eb41970a7db)
- bump @eslint/js from 9.21.0 to 9.22.0 @dependabot[bot] [`e860d7f`](https://github.com/skriptfabrik/n8n-nodes/commit/e860d7f953063cceb0fd64804e95ac672f01036e)
- bump @commitlint/config-conventional from 19.7.1 to 19.8.0 @dependabot[bot] [`3e010b3`](https://github.com/skriptfabrik/n8n-nodes/commit/3e010b364046b063ca78ba42395c9423e0e5c892)
- bump n8n-workflow version to 1.80.0 @dependabot[bot] [`91e96f1`](https://github.com/skriptfabrik/n8n-nodes/commit/91e96f19f2aef326ad7b6fe733980e77b5e80e20)

## [moco-0.3.32](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.31...moco-0.3.32)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.79.1 @dependabot[bot] [`da98675`](https://github.com/skriptfabrik/n8n-nodes/commit/da98675bf64662cd1a6bfc9ddb145c4f26c2fa97)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.80.5 to 1.81.4 @dependabot[bot] [`8b3b349`](https://github.com/skriptfabrik/n8n-nodes/commit/8b3b349bac290ef22c5681b76c98524c2c635776)
- bump @swc/core from 1.11.5 to 1.11.6 @dependabot[bot] [`b97e9a7`](https://github.com/skriptfabrik/n8n-nodes/commit/b97e9a7dabcfeeaf1e38918e394d7cec699f5ca8)
- bump @types/node version to 20.17.23 @dependabot[bot] [`ce2946d`](https://github.com/skriptfabrik/n8n-nodes/commit/ce2946decde931266ec7c55b85ba64a4c41f5c7b)
- bump typescript-eslint from 8.25.0 to 8.26.0 @dependabot[bot] [`984de7c`](https://github.com/skriptfabrik/n8n-nodes/commit/984de7c5aa54b4c31e95ea744e1c778ae9de647f)
- bump n8n-workflow version to 1.79.1 @dependabot[bot] [`ee304c3`](https://github.com/skriptfabrik/n8n-nodes/commit/ee304c37149bbc8a040662f74d6ef5949cece8a1)
- bump n8n-nodes-base version to 1.80.3 @dependabot[bot] [`5e8baa5`](https://github.com/skriptfabrik/n8n-nodes/commit/5e8baa5924de58687605b451b0193bcd28a5fe68)

## [moco-0.3.31](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.30...moco-0.3.31)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.78.2 @dependabot[bot] [`75e5b73`](https://github.com/skriptfabrik/n8n-nodes/commit/75e5b73b709f11d4c52bef7483f559976688b2e0)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.80.3 to 1.80.5 @dependabot[bot] [`674cfc9`](https://github.com/skriptfabrik/n8n-nodes/commit/674cfc92215dbdd371f5afa19ea406e5f9980528)
- bump n8n from 1.79.3 to 1.80.3 @dependabot[bot] [`945216b`](https://github.com/skriptfabrik/n8n-nodes/commit/945216bc6b9a5eb347c78585d36c2106294d31ad)
- bump nx dependencies to 20.4.6 @dependabot[bot] [`f72a490`](https://github.com/skriptfabrik/n8n-nodes/commit/f72a490405d18fe102a577203012dbca8c4d4895)
- bump @swc/core from 1.11.1 to 1.11.5 @dependabot[bot] [`78c874e`](https://github.com/skriptfabrik/n8n-nodes/commit/78c874e0853fd8c23d023ce5e0a92247ccee0c92)
- bump @swc/core from 1.10.18 to 1.11.1 @dependabot[bot] [`3dbbe2a`](https://github.com/skriptfabrik/n8n-nodes/commit/3dbbe2a662ba80a65ae1e6c830e42b594db0aab6)
- bump nx from 20.4.5 to 20.4.6 @dependabot[bot] [`2be107b`](https://github.com/skriptfabrik/n8n-nodes/commit/2be107bb40994e27a72665c9592e286864891c85)
- bump @types/node version to 20.17.22 @dependabot[bot] [`2908f63`](https://github.com/skriptfabrik/n8n-nodes/commit/2908f63a12ee9facd4dba95043ab6a0229b13cbe)
- bump eslint from 9.20.1 to 9.21.0 @dependabot[bot] [`bbcd41c`](https://github.com/skriptfabrik/n8n-nodes/commit/bbcd41cbf866e63efb2f082deb265a838154def4)
- bump n8n from 1.79.2 to 1.79.3 @dependabot[bot] [`29557f2`](https://github.com/skriptfabrik/n8n-nodes/commit/29557f291ddf62ed0007872a39ede84ab076b17c)
- bump typescript-eslint from 8.24.1 to 8.25.0 @dependabot[bot] [`372126b`](https://github.com/skriptfabrik/n8n-nodes/commit/372126b2d5f4fa2f87fd38af6270c2bed8bd23ee)
- bump @eslint/js and @types/eslint__js @dependabot[bot] [`9a34c45`](https://github.com/skriptfabrik/n8n-nodes/commit/9a34c451d0dcba794371c011ec36bf708b9e4aeb)
- bump @eslint/eslintrc from 3.2.0 to 3.3.0 @dependabot[bot] [`0c5bbe5`](https://github.com/skriptfabrik/n8n-nodes/commit/0c5bbe595651e7dc8666a33747b132c209e46485)
- bump ts-jest from 29.2.5 to 29.2.6 @dependabot[bot] [`ffbccc7`](https://github.com/skriptfabrik/n8n-nodes/commit/ffbccc74682e92752717e3afa74a73e75a68c3d5)
- bump n8n-nodes-base version to 1.79.4 @dependabot[bot] [`d87e940`](https://github.com/skriptfabrik/n8n-nodes/commit/d87e94005781995e06dbfd10d4878ec2c46b81c4)
- bump n8n-nodes-base version to 1.79.2 @dependabot[bot] [`4913567`](https://github.com/skriptfabrik/n8n-nodes/commit/4913567ed82dca208f9c7ee2ade2bba37cee099d)
- bump prettier from 3.5.2 to 3.5.3 @dependabot[bot] [`b2897f0`](https://github.com/skriptfabrik/n8n-nodes/commit/b2897f0e7552afb1323047dfdf693a626c295b1f)
- bump @eslint/compat from 1.2.6 to 1.2.7 @dependabot[bot] [`1f9288f`](https://github.com/skriptfabrik/n8n-nodes/commit/1f9288f18aa09a61fddb698df5db323d76ce148b)
- bump prettier from 3.5.1 to 3.5.2 @dependabot[bot] [`d5cb632`](https://github.com/skriptfabrik/n8n-nodes/commit/d5cb6328792890d95a6a2bbeae2068477836c075)
- bump n8n-workflow version to 1.78.2 @dependabot[bot] [`3002177`](https://github.com/skriptfabrik/n8n-nodes/commit/3002177d76548e172390750281f55efedfbd00ea)
- bump node version in devcontainer to 20.18.3 @dependabot[bot] [`f27128b`](https://github.com/skriptfabrik/n8n-nodes/commit/f27128be6c1cb47dbe0f6edbb04c12bf77dc7a9b)
- bump node version in package.json to 20.18.3 @dependabot[bot] [`82c0137`](https://github.com/skriptfabrik/n8n-nodes/commit/82c01372893729dcd698c3ba4100064875e169c7)

## [moco-0.3.30](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.29...moco-0.3.30)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.78.1 @dependabot[bot] [`3f4c022`](https://github.com/skriptfabrik/n8n-nodes/commit/3f4c022f51d46fde69401e2ade8545e2582b3ac8)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.78.1 to 1.79.2 @dependabot[bot] [`3b199b6`](https://github.com/skriptfabrik/n8n-nodes/commit/3b199b662f6a4a870ef8bb3c45a928e685b652b0)
- bump nx dependencies to 20.4.5 @dependabot[bot] [`8f57f9d`](https://github.com/skriptfabrik/n8n-nodes/commit/8f57f9d7e61e2ab049fa64a2019a266f316fd30c)
- bump @swc/core from 1.10.17 to 1.10.18 @dependabot[bot] [`966383e`](https://github.com/skriptfabrik/n8n-nodes/commit/966383ee6c844d10cd487bf39c9e17a56d414a69)
- bump nx from 20.4.4 to 20.4.5 @dependabot[bot] [`0ae617a`](https://github.com/skriptfabrik/n8n-nodes/commit/0ae617a8c188a024a0e1c91c0bad7d7f325836d6)
- bump n8n-workflow version to 1.78.1 @dependabot[bot] [`e738fca`](https://github.com/skriptfabrik/n8n-nodes/commit/e738fcacd66cbf1313c0b282302f43d9f05b435e)
- bump n8n-nodes-base version to 1.79.1 @dependabot[bot] [`22461dc`](https://github.com/skriptfabrik/n8n-nodes/commit/22461dcda005409bd9f6e375c9be4a7842829f8b)

## [moco-0.3.29](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.28...moco-0.3.29)

### 👷 Continuous Integration

- remove subdirectory update [N8N-27](https://skriptfabrik.atlassian.net/browse/N8N-27) @MaSpeng [`2db030b`](https://github.com/skriptfabrik/n8n-nodes/commit/2db030b432c3e75b7f5f9da21a2a4f3e2a8f2ea6)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.77.0 @dependabot[bot] [`fb455bf`](https://github.com/skriptfabrik/n8n-nodes/commit/fb455bf78a46a1e2bdad370cca17d73ce90c1918)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.77.3 to 1.78.1 @dependabot[bot] [`edd78d4`](https://github.com/skriptfabrik/n8n-nodes/commit/edd78d4eba524b2f1a61eef4a2c4e0c2e1fbb997)
- bump nx dependencies to 20.4.4 @dependabot[bot] [`dac9d9c`](https://github.com/skriptfabrik/n8n-nodes/commit/dac9d9c2a1ba6b0227a7c119f8fc5ca7b9630252)
- bump @swc/core from 1.10.15 to 1.10.17 @dependabot[bot] [`4531f28`](https://github.com/skriptfabrik/n8n-nodes/commit/4531f28c4d7c2c16c12e5625ebcb33f44e46e6d8)
- bump nx from 20.4.2 to 20.4.4 @dependabot[bot] [`d95735b`](https://github.com/skriptfabrik/n8n-nodes/commit/d95735be16714d618f174bb283cc51de1c9046e6)
- bump @types/node version to 20.17.19 @dependabot[bot] [`5295cec`](https://github.com/skriptfabrik/n8n-nodes/commit/5295cec2e0f76cfb35fcc7484bfba1bf0fd044ec)
- bump typescript-eslint from 8.23.0 to 8.24.1 @dependabot[bot] [`171dd08`](https://github.com/skriptfabrik/n8n-nodes/commit/171dd084daa5b2a44977a2f4b97fde44c69db6fe)
- bump eslint from 9.20.0 to 9.20.1 @dependabot[bot] [`947f05d`](https://github.com/skriptfabrik/n8n-nodes/commit/947f05d9248cd8e82a62fe48535c175b2bd80a42)
- bump n8n-nodes-base version to 1.78.0 @dependabot[bot] [`e175c5e`](https://github.com/skriptfabrik/n8n-nodes/commit/e175c5e8327d2500509e0cbc8356ccc8a2d086cd)
- bump form-data from 4.0.1 to 4.0.2 @dependabot[bot] [`cbe00c4`](https://github.com/skriptfabrik/n8n-nodes/commit/cbe00c48d3150ecd5836216f765c1e8ab405fc8b)
- bump n8n-workflow version to 1.77.0 @dependabot[bot] [`cb210b9`](https://github.com/skriptfabrik/n8n-nodes/commit/cb210b917fd32f1a862a0efc121483a82919c6ea)
- bump prettier from 3.5.0 to 3.5.1 @dependabot[bot] [`0167ef3`](https://github.com/skriptfabrik/n8n-nodes/commit/0167ef3eb8eb509d16bb609e9f232c1e8fad4596)
- bump @eslint/js from 9.19.0 to 9.20.0 @dependabot[bot] [`76b097c`](https://github.com/skriptfabrik/n8n-nodes/commit/76b097c9fb4b9d183faa80f3910f0f374ff29231)

## [moco-0.3.28](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.27...moco-0.3.28)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.76.2 @dependabot[bot] [`4d9b001`](https://github.com/skriptfabrik/n8n-nodes/commit/4d9b001fad3c1b9b8be4853c259c9762bebd8ebd)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.76.3 to 1.77.3 @dependabot[bot] [`1424767`](https://github.com/skriptfabrik/n8n-nodes/commit/142476753a7aa2023a85fce45dffe16b34dfe618)
- bump nx dependencies to 20.4.2 @dependabot[bot] [`2550cee`](https://github.com/skriptfabrik/n8n-nodes/commit/2550ceeea80221b007e3d49be60d34bce9fd40be)
- bump @swc/core from 1.10.14 to 1.10.15 @dependabot[bot] [`bff9cd4`](https://github.com/skriptfabrik/n8n-nodes/commit/bff9cd474217f5656e015f8e0a8ef1084493cfe2)
- bump nx from 20.4.0 to 20.4.2 @dependabot[bot] [`42b8124`](https://github.com/skriptfabrik/n8n-nodes/commit/42b8124595ba1d9cdae70644dd217f0a35afe38e)
- bump eslint from 9.19.0 to 9.20.0 @dependabot[bot] [`52be956`](https://github.com/skriptfabrik/n8n-nodes/commit/52be9565473fa4ed386a03c9c7e7069870567484)
- bump n8n-nodes-base version to 1.77.2 @dependabot[bot] [`63d6103`](https://github.com/skriptfabrik/n8n-nodes/commit/63d6103df1410e725bd519db268f8740ab72a59a)
- bump n8n-workflow version to 1.76.2 @dependabot[bot] [`1be9277`](https://github.com/skriptfabrik/n8n-nodes/commit/1be927779bd2f7f895c0e7d942c835e051ae2a09)
- bump prettier from 3.4.2 to 3.5.0 @dependabot[bot] [`d6bebd3`](https://github.com/skriptfabrik/n8n-nodes/commit/d6bebd3f2f2c3bb3d7eda3f0d250927ac1b8c198)

## [moco-0.3.27](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.26...moco-0.3.27)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.75.1 @dependabot[bot] [`77b09d8`](https://github.com/skriptfabrik/n8n-nodes/commit/77b09d8a9480229b54f48ec9f1011b95678b48e9)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.76.2 to 1.76.3 @dependabot[bot] [`d221f3a`](https://github.com/skriptfabrik/n8n-nodes/commit/d221f3afd51580299f3901f736ace576bd3bbca9)
- bump @swc/core from 1.10.12 to 1.10.14 @dependabot[bot] [`f5f2912`](https://github.com/skriptfabrik/n8n-nodes/commit/f5f2912d0c40af90d723dc668128a6b05af17d47)
- bump @types/node version to 20.17.17 @dependabot[bot] [`44a0f45`](https://github.com/skriptfabrik/n8n-nodes/commit/44a0f45ecb89652d32db5e6134dd9ab5bfa44fec)
- bump @commitlint/cli from 19.6.1 to 19.7.1 @dependabot[bot] [`fc8c804`](https://github.com/skriptfabrik/n8n-nodes/commit/fc8c804d27756f6742f633ad129d25ed2b56ded9)
- bump typescript-eslint from 8.22.0 to 8.23.0 @dependabot[bot] [`eea4721`](https://github.com/skriptfabrik/n8n-nodes/commit/eea47211b7d8e7ac617665b0e38d37746922b53f)
- bump n8n from 1.76.1 to 1.76.2 @dependabot[bot] [`8b8d4ef`](https://github.com/skriptfabrik/n8n-nodes/commit/8b8d4efa517ee4f72c12780033af291aa790caf4)
- bump openapi-typescript from 7.6.0 to 7.6.1 @dependabot[bot] [`d2391f0`](https://github.com/skriptfabrik/n8n-nodes/commit/d2391f054d86cf16dcfb23da09355c41c1d35f7a)
- bump n8n-workflow version to 1.75.1 @dependabot[bot] [`aaaaf5f`](https://github.com/skriptfabrik/n8n-nodes/commit/aaaaf5f0255c0c70100f149592d57343afe1dcaf)
- bump @eslint/compat from 1.2.5 to 1.2.6 @dependabot[bot] [`148f067`](https://github.com/skriptfabrik/n8n-nodes/commit/148f067c01083b96eee5e4144db4407b87445823)
- bump @commitlint/config-nx-scopes from 19.5.0 to 19.7.1 @dependabot[bot] [`0fdbf71`](https://github.com/skriptfabrik/n8n-nodes/commit/0fdbf71b60a3072acca2040080486366a57815cf)
- bump @commitlint/config-conventional from 19.6.0 to 19.7.1 @dependabot[bot] [`a42844b`](https://github.com/skriptfabrik/n8n-nodes/commit/a42844bdfb3b6a2eefb35e622943a05244f8485e)
- bump n8n-nodes-base version to 1.76.1 @dependabot[bot] [`6b0f01c`](https://github.com/skriptfabrik/n8n-nodes/commit/6b0f01c784896d3a5ac91a65f0a0673bcc72d102)

## [moco-0.3.26](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.25...moco-0.3.26)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.75.0 @dependabot[bot] [`a9ed050`](https://github.com/skriptfabrik/n8n-nodes/commit/a9ed050b3c262655486ba9171621611290c40bc7)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.75.2 to 1.76.1 @dependabot[bot] [`0c04d9a`](https://github.com/skriptfabrik/n8n-nodes/commit/0c04d9a7ec1f535f007e8e6afcdf050776f1f1be)
- bump nx dependencies to 20.4.0 @dependabot[bot] [`42a78c1`](https://github.com/skriptfabrik/n8n-nodes/commit/42a78c1be2aeac4abbdc78698b982408a6fcafde)
- bump nx dependencies to 20.3.3 @dependabot[bot] [`c961606`](https://github.com/skriptfabrik/n8n-nodes/commit/c961606e16790eaf57cafa5fdb4395c3823e2b2d)
- bump nx from 20.3.2 to 20.3.3 @dependabot[bot] [`59e607b`](https://github.com/skriptfabrik/n8n-nodes/commit/59e607b8c0e563620b83683ffc3840cc072633f4)
- bump @swc/core from 1.10.9 to 1.10.11 @dependabot[bot] [`ef275f2`](https://github.com/skriptfabrik/n8n-nodes/commit/ef275f2a106759bffc89012f4dc112fd1e32a8e0)
- bump nx from 20.3.3 to 20.4.0 @dependabot[bot] [`d0e6ff7`](https://github.com/skriptfabrik/n8n-nodes/commit/d0e6ff715f73f859cbdddaf42e04b4cb2f6c8ab4)
- bump @swc/core from 1.10.11 to 1.10.12 @dependabot[bot] [`1dbecb6`](https://github.com/skriptfabrik/n8n-nodes/commit/1dbecb650d97cfca534c28e0ddf7798d053579fe)
- bump eslint from 9.18.0 to 9.19.0 @dependabot[bot] [`a17daa6`](https://github.com/skriptfabrik/n8n-nodes/commit/a17daa635c1aef7bbc16f33e2801fcdea97d49c7)
- bump typescript-eslint from 8.21.0 to 8.22.0 @dependabot[bot] [`078fa93`](https://github.com/skriptfabrik/n8n-nodes/commit/078fa93c0807deb97413964f7fade9f0247d0c28)
- bump openapi-typescript from 7.5.2 to 7.6.0 @dependabot[bot] [`9ec135b`](https://github.com/skriptfabrik/n8n-nodes/commit/9ec135b01e7b0fd7cd9ff41ea8999b77fb1e1191)
- bump moment-timezone from 0.5.46 to 0.5.47 @dependabot[bot] [`9f36f8f`](https://github.com/skriptfabrik/n8n-nodes/commit/9f36f8f15be19615dcd802e5ac3b1a3ea504f311)
- bump n8n-nodes-base version to 1.76.0 @dependabot[bot] [`b54e499`](https://github.com/skriptfabrik/n8n-nodes/commit/b54e4994d5e05e3286b4ebf1a7272570243a7a35)
- bump n8n-workflow version to 1.75.0 @dependabot[bot] [`50e8c27`](https://github.com/skriptfabrik/n8n-nodes/commit/50e8c2722ae0dee3c3e835416674fecf68283bae)
- bump @eslint/js from 9.18.0 to 9.19.0 @dependabot[bot] [`d07fd89`](https://github.com/skriptfabrik/n8n-nodes/commit/d07fd892607e546236da3a8891a28aef90dfb949)
- bump node version in devcontainer to 20.18.2 @dependabot[bot] [`e6823d3`](https://github.com/skriptfabrik/n8n-nodes/commit/e6823d32e22a09cfe9bf3c90f6e5deec1a1fdef8)
- bump node version in package.json to 20.18.2 @dependabot[bot] [`64a0ca1`](https://github.com/skriptfabrik/n8n-nodes/commit/64a0ca18107002f60a913a92368a043cb05a99d7)

## [moco-0.3.25](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.24...moco-0.3.25)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.74.0 @dependabot[bot] [`3de1166`](https://github.com/skriptfabrik/n8n-nodes/commit/3de1166a8af9e37e5f2f3751a158453d703115ba)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.74.2 to 1.74.3 @dependabot[bot] [`7fb3e77`](https://github.com/skriptfabrik/n8n-nodes/commit/7fb3e7756acfba8780befe35565a3cacc0faa3b4)
- bump nx from 20.3.1 to 20.3.2 @dependabot[bot] [`b3c383e`](https://github.com/skriptfabrik/n8n-nodes/commit/b3c383e56c25a405b74120a9d7db03d4cce5d3f9)
- bump nx dependencies to 20.3.2 @dependabot[bot] [`42a4e9c`](https://github.com/skriptfabrik/n8n-nodes/commit/42a4e9cf8ae28b7e5d14df3a164698a981fe8374)
- bump n8n from 1.74.3 to 1.75.2 @dependabot[bot] [`a32c4df`](https://github.com/skriptfabrik/n8n-nodes/commit/a32c4df397aa12fab6845b54d8f191efc6bd14fd)
- bump n8n-workflow version to 1.74.0 @dependabot[bot] [`3505d2b`](https://github.com/skriptfabrik/n8n-nodes/commit/3505d2b601e1a307471059081aa3fbcd1d86e281)
- bump @swc/core from 1.10.8 to 1.10.9 @dependabot[bot] [`26b61bd`](https://github.com/skriptfabrik/n8n-nodes/commit/26b61bd2a40c8250d6bfd44673d4dfea73747e12)
- bump @swc/core from 1.10.7 to 1.10.8 @dependabot[bot] [`0418f6b`](https://github.com/skriptfabrik/n8n-nodes/commit/0418f6b6e2a5d79255d0bdc7ae0f282bfb7fd5e0)
- bump @types/node version to 20.17.16 @dependabot[bot] [`86ad776`](https://github.com/skriptfabrik/n8n-nodes/commit/86ad776cbc0cb9b922c83f88658a636ec64a259a)
- bump typescript-eslint from 8.20.0 to 8.21.0 @dependabot[bot] [`bd99271`](https://github.com/skriptfabrik/n8n-nodes/commit/bd99271759103399ebffe3df2dc9c72702098ba5)
- bump n8n-nodes-base version to 1.74.2 @dependabot[bot] [`c4f2bd2`](https://github.com/skriptfabrik/n8n-nodes/commit/c4f2bd2702d05532fbb3cb87dc5a90d91df4b510)
- bump n8n-nodes-base version to 1.75.2 @dependabot[bot] [`ae4a50e`](https://github.com/skriptfabrik/n8n-nodes/commit/ae4a50ece5452a6901c15e71a5e3b1aca9627cae)

## [moco-0.3.24](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.23...moco-0.3.24)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.73.0 @dependabot[bot] [`383378e`](https://github.com/skriptfabrik/n8n-nodes/commit/383378e3d9dbd7b17513534b4bfe40929d2ad04d)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.73.1 to 1.74.2 @dependabot[bot] [`e5dd336`](https://github.com/skriptfabrik/n8n-nodes/commit/e5dd336a99c0e62e7632685c09666103bb479113)
- bump @types/node version to 20.17.14 @dependabot[bot] [`1521528`](https://github.com/skriptfabrik/n8n-nodes/commit/1521528207438ffa3a5a9e434c31f9bb8a087dfe)
- bump typescript-eslint from 8.19.1 to 8.20.0 @dependabot[bot] [`aee2211`](https://github.com/skriptfabrik/n8n-nodes/commit/aee2211a5bee31caa25f86c0a87ce570bdd30aec)
- bump n8n-workflow version to 1.73.0 @dependabot[bot] [`79d04e8`](https://github.com/skriptfabrik/n8n-nodes/commit/79d04e848789ce40e87e98d97d1acd976bc73936)
- bump n8n-nodes-base version to 1.74.1 @dependabot[bot] [`d9476d1`](https://github.com/skriptfabrik/n8n-nodes/commit/d9476d1ee64da884eeb2b4868f87d365f84667de)
- bump node version in devcontainer to 20.18.1 @dependabot[bot] [`5b07028`](https://github.com/skriptfabrik/n8n-nodes/commit/5b0702888a7f5589415ce138ae899388a957d628)
- bump node version in package.json to 20.18.1 @dependabot[bot] [`c6179bf`](https://github.com/skriptfabrik/n8n-nodes/commit/c6179bff375a288e9b2c98de5a3fbf5636a732ba)

## [moco-0.3.23](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.22...moco-0.3.23)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.72.0 @dependabot[bot] [`881064b`](https://github.com/skriptfabrik/n8n-nodes/commit/881064b96c2a47420fe3d2cf7a07da2480f4df8d)

### 🔧 Maintenance And Housekeeping

- bump nx dependencies to 20.3.1 @dependabot[bot] [`31bc162`](https://github.com/skriptfabrik/n8n-nodes/commit/31bc1624fc50beed548f56a2ecd4778b4e9d79ac)
- bump typescript from 5.7.2 to 5.7.3 @dependabot[bot] [`0925a37`](https://github.com/skriptfabrik/n8n-nodes/commit/0925a37d767df8c62638f6571f230b99f7aff93b)
- bump @swc/core from 1.10.4 to 1.10.7 @dependabot[bot] [`a82960d`](https://github.com/skriptfabrik/n8n-nodes/commit/a82960d5f0d81ec814f5a3f5f6f605ec5e2ae748)
- bump @swc/core from 1.10.1 to 1.10.4 @dependabot[bot] [`38b7b37`](https://github.com/skriptfabrik/n8n-nodes/commit/38b7b37eddc7d5e062e979c3b7557f118a8105e8)
- bump typescript-eslint from 8.19.0 to 8.19.1 @dependabot[bot] [`63f8a94`](https://github.com/skriptfabrik/n8n-nodes/commit/63f8a94e85f29a7850d2bad8b017e1ecda673d4c)
- bump nx from 20.3.0 to 20.3.1 @dependabot[bot] [`8c389ca`](https://github.com/skriptfabrik/n8n-nodes/commit/8c389ca8422075a52b1f8510fe0468c28b4ad135)
- bump n8n from 1.72.1 to 1.73.1 @dependabot[bot] [`0526e7f`](https://github.com/skriptfabrik/n8n-nodes/commit/0526e7ff53800f6f741e308b69f43a6ef54d017e)
- bump typescript-eslint from 8.18.2 to 8.19.0 @dependabot[bot] [`fb4b225`](https://github.com/skriptfabrik/n8n-nodes/commit/fb4b2251b4bc6b8eb8949611baa38f1653067b66)
- bump @types/node version to 20.17.12 @dependabot[bot] [`45fbd6a`](https://github.com/skriptfabrik/n8n-nodes/commit/45fbd6a00dfde9f47a09fe7fc919ef8998404bd7)
- bump openapi-typescript from 7.4.4 to 7.5.1 @dependabot[bot] [`5dec134`](https://github.com/skriptfabrik/n8n-nodes/commit/5dec13423a04e3ce6e5cd162747ca23f77c57110)
- bump eslint from 9.17.0 to 9.18.0 @dependabot[bot] [`7a9df81`](https://github.com/skriptfabrik/n8n-nodes/commit/7a9df815083130faf9fece3493474707fe473537)
- bump openapi-typescript from 7.5.1 to 7.5.2 @dependabot[bot] [`5ba26f7`](https://github.com/skriptfabrik/n8n-nodes/commit/5ba26f79335eeafe06f40372257063d58216d95c)
- bump n8n-nodes-base version to 1.73.1 @dependabot[bot] [`183fe01`](https://github.com/skriptfabrik/n8n-nodes/commit/183fe011247ec65bda73e93e8e6e8182c64cc264)
- bump @eslint/js from 9.17.0 to 9.18.0 @dependabot[bot] [`c399bd7`](https://github.com/skriptfabrik/n8n-nodes/commit/c399bd71d20f545c706ca43f414650ad0f259ab0)
- bump @eslint/compat from 1.2.4 to 1.2.5 @dependabot[bot] [`b083277`](https://github.com/skriptfabrik/n8n-nodes/commit/b083277755727a452fa20afa60c4926e508721a1)
- bump n8n-workflow version to 1.72.0 @dependabot[bot] [`9230d26`](https://github.com/skriptfabrik/n8n-nodes/commit/9230d26c81153018e93691c920f09b14f8b06c7a)

## [moco-0.3.22](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.21...moco-0.3.22)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.71.1 @dependabot[bot] [`67c565c`](https://github.com/skriptfabrik/n8n-nodes/commit/67c565c739b2895427ab95d538444f6bbc081183)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.71.3 to 1.72.1 @dependabot[bot] [`4b57edd`](https://github.com/skriptfabrik/n8n-nodes/commit/4b57eddb7fbfc34bbca369b53f4282001ea01b02)
- bump nx dependencies to 20.3.0 @dependabot[bot] [`3fe1426`](https://github.com/skriptfabrik/n8n-nodes/commit/3fe14264027ba8a827e19c44d23be9a2cf691dc5)
- bump nx from 20.2.2 to 20.3.0 @dependabot[bot] [`efbc3b4`](https://github.com/skriptfabrik/n8n-nodes/commit/efbc3b485dfb09210f4bba79b747aee957f724ab)
- bump typescript-eslint from 8.18.0 to 8.18.2 @dependabot[bot] [`0215d82`](https://github.com/skriptfabrik/n8n-nodes/commit/0215d829fb3067f460963db8e8d8312bf1dd71b4)
- bump n8n-workflow version to 1.71.1 @dependabot[bot] [`2e03210`](https://github.com/skriptfabrik/n8n-nodes/commit/2e03210f36891c2d223f0d2ab88bca5277202ebc)
- bump n8n-nodes-base version to 1.72.1 @dependabot[bot] [`5ecf146`](https://github.com/skriptfabrik/n8n-nodes/commit/5ecf146699ab4dc15693aeed42758784e3252d5b)

## [moco-0.3.21](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.20...moco-0.3.21)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.70.1 @dependabot[bot] [`d02fec7`](https://github.com/skriptfabrik/n8n-nodes/commit/d02fec73a74d171828432fcaf3d82d50e255b2eb)

### 🔧 Maintenance And Housekeeping

- bump @commitlint/cli from 19.6.0 to 19.6.1 @dependabot[bot] [`79d21c5`](https://github.com/skriptfabrik/n8n-nodes/commit/79d21c5786c37810047318134cf4c5ea919fcc9a)
- bump eslint from 9.16.0 to 9.17.0 @dependabot[bot] [`862179f`](https://github.com/skriptfabrik/n8n-nodes/commit/862179f01158c34f4bac41e441ab3b31e4d6c759)
- bump n8n from 1.71.2 to 1.71.3 @dependabot[bot] [`0affd2f`](https://github.com/skriptfabrik/n8n-nodes/commit/0affd2fc4ae9191d68dbbaac8941e802f9550d01)
- bump @eslint/js from 9.16.0 to 9.17.0 @dependabot[bot] [`d5c20d4`](https://github.com/skriptfabrik/n8n-nodes/commit/d5c20d42b1ae9ef7f2d4a1cc6df4eb363a3c6500)
- bump n8n-workflow version to 1.70.1 @dependabot[bot] [`f58e4c5`](https://github.com/skriptfabrik/n8n-nodes/commit/f58e4c5212fd32c53a0be719acc501c3dfe54bbc)
- bump n8n-nodes-base version to 1.71.3 @dependabot[bot] [`3654532`](https://github.com/skriptfabrik/n8n-nodes/commit/365453238e780887c06703b2c01a25759f122c17)

## [moco-0.3.20](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.19...moco-0.3.20)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.70.0 @dependabot[bot] [`1d21f77`](https://github.com/skriptfabrik/n8n-nodes/commit/1d21f77a6d8b768a756f9cfb8bcd4ff9860f11f6)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.70.3 to 1.71.2 @dependabot[bot] [`81db234`](https://github.com/skriptfabrik/n8n-nodes/commit/81db234a5ba7d12a27fbc999756e6de6fc2f35b6)
- bump nx dependencies to 20.2.1 @dependabot[bot] [`539e315`](https://github.com/skriptfabrik/n8n-nodes/commit/539e31558596741573e98957abe0825ddc5e9f0a)
- bump nx dependencies to 20.2.2 @dependabot[bot] [`b74afc2`](https://github.com/skriptfabrik/n8n-nodes/commit/b74afc2f4d06805d5d02e09035b2ac1fbaef62f0)
- bump @swc/core from 1.10.0 to 1.10.1 @dependabot[bot] [`b41f2df`](https://github.com/skriptfabrik/n8n-nodes/commit/b41f2df9fafee91a780e4e96e83c45c6611613a0)
- bump nx from 20.2.1 to 20.2.2 @dependabot[bot] [`4dea1f5`](https://github.com/skriptfabrik/n8n-nodes/commit/4dea1f5e97b1b11f19849b215cb6f8d89e386d3b)
- bump nx from 20.1.4 to 20.2.1 @dependabot[bot] [`79d8dec`](https://github.com/skriptfabrik/n8n-nodes/commit/79d8dec0ee0042567d4ec497d6ea7c1b41ec527c)
- bump @types/node version to 20.17.10 @dependabot[bot] [`f3a9f79`](https://github.com/skriptfabrik/n8n-nodes/commit/f3a9f79fb717ffaaf1c111151faf910057c6f0a7)
- bump typescript-eslint from 8.17.0 to 8.18.0 @dependabot[bot] [`9144526`](https://github.com/skriptfabrik/n8n-nodes/commit/91445266925567074a1edf5595f31971565edf65)
- bump n8n-workflow version to 1.70.0 @dependabot[bot] [`31e302f`](https://github.com/skriptfabrik/n8n-nodes/commit/31e302f49ac0b1aef96c285e5a13562241cdb5cc)
- bump n8n-nodes-base version to 1.71.2 @dependabot[bot] [`c413f85`](https://github.com/skriptfabrik/n8n-nodes/commit/c413f85a0ed3f8907eea8bc6bb86ca9d55de40d5)

## [moco-0.3.19](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.18...moco-0.3.19)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.69.0 @dependabot[bot] [`f59b713`](https://github.com/skriptfabrik/n8n-nodes/commit/f59b713d80f1bc877eb4b2346e3aba1b5199fb92)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.69.2 to 1.70.3 @dependabot[bot] [`b0ef386`](https://github.com/skriptfabrik/n8n-nodes/commit/b0ef3862e23157b4949faba3df03081b640c7045)
- bump nx dependencies to 20.1.4 @dependabot[bot] [`0d84a5b`](https://github.com/skriptfabrik/n8n-nodes/commit/0d84a5b69f39d5d24548348f2032c7c09e4fa219)
- bump @swc/core from 1.9.3 to 1.10.0 @dependabot[bot] [`4e489fb`](https://github.com/skriptfabrik/n8n-nodes/commit/4e489fb691082271332b5174d978e97d5a7bab89)
- bump nx from 20.1.3 to 20.1.4 @dependabot[bot] [`2303b49`](https://github.com/skriptfabrik/n8n-nodes/commit/2303b49d6265d092b98de4b578298593415bc571)
- bump eslint from 9.14.0 to 9.16.0 @dependabot[bot] [`ba69697`](https://github.com/skriptfabrik/n8n-nodes/commit/ba69697fa502e4512ad415556e68d55bc23c6f7c)
- bump typescript-eslint from 8.15.0 to 8.16.0 @dependabot[bot] [`2e65db6`](https://github.com/skriptfabrik/n8n-nodes/commit/2e65db6b58410eb008eb78618c2cf57e82223b48)
- bump typescript-eslint from 8.16.0 to 8.17.0 @dependabot[bot] [`373ac62`](https://github.com/skriptfabrik/n8n-nodes/commit/373ac62e8f664ac11b801c59a777740856d73701)
- bump n8n-nodes-base version to 1.70.1 @dependabot[bot] [`3f625c0`](https://github.com/skriptfabrik/n8n-nodes/commit/3f625c05595f89e581b0b86bd2b8a92e47999f64)
- bump prettier from 3.4.1 to 3.4.2 @dependabot[bot] [`ec41e7a`](https://github.com/skriptfabrik/n8n-nodes/commit/ec41e7a30c23c4ccb7bc9a77423e0a67200ac7a3)
- bump @eslint/compat from 1.2.3 to 1.2.4 @dependabot[bot] [`b0553e0`](https://github.com/skriptfabrik/n8n-nodes/commit/b0553e0747b571bc9a135153a53c51c8d656fefa)
- bump @eslint/js from 9.15.0 to 9.16.0 @dependabot[bot] [`8032f63`](https://github.com/skriptfabrik/n8n-nodes/commit/8032f636dd9c01777f56ffe36991d3ef3777f943)
- bump n8n-workflow version to 1.69.0 @dependabot[bot] [`2e40718`](https://github.com/skriptfabrik/n8n-nodes/commit/2e40718c7b83e26fca1b81e84a8a290be73ca69b)

## [moco-0.3.18](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.17...moco-0.3.18)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.68.0 @dependabot[bot] [`9e26e0d`](https://github.com/skriptfabrik/n8n-nodes/commit/9e26e0daa226cc8522839a5e5703d2e985fb0c8f)

### 🔧 Maintenance And Housekeeping

- bump @types/node version to 20.17.9 @dependabot[bot] [`8255650`](https://github.com/skriptfabrik/n8n-nodes/commit/82556502c9335d54ca2d536ef714cac57c512dd5)
- bump n8n from 1.68.0 to 1.69.2 @dependabot[bot] [`0465744`](https://github.com/skriptfabrik/n8n-nodes/commit/0465744142ad747129fade58385afba84e4ac76a)
- bump verdaccio from 5.32.2 to 5.33.0 @dependabot[bot] [`375f5cd`](https://github.com/skriptfabrik/n8n-nodes/commit/375f5cd163c7e1a87d5f7772ddf131b6e57abe95)
- bump @commitlint/config-conventional from 19.5.0 to 19.6.0 @dependabot[bot] [`5cbdd6d`](https://github.com/skriptfabrik/n8n-nodes/commit/5cbdd6deee8b737e695e14b68adf2d9e8e083c64)
- bump openapi-typescript from 7.4.3 to 7.4.4 @dependabot[bot] [`311af09`](https://github.com/skriptfabrik/n8n-nodes/commit/311af097927dd4b18b14d65f8044b86134ab0ba5)
- bump prettier from 3.3.3 to 3.4.1 @dependabot[bot] [`db74a44`](https://github.com/skriptfabrik/n8n-nodes/commit/db74a446de4ad80e865ea4792d153ec14eee856a)
- bump n8n-workflow version to 1.68.0 @dependabot[bot] [`bc14b62`](https://github.com/skriptfabrik/n8n-nodes/commit/bc14b6234ef1e43278f58b96abd050363b154e5e)
- bump n8n-nodes-base version to 1.69.0 @dependabot[bot] [`f26f282`](https://github.com/skriptfabrik/n8n-nodes/commit/f26f28266cbe66446b9bbb8fbc8075bdca1c431c)

## [moco-0.3.17](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.16...moco-0.3.17)

### 👷 Continuous Integration

- remove obsolete groups configuration from dependabot [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`a71291f`](https://github.com/skriptfabrik/n8n-nodes/commit/a71291fe99d0671aed913c4f09bf5c537974d2db)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.67.0 @MaSpeng [`23ae846`](https://github.com/skriptfabrik/n8n-nodes/commit/23ae846f09dde0859c807afbfdab1bde2ac5af37)

### 🔧 Maintenance And Housekeeping

- bump nx dependencies to 20.1.3 @dependabot[bot] [`b76c088`](https://github.com/skriptfabrik/n8n-nodes/commit/b76c088e639b129fbbe53e27bbdec1e5c7be30fe)
- bump typescript from 5.6.3 to 5.7.2 @dependabot[bot] [`953a0ad`](https://github.com/skriptfabrik/n8n-nodes/commit/953a0ad71b5a24575dafe1fb27f592314d947320)
- bump nx dependencies to 20.1.2 @dependabot[bot] [`a3955e0`](https://github.com/skriptfabrik/n8n-nodes/commit/a3955e0601c88cdee2b9709ce878fa0963bb086b)
- bump @swc/core from 1.9.2 to 1.9.3 @dependabot[bot] [`772be63`](https://github.com/skriptfabrik/n8n-nodes/commit/772be63ee77843972bc5f9ed46851d55d8c3a90d)
- bump nx from 20.1.2 to 20.1.3 @dependabot[bot] [`48607b4`](https://github.com/skriptfabrik/n8n-nodes/commit/48607b4b0e193624345b8eb65c134bd4aedbfe29)
- bump nx from 20.0.12 to 20.1.2 @dependabot[bot] [`d81f1a4`](https://github.com/skriptfabrik/n8n-nodes/commit/d81f1a4666f240403ed7637d3b38096dc12bcd22)
- bump @types/node version to 20.17.7 @MaSpeng [`a874133`](https://github.com/skriptfabrik/n8n-nodes/commit/a874133527ae38694b93496e5732f06d32353115)
- bump n8n from 1.67.1 to 1.68.0 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`cb45874`](https://github.com/skriptfabrik/n8n-nodes/commit/cb45874571d0c8797b41410071f3bc3cc0c6f478)
- bump typescript-eslint from 8.12.1 to 8.15.0 @dependabot[bot] [`84e4d0a`](https://github.com/skriptfabrik/n8n-nodes/commit/84e4d0af4aa6ff3f165fc1274bed9ff471d692db)
- bump tslib from 2.8.0 to 2.8.1 @dependabot[bot] [`730add4`](https://github.com/skriptfabrik/n8n-nodes/commit/730add40e539df1962f6722f359e658e04b4e357)
- bump @eslint/eslintrc from 3.1.0 to 3.2.0 @dependabot[bot] [`4bc22c2`](https://github.com/skriptfabrik/n8n-nodes/commit/4bc22c2e0e2cf83088bf6cbfa4355ec23fedfc0a)
- bump @commitlint/cli from 19.5.0 to 19.6.0 @dependabot[bot] [`3374d3a`](https://github.com/skriptfabrik/n8n-nodes/commit/3374d3a2e52a3f3b0dd04263e1da883e94e39cf9)
- bump @eslint/compat from 1.2.2 to 1.2.3 @dependabot[bot] [`ff16a0e`](https://github.com/skriptfabrik/n8n-nodes/commit/ff16a0e4f265e39ef5d4e1934870f0dd5da4874c)
- bump @eslint/js from 9.14.0 to 9.15.0 @dependabot[bot] [`7639a3c`](https://github.com/skriptfabrik/n8n-nodes/commit/7639a3ca407de5c95b12edcd39959dcdc0f2a095)
- bump n8n-workflow version to 1.67.0 @MaSpeng [`232edd6`](https://github.com/skriptfabrik/n8n-nodes/commit/232edd64b09bdba465dc1eb1adf738943b7f0363)
- bump n8n-nodes-base version to 1.68.0 @MaSpeng [`5dbeeb3`](https://github.com/skriptfabrik/n8n-nodes/commit/5dbeeb3a6276d26cf82c8bf68c5c08a051cc8136)

## [moco-0.3.16](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.15...moco-0.3.16)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.66.0 @MaSpeng [`85f0ce2`](https://github.com/skriptfabrik/n8n-nodes/commit/85f0ce2d91b43e8e515a3c123718a3ceea72fcb7)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.64.3 to 1.67.1 @dependabot[bot] [`bc29cb8`](https://github.com/skriptfabrik/n8n-nodes/commit/bc29cb860dcc990bb05da9824485ed7e2b12b7f5)
- bump nx dependencies to 20.0.12 @dependabot[bot] [`03e4e8a`](https://github.com/skriptfabrik/n8n-nodes/commit/03e4e8a3cafdfa46328256a35cf02a9019870943)
- bump nx from 20.0.6 to 20.0.12 @dependabot[bot] [`c6a3b60`](https://github.com/skriptfabrik/n8n-nodes/commit/c6a3b604e1387cfaf89984924c1d9b78b202521d)
- bump @swc/core from 1.8.0 to 1.9.2 @dependabot[bot] [`d9ffb14`](https://github.com/skriptfabrik/n8n-nodes/commit/d9ffb14cfed91b5d5a787c1d6e49306128f34503)
- bump @swc/helpers from 0.5.13 to 0.5.15 @dependabot[bot] [`caa19c6`](https://github.com/skriptfabrik/n8n-nodes/commit/caa19c6f6d1b4adf034760eca1735dc2dd51aeb6)
- bump openapi-typescript from 7.4.2 to 7.4.3 @dependabot[bot] [`6e96719`](https://github.com/skriptfabrik/n8n-nodes/commit/6e96719961cbf4c556d93e77355746fc166427b3)
- bump n8n-workflow version to 1.66.0 @MaSpeng [`a2ce9df`](https://github.com/skriptfabrik/n8n-nodes/commit/a2ce9df3c03d2c80eebbeba751a07a04a9ad8411)
- bump n8n-nodes-base version to 1.67.0 @MaSpeng [`5acf2ee`](https://github.com/skriptfabrik/n8n-nodes/commit/5acf2ee1c357e85db1ac0aa47e3345e00af6db43)
- bump @types/node version to 20.17.6 @MaSpeng [`8fd1bd1`](https://github.com/skriptfabrik/n8n-nodes/commit/8fd1bd15f8cf5c2eaba6d3a896bc786367bb7c81)

## [moco-0.3.15](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.14...moco-0.3.15)

### 👷 Continuous Integration

- allow manual workflow dispatch for a n8n dependency update [N8N-25](https://skriptfabrik.atlassian.net/browse/N8N-25) @MaSpeng [`fa1eb1c`](https://github.com/skriptfabrik/n8n-nodes/commit/fa1eb1c2d75803cd779606f103bddcbb94c0b705)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.63.0 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`452ebdb`](https://github.com/skriptfabrik/n8n-nodes/commit/452ebdb9764d2615435182cc819fb0d4d7bc5140)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.63.4 to 1.64.3 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`de3b839`](https://github.com/skriptfabrik/n8n-nodes/commit/de3b83900f8bc3628b0255fbfded844062aae167)
- bump n8n-nodes-base version to 1.64.1 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`151d805`](https://github.com/skriptfabrik/n8n-nodes/commit/151d8058dc7ab3b2480812f0d1786393714098b0)
- bump nx dependencies to 20.0.6 @dependabot[bot] [`d4ea839`](https://github.com/skriptfabrik/n8n-nodes/commit/d4ea83923bc2e87c58ad3774ea3cd8ba3ad20045)
- bump @swc/core from 1.5.29 to 1.8.0 @dependabot[bot] [`18c9887`](https://github.com/skriptfabrik/n8n-nodes/commit/18c98872e5f321afe3add7a96ca7307a6bbf644c)
- bump nx from 20.0.3 to 20.0.6 @dependabot[bot] [`6ad4433`](https://github.com/skriptfabrik/n8n-nodes/commit/6ad4433551ed559573db4eab5423f55000f3d5fc)
- bump @types/node version to 20.17.6 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`ce2932b`](https://github.com/skriptfabrik/n8n-nodes/commit/ce2932ba58724734f54c8acc306b4ce772227263)
- bump eslint from 9.13.0 to 9.14.0 @dependabot[bot] [`f35d8e0`](https://github.com/skriptfabrik/n8n-nodes/commit/f35d8e06eef29a9668ebdf2b1ddb3b0442bffdcc)
- bump typescript-eslint from 8.10.0 to 8.12.1 @dependabot[bot] [`2415a46`](https://github.com/skriptfabrik/n8n-nodes/commit/2415a46287670d1a21502ee4269946d46d138707)
- bump openapi-typescript from 7.4.1 to 7.4.2 @dependabot[bot] [`2f4b723`](https://github.com/skriptfabrik/n8n-nodes/commit/2f4b723bd1f65b1eac9333fa8f828b79e1a7ba32)
- bump @eslint/js from 9.12.0 to 9.13.0 @dependabot[bot] [`1d6e8b1`](https://github.com/skriptfabrik/n8n-nodes/commit/1d6e8b1efb092f6b47b62b40cdeba7b88b3fbbdc)
- bump n8n-workflow version to 1.63.0 [N8N-24](https://skriptfabrik.atlassian.net/browse/N8N-24) @MaSpeng [`a310d0b`](https://github.com/skriptfabrik/n8n-nodes/commit/a310d0bd5e19ebcd43887d5943cc7d3989b8c89c)
- bump @eslint/js from 9.13.0 to 9.14.0 @dependabot[bot] [`46d6fde`](https://github.com/skriptfabrik/n8n-nodes/commit/46d6fdeb44cb73076f7f5f37cdeffafa7e2c199c)
- bump @eslint/compat from 1.2.0 to 1.2.2 @dependabot[bot] [`c4449ff`](https://github.com/skriptfabrik/n8n-nodes/commit/c4449ffb97fb41eca18cc3cf69f42555bfd872ba)

## [moco-0.3.14](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.13...moco-0.3.14)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.62.0 @dependabot[bot] [`ece076f`](https://github.com/skriptfabrik/n8n-nodes/commit/ece076f7ad7013c7d426d9907f38de315a98f640)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.62.6 to 1.63.4 @dependabot[bot] [`b22a98f`](https://github.com/skriptfabrik/n8n-nodes/commit/b22a98f4b0e03f78469b270083188762003d5bed)
- bump n8n-workflow version to 1.62.0 @dependabot[bot] [`887c739`](https://github.com/skriptfabrik/n8n-nodes/commit/887c739bc4a9c8e081e8cf357eb042ef32783517)
- bump n8n-nodes-base version to 1.63.0 @dependabot[bot] [`ca29323`](https://github.com/skriptfabrik/n8n-nodes/commit/ca29323e4291efbe3b6ef5d207a1b803811061f2)
- bump @types/node version to 20.17.0 @dependabot[bot] [`73f3231`](https://github.com/skriptfabrik/n8n-nodes/commit/73f3231d08254156b2eee4b412cc9a5c4afc9d02)

## [moco-0.3.13](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.12...moco-0.3.13)

### 🐛 Bug Fixes

- remove obsolete eslintignore [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`59e3598`](https://github.com/skriptfabrik/n8n-nodes/commit/59e3598ccb88e49fc9566cce1e057d41b65f863f)
- **moco:** bump n8n-workflow version to 1.61.1 @dependabot[bot] [`ead7448`](https://github.com/skriptfabrik/n8n-nodes/commit/ead7448d872696d1a54ea2b79fe655f2b245d9f0)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.60.1 to 1.62.6 @dependabot[bot] [`d928ed9`](https://github.com/skriptfabrik/n8n-nodes/commit/d928ed9f4187d7dc5991fe014c6590dc04d714d2)
- update ESLint [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`b2658a8`](https://github.com/skriptfabrik/n8n-nodes/commit/b2658a85e3ffcec7aadd2ed47fc3e4152a8ebc3b)
- bump tslib from 2.7.0 to 2.8.0 @dependabot[bot] [`02b199a`](https://github.com/skriptfabrik/n8n-nodes/commit/02b199a0ec099386d2a06cc28307fa8e5729c947)
- bump nx dependencies to 20.0.0 @dependabot[bot] [`18fad03`](https://github.com/skriptfabrik/n8n-nodes/commit/18fad035ad5e4a47d008c27609142be7761c95bd)
- bump nx from 19.8.2 to 20.0.0 @dependabot[bot] [`7658327`](https://github.com/skriptfabrik/n8n-nodes/commit/7658327b4ad2d59f733499be5a6c397646d89ab6)
- bump nx dependencies to 20.0.3 @dependabot[bot] [`def38ba`](https://github.com/skriptfabrik/n8n-nodes/commit/def38ba780740ab78ff643e55bfb3bc6ad5b00e1)
- bump typescript from 5.6.2 to 5.6.3 @dependabot[bot] [`0e02c33`](https://github.com/skriptfabrik/n8n-nodes/commit/0e02c33baa44dac8d8c79c2c88440d9632024875)
- bump form-data from 4.0.0 to 4.0.1 @dependabot[bot] [`b15f229`](https://github.com/skriptfabrik/n8n-nodes/commit/b15f229641adfe7a17944465e58a6eb4e9153f45)
- bump moment-timezone from 0.5.45 to 0.5.46 @dependabot[bot] [`c6debba`](https://github.com/skriptfabrik/n8n-nodes/commit/c6debba24b953a3ef9dcafedf7ef29d0f9e782bc)
- bump n8n-nodes-base version to 1.62.1 @dependabot[bot] [`d179eb2`](https://github.com/skriptfabrik/n8n-nodes/commit/d179eb2b4f6b88b605d4988447d70cb784323eaa)
- bump n8n-workflow version to 1.61.1 @dependabot[bot] [`4340ac6`](https://github.com/skriptfabrik/n8n-nodes/commit/4340ac6796a67123a611296b41ffa9b5675d7ce7)
- bump @stylistic/eslint-plugin from 2.8.0 to 2.9.0 @dependabot[bot] [`3e99fb8`](https://github.com/skriptfabrik/n8n-nodes/commit/3e99fb8c46dc9d76662d52a54a924cea1f048157)
- bump nx from 20.0.0 to 20.0.3 @dependabot[bot] [`d770998`](https://github.com/skriptfabrik/n8n-nodes/commit/d7709982241c3822d390386f539e7e22c5a56d3a)
- bump @types/node version to 20.16.11 @dependabot[bot] [`310e16b`](https://github.com/skriptfabrik/n8n-nodes/commit/310e16bf9a5967c6e030169612fb35520e80d784)
- bump typescript-eslint from 8.8.1 to 8.10.0 @dependabot[bot] [`9299d12`](https://github.com/skriptfabrik/n8n-nodes/commit/9299d12d9b9c6e3dfe79dfcf9b0e06e5ac1618e8)
- bump eslint from 9.12.0 to 9.13.0 @dependabot[bot] [`75aa27b`](https://github.com/skriptfabrik/n8n-nodes/commit/75aa27b9fd20c89463344f0c68a355b054e3a330)
- update list of ignored files for git [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`13714c5`](https://github.com/skriptfabrik/n8n-nodes/commit/13714c5b202e73a14f057563a837819fd8202f25)
- update nx configuration [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`72f15a8`](https://github.com/skriptfabrik/n8n-nodes/commit/72f15a893d9dcff8761c145cc2741f128198bdee)
- bump eslint-plugin-n8n-nodes-base from 1.16.2 to 1.16.3 @dependabot[bot] [`fc0e3f8`](https://github.com/skriptfabrik/n8n-nodes/commit/fc0e3f8856b6e8550016b59bcaf6d63dbc676716)
- fix linter errors [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`68cb409`](https://github.com/skriptfabrik/n8n-nodes/commit/68cb409b74efc33cd6ee1226b6b7dc29a8afd9da)
- drop obsolete ESLint suppressions [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`3e70e68`](https://github.com/skriptfabrik/n8n-nodes/commit/3e70e68aeb18f970b32205aaae51a523f93c24f0)
- [nx migration] use-legacy-cache @github-actions[bot] [`27f06e7`](https://github.com/skriptfabrik/n8n-nodes/commit/27f06e77f1efe0467150e0040bcf4254d8c4c5f9)
- bump node version in devcontainer to 20.18.0 @dependabot[bot] [`5c508a8`](https://github.com/skriptfabrik/n8n-nodes/commit/5c508a89c65e800ed6ab4dea10a7dfb5314be065)
- bump node version in package.json to 20.18.0 @dependabot[bot] [`1d9c9af`](https://github.com/skriptfabrik/n8n-nodes/commit/1d9c9af35422226c70c0c15f398a2fa83edb4d32)
- update list of ignored files for prettier [N8N-23](https://skriptfabrik.atlassian.net/browse/N8N-23) @MaSpeng [`201e27f`](https://github.com/skriptfabrik/n8n-nodes/commit/201e27feb3ea05defcda649d412c13dfc1db9c54)

## [moco-0.3.12](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.11...moco-0.3.12)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.59.0 @dependabot[bot] [`22a958e`](https://github.com/skriptfabrik/n8n-nodes/commit/22a958ec119b061058866098cc030e745ccd8ad4)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.59.4 to 1.60.1 @dependabot[bot] [`bcb2c09`](https://github.com/skriptfabrik/n8n-nodes/commit/bcb2c09e3661aa9fc8c93d9d3b4d1d19087819ec)
- bump nx dependencies to 19.8.2 @dependabot[bot] [`85d907e`](https://github.com/skriptfabrik/n8n-nodes/commit/85d907eb71f882cff2cfa4fe6cd1f0c38192bd18)
- bump @types/node version to 20.16.10 @dependabot[bot] [`f0a5c13`](https://github.com/skriptfabrik/n8n-nodes/commit/f0a5c13d68dca15a5173f8444539c875f8482e63)
- bump n8n-workflow version to 1.59.0 @dependabot[bot] [`0c2b26f`](https://github.com/skriptfabrik/n8n-nodes/commit/0c2b26fccc3044eeefcba9073bdfefdd6b3d38f6)
- bump n8n-nodes-base version to 1.60.0 @dependabot[bot] [`ce8883d`](https://github.com/skriptfabrik/n8n-nodes/commit/ce8883da9e3d88f0a4a8b1745aa157ec9f34ec4d)
- bump nx from 19.8.0 to 19.8.2 @dependabot[bot] [`6497526`](https://github.com/skriptfabrik/n8n-nodes/commit/6497526a27f0279588bcff8138a9a0595abe8a12)

## [moco-0.3.11](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.10...moco-0.3.11)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.58.0 @dependabot[bot] [`fff90ec`](https://github.com/skriptfabrik/n8n-nodes/commit/fff90eca0afba02a9cf9325d44a9a80616185a01)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.58.2 to 1.59.4 @dependabot[bot] [`c74116b`](https://github.com/skriptfabrik/n8n-nodes/commit/c74116bccf8815816e54db5fddf63d449045afbe)
- bump nx dependencies to 19.8.0 @dependabot[bot] [`cbf6a9b`](https://github.com/skriptfabrik/n8n-nodes/commit/cbf6a9b01c80520dbf3aa38e730c65baa609ad9b)
- bump n8n-nodes-base version to 1.59.1 @dependabot[bot] [`301a23b`](https://github.com/skriptfabrik/n8n-nodes/commit/301a23b96ba3f56569cda1602316a5f1ef5d7495)
- bump n8n-workflow version to 1.58.0 @dependabot[bot] [`beea326`](https://github.com/skriptfabrik/n8n-nodes/commit/beea326a8b148d820cd9d0c78959c9abf1690302)
- bump @types/node version to 20.16.6 @dependabot[bot] [`2286a2f`](https://github.com/skriptfabrik/n8n-nodes/commit/2286a2f78ee4d67482b0a6c10fbcb830a65a2528)
- bump nx from 19.7.3 to 19.8.0 @dependabot[bot] [`2323351`](https://github.com/skriptfabrik/n8n-nodes/commit/23233516d5209567d216ff1eb7a4780cfe560d98)
- bump eslint from 8.57.0 to 8.57.1 @dependabot[bot] [`b6a8907`](https://github.com/skriptfabrik/n8n-nodes/commit/b6a8907d757d98e28045d484f04687be38b90422)
- bump openapi-typescript from 7.4.0 to 7.4.1 @dependabot[bot] [`28f7cf2`](https://github.com/skriptfabrik/n8n-nodes/commit/28f7cf2bd7ff3252eeb9f8a37af7067e5513c25b)
- bump node version in devcontainer to 20.17.0 @dependabot[bot] [`f7535ed`](https://github.com/skriptfabrik/n8n-nodes/commit/f7535ed01355d326b7bdc927c328f96540b530c0)
- bump node version in package.json to 20.17.0 @dependabot[bot] [`1040e40`](https://github.com/skriptfabrik/n8n-nodes/commit/1040e40f95c23ecd1de05b8cf6e3a8dc0e0d2e6c)

## [moco-0.3.10](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.9...moco-0.3.10)

### 🐛 Bug Fixes

- **moco:** update order of node options due to n8n node options rule set [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`d716ae4`](https://github.com/skriptfabrik/n8n-nodes/commit/d716ae4227ee58351dd5866036d8611809948f81)
- **moco:** update node inputs and outputs [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`112d12a`](https://github.com/skriptfabrik/n8n-nodes/commit/112d12a360aea56cafe384a3aec1e918011b5248)
- **moco:** bump n8n-workflow version to 1.57.1 @dependabot[bot] [`f13d5c7`](https://github.com/skriptfabrik/n8n-nodes/commit/f13d5c706068a733a2acf238f4591e63d9ca2a5c)
- suppress outdated eslint role [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`a3d2aaa`](https://github.com/skriptfabrik/n8n-nodes/commit/a3d2aaa4ae71fe290fe14d699abea0de1dfcc17d)

### 🔧 Maintenance And Housekeeping

- bump verdaccio from 5.32.1 to 5.32.2 @dependabot[bot] [`592b38d`](https://github.com/skriptfabrik/n8n-nodes/commit/592b38d5b5fb073b73492093730eecda2ce80750)
- bump typescript from 5.5.4 to 5.6.2 @dependabot[bot] [`6d5e5c5`](https://github.com/skriptfabrik/n8n-nodes/commit/6d5e5c570023e80a0680acb336402e835839d3e6)
- bump nx dependencies to 19.7.3 @dependabot[bot] [`d297240`](https://github.com/skriptfabrik/n8n-nodes/commit/d297240eccc67e4e9e9141a85d09dcdbec058aec)
- bump nx dependencies to 19.6.5 @dependabot[bot] [`dd7511e`](https://github.com/skriptfabrik/n8n-nodes/commit/dd7511ec2b4180270f6213b5b8034c22edc85a8e)
- bump nx from 19.6.5 to 19.7.3 @dependabot[bot] [`5770490`](https://github.com/skriptfabrik/n8n-nodes/commit/57704901bad0f23ff8353b80aee9ebbbf5292864)
- bump nx from 19.6.4 to 19.6.5 @dependabot[bot] [`6ecf492`](https://github.com/skriptfabrik/n8n-nodes/commit/6ecf49253dde06bf58c54fde17d831a5ddf7288d)
- bump @commitlint/cli from 19.4.1 to 19.5.0 @dependabot[bot] [`bcd6a5c`](https://github.com/skriptfabrik/n8n-nodes/commit/bcd6a5ca9e524a1d3d7a0202f036acf00ba589d6)
- bump n8n from 1.56.2 to 1.58.2 @dependabot[bot] [`8f890bd`](https://github.com/skriptfabrik/n8n-nodes/commit/8f890bd052b4cbf6175fe9e7b4568680fc041161)
- bump openapi-typescript from 7.3.3 to 7.4.0 @dependabot[bot] [`8611946`](https://github.com/skriptfabrik/n8n-nodes/commit/861194693ea6782ec6251efad2718a2c557ec4f8)
- bump eslint-plugin-n8n-nodes-base from 1.16.1 to 1.16.2 @dependabot[bot] [`2d9ce29`](https://github.com/skriptfabrik/n8n-nodes/commit/2d9ce298ff43b7b6af6f92fb7d847424be36d4a0)
- bump @stylistic/eslint-plugin from 2.7.2 to 2.8.0 @dependabot[bot] [`8e2a3d3`](https://github.com/skriptfabrik/n8n-nodes/commit/8e2a3d31271a45c8adfb3a2cbba648dff5bae817)
- bump @commitlint/config-conventional from 19.4.1 to 19.5.0 @dependabot[bot] [`f90f22b`](https://github.com/skriptfabrik/n8n-nodes/commit/f90f22be2a3313386f8e15e008f255fd45e30ff1)
- bump @commitlint/config-nx-scopes from 19.3.1 to 19.5.0 @dependabot[bot] [`cfe49db`](https://github.com/skriptfabrik/n8n-nodes/commit/cfe49dba4ef01a4fd83d509c79252603a7a7c544)
- bump n8n-workflow version to 1.57.1 @dependabot[bot] [`21d7731`](https://github.com/skriptfabrik/n8n-nodes/commit/21d77314f733058ac4faa46b5fe9be0e90fc36b7)
- bump n8n-nodes-base version to 1.58.1 @dependabot[bot] [`835338c`](https://github.com/skriptfabrik/n8n-nodes/commit/835338ca043227bb4369fa88bb7878041b126ad8)

## [moco-0.3.9](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.8...moco-0.3.9)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.55.0 @dependabot[bot] [`9982429`](https://github.com/skriptfabrik/n8n-nodes/commit/99824291157d9db4a191ca11edd9ba40c72516ef)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.55.3 to 1.56.2 @dependabot[bot] [`f5f3646`](https://github.com/skriptfabrik/n8n-nodes/commit/f5f36466f5e5a429e587d4aa278414d3a880a54d)
- bump tslib from 2.6.3 to 2.7.0 @dependabot[bot] [`ec10f4e`](https://github.com/skriptfabrik/n8n-nodes/commit/ec10f4efb601ce285b765eb013726c39d4d5e7bb)
- bump nx dependencies to 19.6.4 @dependabot[bot] [`c192d71`](https://github.com/skriptfabrik/n8n-nodes/commit/c192d716c10c0709e5585ed6a68cde68bcd71c54)
- bump nx from 19.6.2 to 19.6.4 @dependabot[bot] [`239f48d`](https://github.com/skriptfabrik/n8n-nodes/commit/239f48de6951dc8c30dc92371842c81c6a4e0b0e)
- bump @swc/helpers from 0.5.12 to 0.5.13 @dependabot[bot] [`e43dac3`](https://github.com/skriptfabrik/n8n-nodes/commit/e43dac346bb0c2c8e105f87be9bfbe52c23b5a1f)
- bump n8n-nodes-base version to 1.56.1 @dependabot[bot] [`471c5f8`](https://github.com/skriptfabrik/n8n-nodes/commit/471c5f8ecad74a931072ebdddb3db4719a75e728)
- bump @types/node version to 20.15.0 @dependabot[bot] [`3c8bf79`](https://github.com/skriptfabrik/n8n-nodes/commit/3c8bf7952275b0fba44ede0e775e6eb4a2047cd4)
- bump @stylistic/eslint-plugin from 2.6.4 to 2.7.2 @dependabot[bot] [`a917c3d`](https://github.com/skriptfabrik/n8n-nodes/commit/a917c3db6c99620f853a8ca4f158c616fdd14995)
- bump openapi-typescript from 7.3.0 to 7.3.3 @dependabot[bot] [`ab6c0e0`](https://github.com/skriptfabrik/n8n-nodes/commit/ab6c0e02b04816c5d2c5d587553b68db6d76f31d)
- bump @commitlint/cli from 19.4.0 to 19.4.1 @dependabot[bot] [`ebe82e6`](https://github.com/skriptfabrik/n8n-nodes/commit/ebe82e6909b16460231665e24ef40df79851a69a)
- bump ts-jest from 29.2.4 to 29.2.5 @dependabot[bot] [`2509e5a`](https://github.com/skriptfabrik/n8n-nodes/commit/2509e5ac92c767cb4adaf53c3d7ed8989a3c5ddf)
- bump @commitlint/config-conventional from 19.2.2 to 19.4.1 @dependabot[bot] [`e902aa0`](https://github.com/skriptfabrik/n8n-nodes/commit/e902aa0fbf4f9b57e0e0c4e33c014205d5298ded)
- bump n8n-workflow version to 1.55.0 @dependabot[bot] [`a1d5550`](https://github.com/skriptfabrik/n8n-nodes/commit/a1d5550fdc2a1975ba8c745c2670b783bb63b980)

## [moco-0.3.8](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.7...moco-0.3.8)

### 🐛 Bug Fixes

- remove cookie for owner setup [N8N-22](https://skriptfabrik.atlassian.net/browse/N8N-22) @MaSpeng [`9a7bd04`](https://github.com/skriptfabrik/n8n-nodes/commit/9a7bd048fb80797833fb3968f13d5609ee4af128)
- **moco:** add stringyfied response body and item index to node api error [N8N-22](https://skriptfabrik.atlassian.net/browse/N8N-22) @MaSpeng [`e3c4d66`](https://github.com/skriptfabrik/n8n-nodes/commit/e3c4d66737223cd6bdd0a01d2adcde63eb14f4d3)

## [moco-0.3.7](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.6...moco-0.3.7)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.54.0 @dependabot[bot] [`de0d143`](https://github.com/skriptfabrik/n8n-nodes/commit/de0d143fc456f360cb3522bfce6e2b8eb444360c)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.54.4 to 1.55.3 @dependabot[bot] [`fa39d29`](https://github.com/skriptfabrik/n8n-nodes/commit/fa39d29d693e48abc703ee64e74ccb1688dc56f9)
- bump nx dependencies to 19.6.2 @dependabot[bot] [`088cb00`](https://github.com/skriptfabrik/n8n-nodes/commit/088cb00fb34860531a80acdac81efdd3a479c215)
- bump nx from 19.6.1 to 19.6.2 @dependabot[bot] [`4d78b21`](https://github.com/skriptfabrik/n8n-nodes/commit/4d78b211b15e0955dcb38aa6dd2f5fc6138d9eef)
- bump @types/node version to 20.15.0 @dependabot[bot] [`ae52ab1`](https://github.com/skriptfabrik/n8n-nodes/commit/ae52ab1ebe221ae1f95b6f5208bb9b85623c8f6b)
- bump n8n-nodes-base version to 1.55.0 @dependabot[bot] [`fda0f6c`](https://github.com/skriptfabrik/n8n-nodes/commit/fda0f6c24b9c6904b0ae2624ffe780ff259d05cd)
- bump n8n-workflow version to 1.54.0 @dependabot[bot] [`6c6f89b`](https://github.com/skriptfabrik/n8n-nodes/commit/6c6f89bee4c0dcc61a815ff645c985adb90e4938)

## [moco-0.3.6](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.5...moco-0.3.6)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.53.0 @dependabot[bot] [`d46a84d`](https://github.com/skriptfabrik/n8n-nodes/commit/d46a84db6e3b6ce533a58464284bb1809eff4133)

### 🔧 Maintenance And Housekeeping

- bump @types/node version to 20.15.0 @dependabot[bot] [`9bc447c`](https://github.com/skriptfabrik/n8n-nodes/commit/9bc447ca2e675bff5d1f6fe3e99960cc20e6e3fd)
- bump nx dependencies to 19.6.1 @dependabot[bot] [`1f53913`](https://github.com/skriptfabrik/n8n-nodes/commit/1f539138d2f0e6732bdc39cfe76c94e390cbc719)
- bump nx from 19.5.7 to 19.6.1 @dependabot[bot] [`ae20a1c`](https://github.com/skriptfabrik/n8n-nodes/commit/ae20a1cc47a72ab371270d0ab6fd291f696a9b63)
- bump n8n-nodes-base version to 1.54.1 @dependabot[bot] [`2fdbfb6`](https://github.com/skriptfabrik/n8n-nodes/commit/2fdbfb686ca10c7767d2fa7471dad9181127bb7b)
- bump n8n from 1.53.2 to 1.54.4 @dependabot[bot] [`a1020fa`](https://github.com/skriptfabrik/n8n-nodes/commit/a1020fa0dc1563f02692d1951af036fc73589f28)
- bump @stylistic/eslint-plugin from 2.6.2 to 2.6.4 @dependabot[bot] [`65e424c`](https://github.com/skriptfabrik/n8n-nodes/commit/65e424c27867daec023605248a4d6845dc94540e)
- bump n8n-workflow version to 1.53.0 @dependabot[bot] [`fe6395d`](https://github.com/skriptfabrik/n8n-nodes/commit/fe6395d9b2d3adeff99a0765123c3cce68837799)

## [moco-0.3.5](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.4...moco-0.3.5)

### 👷 Continuous Integration

- only cancel code check for matching pull requests N8N-15 @MaSpeng [`9f4119a`](https://github.com/skriptfabrik/n8n-nodes/commit/9f4119aaa4f16d4e7e70bcaff5f35e5b8255b628)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.52.1 @dependabot[bot] [`2ac0482`](https://github.com/skriptfabrik/n8n-nodes/commit/2ac048212646b0017af4e534c584787856edca45)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.52.2 to 1.53.2 @dependabot[bot] [`31a51ca`](https://github.com/skriptfabrik/n8n-nodes/commit/31a51caabd7d8bbf847744fa1fbd4cf5aff5d312)
- bump typescript from 5.5.3 to 5.5.4 @dependabot[bot] [`7dd1fcc`](https://github.com/skriptfabrik/n8n-nodes/commit/7dd1fcc9394fa0c1a7281573f0bd7e6c62456d14)
- bump @types/node version to 20.14.15 @dependabot[bot] [`611b305`](https://github.com/skriptfabrik/n8n-nodes/commit/611b3057dd91a67a01431ad8829c5c7a98335160)
- bump nx dependencies to 19.5.7 @dependabot[bot] [`64b7ad1`](https://github.com/skriptfabrik/n8n-nodes/commit/64b7ad1ed8a1639b8ef13f765b414290f384e291)
- bump nx from 19.5.6 to 19.5.7 @dependabot[bot] [`b916f34`](https://github.com/skriptfabrik/n8n-nodes/commit/b916f34a529c24d0c3f6df8b51a1b339e97499ea)
- bump n8n-nodes-base version to 1.53.2 @dependabot[bot] [`28be1fd`](https://github.com/skriptfabrik/n8n-nodes/commit/28be1fd10c1481d58cd7485cab97ba4f927f1a45)
- bump @stylistic/eslint-plugin from 2.3.0 to 2.6.1 @dependabot[bot] [`eea23ef`](https://github.com/skriptfabrik/n8n-nodes/commit/eea23efa8496cff8d4a5a5bbebb7ced0c8f8d9fb)
- bump @stylistic/eslint-plugin from 2.6.1 to 2.6.2 @dependabot[bot] [`5f14b33`](https://github.com/skriptfabrik/n8n-nodes/commit/5f14b334ecd596fdee79c1c7adedf964d844bfc5)
- disable line length rule in yamllint for GitHub workfow files [N8N-21](https://skriptfabrik.atlassian.net/browse/N8N-21) @MaSpeng [`49d6a36`](https://github.com/skriptfabrik/n8n-nodes/commit/49d6a363b51eb87c0fcd51675c77f0065ed6d43e)
- bump @commitlint/cli from 19.3.0 to 19.4.0 @dependabot[bot] [`301e253`](https://github.com/skriptfabrik/n8n-nodes/commit/301e253100d618df959e6750333715d5173cc282)
- bump n8n-workflow version to 1.52.1 @dependabot[bot] [`f7ba7d5`](https://github.com/skriptfabrik/n8n-nodes/commit/f7ba7d5ba7dd8eeb8caf6e96013113238628f4f9)

## [moco-0.3.4](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.3...moco-0.3.4)

### 👷 Continuous Integration

- extract code check into distinct workflow [N8N-20](https://skriptfabrik.atlassian.net/browse/N8N-20) @MaSpeng [`ebc390d`](https://github.com/skriptfabrik/n8n-nodes/commit/ebc390d0186e7d2d87320779ec2a2c62a1916687)
- remove obsolete workflow Node.js version check in dependency update workflow [N8N-19](https://skriptfabrik.atlassian.net/browse/N8N-19) @MaSpeng [`682c524`](https://github.com/skriptfabrik/n8n-nodes/commit/682c524f1efcf5b8c5b3d5aea2b1bdb2f67dea2b)
- update workflows to determine node version based on package.json [N8N-19](https://skriptfabrik.atlassian.net/browse/N8N-19) @MaSpeng [`f917352`](https://github.com/skriptfabrik/n8n-nodes/commit/f917352b39289fe3ca25be9821fdf7cb8e1c7b5b)
- cancel already running code-check [N8N-20](https://skriptfabrik.atlassian.net/browse/N8N-20) @MaSpeng [`b1afed7`](https://github.com/skriptfabrik/n8n-nodes/commit/b1afed7d264c56286e467666242b614997b6f6e4)
- execute code check when nx or n8n dependency updates are finished [N8N-20](https://skriptfabrik.atlassian.net/browse/N8N-20) @MaSpeng [`b7a13a0`](https://github.com/skriptfabrik/n8n-nodes/commit/b7a13a0fb99e1f078f46356ee09eaa918fea240f)
- update Node.js version in package.json during n8n update [N8N-19](https://skriptfabrik.atlassian.net/browse/N8N-19) @MaSpeng [`9836ef1`](https://github.com/skriptfabrik/n8n-nodes/commit/9836ef1271abd0e5c5aa11a97af71056f8c76266)
- ensure nx release will publish the build output of a custom node [N8N-18](https://skriptfabrik.atlassian.net/browse/N8N-18) @MaSpeng [`a19caed`](https://github.com/skriptfabrik/n8n-nodes/commit/a19caed88c19dcca5728b420708edbc7e1b2b9fc)
- remove obsolete permissions on workflows [N8N-20](https://skriptfabrik.atlassian.net/browse/N8N-20) @MaSpeng [`82b56c8`](https://github.com/skriptfabrik/n8n-nodes/commit/82b56c8c672afc0d10aeaff5f5bbab072d511ff1)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.51.0 @dependabot[bot] [`25a3919`](https://github.com/skriptfabrik/n8n-nodes/commit/25a39192765c35b6b5f8a8f24118bd7a18106b4c)

### 🔧 Maintenance And Housekeeping

- bump n8n from 1.47.3 to 1.52.2 @dependabot[bot] [`48c5351`](https://github.com/skriptfabrik/n8n-nodes/commit/48c53512f966ae162da3cdc38de537a8e96b2091)
- bump nx dependencies to 19.5.6 @dependabot[bot] [`24c22a8`](https://github.com/skriptfabrik/n8n-nodes/commit/24c22a8e29f82679a2de3454a1649ae37d067731)
- bump nx dependencies to 19.4.1 @dependabot[bot] [`771e7eb`](https://github.com/skriptfabrik/n8n-nodes/commit/771e7ebe2bf778fc1ee99457e968173395703f24)
- bump @types/node version to 20.14.14 @dependabot[bot] [`d775f56`](https://github.com/skriptfabrik/n8n-nodes/commit/d775f56819b8e00f2b79a88a81128f95fc881ec2)
- bump nx from 19.4.1 to 19.5.6 @dependabot[bot] [`0aa06e0`](https://github.com/skriptfabrik/n8n-nodes/commit/0aa06e0380538586e0a381eba7b7c5e3f55b25df)
- bump verdaccio from 5.31.1 to 5.32.1 @dependabot[bot] [`a0153db`](https://github.com/skriptfabrik/n8n-nodes/commit/a0153db89e514c4103c74d72287f490a66ab9f8c)
- bump nx from 19.4.0 to 19.4.1 @dependabot[bot] [`d6cc3e8`](https://github.com/skriptfabrik/n8n-nodes/commit/d6cc3e8c828557ff1a3b8e1e77c2cd5dec3d7b90)
- bump @swc/helpers from 0.5.11 to 0.5.12 @dependabot[bot] [`28fb3f9`](https://github.com/skriptfabrik/n8n-nodes/commit/28fb3f9640da7413cb4bce2bbd82b2206832d66e)
- bump n8n-nodes-base version to 1.52.0 @dependabot[bot] [`f543365`](https://github.com/skriptfabrik/n8n-nodes/commit/f543365e17cc63aba7efb407a281d75c4301c678)
- bump ts-jest from 29.1.5 to 29.2.4 @dependabot[bot] [`a92f9c5`](https://github.com/skriptfabrik/n8n-nodes/commit/a92f9c589367bd79499c5a43428b2c967daab0ac)
- bump openapi-typescript from 7.0.2 to 7.3.0 @dependabot[bot] [`04fbb29`](https://github.com/skriptfabrik/n8n-nodes/commit/04fbb2986c6283bbfdb0c154f49fd046d0ea9060)
- bump prettier from 3.3.2 to 3.3.3 @dependabot[bot] [`8b4a4b5`](https://github.com/skriptfabrik/n8n-nodes/commit/8b4a4b55793a3c8ef557970018432d85816d8ebb)
- bump n8n-workflow version to 1.51.0 @dependabot[bot] [`7541c5d`](https://github.com/skriptfabrik/n8n-nodes/commit/7541c5d9f287be59ca1441ce3ebb7630c6790ef3)
- manifest required Node.js version in package.json [N8N-19](https://skriptfabrik.atlassian.net/browse/N8N-19) @MaSpeng [`65cf8eb`](https://github.com/skriptfabrik/n8n-nodes/commit/65cf8eb6afd1451b43623b67f68d8211f378bc32)
- bump node version in devcontainer to 20.15.0 @dependabot[bot] [`df035a6`](https://github.com/skriptfabrik/n8n-nodes/commit/df035a681e3fc143788af37a4b29366de41807a7)
- bump node version in package.json to 20.15.0 @dependabot[bot] [`eabc12b`](https://github.com/skriptfabrik/n8n-nodes/commit/eabc12b82021ff476cc52c3fda2f1cef8d039cf6)

## [moco-0.3.3](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.2...moco-0.3.3)

### 👷 Continuous Integration

- add workflow to automate n8n updates [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`af6e9c7`](https://github.com/skriptfabrik/n8n-nodes/commit/af6e9c700f9d44ded1f21c3e74b974b3a66d9b76)
- add workflow to automate nx updates [N8N-15](https://skriptfabrik.atlassian.net/browse/N8N-15) @MaSpeng [`c9ca9e9`](https://github.com/skriptfabrik/n8n-nodes/commit/c9ca9e91fe64fd88e11d22bf2f5acb395bcc7ff6)
- provide workflow to trigger dependabot enhancement workflows [N8N-15](https://skriptfabrik.atlassian.net/browse/N8N-15) @MaSpeng [`aec1803`](https://github.com/skriptfabrik/n8n-nodes/commit/aec18039ae4c84519fb4a694729dac5c88c77460)
- fix pnpm lockfile handling [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @schroedan [`80229a0`](https://github.com/skriptfabrik/n8n-nodes/commit/80229a09fffe4e8f111f85ea4403be88997e8f6a)
- use pre-installed version of yq [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`87c07ed`](https://github.com/skriptfabrik/n8n-nodes/commit/87c07ed06871799bf1cd42a8c3356ac0087072e2)
- update pnpm lock file after dependency update in node [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @MaSpeng [`10fcb3f`](https://github.com/skriptfabrik/n8n-nodes/commit/10fcb3fdc077b91bfe19cb0c6ff417085d78d3ed)
- bump node in workflows to 20.14.0 [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`afa29fe`](https://github.com/skriptfabrik/n8n-nodes/commit/afa29fee3a0be925f21df9c6e691356184a1634a)
- replace manual git user configuration with action in workflows [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`d845fb4`](https://github.com/skriptfabrik/n8n-nodes/commit/d845fb405e21f2c06f0c687fafd3ecf28da9764b)
- ignore commits signed off by GitHub actions bot [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`9e5fc2e`](https://github.com/skriptfabrik/n8n-nodes/commit/9e5fc2e556707cd3a6019fd245973cb7c47968b7)
- sign off commits from workflows to be able to identify automated commits [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`a81ed94`](https://github.com/skriptfabrik/n8n-nodes/commit/a81ed94d3aa77b0cbe88f23bb6eb88d304bbbfea)
- drop default "skip_dirty_check" for commits from workflows [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`4a89dc2`](https://github.com/skriptfabrik/n8n-nodes/commit/4a89dc2283506f572569ec385b4eb5fab29755a9)
- only update n8n dependencies which where already present [N8N-13](https://skriptfabrik.atlassian.net/browse/N8N-13) @MaSpeng [`cd8a39c`](https://github.com/skriptfabrik/n8n-nodes/commit/cd8a39cf2f8b7c910dcd655a1eec06d50ffbb314)
- ignore dependabot commits in commitlint [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`3818ac7`](https://github.com/skriptfabrik/n8n-nodes/commit/3818ac746ceb0cce9dc6f759080376b2ee2aa27d)
- ignore workspace root check when adding packages [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @schroedan [`37c109b`](https://github.com/skriptfabrik/n8n-nodes/commit/37c109b20839ba8f90651eca1793600ff179899c)
- fix file pattern for nx dependency update workflow [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @MaSpeng [`89ddaa1`](https://github.com/skriptfabrik/n8n-nodes/commit/89ddaa1c1360743cc833b6673c0d35c94c33f1d2)
- don't lint commits or yaml when pull request has been edited [N8N-15](https://skriptfabrik.atlassian.net/browse/N8N-15) @MaSpeng [`60f119b`](https://github.com/skriptfabrik/n8n-nodes/commit/60f119b36c4d4304ac4f87b8483f4c671eba793d)
- remove header pattern from commitlint configuration [N8N-15](https://skriptfabrik.atlassian.net/browse/N8N-15) @MaSpeng [`be2f6b5`](https://github.com/skriptfabrik/n8n-nodes/commit/be2f6b509d12c4caa6ac0cea75df24d69a95a2bb)

### 🐛 Bug Fixes

- **moco:** bump n8n-workflow version to 1.46.0 @dependabot[bot] [`d66e626`](https://github.com/skriptfabrik/n8n-nodes/commit/d66e62658802cc63afd69b5626c61a90f6c17335)

### 🔧 Maintenance And Housekeeping

- use pnpm instead of npm [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @schroedan [`02ad5cd`](https://github.com/skriptfabrik/n8n-nodes/commit/02ad5cdeafcfdb3656a1370abf46c1c5e9eec0df)
- update package.json to match latest nx monorepository preset [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`db206b5`](https://github.com/skriptfabrik/n8n-nodes/commit/db206b5b73a285b2c86fcbc53a062fece6767d10)
- bump n8n from 1.44.1 to 1.47.3 @dependabot[bot] [`13987e4`](https://github.com/skriptfabrik/n8n-nodes/commit/13987e407aa1db9142d56bd9b14db85d2897c1e2)
- bump typescript from 5.5.2 to 5.5.3 @dependabot[bot] [`c5161a8`](https://github.com/skriptfabrik/n8n-nodes/commit/c5161a86edc576145234f6fb08137faf23d4bdd5)
- install/use local commitlint [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @schroedan [`c46864b`](https://github.com/skriptfabrik/n8n-nodes/commit/c46864b67ab368a685f5a11d257b97ca8efa4a8c)
- bump nx dependencies to 19.4.0 @dependabot[bot] [`72ec3d2`](https://github.com/skriptfabrik/n8n-nodes/commit/72ec3d283a0c338333d7e6c6359d26ee2c19fa87)
- bump nx from 19.2.3 to 19.4.0 @dependabot[bot] [`74633da`](https://github.com/skriptfabrik/n8n-nodes/commit/74633dae43fe733682eb51a8fae4bed2c884e077)
- bump @types/node version to 20.14.0 @dependabot[bot] [`54287aa`](https://github.com/skriptfabrik/n8n-nodes/commit/54287aa57860a46db150d2891a21d69b927dcd37)
- bump openapi-typescript from 6.7.6 to 7.0.0 @dependabot[bot] [`26df3d2`](https://github.com/skriptfabrik/n8n-nodes/commit/26df3d23b3ab69cf2c290d431afa65fd7272b302)
- bump n8n-nodes-base version to 1.47.0 @dependabot[bot] [`2b0763f`](https://github.com/skriptfabrik/n8n-nodes/commit/2b0763f0f074f6c290339ae931ebc4a2fe4c5aa4)
- bump the typescript-eslint group with 3 updates @dependabot[bot] [`963f5e8`](https://github.com/skriptfabrik/n8n-nodes/commit/963f5e8eaa0da628e5d8ae4f3e74506ff76d7cef)
- bump @stylistic/eslint-plugin from 2.1.0 to 2.2.2 @dependabot[bot] [`8c4afd3`](https://github.com/skriptfabrik/n8n-nodes/commit/8c4afd3789293179bcdd2694aca4c538cdef8548)
- bump n8n-workflow version to 1.46.0 @dependabot[bot] [`04be70c`](https://github.com/skriptfabrik/n8n-nodes/commit/04be70cd7bee4a7be3fdb330b4e1d6735318e925)
- bump typescript from 5.4.5 to 5.5.2 @dependabot[bot] [`aa25b60`](https://github.com/skriptfabrik/n8n-nodes/commit/aa25b60c3c910333d752914e6243ab1cd8218140)
- fix project names in nx install targets [N8N-16](https://skriptfabrik.atlassian.net/browse/N8N-16) @schroedan [`6b662f5`](https://github.com/skriptfabrik/n8n-nodes/commit/6b662f57e7c5cd632f16bc8f5b43263132fd4ea1)
- bump openapi-typescript from 7.0.0 to 7.0.2 @dependabot[bot] [`566d2b2`](https://github.com/skriptfabrik/n8n-nodes/commit/566d2b204e6402ea58a260299fb09f52653a7de4)
- bump ts-jest from 29.1.4 to 29.1.5 @dependabot[bot] [`8d22652`](https://github.com/skriptfabrik/n8n-nodes/commit/8d226522630a5a9853276c1bee2c6582501af09f)
- update common jest configuration to retrieve jest projects in async manner [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f33b085`](https://github.com/skriptfabrik/n8n-nodes/commit/f33b085c3d345e4fa20fd7fbf5c2404b8ebd320e)
- add default nx workspace `pluginConfig` from latest nx preset [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`fa1887d`](https://github.com/skriptfabrik/n8n-nodes/commit/fa1887d08ce7319c1712cd4ea222ad19e19e7cd5)
- remove obsolete nx workspace configuration `workspaceLayout` [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`aa6674d`](https://github.com/skriptfabrik/n8n-nodes/commit/aa6674d140f220f7d450461812694334e43d9025)
- **moco:** remove obsolete publish configuration from nx project [N8N-15](https://skriptfabrik.atlassian.net/browse/N8N-15) @MaSpeng [`b68d6ab`](https://github.com/skriptfabrik/n8n-nodes/commit/b68d6ab15b5a07f21f373bb661df78be26bba752)
- bump node version in devcontainer to 20.14.0 @dependabot[bot] [`e4a77da`](https://github.com/skriptfabrik/n8n-nodes/commit/e4a77da768e5f481a20334a06e2cf563965e44ff)
- add nx workspace `extends` configuration from latest nx preset [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f20349b`](https://github.com/skriptfabrik/n8n-nodes/commit/f20349bd5fda91c645769aa2b3b7ce1fe96178ac)
- add nx workspace release version pre command from latest nx preset [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`d9d4a0c`](https://github.com/skriptfabrik/n8n-nodes/commit/d9d4a0c90fc5d738c8480f314f0019f37dd7bdf0)
- remove nx workspace release projects configuration [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`0cbdf6a`](https://github.com/skriptfabrik/n8n-nodes/commit/0cbdf6aa3e83bab435e53f6f5874422e0df13c19)

## [moco-0.3.2](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.1...moco-0.3.2)

### 🩹 Fixed Issues

- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) fix typo in workflow execution url [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)

### 👷 Continuous Integration

- add workflow to create a GitHub release on tag push [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`9091ef9`](https://github.com/skriptfabrik/n8n-nodes/commit/9091ef978da632d9c48e1189a46330081d7491d6)
- add workflow to prepare a package release using nx release @MaSpeng [`720676f`](https://github.com/skriptfabrik/n8n-nodes/commit/720676f50174c46c88b11b839d191c3cd89a6f4f)
- update publish package workflow to use nx release @MaSpeng [`933d875`](https://github.com/skriptfabrik/n8n-nodes/commit/933d875c57d12559089b8167b291383701de2f4f)
- simplify release package workflow [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`143b130`](https://github.com/skriptfabrik/n8n-nodes/commit/143b1309f3f51dc3d1b1e84651ea06e81d6b4948)
- drop deprecated publish script [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`82db8d4`](https://github.com/skriptfabrik/n8n-nodes/commit/82db8d45cc2835297d3453b83d25645579ce4925)
- exchange regular expression check with commitlint [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`d63bb27`](https://github.com/skriptfabrik/n8n-nodes/commit/d63bb27f6865d2491b23951b8cd448404d1832ff)
- drop deprecated publish target from project configurations [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`e99a7d9`](https://github.com/skriptfabrik/n8n-nodes/commit/e99a7d90d3c599eff700cc94e993f568bcdb64ee)
- execute create GitHub release workflow when the publish package workflow completed [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`0ae38cf`](https://github.com/skriptfabrik/n8n-nodes/commit/0ae38cfef7344db3c90ce21cbbe912beedbf47f6)
- configure dependabot commit message prefix [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`6faf1bf`](https://github.com/skriptfabrik/n8n-nodes/commit/6faf1bf3c9dba55b154f409d250bea75ad9e3155)
- remove prefix n8n-nodes- from package project configurations [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`edcd198`](https://github.com/skriptfabrik/n8n-nodes/commit/edcd1980b8e099f3cca9011b887030a59a01d386)
- simplify publish package workflow [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`be39e50`](https://github.com/skriptfabrik/n8n-nodes/commit/be39e508ce23b3b679076874c526ceaf1541e343)
- provide configuration for nx to be able to create releases [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`2515982`](https://github.com/skriptfabrik/n8n-nodes/commit/2515982c3a5ac05a3292ea26154b9b1b697c1577)
- add devcontainer to dependabot configuration [N8N-10](https://skriptfabrik.atlassian.net/browse/N8N-10) @MaSpeng [`4fed475`](https://github.com/skriptfabrik/n8n-nodes/commit/4fed4754e52532e22794cf86be8207601e107491)
- ensure package will be published [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`6f2d640`](https://github.com/skriptfabrik/n8n-nodes/commit/6f2d6400b0b9c0efb874cbd06b34f1f0024727de)
- skip lock file update during nx release command execution [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`6a8327b`](https://github.com/skriptfabrik/n8n-nodes/commit/6a8327b0421feffe8dfca3f0e0aabea02e26ed4a)
- ensure latest tag is available when releasing a package [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`0e1bb45`](https://github.com/skriptfabrik/n8n-nodes/commit/0e1bb459c3d6506764e4a7f64dde28f7b9a174b8)
- limit NODE_AUTH_TOKEN environment to publish step [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`c339d4a`](https://github.com/skriptfabrik/n8n-nodes/commit/c339d4ae6e38499a1d32894517d675a11d086091)
- configure commit message pattern for the execution of the nx release command [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`f9512d3`](https://github.com/skriptfabrik/n8n-nodes/commit/f9512d3c020e1fb0061239d842728b28b2cb5fcd)
- reintroduce dependency installation for commit linting due to implicit dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`57c6d8b`](https://github.com/skriptfabrik/n8n-nodes/commit/57c6d8b2104dfd33af4f27bab31b7e051c979255)
- remove not required dependency installation from commit message linting @MaSpeng [`34d7220`](https://github.com/skriptfabrik/n8n-nodes/commit/34d7220d4ff2f7a4f785129831c1f6b63f6836d9)
- ensure nx version from workspace will be used for commit linting [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`57e598b`](https://github.com/skriptfabrik/n8n-nodes/commit/57e598b2e847e7210bb334a4bd15c94dd3a78631)
- extend checkout for commit message liniting @MaSpeng [`e406daf`](https://github.com/skriptfabrik/n8n-nodes/commit/e406daf0ab90a0e989f9439178014273b87caa96)
- update node version in pull request workflow to match with the other workflows and the expected runtime version @MaSpeng [`384ad7b`](https://github.com/skriptfabrik/n8n-nodes/commit/384ad7bf914ab6c4a7d8f99b67a8515bfa1b6988)
- bump node version in CI pipeline to match runtime environment [N8N-7](https://skriptfabrik.atlassian.net/browse/N8N-7) @MaSpeng [`81f0084`](https://github.com/skriptfabrik/n8n-nodes/commit/81f00845306fed0baab3e73915b748655891ff02)
- provide npm registry url to be able to publish a package [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`53cca5f`](https://github.com/skriptfabrik/n8n-nodes/commit/53cca5f139927fcbeb41668057913e0637358ed8)
- ignore automatic generated changelogs in markdownlint [N8N-11](https://skriptfabrik.atlassian.net/browse/N8N-11) @MaSpeng [`149a13c`](https://github.com/skriptfabrik/n8n-nodes/commit/149a13c196032a45e822b720d3396ccf6738d476)

### 🐛 Bug Fixes

- update dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`671e52f`](https://github.com/skriptfabrik/n8n-nodes/commit/671e52f0b55e2d53e8aa4b5385eb89cab553a243)
- update nx workspace [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`4bfa0b8`](https://github.com/skriptfabrik/n8n-nodes/commit/4bfa0b8e57ce682d69f71e9bc5430cfbf8a7a5f7)
- update node version to match n8n docker image [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`dba618a`](https://github.com/skriptfabrik/n8n-nodes/commit/dba618a4f47f7557c231eb7112638dae95556f62)
- **moco:** update dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`13bd5be`](https://github.com/skriptfabrik/n8n-nodes/commit/13bd5bee2dffe94c985255c6b449453f92f3ba60)
- commitlint configuration file extension @MaSpeng [`3571414`](https://github.com/skriptfabrik/n8n-nodes/commit/3571414c8f9fdd20dc69d52d5123b1476faba933)

### 🔧 Maintenance And Housekeeping

- bump nx from 19.2.2 to 19.2.3 [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`44be523`](https://github.com/skriptfabrik/n8n-nodes/commit/44be5235e2d774fd54831875cdb0762caf1416d1)
- bump @nx/node from 19.2.1 to 19.2.2 @dependabot[bot] [`d7f6fbf`](https://github.com/skriptfabrik/n8n-nodes/commit/d7f6fbf2e89dee5d0d64c9cd458aee6f6b2048c1)
- bump @nx/js from 19.2.1 to 19.2.2 @dependabot[bot] [`63398c5`](https://github.com/skriptfabrik/n8n-nodes/commit/63398c54223f3f03e005d53550a2736e6f9faca1)
- bump nx from 19.2.1 to 19.2.2 @dependabot[bot] [`f7ee409`](https://github.com/skriptfabrik/n8n-nodes/commit/f7ee40947f224ebb11070ee292524c4e5e277ff4)
- bump the npm_and_yarn group with 2 updates @dependabot[bot] [`0357cec`](https://github.com/skriptfabrik/n8n-nodes/commit/0357cec6853dc0a4d431d03c5d436bf44b6e6d63)
- bump @nx/eslint from 19.2.1 to 19.2.2 @dependabot[bot] [`066d3bc`](https://github.com/skriptfabrik/n8n-nodes/commit/066d3bcd3d52b48290fc538c37b0bb5ace6c96e3)
- bump @nx/eslint-plugin from 19.2.1 to 19.2.2 @dependabot[bot] [`30bdde9`](https://github.com/skriptfabrik/n8n-nodes/commit/30bdde90cf4fd1968732d98cd855cff1ececd67e)
- bump @swc/core from 1.5.25 to 1.5.27 @dependabot[bot] [`d7252f5`](https://github.com/skriptfabrik/n8n-nodes/commit/d7252f5eb9dd4a598badb5f9817e9c7a88a8b901)
- bump @swc/core from 1.3.107 to 1.5.25 @dependabot[bot] [`59bc61a`](https://github.com/skriptfabrik/n8n-nodes/commit/59bc61a0c9deaa1252728ef6798da5bde99b1726)
- bump the typescript-eslint group with 3 updates @dependabot[bot] [`842db01`](https://github.com/skriptfabrik/n8n-nodes/commit/842db0108d12c013380b48dd691494ab216183b6)
- bump @swc/core from 1.5.27 to 1.5.29 @dependabot[bot] [`46ef57f`](https://github.com/skriptfabrik/n8n-nodes/commit/46ef57fb7d07d7bd9268aacb1318712abe217212)
- ignore n8n child dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`b4ff805`](https://github.com/skriptfabrik/n8n-nodes/commit/b4ff8053cc824feaa2acf8170d363bc9a3627af8)
- bump @azure/msal-node in the npm_and_yarn group @dependabot[bot] [`f52eddd`](https://github.com/skriptfabrik/n8n-nodes/commit/f52edddbe724e42459f6696726174fd8d2ef7e31)
- bump prettier from 3.3.1 to 3.3.2 @dependabot[bot] [`8209780`](https://github.com/skriptfabrik/n8n-nodes/commit/8209780d1e4f589d05dcc941c26bb08d7b241ffc)
- bump @swc-node/register from 1.9.1 to 1.9.2 @dependabot[bot] [`4e66260`](https://github.com/skriptfabrik/n8n-nodes/commit/4e6626067b1dd2ed7c5c5f3639cb373e0270ed61)
- group dependabot updates for @typescript-eslint dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`3ef1802`](https://github.com/skriptfabrik/n8n-nodes/commit/3ef180271dd89bfba6e08d21bdca95e02e9e124a)
- ignore nx child dependencies [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) @MaSpeng [`f142ae6`](https://github.com/skriptfabrik/n8n-nodes/commit/f142ae6724cddb66bf543f1f2fdcd54fcd2680c6)

## [moco-0.3.1](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.3.0...moco-0.3.1)

### 🩹 Fixed Issues

- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Bump sentry-io-enhanced node version [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Bump moco node version [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Bump google-enhanced node version [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Bump clockify-enhanced node version [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Update devcontainer node version to match n8n docker runtime [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Update dependencies [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-6](https://skriptfabrik.atlassian.net/browse/N8N-6) Update NX workspace [`N8N-6`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-6)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump Clockify Enhanced node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Provide load options method for retrieving Clockify workspace clients [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Replace non existing load options name for retrieving Clockify workspace projects [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)

### 🧩 General Changes

- Update dependabot reviewers @schroedan [`e1be359`](https://github.com/skriptfabrik/n8n-nodes/commit/e1be359958c1f807fba6ff386ecb493130165671)

## [moco-0.3.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.2.0...moco-0.3.0)

### 🩹 Fixed Issues

- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump MOCO node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add ability to create, delete, get, list and update companies [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump Sentry.io enhanced node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add ability to add custom tags and extra to envelope operation in Sentry.io node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Update NX project configurations [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Fix invalid source root path for barcode node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Remove unused barrel files including unused typescript paths configuration [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump Clockify enhanced node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add ability to add and remove users from Clockify projects [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump Clockify enhanced node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Update Clockify API description [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Drop unused barrel file [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)

## [moco-0.2.0](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.1.1...moco-0.2.0)

### 🩹 Fixed Issues

- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Bump version for MOCO nodes [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add contract resource to MOCO trigger node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add custom Sentry node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-5](https://skriptfabrik.atlassian.net/browse/N8N-5) Update nx [`N8N-5`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-5)
- [N8N-5](https://skriptfabrik.atlassian.net/browse/N8N-5) Remove unnecessary imports [`N8N-5`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-5)
- [N8N-5](https://skriptfabrik.atlassian.net/browse/N8N-5) Update dependencies [`N8N-5`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-5)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import barcode nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import Cronhooks credentials and nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import Kaufland marketplace credentials and nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import Channable credentials and nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import otto market credentials and nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Import fulfillmenttools credentials and nodes [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-3](https://skriptfabrik.atlassian.net/browse/N8N-3) Replace unmaintained action for retrieving tag information [`N8N-3`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-3)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Raise Clockify Enhanced node version [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Extend Clockify Enhances node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Add Clockify Enhanced node [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-2](https://skriptfabrik.atlassian.net/browse/N8N-2) Move Clockify node icon to subfolder [`N8N-2`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-2)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Update continue on fail error handling in MOCO node [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Update continue on fail error handling in Google cloud storage enhanced node [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Fix assertion for webhook creation in MOCO trigger [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Ensure compatible version of n8n, n8n-workflow, and n8n-nodes-base is installed [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)
- [N8N-1](https://skriptfabrik.atlassian.net/browse/N8N-1) Add missing jsonwebtoken types for google enhanced cloud storage node [`N8N-1`](https://github.com/skriptfabrik/n8n-nodes/issues/N8N-1)

### 🧩 General Changes

- Add commit message check @schroedan [`c4d9021`](https://github.com/skriptfabrik/n8n-nodes/commit/c4d90218a758f4c86311187e8894c689a5f8a0a7)
- Extend hostname detection @schroedan [`ecd8eed`](https://github.com/skriptfabrik/n8n-nodes/commit/ecd8eedbfb8b3422ec99fbee43125419406ee38d)

## [moco-0.1.1](https://github.com/skriptfabrik/n8n-nodes/compare/moco-0.1.0...moco-0.1.1)

### 🔀 Merged Pull Requests

- Bump the npm_and_yarn group group with 1 update [`#25`](https://github.com/skriptfabrik/n8n-nodes/pull/25)
- Bump the npm_and_yarn group group with 1 update [`#21`](https://github.com/skriptfabrik/n8n-nodes/pull/21)

### 🧩 General Changes

- Update dependencies @schroedan [`9ede034`](https://github.com/skriptfabrik/n8n-nodes/commit/9ede034c8ea0ce89c41452960b24b3a23b6bfeec)
- Add MOCO triggers @schroedan [`820893e`](https://github.com/skriptfabrik/n8n-nodes/commit/820893eb0605c2e55fb4f947077e1b66554273d4)
- Bump Bugfix version of MOCO node @schroedan [`d8c97e4`](https://github.com/skriptfabrik/n8n-nodes/commit/d8c97e49933a1b303965e4b1cd83aa5f2341f01a)
- Fix MOCO trigger creation @schroedan [`dda43da`](https://github.com/skriptfabrik/n8n-nodes/commit/dda43dae84a3ecb71edaa27865d43222cde1eee2)

## moco-0.1.0

### 🔀 Merged Pull Requests

- Add MOCO credentials and nodes [`#30`](https://github.com/skriptfabrik/n8n-nodes/pull/30)
- Add enhanced Google nodes [`#11`](https://github.com/skriptfabrik/n8n-nodes/pull/11)
- Add enhanced Clockify nodes [`#10`](https://github.com/skriptfabrik/n8n-nodes/pull/10)

### 🧩 General Changes

- Initial commit @schroedan [`2a8c68b`](https://github.com/skriptfabrik/n8n-nodes/commit/2a8c68bcf422052d2b2ae806778267b0b93e4ff3)
- Use n8n dependencies as peer dependencies @schroedan [`c0c7e34`](https://github.com/skriptfabrik/n8n-nodes/commit/c0c7e3462c0b0b40fd5b01ed210c391802e1dbf1)
- Add Google enhanced nodes to dependabot @schroedan [`12cc48f`](https://github.com/skriptfabrik/n8n-nodes/commit/12cc48f75bbcc12e687414b7d164aff186fe9e9b)
- Increase bugfix version @schroedan [`2813bbd`](https://github.com/skriptfabrik/n8n-nodes/commit/2813bbdf2d0bf952086b00df4b1b39ff7383c13c)
- Provide radable job names @schroedan [`e948fce`](https://github.com/skriptfabrik/n8n-nodes/commit/e948fce8b6c1194e85bd8ea9f2aa209fa2a94111)
- Fix package syntax @schroedan [`4493ea6`](https://github.com/skriptfabrik/n8n-nodes/commit/4493ea6fafd0a4050c23a026e82b23a97d0b8e92)
- Fix registry in publish config @schroedan [`c0d30b8`](https://github.com/skriptfabrik/n8n-nodes/commit/c0d30b8aa5657bb19140e8638223746f358197ca)
- Generate coverage report @schroedan [`87e3afe`](https://github.com/skriptfabrik/n8n-nodes/commit/87e3afecc23d13c38c33c89edb701f27cf7b2997)
- Add enhanced Google nodes o README.md @schroedan [`550f3a5`](https://github.com/skriptfabrik/n8n-nodes/commit/550f3a5227657e1b2b3c5b1ee5bcbbb430656cad)
- Remove unused tag patterns @schroedan [`148b3a6`](https://github.com/skriptfabrik/n8n-nodes/commit/148b3a6020975d44cb40bec5de907c726b89f3c2)
