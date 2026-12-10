import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['app/**/*.spec.ts', 'tests/**/*.spec.ts'],
    environment: 'node',
  },
});
