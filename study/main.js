/*
  app: 主应用，控制着应用程序的事件生命周期
  BrowserWindow: 浏览器窗口,创建和管理 app 的窗口
*/
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const createWindow = () => {
  // 创建一个浏览器窗口
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // 要求绝对路径
      contextIsolation: true, // 启用上下文隔离（安全）
      nodeIntegration: false // 禁用 Node.js 集成（安全）
    } // 预加载脚本
  })

  // 加载 index.html 文件
  win.loadFile('pages/index.html')
}

// 当应用程序准备好后，创建一个浏览器窗口
app.whenReady().then(() => {
  createWindow()

  // 如果没有窗口打开则打开一个窗口, active 代表应用程序被激活
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

  // 监听渲染进程发送来的消息
  ipcMain.handle('say-hello', () => {
    return 'Hello from main process'
  })
})

// 当所有窗口关闭后，退出应用程序, window-all-closed 代表所有窗口关闭
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})