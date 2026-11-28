import path from 'path';
import os from 'os';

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

export function ensureDataDirs() {
  // TODO: create directories if they don't exist
  console.log('Data directories will be under:', DATA_DIR);
}
