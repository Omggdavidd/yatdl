// eslint.config.js
import google from 'eslint-config-google';
import js from '@eslint/js';
import jsdoc from 'eslint-plugin-jsdoc';

export default [

  {
    ignores: ['node_modules/', 'dist/', 'build/'],
  },
  js.configs.recommended,

  // Start with Google's configuration
  google,

  {
    plugins: {
      jsdoc,
    },
    rules: {
      // Disable the old, incompatible rules from google's config
      'valid-jsdoc': 'off',
      'require-jsdoc': 'off',

      // Optionally, enable the replacement JSDoc rules
      'jsdoc/require-jsdoc': 'warn',
      'jsdoc/require-description': 'warn',
      // Other JSDoc rules can be configured here
    },
  },
];
