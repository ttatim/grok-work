import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    grokWork: {
      auth: {
        status: () => Promise<{ authenticated: boolean; user?: string }>;
        login: () => Promise<any>;
        logout: () => Promise<any>;
      };
      session: {
        new: () => Promise<any>;
      };
    };
  }
}

export function App() {
  const [auth, setAuth] = useState({ authenticated: false, user: '' });

  useEffect(() => {
    window.grokWork?.auth.status().then(setAuth);
  }, []);

  const handleLogin = async () => {
    await window.grokWork.auth.login();
    const status = await window.grokWork.auth.status();
    setAuth(status);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif', background: '#f8f9fa' }}>
      <aside style={{ width: 280, background: '#fff', borderRight: '1px solid #e5e7eb', padding: 16 }}>
        <h3 style={{ marginTop: 0 }}>Projetos</h3>
        <div style={{ color: '#6b7280', fontSize: 14 }}>Nenhum projeto ainda.</div>
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', background: '#fff', display: 'flex', justifyContent: 'space-between' }}>
          <strong>Grok Work</strong>
          {auth.authenticated ? (
            <span style={{ color: '#059669' }}>Conectado{auth.user ? ` como ${auth.user}` : ''}</span>
          ) : (
            <button onClick={handleLogin} style={{ padding: '6px 12px', background: '#111', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
              Entrar com Grok
            </button>
          )}
        </header>
        <div style={{ flex: 1, padding: 24 }}>
          {auth.authenticated ? (
            <p>Pronto para trabalhar. Selecione um projeto ou inicie uma nova sessão.</p>
          ) : (
            <p>Faça login com sua conta Grok para começar.</p>
          )}
        </div>
      </main>

      <aside style={{ width: 300, background: '#fff', borderLeft: '1px solid #e5e7eb', padding: 16 }}>
        <h3 style={{ marginTop: 0 }}>Ferramentas</h3>
        <div style={{ color: '#6b7280', fontSize: 14 }}>Disponível após login.</div>
      </aside>
    </div>
  );
}
