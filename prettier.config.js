/** @type {import("prettier").Config} */
const config = {
  // Matches .editorconfig: two spaces, LF line endings.
  useTabs: false,
  tabWidth: 2,
  endOfLine: 'lf',
  singleQuote: true,
  trailingComma: 'none',
  printWidth: 100,
  plugins: ['prettier-plugin-svelte'],
  overrides: [{ files: '*.svelte', options: { parser: 'svelte' } }]
};

export default config;
