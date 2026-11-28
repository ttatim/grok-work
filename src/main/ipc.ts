import { ipcMain } from 'electron';
import { GrokWorkHost } from '../host';

export function registerIpcHandlers(host: GrokWorkHost) {
  ipcMain.handle('auth:status', async () => {
    // TODO: return real auth status
    return { authenticated: false };
  });

  ipcMain.handle('auth:login', async () => {
    // TODO: trigger OAuth
    return { success: true };
  });

  ipcMain.handle('session:new', async () => {
    return host.newSession();
  });
}
