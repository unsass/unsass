# UnSass

[![CI](https://img.shields.io/github/actions/workflow/status/unsass/unsass/publish.yml?branch=main&style=flat-square&label=CI)](https://github.com/unsass/unsass/actions/workflows/publish.yml)
[![License](https://img.shields.io/github/license/unsass/unsass?style=flat-square)](https://github.com/unsass/unsass/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev)

Monorepo of the small UnSass building blocks: Sass toolkits for strings, types and custom properties, published under
the `@unsass` scope and used by the other UnSass libraries.

## Packages

| Package                              | Version                                                                                                               | Description                                                        |
|--------------------------------------|-----------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|
| [`@unsass/string`](/packages/string) | [![npm](https://img.shields.io/npm/v/@unsass/string?style=flat-square)](https://www.npmjs.com/package/@unsass/string) | Composable Sass functions to manipulate, search and trim strings.  |
| [`@unsass/types`](/packages/types)   | [![npm](https://img.shields.io/npm/v/@unsass/types?style=flat-square)](https://www.npmjs.com/package/@unsass/types)   | Sass functions to check the type of a value.                       |
| [`@unsass/var`](/packages/var)       | [![npm](https://img.shields.io/npm/v/@unsass/var?style=flat-square)](https://www.npmjs.com/package/@unsass/var)       | Sass functions to create, read and parse the `var()` CSS function. |

`@unsass/string` builds on `@unsass/types`, and `@unsass/var` builds on `@unsass/string`. Each package requires Dart
Sass `>= 1.95.0`.

## Documentation

Guides and API reference for every package are on [unsass.dev](https://unsass.dev).

## Development

The packages live in `packages/*` as npm workspaces, so they resolve each other locally.

```shell
npm install    # install and link the workspaces
npm test       # run every Sass test (sass-true, through Vitest)
npm run lint   # lint the SCSS with Stylelint
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org), checked by commitlint on each commit.

## Releases

Packages are versioned independently with [Lerna](https://lerna.js.org). Each push to `main` runs the tests, then
`npm run release`, which publishes to npm and creates the GitHub releases:

- A breaking change bumps a major version, `feat` and `build(deps)` a minor, `fix` and `chore(deps)` a patch.
- A package with no such commit since its last release is not published.
- A package whose dependency is released is bumped too.

Versions and `CHANGELOG.md` files are generated: do not edit them by hand.

## License

[MIT](https://github.com/unsass/unsass/blob/main/LICENSE.md)
