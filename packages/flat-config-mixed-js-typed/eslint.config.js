// @ts-check

import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig({
  extends: [eslint.configs.recommended, tseslint.configs.recommendedTypeChecked],
  languageOptions: {
    parserOptions: {
      projectService: true,
    },
  },
  rules: {
    // Allows files to opt out of type checking if they explain why.
    // Typed lint rules still run on those files.
    "@typescript-eslint/ban-ts-comment": [
      "error",
      { "ts-nocheck": "allow-with-description" },
    ],
  },
});
