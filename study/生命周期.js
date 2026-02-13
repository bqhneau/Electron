/*
  app.on 可以监听很多事件，比如 'ready', 'window-all-closed', 'before-quit', 'activate' 等
*/

const { app, BrowserWindow } = require('electron')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  })

  win.loadFile('index.html')
}

// 当应用程序准备好后，创建一个浏览器窗口
app.whenReady().then(() => {
  createWindow()
})

// 当所有窗口关闭后，退出应用程序
app.on('window-all-closed', () => {
  // 针对特定平台处理，electron 只支持持三个平台：win32 (Windows), linux (Linux) 和 darwin (macOS)
  if (process.platform !== 'darwin') app.quit()
})

// 如果没有窗口打开则打开一个窗口
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})