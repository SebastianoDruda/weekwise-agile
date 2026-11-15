import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  prettier,
  svelte.configs.prettier,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // typescript-eslint recommends turning off no-undef in TypeScript projects:
      // https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
      'no-undef': 'off'
    }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser
      }
    }
  },
  {
    rules: {
      // Every button states its type, so a button never submits a form by accident.
      'svelte/button-has-type': 'error'
    }
  },
  // Layer rules (docs/architecture/adr/0002-code-organisation.md): domain → nothing,
  // server → domain, ui → domain. Routes may use every layer.
  {
    files: ['src/lib/domain/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(#lib/(server|ui)/|\\.\\./(server|ui)/)',
              message: 'src/lib/domain must not depend on the server or ui layers.'
            },
            {
              regex: '^(\\$app/|@sveltejs/|svelte(/|$)|node:)',
              message: 'src/lib/domain holds pure rules: no framework, browser or Node.js APIs.'
            }
          ]
        }
      ]
    }
  },
  {
    files: ['src/lib/server/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(#lib/ui/|\\.\\./ui/)',
              message: 'src/lib/server must not depend on the ui layer.'
            }
          ]
        }
      ]
    }
  },
  {
    files: ['src/lib/ui/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(#lib/server/|(\\.\\./)+server/)',
              message: 'src/lib/ui must not depend on the server layer; load data in routes.'
            }
          ]
        }
      ]
    }
  }
);
