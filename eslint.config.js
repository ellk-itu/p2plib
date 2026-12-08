import tseslint from "typescript-eslint";

import eslint from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import simpleImportSort from "eslint-plugin-simple-import-sort";

export default [
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...tseslint.configs.stylistic,

  {
    // Custom rules and plugins
    plugins: {
      import: importPlugin,
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      // Simple Import Sort
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["apache"],
            ["builtin"],
            ["external"],
            ["internal"],
            ["parent", "sibling", "index", "source"],
            ["underscore"],
            ["object"],
            ["string"],
            ["number"],
            ["array"],
            ["variable"],
            ["keyword"],
            ["type"],
            ["default"],
          ],
        },
      ],

      // TypeScript specific
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^\\w*\\([\\w\\s,]*\\)$",
          varsIgnorePattern: "^\\w*\\([\\w\\s,]*\\)$",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-definitions": "error",
    },
  },

  // Ignore files/folders
  {
    ignores: [
      "dist/",
      "node_modules/",
      "scripts/",
      "test.env",
      "src/server/openapi.ts",
      "eslint.config.js",
    ],
  },

  // Prettier integration (must be last)
  prettierConfig,
];
