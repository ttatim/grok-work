import { shell } from 'electron';
import { PATHS } from '../host/paths';
import fs from 'fs/promises';
import { startCallbackServer } from './callback-server';

export interface AuthStatus {
  authenticated: boolean;
  user?: string;
}

const CLIENT_ID = 'grok'; // public client used by official CLI
const REDIRECT_URI = 'http://127.0.0.1:56121/callback';
const AUTH_URL = 'https://auth.x.ai/oauth2/authorize';

export async function startGrokWebLogin(): Promise<{ success: boolean; error?: string }> {
  const state = Math.random().toString(36).substring(2);
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    scope: 'openid profile email offline_access',
    redirect_uri: REDIRECT_URI,
    state,
  });

  const authUrl = `${AUTH_URL}?${params.toString()}`;

  // Start callback server first
  const callbackPromise = startCallbackServer(56121);

  await shell.openExternal(authUrl);
  console.log('Opened official Grok login. Waiting for callback...');

  const result = await callbackPromise;

  if (result.error || !result.code) {
    return { success: false, error: result.error || 'no code received' };
  }

  if (result.state !== state) {
    return { success: false, error: 'state mismatch' };
  }

  // TODO: exchange code for tokens at token endpoint and save to PATHS.auth
  // For now, persist a placeholder to demonstrate the flow
  const placeholder = {
    access_token: 'placeholder-' + result.code.substring(0, 8),
    received_at: new Date().toISOString(),
    note: 'Token exchange not yet implemented — code captured successfully',
  };
  await fs.mkdir(PATHS.data, { recursive: true });
  await fs.writeFile(PATHS.auth, JSON.stringify(placeholder, null, 2));

  return { success: true };
}

export async function isAuthenticated(): Promise<AuthStatus> {
  try {
    const raw = await fs.readFile(PATHS.auth, 'utf-8');
    const data = JSON.parse(raw);
    return { authenticated: !!data.access_token, user: data.user };
  } catch {
    return { authenticated: false };
  }
}

export async function logout(): Promise<void> {
  try {
    await fs.unlink(PATHS.auth);
  } catch {}
}
