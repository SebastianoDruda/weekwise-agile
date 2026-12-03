import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

// Layer rules (docs/architecture/adr/0002-code-organisation.md): domain → nothing,
// server → domain, ui → domain. Routes may use every layer.
const layerPatterns = {
  domain: [
    {
      regex: '^(#lib/(server|ui)/|(\\.\\./)+(server|ui)/)',
      message: 'src/lib/domain must not depend on the server or ui layers.'
    },
    {
      regex: '^(\\$app/|@sveltejs/|svelte(/|$)|node:)',
      message: 'src/lib/domain holds pure rules: no framework, browser or Node.js APIs.'
    }
  ],
  server: [
    {
      regex: '^(#lib/ui/|(\\.\\./)+ui/)',
      message: 'src/lib/server must not depend on the ui layer.'
    }
  ],
  ui: [
    {
      regex: '^(#lib/server/|(\\.\\./)+server/)',
      message: 'src/lib/ui must not depend on the server layer; load data in routes.'
    }
  ]
};

// Section rules (docs/architecture/adr/0005-feature-folders-inside-layers.md): inside a layer,
// backup → connect → planner → work → shared, so the sections never form a cycle.
const sectionForbidden = {
  shared: 'work|planner|connect|backup',
  work: 'planner|connect|backup',
  planner: 'connect|backup',
  connect: 'backup'
};

function importBoundaries() {
  const rule = (patterns) => ({ 'no-restricted-imports': ['error', { patterns }] });
  const configs = Object.entries(layerPatterns).map(([layer, patterns]) => ({
    files: [`src/lib/${layer}/**`],
    rules: rule(patterns)
  }));
  for (const layer of ['domain', 'server']) {
    for (const [section, forbidden] of Object.entries(sectionForbidden)) {
      configs.push({
        files: [`src/lib/${layer}/${section}/**`],
        rules: rule([
          ...layerPatterns[layer],
          {
            regex: `^(#lib/${layer}/|(\\.\\./)+)(${forbidden})/`,
            message: `${layer}/${section} must not depend on ${forbidden.replaceAll('|', ', ')} (ADR 0005).`
          }
        ])
      });
    }
  }
  return configs;
}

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
  // Import boundaries. Each file gets one no-restricted-imports rule with every pattern that applies
  // to it, because a later config object would replace (not extend) an earlier one.
  ...importBoundaries()
);
