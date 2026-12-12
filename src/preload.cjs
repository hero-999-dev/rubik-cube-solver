const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rcs', {
  chat: (message) => ipcRenderer.invoke('chat', message),
  cancelChat: () => ipcRenderer.invoke('chat-cancel'),
  newChat: () => ipcRenderer.invoke('chat-new'),
  solve: (payload) => ipcRenderer.invoke('solve', payload),
  repair: (payload) => ipcRenderer.invoke('repair', payload),
  fit: (payload) => ipcRenderer.invoke('fit', payload),
  short: (payload) => ipcRenderer.invoke('short', payload),
  getSettings: () => ipcRenderer.invoke('settings-get'),
  setSettings: (next) => ipcRenderer.invoke('settings-set', next),
  findClis: () => ipcRenderer.invoke('clis-find'),
  getGuide: () => ipcRenderer.invoke('guide-get'),
});
