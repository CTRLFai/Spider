const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('pet', {
  walk: (dx) => ipcRenderer.send('walk', dx),
  drag: (x, y) => ipcRenderer.send('drag', { x, y }),
  drop: () => ipcRenderer.send('drop'),
  menu: () => ipcRenderer.send('menu'),
  on: (ch, fn) => ipcRenderer.on(ch, (_e, a) => fn(a))
});
