import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'
import electronRenderer from 'vite-plugin-electron-renderer'

// https://github.com/electron-vite/vite-plugin-electron
export default defineConfig({
  plugins: [
    vue(),
    electron([
      {
        // 主进程入口文件
        entry: 'electron/main.js',
      },
      {
        // 预加载脚本
        entry: 'electron/preload.js',
        onstart(options) {
          // 通知渲染进程重新加载页面
          options.reload()
        },
      },
    ]),
    electronRenderer()
  ],
  // 开发服务器配置
  server: {
    port: 5173
  },
  // 构建配置
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
