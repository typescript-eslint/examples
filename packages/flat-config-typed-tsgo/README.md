# Example: Flat Config (Typed, tsgo)

An example of using the [`typescript-eslint`](https://typescript-eslint.io/packages/typescript-eslint) package to lint TypeScript code with type information from TypeScript 7.1 ("tsgo").

This uses typescript-eslint's [experimental native backends](https://typescript-eslint.io/packages/parser#experimental-native-backends), which need TypeScript 7.1 (aliased as `@typescript/native`) installed alongside TypeScript 6.

## Setup

```shell
npm i
```

## Usage

```shell
npm run lint
```

```plaintext
> flat-config-typed-tsgo@0.0.0 lint
> eslint src


~/typescript-eslint-examples/packages/flat-config-typed-tsgo/src/index.ts
  8:5  error  Unexpected `await` of a non-Promise (non-"Thenable") value  @typescript-eslint/await-thenable

✖ 1 problem (1 error, 0 warnings)
```
