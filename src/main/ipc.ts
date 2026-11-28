import { ipcMain, dialog } from 'electron';
import { GrokWorkHost } from '../host';
import { isAuthenticated, startGrokWebLogin, logout } from '../auth/oauth';
import { listProjects, addProject, removeProject } from '../host/projects';

export function registerIpcHandlers(host: GrokWorkHost) {
  ipcMain.handle('auth:status', async () => {
    return await isAuthenticated();
  });

  ipcMain.handle('auth:login', async () => {
    return await startGrokWebLogin();
  });

  ipcMain.handle('auth:logout', async () => {
    await logout();
    return { success: true };
  });

  ipcMain.handle('session:new', async () => {
    return await host.newSession();
  });

  ipcMain.handle('projects:list', async () => {
    return await listProjects();
  });

  ipcMain.handle('projects:add', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: 'Selecionar pasta do projeto',
    });
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    return await addProject(result.filePaths[0]);
  });

  ipcMain.handle('projects:remove', async (_event, id: string) => {
    await removeProject(id);
    return { success: true };
  });
}
