# @unsass/string

[![npm version](https://img.shields.io/npm/v/@unsass/string?style=flat-square)](https://www.npmjs.com/package/@unsass/string)
[![npm downloads](https://img.shields.io/npm/dm/@unsass/string?style=flat-square)](https://www.npmjs.com/package/@unsass/string)
[![License](https://img.shields.io/npm/l/@unsass/string?style=flat-square)](https://github.com/unsass/unsass/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev/string/getting-started)

[![@unsass/string](https://raw.githubusercontent.com/unsass/unsass/main/packages/string/.github/banner.svg)](https://unsass.dev/string/getting-started)

A Sass toolkit for manipulating strings: replace and trim substrings, test prefixes and suffixes, convert between
strings and numbers, and combine class-like names. The Sass built-in `sass:string` functions are forwarded under the
same namespace.

## Installation

```shell
npm install @unsass/string
```

Requires Dart Sass `>= 1.95.0`.

## Usage

```scss
@use "@unsass/string";

.#{string.combine("button", "label")} {
    color: darkcyan;
}
```

```css
.button-label {
    color: darkcyan;
}
```

## API

### Functions

| Function | Description |
|---|---|
| [`replace($string, $query, $replace)`](https://unsass.dev/string/functions#replace-string-query-replace) | Replaces every occurrence of a substring. |
| [`to-number($value)`](https://unsass.dev/string/functions#to-number-value) | Converts a string of digits to a number. |
| [`from-number($value)`](https://unsass.dev/string/functions#from-number-value) | Converts a number to a string. |
| [`starts-with($string, $substring)`](https://unsass.dev/string/functions#starts-with-string-substring) | Whether a string starts with a substring. |
| [`ends-with($string, $substring)`](https://unsass.dev/string/functions#ends-with-string-substring) | Whether a string ends with a substring. |
| [`trim-start($string, $target)`](https://unsass.dev/string/functions#trim-start-string-target) | Removes one leading occurrence. |
| [`trim-end($string, $target)`](https://unsass.dev/string/functions#trim-end-string-target) | Removes one trailing occurrence. |
| [`trim($string, $start, $end)`](https://unsass.dev/string/functions#trim-string-start-end) | Removes one leading and one trailing occurrence. |
| [`combine($values...)`](https://unsass.dev/string/functions#combine-values) | Joins strings with a dash, skipping falsy values. |

## Documentation

Full reference, examples and best practices on **[unsass.dev](https://unsass.dev/string/getting-started)**.

## License

[MIT](https://github.com/unsass/unsass/blob/main/LICENSE.md)
