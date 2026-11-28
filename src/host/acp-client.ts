// ACP (Agent Client Protocol) client skeleton
// Communicates with grok agent via JSON-RPC over stdio

export class AcpClient {
  private process: any = null;

  async connect(agentPath: string) {
    // TODO: spawn agent with stdio, set up JSON-RPC
    console.log('Connecting to agent at:', agentPath);
  }

  async newSession() {
    // TODO: session/new
  }

  async prompt(sessionId: string, message: string) {
    // TODO: session/prompt
  }

  async close() {
    if (this.process) {
      // TODO: graceful shutdown
    }
  }
}
