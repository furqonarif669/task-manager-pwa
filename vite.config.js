import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'esnext'
  },
  resolve: {
    alias: {
      '$components': '/root/repos/task-manager-pwa/src/components',
      '$stores': '/root/repos/task-manager-pwa/src/stores',
      '$types': '/root/repos/task-manager-pwa/src/types',
      '$lib': '/root/repos/task-manager-pwa/src/lib'
    }
  }
});