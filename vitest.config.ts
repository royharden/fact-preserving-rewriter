import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    // Full-suite parity and corpus rebuilds exceed Vitest's 5000ms default on this host.
    testTimeout: 30_000,
  },
});
