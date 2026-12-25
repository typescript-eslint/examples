# Example: Flat Config with Mixed JS and TS (Typed)

An example of using the [`typescript-eslint`](https://typescript-eslint.io/packages/typescript-eslint) package to lint both JavaScript and TypeScript code with type information.
Its `tsconfig.json` enables [`allowJs`](https://www.typescriptlang.org/tsconfig/#allowJs) so that `.js` files are included in the same project as `.ts` files.

## Setup

```shell
npm i
```

## Usage

```shell
npm run lint
```

```plaintext
> flat-config-mixed-js-typed@0.0.0 lint
> eslint src


~/typescript-eslint-examples/packages/flat-config-mixed-js-typed/src/greet.ts
  8:5  error  Unexpected `await` of a non-Promise (non-"Thenable") value  @typescript-eslint/await-thenable

~/typescript-eslint-examples/packages/flat-config-mixed-js-typed/src/index.js
  3:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises

~/typescript-eslint-examples/packages/flat-config-mixed-js-typed/src/legacy.js
  5:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises

✖ 3 problems (3 errors, 0 warnings)
```

`src/legacy.js` has a `// @ts-nocheck` comment, so `npm run tsc` doesn't report its type errors.
Typed lint rules still run on it.
