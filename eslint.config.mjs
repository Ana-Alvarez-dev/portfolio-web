import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import prettier from 'eslint-config-prettier/flat';

export default [
  // Generated files and dependencies
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      '.astro/**',
      '.lighthouseci/**',
      '.vercel/**',
      'coverage/**',
      'test/reports/**',
      'test/screenshots/**',
      '.github/modernize/.runtime/**',
    ],
  },

  // JavaScript
  js.configs.recommended,

  // TypeScript
  ...tseslint.configs.recommended,

  // Astro components
  ...astro.configs.recommended,

  // Application environment
  {
    files: ['src/**/*.{js,mjs,ts,jsx,tsx,astro}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // React Hooks
  {
    files: ['src/**/*.{jsx,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },

  // Test environment
  {
    files: ['test/**/*.{js,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.mocha,
      },
    },
  },

  // Configuration files
  {
    files: ['*.config.{js,mjs,ts}'],
    languageOptions: {
      globals: globals.node,
    },
  },
  // Prettier integration
  prettier,
];
