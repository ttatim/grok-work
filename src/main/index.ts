import { app, BrowserWindow } from 'electron';
import path from 'path';
import { GrokWorkHost } from '../host';
import { registerIpcHandlers } from './ipc';

let host: GrokWorkHost;

async function createWindow() {
  host = new GrokWorkHost();
  await host.start();
  registerIpcHandlers(host);

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // In production this would load the built renderer
  win.loadURL('data:text/html,<h1>Grok Work</h1><p>Interface conectada via IPC. Use o botão Entrar com Grok.</p>');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
