// eslint.config.js
import google from 'eslint-config-google';
import js from '@eslint/js';
import jsdoc from 'eslint-plugin-jsdoc';
import tseslint from 'typescript-eslint';

export default [

  {
    ignores: ['node_modules/', 'dist/', 'build/'],
  },

  js.configs.recommended,

  // Start with Google's configuration
  google,

  // --- TS ONLY ---
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: tseslint.parser },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      // turn off rules that clash JS and using TS equivalents
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  {
    plugins: {
      jsdoc,
    },
    rules: {
      // core style rules
      'object-curly-spacing': ['error', 'always'],
      'quotes': ['error', 'single'],
      'arrow-parens': ['error', 'always'],
      'max-len': ['error', { code: 100, ignoreComments: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
      'padded-blocks': ['error', { blocks: 'never', classes: 'never', switches: 'never' }],
      'eol-last': ['error', 'always'],
      'comma-dangle': ['error', 'always-multiline'],

      // Disable the old, incompatible rules from google's config
      'valid-jsdoc': 'off',
      'require-jsdoc': 'off',

      // Optionally, enable the replacement JSDoc rules
      'jsdoc/require-jsdoc': 'warn',
      'jsdoc/require-description': 'warn',
    },
  },
];
