import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('grokWork', {
  auth: {
    status: () => ipcRenderer.invoke('auth:status'),
    login: () => ipcRenderer.invoke('auth:login'),
    logout: () => ipcRenderer.invoke('auth:logout'),
  },
  session: {
    new: () => ipcRenderer.invoke('session:new'),
  },
});
