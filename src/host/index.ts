// Host service skeleton — adapted from Grok-Desktop architecture
// Responsible for: agent process lifecycle, ACP communication, session management

export interface HostConfig {
  dataDir: string; // ~/.grok-work
  agentBinary?: string;
}

export class GrokWorkHost {
  constructor(private config: HostConfig) {}

  async start() {
    // TODO: resolve agent binary, start ACP client, manage sessions
    console.log('GrokWorkHost starting with data dir:', this.config.dataDir);
  }

  async attachSession(sessionId: string) {
    // TODO: spawn or attach to grok agent stdio via ACP
  }

  async handleOAuthLogin() {
    // TODO: trigger browser OAuth flow (same as Grok Web / CLI)
  }
}
