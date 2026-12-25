# Example: Flat Config with Mixed JS and TS (Untyped JS)

An example of using the [`typescript-eslint`](https://typescript-eslint.io/packages/typescript-eslint) package to lint TypeScript code with type information and JavaScript code without type information.
Its `eslint.config.js` uses the [`disableTypeChecked`](https://typescript-eslint.io/users/configs/#disable-type-checked) config on `.js` files, so they don't need to be included in the `tsconfig.json`.

## Setup

```shell
npm i
```

## Usage

```shell
npm run lint
```

```plaintext
> flat-config-mixed-js-untyped@0.0.0 lint
> eslint src


~/typescript-eslint-examples/packages/flat-config-mixed-js-untyped/src/greet.ts
  8:5  error  Unexpected `await` of a non-Promise (non-"Thenable") value  @typescript-eslint/await-thenable

✖ 1 problem (1 error, 0 warnings)
```

`src/index.js` has a floating promise, but isn't reported on because `@typescript-eslint/no-floating-promises` is a typed rule.
