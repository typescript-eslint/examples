# typescript-eslint Examples

Various examples of working with typescript-eslint. 📝

| Example                                                                                 | Use Case                                                                                                    |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`eslint-plugin-example-typed-linting`](./packages/eslint-plugin-example-typed-linting) | ESLint plugin showing typed linting with `@typescript-eslint/utils`.                                        |
| [`fastify-floating-promises`](./packages/fastify-floating-promises)                     | Using Fastify along with the `@typescript-eslint/no-floating-promises` `allowForKnownSafePromises` option.  |
| [`flat-config-disable-type-checked`](./packages/flat-config-disable-type-checked)       | Linting TypeScript code with type information, disabling typed rules on `*.js` files.                       |
| [`flat-config-mixed-js-typed`](./packages/flat-config-mixed-js-typed)                   | Linting JavaScript and TypeScript code with type information from one `tsconfig.json`.                      |
| [`flat-config-mixed-js-typed-jsconfig`](./packages/flat-config-mixed-js-typed-jsconfig) | Linting JavaScript code with type information from a `jsconfig.json`, alongside TypeScript code.            |
| [`flat-config-mixed-js-untyped`](./packages/flat-config-mixed-js-untyped)               | Linting TypeScript code with type information and JavaScript code without it.                               |
| [`flat-config-typed`](./packages/flat-config-typed)                                     | Linting TypeScript code with type information using Project Service.                                        |
| [`flat-config-typed-tsconfig`](./packages/flat-config-typed-tsconfig)                   | Linting TypeScript code with type information and a `tsconfig.eslint.json`.                                 |
| [`flat-config-typed-tsgo`](./packages/flat-config-typed-tsgo)                           | Linting TypeScript code with type information from TypeScript 7.1 ("tsgo"). _(experimental)_                |
| [`flat-config-typed-tsrs`](./packages/flat-config-typed-tsrs)                           | Linting TypeScript code with type information from tsrs. _(experimental)_                                   |
| [`flat-config-untyped`](./packages/flat-config-untyped)                                 | Linting TypeScript code without type information.                                                           |
| [`node-test-floating-promises`](./packages/node-test-floating-promises)                 | Using `node:test` along with the `@typescript-eslint/no-floating-promises` `allowForKnownSafeCalls` option. |
| [`redux-toolkit-floating-promises`](./packages/redux-toolkit-floating-promises)         | Using Redux Toolkit with the `@typescript-eslint/no-floating-promises` `allowForKnownSafePromises` option.  |
| [`typed-rule-via-linter`](./packages/typed-rule-via-linter)                             | Running a single typed rule via ESLint's `Linter` class.                                                    |
| [`typescript-estree-standalone`](./packages/typescript-estree-standalone)               | Using the `@typescript-eslint/estree` package to generate an AST standalone (without ESLint).               |
