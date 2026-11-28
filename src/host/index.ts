import { resolveAgentBinary } from './resolve-agent';
import { PATHS, ensureDataDirs } from './paths';
import { AcpClient } from './acp-client';
import { startGrokWebLogin, isAuthenticated } from '../auth/oauth';

export class GrokWorkHost {
  private acp: AcpClient;

  constructor() {
    this.acp = new AcpClient();
  }

  async start() {
    await ensureDataDirs();
    const agent = resolveAgentBinary();
    console.log('Agent resolved:', agent);

    if (!(await isAuthenticated()).authenticated) {
      console.log('Not authenticated — starting official OAuth flow');
      await startGrokWebLogin();
    }

    await this.acp.connect(agent.path);
  }

  async newSession() {
    return this.acp.newSession();
  }
}
