# Example: Flat Config with Mixed JS and TS (Typed with a JSConfig)

An example of using the [`typescript-eslint`](https://typescript-eslint.io/packages/typescript-eslint) package to lint both JavaScript and TypeScript code with type information, using a separate `jsconfig.json` for `.js` files.
Project Service uses the `jsconfig.json` for files that aren't included by the `tsconfig.json`.

## Setup

```shell
npm i
```

## Usage

```shell
npm run lint
```

```plaintext
> flat-config-mixed-js-typed-jsconfig@0.0.0 lint
> eslint src


~/typescript-eslint-examples/packages/flat-config-mixed-js-typed-jsconfig/src/greet.ts
  8:5  error  Unexpected `await` of a non-Promise (non-"Thenable") value  @typescript-eslint/await-thenable

~/typescript-eslint-examples/packages/flat-config-mixed-js-typed-jsconfig/src/index.js
  3:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises

✖ 2 problems (2 errors, 0 warnings)
```

If you delete `jsconfig.json`, linting `src/index.js` will instead give a parsing error that it _"was not found by the project service"_.
