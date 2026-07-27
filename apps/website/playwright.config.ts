import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    // Settles GSAP fade-ins into their final state immediately instead of
    // mid-transition, so a11y/contrast scans and visibility checks aren't
    // racing an in-flight animation (the FadeIn primitive already treats
    // this as a first-class supported mode, not a test-only workaround).
    contextOptions: {
      reducedMotion: 'reduce',
    },
  },
  webServer: {
    command: 'pnpm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chromium',
      use: { ...devices['Pixel 7'] },
    },
  ],
});
