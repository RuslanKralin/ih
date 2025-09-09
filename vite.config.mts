import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import ViteRestart from 'vite-plugin-restart'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  base: '',
  plugins: [
    tsconfigPaths(),
    react(),
    ViteRestart({
      restart: ['my.config.[jt]s']
    }),
    svgr()
  ],
  server: {
    open: true,
    port: 3000
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler'
      }
    }
  }
})
