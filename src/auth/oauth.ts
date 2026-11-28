// Official Grok Web / CLI OAuth flow skeleton
// No fixed credentials. User authenticates in browser.

export async function startGrokWebLogin(): Promise<void> {
  // TODO: open browser to auth.x.ai / grok.com OAuth
  // Handle loopback callback or device code
  // Store token securely in ~/.grok-work/auth
  console.log('Starting official Grok Web OAuth login...');
}

export async function isAuthenticated(): Promise<boolean> {
  // TODO: check local session token
  return false;
}

export async function logout(): Promise<void> {
  // TODO: clear local auth and revoke if possible
}
