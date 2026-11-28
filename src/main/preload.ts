import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('grokWork', {
  version: '0.1.0',
  // TODO: expose safe IPC methods for Host / ACP
});
