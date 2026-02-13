/*
  预加载脚本：用于主进程和渲染进程之间的通信
    1.如何让预加载脚本执行
      在 BrowserWindow 的 webPreferences 中配置 preload 属性
    2.预加载脚本在渲染进程运行时执行
      三者顺序： main.js -> preload.js -> render.js
*/

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electron', {
  sayHello: () => ipcRenderer.invoke('say-hello')
})