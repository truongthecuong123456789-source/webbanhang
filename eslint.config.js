import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: { sourceType: "module", parserOptions: { ecmaFeatures: { jsx: true } }, globals: { document: "readonly" } },
    rules: { "no-unused-vars": "off" },
  },
];
