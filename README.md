# simple-release

[![Build status][build]][build-url]
[![Coverage status][coverage]][coverage-url]

[build]: https://img.shields.io/github/actions/workflow/status/TrigenSoftware/simple-release-tools/tests.yml?branch=main
[build-url]: https://github.com/TrigenSoftware/simple-release-tools/actions

[coverage]: https://coveralls.io/repos/github/TrigenSoftware/simple-release/badge.svg?branch=main
[coverage-url]: https://coveralls.io/github/TrigenSoftware/simple-release?branch=main

A simple tool to automate version bumps, changelogs, and releases using [Conventional Commits](https://conventionalcommits.org).

- 📄 Uses [conventional-changelog](https://github.com/conventional-changelog/conventional-changelog) to parse commits, determine the next version, and generate a changelog.
- 🗂️ Supports monorepos and can release multiple packages in a single run.
- 🧩 Flexible and extensible with custom addons for different project types.
- 🚀 Has [GitHub Action](https://github.com/TrigenSoftware/simple-release-action) to automate releases in CI/CD pipelines.

For more details, guides and API references, check out the [documentation website](https://simple-release.js.org).

> [!TIP]
> New to Conventional Commits? [Check out The Complete Guide](https://simple-release.js.org/getting-started/complete-guide/).

## Available packages

| Name | Description | Version |
|------|-------------|---------|
| [`@simple-release/core`](packages/core#readme) | A simple tool to release projects with monorepo support. | [![NPM version][core-npm]][core-npm-url] |
| [`@simple-release/config`](packages/config#readme) | A simple-release config loader. | [![NPM version][config-npm]][config-npm-url] |
| [`@simple-release/npm`](packages/npm#readme) | A npm addon for simple-release. | [![NPM version][npm-npm]][npm-npm-url] |
| [`@simple-release/pnpm`](packages/pnpm#readme) | A pnpm addon for simple-release. | [![NPM version][pnpm-npm]][pnpm-npm-url] |
| [`@simple-release/node-gha`](packages/node-gha#readme) | A Node.js GitHub Actions addon for simple-release. | [![NPM version][node-gha-npm]][node-gha-npm-url] |
| [`@simple-release/github`](packages/github#readme) | A github release addon for simple-release. | [![NPM version][github-npm]][github-npm-url] |
| [`@simple-release/github-action`](packages/github-action#readme) | A simple-release api for github action. | [![NPM version][github-action-npm]][github-action-npm-url] |
| [`simple-github-release`](packages/simple-github-release#readme) | A simple tool to create GitHub releases. | [![NPM version][simple-github-release-npm]][simple-github-release-npm-url] |

<!-- core -->

[core-npm]: https://img.shields.io/npm/v/@simple-release/core.svg
[core-npm-url]: https://www.npmjs.com/package/@simple-release/core

<!-- config -->

[config-npm]: https://img.shields.io/npm/v/@simple-release/config.svg
[config-npm-url]: https://www.npmjs.com/package/@simple-release/config

<!-- npm -->

[npm-npm]: https://img.shields.io/npm/v/@simple-release/npm.svg
[npm-npm-url]: https://www.npmjs.com/package/@simple-release/npm

<!-- pnpm -->

[pnpm-npm]: https://img.shields.io/npm/v/@simple-release/pnpm.svg
[pnpm-npm-url]: https://www.npmjs.com/package/@simple-release/pnpm

<!-- node-gha -->

[node-gha-npm]: https://img.shields.io/npm/v/@simple-release/node-gha.svg
[node-gha-npm-url]: https://www.npmjs.com/package/@simple-release/node-gha

<!-- github -->

[github-npm]: https://img.shields.io/npm/v/@simple-release/github.svg
[github-npm-url]: https://www.npmjs.com/package/@simple-release/github

<!-- github-action -->

[github-action-npm]: https://img.shields.io/npm/v/@simple-release/github-action.svg
[github-action-npm-url]: https://www.npmjs.com/package/@simple-release/github-action

<!-- simple-github-release -->

[simple-github-release-npm]: https://img.shields.io/npm/v/simple-github-release.svg
[simple-github-release-npm-url]: https://www.npmjs.com/package/simple-github-release
