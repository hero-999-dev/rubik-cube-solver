const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rcs', {
  chat: (message) => ipcRenderer.invoke('chat', message),
  cancelChat: () => ipcRenderer.invoke('chat-cancel'),
  newChat: () => ipcRenderer.invoke('chat-new'),
  solve: (payload) => ipcRenderer.invoke('solve', payload),
  stopSolve: () => ipcRenderer.invoke('solve-stop'), // nobody waits for the solve any more
  repair: (payload) => ipcRenderer.invoke('repair', payload),
  fit: (payload) => ipcRenderer.invoke('fit', payload),
  few: (payload) => ipcRenderer.invoke('few', payload),
  short: (payload) => ipcRenderer.invoke('short', payload),
  getSettings: () => ipcRenderer.invoke('settings-get'),
  setSettings: (next) => ipcRenderer.invoke('settings-set', next),
  findClis: () => ipcRenderer.invoke('clis-find'),
  getGuide: () => ipcRenderer.invoke('guide-get'),
  // The update notice (desktop only): cb gets the state now and at every change; null = no notice.
  onUpdate: (cb) => {
    ipcRenderer.on('update', (_e, state) => cb(state));
    ipcRenderer.invoke('update-get').then(cb);
  },
  updateGo: () => ipcRenderer.invoke('update-go'),
  updateLater: () => ipcRenderer.invoke('update-later'),
});
