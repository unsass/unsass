# @unsass/var

[![npm version](https://img.shields.io/npm/v/@unsass/var?style=flat-square)](https://www.npmjs.com/package/@unsass/var)
[![npm downloads](https://img.shields.io/npm/dm/@unsass/var?style=flat-square)](https://www.npmjs.com/package/@unsass/var)
[![License](https://img.shields.io/npm/l/@unsass/var?style=flat-square)](https://github.com/unsass/unsass/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev/var/getting-started)

[![@unsass/var](https://raw.githubusercontent.com/unsass/unsass/main/packages/var/.github/banner.svg)](https://unsass.dev/var/getting-started)

A Sass toolkit for working with the `var()` CSS function. Create `var()` calls with an optional fallback, then
read their name and fallback back so custom-property logic stays readable and consistent.

## Installation

```shell
npm install @unsass/var
```

Requires Dart Sass `>= 1.95.0`.

## Usage

```scss
@use "@unsass/var";

.foo {
    color: var.create("primary-color", darkcyan);
}
```

```css
.foo {
    color: var(--primary-color, darkcyan);
}
```

## API

### Functions

| Function | Description |
|---|---|
| [`create($name, $fallback)`](https://unsass.dev/var/functions#create-name-fallback) | Creates a `var()` function, with an optional fallback. |
| [`create-name($name)`](https://unsass.dev/var/functions#create-name-name) | Custom property name, prefixed with `--`. |
| [`name($var)`](https://unsass.dev/var/functions#name-var) | Name of a `var()` function. |
| [`fallback($var)`](https://unsass.dev/var/functions#fallback-var) | Fallback of a `var()` function. |
| [`parse($var)`](https://unsass.dev/var/functions#parse-var) | Map of the name and fallback of a `var()` function. |

## Documentation

Full reference, examples and best practices on **[unsass.dev](https://unsass.dev/var/getting-started)**.

## License

[MIT](https://github.com/unsass/unsass/blob/main/LICENSE.md)
