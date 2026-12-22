# Changelog

## [headwind-mdm-0.2.3](https://github.com/skriptfabrik/n8n-nodes/compare/headwind-mdm-0.2.2...headwind-mdm-0.2.3) (2026-12-22)

### 🐛 Bug Fixes

- correct node attribute in codex files ([#1451](https://github.com/skriptfabrik/n8n-nodes/issues/1451)) ([a030894](https://github.com/skriptfabrik/n8n-nodes/commit/a0308949d6763e10c5a58bb87425fac5c1ee19a8))
- fix documentation links in node codex file ([#1408](https://github.com/skriptfabrik/n8n-nodes/issues/1408)) ([7ee7f69](https://github.com/skriptfabrik/n8n-nodes/commit/7ee7f698497f31a9f5e241123e913f1eae65f643))

## [headwind-mdm-0.2.2](https://github.com/skriptfabrik/n8n-nodes/compare/headwind-mdm-0.2.1...headwind-mdm-0.2.2) (2026-12-02)

### 🐛 Bug Fixes

- add repository directory to all package manifests ([#1381](https://github.com/skriptfabrik/n8n-nodes/issues/1381)) ([da1d97b](https://github.com/skriptfabrik/n8n-nodes/commit/da1d97b2950ea66155ee2a898dc748beda4bf4fd))

## [headwind-mdm-0.2.1](https://github.com/skriptfabrik/n8n-nodes/compare/headwind-mdm-0.2.0...headwind-mdm-0.2.1) (2026-12-01)

### 🐛 Bug Fixes

- use themed icon form ([#1363](https://github.com/skriptfabrik/n8n-nodes/issues/1363)) ([2873d76](https://github.com/skriptfabrik/n8n-nodes/commit/2873d760b8d4eb398c83cb39a18bcd1ab898988d))

## [headwind-mdm-0.2.0](https://github.com/skriptfabrik/n8n-nodes/compare/headwind-mdm-0.1.0...headwind-mdm-0.2.0) (2026-09-24)

### ✨ New Features

- enhance multipart form handling for Readable streams and add tests #1201 ([4deb766](https://github.com/skriptfabrik/n8n-nodes/commit/4deb766de1a5fc283d6b8efb6f790a0bdb0d0d4e))
- fail fast when dependencies are not up to date #1 ([baf5cb2](https://github.com/skriptfabrik/n8n-nodes/commit/baf5cb29d2b37fa3a7abfca471f3b8a33a675992))
- prepare n8n nodes for cloud readiness by inlining runtime dependencies #1201 ([a08f0d8](https://github.com/skriptfabrik/n8n-nodes/commit/a08f0d80572acfbc41029d3e8cfc2b4f7d7c787e))

### 🐛 Bug Fixes

- add missing comma #1201 ([9b06a09](https://github.com/skriptfabrik/n8n-nodes/commit/9b06a09988066e3248a4e88a8733e92050191f08))
- disable blockExoticSubdeps for xlsx package #1 ([b24d081](https://github.com/skriptfabrik/n8n-nodes/commit/b24d081e2c0c15efa3e5f1381e5de28d78b4c6ae))
- exit with error code #1201 ([7e16620](https://github.com/skriptfabrik/n8n-nodes/commit/7e166200cbde457d4969a4644b90f3e7753199d9))
- frozen pnpm lockfile (#1207) ([2b67520](https://github.com/skriptfabrik/n8n-nodes/commit/2b675204948c6e07a05b9816e550a8369d9bd1da))
- lint failure due to missing itemIndex in NodeApiError #1201 ([6a6607f](https://github.com/skriptfabrik/n8n-nodes/commit/6a6607f78741a3e1dfcaabdb600aad8794d21f5a))
- linter issues ([N8N-36](https://skriptfabrik.atlassian.net/browse/N8N-36)) ([6478ea3](https://github.com/skriptfabrik/n8n-nodes/commit/6478ea3ca42c962c2e98ee745e77c7713babb0c4))
- prevent regression and enhance buildRenderOptions to support additional options #1201 ([8454d86](https://github.com/skriptfabrik/n8n-nodes/commit/8454d86d231a936c4b4fcd79c41b06d6bcbbef61))
- project update operation without currency field #1136 ([aca0ec8](https://github.com/skriptfabrik/n8n-nodes/commit/aca0ec87642cd5b190db2e0714640c99403c7526))
- remove string equivalence check for assessment #1201 ([1f08033](https://github.com/skriptfabrik/n8n-nodes/commit/1f0803381cb07f0271df93d78b65428ff79559db))
- remove unnecessary config from pnpm-workspace #1 ([0404264](https://github.com/skriptfabrik/n8n-nodes/commit/04042648b7e4e560461743b86d43cc99a09c373a))
- set pre authentication retry status code to 403 (#1289) ([b280107](https://github.com/skriptfabrik/n8n-nodes/commit/b28010727fbfadab17d2eff42ab6b4814fb41c07))
- update pnpm lock and fix n8n-core patch file #1 ([424b566](https://github.com/skriptfabrik/n8n-nodes/commit/424b5661428ebe45fb2d8d5b6fb68e97f8fc0b81)), closes [n8n-core](https://skriptfabrik.atlassian.net/browse/n8n-core)
- use available buffer instead of creating a new one #1201 ([ff917b2](https://github.com/skriptfabrik/n8n-nodes/commit/ff917b2082ccaa2a93e863445099a044e285c574))
- use private key id in jwt header #1201 ([2f2e542](https://github.com/skriptfabrik/n8n-nodes/commit/2f2e54229d66bec11805c245faa68a1be0a707f1))

## [headwind-mdm-0.1.0](https://github.com/skriptfabrik/n8n-nodes/compare/headwind-mdm-0.0.0...headwind-mdm-0.1.0) (2026-02-05)

### ✨ New Features

- add headwind-mdm credential (LAA-236) ([8f66692](https://github.com/skriptfabrik/n8n-nodes/commit/8f66692113cacfb3b0387962e8bcd439a8e45462))
- add headwind-mdm node (LAA-236) ([6f5b9e0](https://github.com/skriptfabrik/n8n-nodes/commit/6f5b9e0dea0989a72faf5237961c3415b2eb3b1e))

<!-- markdownlint-disable MD013 MD024 -->
# Changelog

### 🧩 General Changes
