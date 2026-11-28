import path from 'path';
import os from 'os';
import fs from 'fs/promises';

export const DATA_DIR = path.join(os.homedir(), '.grok-work');

export const PATHS = {
  data: DATA_DIR,
  auth: path.join(DATA_DIR, 'auth.json'),
  sessions: path.join(DATA_DIR, 'sessions'),
  config: path.join(DATA_DIR, 'config.toml'),
  desktop: path.join(DATA_DIR, 'desktop'),
  projects: path.join(DATA_DIR, 'desktop', 'projects.json'),
  logs: path.join(DATA_DIR, 'desktop', 'logs'),
};

export async function ensureDataDirs(): Promise<void> {
  const dirs = [
    PATHS.data,
    PATHS.sessions,
    PATHS.desktop,
    PATHS.logs,
  ];
  for (const dir of dirs) {
    await fs.mkdir(dir, { recursive: true });
  }
  console.log('Data directories ready under:', DATA_DIR);
}
