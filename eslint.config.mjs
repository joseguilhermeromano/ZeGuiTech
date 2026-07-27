import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import baseConfig from '@zegui/config/eslint/base';

// Single root config for the whole workspace. ESLint's flat config resolves
// exactly one config file per run by walking up from `cwd` — per-package
// eslint.config.mjs files only work when a tool `cd`s into that package
// first (e.g. `turbo run lint`), not for repo-root invocations like
// `lint-staged`. `eslint-config-next` already bundles React, React Hooks
// and jsx-a11y, so it's applied repo-wide instead of layering our own
// `@zegui/config/eslint/next` preset on top (which would re-register the
// same plugins and ESLint's flat config rejects that).
export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/.next/**',
    '**/.turbo/**',
    '**/dist/**',
    '**/coverage/**',
    '**/playwright-report/**',
    '**/test-results/**',
    '**/out/**',
    '**/build/**',
    '**/next-env.d.ts',
  ]),
  ...baseConfig,
  ...nextVitals,
  ...nextTs,
]);
