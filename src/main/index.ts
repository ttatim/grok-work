import { app, BrowserWindow } from 'electron';
import path from 'path';
import { GrokWorkHost } from '../host';

let host: GrokWorkHost;

async function createWindow() {
  host = new GrokWorkHost();
  await host.start();

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL('data:text/html,<h1>Grok Work</h1><p>Host iniciado. Login OAuth e ACP em progresso.</p>');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
