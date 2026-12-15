# @unsass/types

[![npm version](https://img.shields.io/npm/v/@unsass/types?style=flat-square)](https://www.npmjs.com/package/@unsass/types)
[![npm downloads](https://img.shields.io/npm/dm/@unsass/types?style=flat-square)](https://www.npmjs.com/package/@unsass/types)
[![License](https://img.shields.io/npm/l/@unsass/types?style=flat-square)](https://github.com/unsass/unsass/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev/types/getting-started)

[![@unsass/types](https://raw.githubusercontent.com/unsass/unsass/main/packages/types/.github/banner.svg)](https://unsass.dev/types/getting-started)

A Sass toolkit for checking the type of a value. Each `is-*` function wraps `meta.type-of()` in a readable
predicate, so conditions and input validation stay concise and consistent.

## Installation

```shell
npm install @unsass/types
```

Requires Dart Sass `>= 1.95.0`.

## Usage

```scss
@use "@unsass/types";

$width: 12px;

.foo {
    @if types.is-number($width) {
        width: $width;
    }
}
```

```css
.foo {
    width: 12px;
}
```

## API

### Functions

| Function | Description |
|---|---|
| [`is-number($value)`](https://unsass.dev/types/functions#is-number-value) | Whether a value is a number, with or without a unit. |
| [`is-string($value)`](https://unsass.dev/types/functions#is-string-value) | Whether a value is a string, quoted or not. |
| [`is-color($value)`](https://unsass.dev/types/functions#is-color-value) | Whether a value is a color. |
| [`is-list($value)`](https://unsass.dev/types/functions#is-list-value) | Whether a value is a list. |
| [`is-map($value)`](https://unsass.dev/types/functions#is-map-value) | Whether a value is a map. |
| [`is-boolean($value)`](https://unsass.dev/types/functions#is-boolean-value) | Whether a value is `true` or `false`. |
| [`is-null($value)`](https://unsass.dev/types/functions#is-null-value) | Whether a value is `null`. |

## Documentation

Full reference, examples and best practices on **[unsass.dev](https://unsass.dev/types/getting-started)**.

## License

[MIT](https://github.com/unsass/unsass/blob/main/LICENSE.md)
