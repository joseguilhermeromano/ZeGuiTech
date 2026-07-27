import { baseVitestConfig } from '@zegui/config/testing/vitest.base';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  baseVitestConfig,
  defineConfig({
    test: {
      exclude: ['**/node_modules/**', '**/.next/**', 'e2e/**'],
    },
  }),
);
