import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { TDesignResolver } from '@tdesign-vue-next/auto-import-resolver';
import { VantResolver } from 'unplugin-vue-components/resolvers';


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
   resolvers: [ElementPlusResolver(),TDesignResolver({
        library: 'vue-next'
      })],
   }),
  Components({
   resolvers: [ElementPlusResolver(),VantResolver(),TDesignResolver({
        library: 'vue-next'
      })],
   }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
