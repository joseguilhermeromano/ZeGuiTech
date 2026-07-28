import '@testing-library/jest-dom/vitest';

interface AxeMatchers<R = unknown> {
  toHaveNoViolations(): R;
}

declare module 'vitest' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- required shape for vitest's matcher-extension declaration merging
  interface Assertion<T = unknown> extends AxeMatchers<T> {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- required shape for vitest's matcher-extension declaration merging
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
