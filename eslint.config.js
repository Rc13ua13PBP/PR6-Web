import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist', 'coverage'] },
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: globals.browser },
    rules: { 'no-unused-vars': 'error', eqeqeq: 'error' },
  },
  {
    // конфігураційні файли виконуються в Node.js, а не в браузері
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
];
