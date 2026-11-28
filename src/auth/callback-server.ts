import http from 'http';
import { URL } from 'url';

export interface CallbackResult {
  code?: string;
  error?: string;
  state?: string;
}

export function startCallbackServer(port = 56121): Promise<CallbackResult> {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      if (!req.url) {
        res.writeHead(400);
        res.end('Bad request');
        return;
      }

      const url = new URL(req.url, `http://127.0.0.1:${port}`);
      const code = url.searchParams.get('code');
      const error = url.searchParams.get('error');
      const state = url.searchParams.get('state');

      res.writeHead(200, { 'Content-Type': 'text/html' });
      if (code) {
        res.end('<html><body><h2>Login realizado com sucesso.</h2><p>Você pode fechar esta janela e voltar ao Grok Work.</p></body></html>');
      } else {
        res.end(`<html><body><h2>Erro no login</h2><p>${error || 'desconhecido'}</p></body></html>`);
      }

      server.close();
      resolve({ code: code || undefined, error: error || undefined, state: state || undefined });
    });

    server.listen(port, '127.0.0.1', () => {
      console.log(`OAuth callback server listening on http://127.0.0.1:${port}/callback`);
    });

    // Timeout after 5 minutes
    setTimeout(() => {
      server.close();
      resolve({ error: 'timeout' });
    }, 5 * 60 * 1000);
  });
}
