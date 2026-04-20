import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    rules: {
      // Disallow var - use const or let instead
      "no-var": "error",
      // Disallow unused variables
      "no-unused-vars": "error",
      // Require semicolons
      "semi": ["error", "always"],
      // Require const where variable is never reassigned
      "prefer-const": "error",
      // Disallow == in favor of ===
      "eqeqeq": ["error", "always"],
      // Disallow console statements in production code
      "no-console": "warn"
    },
  },
];
