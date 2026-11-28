// Agent binary resolution — adapted from Grok-Desktop
// Order: user override → bundled → PATH / ~/.grok / ~/.grok-work

import path from 'path';
import os from 'os';
import fs from 'fs';

export interface ResolveResult {
  path: string;
  source: 'override' | 'bundled' | 'path' | 'not-found';
}

function isExecutable(filePath: string): boolean {
  try {
    fs.accessSync(filePath, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

export function resolveAgentBinary(override?: string): ResolveResult {
  if (override && isExecutable(override)) {
    return { path: override, source: 'override' };
  }

  const home = os.homedir();
  const candidates = [
    path.join(process.resourcesPath || '', 'agent', process.platform === 'win32' ? 'grok.exe' : 'grok'),
    path.join(home, '.grok-work', 'bin', process.platform === 'win32' ? 'grok.exe' : 'grok'),
    path.join(home, '.grok', 'bin', process.platform === 'win32' ? 'grok.exe' : 'grok'),
  ];

  for (const candidate of candidates) {
    if (isExecutable(candidate)) {
      return { path: candidate, source: 'bundled' };
    }
  }

  return { path: candidates[0], source: 'not-found' };
}
