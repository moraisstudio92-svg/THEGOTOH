const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desk', {
  mode: m => ipcRenderer.send('mode', String(m)),
  menu: s => ipcRenderer.send('menu', { cen: !!s.cen, abuy: !!s.abuy, som: !!s.som, cam: s.cam | 0 }),
  through: v => ipcRenderer.send('through', !!v),
  hide: () => ipcRenderer.send('hide'),
  on: f => ipcRenderer.on('opt', (_, a) => f(a))
});
