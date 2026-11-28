import { PATHS } from '../host/paths';
import fs from 'fs/promises';

const TOKEN_URL = 'https://auth.x.ai/oauth2/token';
const CLIENT_ID = 'grok';
const REDIRECT_URI = 'http://127.0.0.1:56121/callback';

export interface TokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
}

export async function exchangeCodeForTokens(code: string): Promise<TokenResponse | null> {
  try {
    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: CLIENT_ID,
      redirect_uri: REDIRECT_URI,
    });

    const res = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    if (!res.ok) {
      console.error('Token exchange failed:', res.status, await res.text());
      return null;
    }

    const tokens = (await res.json()) as TokenResponse;

    // Persist securely (local only)
    await fs.mkdir(PATHS.data, { recursive: true });
    await fs.writeFile(
      PATHS.auth,
      JSON.stringify({ ...tokens, obtained_at: new Date().toISOString() }, null, 2)
    );

    return tokens;
  } catch (err) {
    console.error('Token exchange error:', err);
    return null;
  }
}
