import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: { SpikeButton: 'src/SpikeButton.vue' },
      formats: ['es'],
    },
    rollupOptions: { external: ['vue'] },
  },
})
