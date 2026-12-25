# Example: Flat Config (Typed, tsrs)

An example of using the [`typescript-eslint`](https://typescript-eslint.io/packages/typescript-eslint) package to lint TypeScript code with type information from [tsrs](https://github.com/oxc-project/tsrs), a Rust port of TypeScript 7.

This uses typescript-eslint's [experimental native backends](https://typescript-eslint.io/packages/parser#experimental-native-backends), which need `tsrs` installed alongside TypeScript 6.

## Setup

```shell
npm i
```

## Usage

```shell
npm run lint
```

```plaintext
> flat-config-typed-tsrs@0.0.0 lint
> eslint src


~/typescript-eslint-examples/packages/flat-config-typed-tsrs/src/index.ts
  8:5  error  Unexpected `await` of a non-Promise (non-"Thenable") value  @typescript-eslint/await-thenable

✖ 1 problem (1 error, 0 warnings)
```
