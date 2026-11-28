// Agent binary resolution — adapted from Grok-Desktop
// Order: user override → bundled → PATH / ~/.grok / ~/.grok-work

import path from 'path';
import os from 'os';

export interface ResolveResult {
  path: string;
  source: 'override' | 'bundled' | 'path' | 'not-found';
}

export function resolveAgentBinary(override?: string): ResolveResult {
  if (override) {
    return { path: override, source: 'override' };
  }

  const home = os.homedir();
  const candidates = [
    path.join(process.resourcesPath || '', 'agent', process.platform === 'win32' ? 'grok.exe' : 'grok'),
    path.join(home, '.grok-work', 'bin', process.platform === 'win32' ? 'grok.exe' : 'grok'),
    path.join(home, '.grok', 'bin', process.platform === 'win32' ? 'grok.exe' : 'grok'),
  ];

  // TODO: check which exists and is executable
  return { path: candidates[0], source: 'bundled' };
}
