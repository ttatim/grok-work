import { shell } from 'electron';
import { PATHS } from '../host/paths';
import fs from 'fs/promises';

export interface AuthStatus {
  authenticated: boolean;
  user?: string;
}

export async function startGrokWebLogin(): Promise<void> {
  // Official Grok / xAI OAuth entry point
  const authUrl = 'https://auth.x.ai/oauth2/authorize?client_id=grok&response_type=code&scope=openid%20profile%20email%20offline_access&redirect_uri=http://127.0.0.1/callback';
  await shell.openExternal(authUrl);
  console.log('Opened official Grok Web login in browser');
  // TODO: start local callback server or device flow to capture the code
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
