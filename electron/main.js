/*
  app: 主应用，控制着应用程序的事件生命周期
  BrowserWindow: 浏览器窗口,创建和管理 app 的窗口
*/
const { app, BrowserWindow, ipcMain, dialog, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs')

// 判断是否为开发环境
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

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

  // 开发环境加载 Vite 开发服务器，生产环境加载打包后的文件
  if (isDev) {
    win.loadURL('http://localhost:5173')
    // 打开开发者工具
    win.webContents.openDevTools()
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

// 当应用程序准备好后，创建一个浏览器窗口
app.whenReady().then(() => {
  createWindow()

  // 如果没有窗口打开则打开一个窗口, active 代表应用程序被激活
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

  // 写入文件
  ipcMain.on('write-file', async (_, content) => {
    try {
      const filePath = path.join(__dirname, '../file/input.txt')
      fs.writeFileSync(filePath, content)

      // 使用 Electron 原生对话框显示成功消息
      const iconPath = path.join(__dirname, '../assets/success-icon.png')
      const dialogOptions = {
        title: '成功',
        icon: nativeImage.createFromPath(iconPath),
        message: '文件写入成功',
        detail: `文件路径：${filePath}`,
        buttons: ['确定']
      }

      await dialog.showMessageBox(dialogOptions)
    } catch (error) {

      // 显示错误对话框
      await dialog.showMessageBox({
        type: 'error',
        title: '错误',
        message: '文件写入失败',
        detail: error.message,
        buttons: ['确定']
      })
    }
  })
})

// 读取文件
ipcMain.handle('read-file', async (event) => {
  try {
    // 固定读取项目目录下的 file/input.txt
    const filePath = path.join(__dirname, '../file/input.txt')

    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      return { success: false, error: '文件不存在，请先写入内容' }
    }

    const content = fs.readFileSync(filePath, 'utf8')
    return { success: true, content }
  } catch (error) {
    console.error('读取文件失败:', error)
    return { success: false, error: error.message }
  }
})

// 当所有窗口关闭后，退出应用程序, window-all-closed 代表所有窗口关闭
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
