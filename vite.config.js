import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@uni_modules': fileURLToPath(new URL('./uni_modules', import.meta.url))
    },
  },
  build: {
    // 启用压缩
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    // 设置chunk大小警告限制
    chunkSizeWarningLimit: 1000,
    // 优化资源
    rollupOptions: {
      output: {
        // 手动分包
        manualChunks: {
          vendor: ['vue', 'vue-router'],
          element: ['element-plus'],
        },
        // 资源文件命名
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(png|jpe?g|gif|svg)$/.test(assetInfo.name)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)$/.test(assetInfo.name)) {
            return `assets/videos/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
      },
    },
  },
  // 开发服务器配置
  server: {
    // 配置主机地址，0.0.0.0 允许局域网访问
    host: '0.0.0.0',
    // 设置端口
    port: 5173,
    // 严格端口模式
    strictPort: false,
    // WebSocket 配置，提高稳定性
    hmr: {
      // 显示错误提示
      overlay: true,
      // 设置协议
      protocol: 'ws',
    },
    // 监听文件变化配置
    watch: {
      // 忽略 node_modules 以提高性能
      ignored: ['**/node_modules/**', '**/.git/**'],
      // 使用轮询代替文件系统事件（更稳定但性能稍低）
      usePolling: false,
    },
  },
})
