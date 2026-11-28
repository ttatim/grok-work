import { ipcMain } from 'electron';
import { GrokWorkHost } from '../host';
import { isAuthenticated, startGrokWebLogin, logout } from '../auth/oauth';

export function registerIpcHandlers(host: GrokWorkHost) {
  ipcMain.handle('auth:status', async () => {
    return await isAuthenticated();
  });

  ipcMain.handle('auth:login', async () => {
    await startGrokWebLogin();
    return { success: true };
  });

  ipcMain.handle('auth:logout', async () => {
    await logout();
    return { success: true };
  });

  ipcMain.handle('session:new', async () => {
    return await host.newSession();
  });
}
