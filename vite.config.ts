import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      // Add one entry per component as they land (e.g. SSButton: 'src/components/SSButton.vue').
      entry: { index: 'src/index.ts' },
      formats: ['es'],
    },
    rollupOptions: { external: ['vue', 'reka-ui'] },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
  },
  fmt: {
    singleQuote: true,
    semi: false,
    printWidth: 100,
    ignorePatterns: ['dist/**', 'storybook-static/**', 'spike/**', 'docs/**', 'pnpm-lock.yaml'],
  },
  lint: {
    plugins: ['typescript', 'oxc', 'vue'],
    categories: { correctness: 'error', suspicious: 'error' },
    ignorePatterns: ['dist/**', 'storybook-static/**', 'spike/**'],
  },
})
