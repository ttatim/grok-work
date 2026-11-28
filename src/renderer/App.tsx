import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    grokWork: {
      auth: {
        status: () => Promise<{ authenticated: boolean; user?: string }>;
        login: () => Promise<{ success: boolean; error?: string }>;
        logout: () => Promise<any>;
      };
      session: {
        new: () => Promise<any>;
      };
      projects: {
        list: () => Promise<Array<{ id: string; name: string; path: string }>>;
        add: () => Promise<any>;
        remove: (id: string) => Promise<any>;
      };
    };
  }
}

export function App() {
  const [auth, setAuth] = useState({ authenticated: false, user: '' });
  const [error, setError] = useState('');
  const [projects, setProjects] = useState<Array<{ id: string; name: string; path: string }>>([]);

  const refresh = async () => {
    const status = await window.grokWork?.auth.status();
    setAuth(status || { authenticated: false, user: '' });
    const list = await window.grokWork?.projects.list();
    setProjects(list || []);
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleLogin = async () => {
    setError('');
    const result = await window.grokWork.auth.login();
    if (!result.success) {
      setError(result.error || 'Falha no login');
    }
    await refresh();
  };

  const handleAddProject = async () => {
    const project = await window.grokWork.projects.add();
    if (project) await refresh();
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif', background: '#f8f9fa' }}>
      <aside style={{ width: 280, background: '#fff', borderRight: '1px solid #e5e7eb', padding: 16, overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Projetos</h3>
          <button onClick={handleAddProject} style={{ padding: '4px 8px', fontSize: 12 }}>+ Adicionar</button>
        </div>
        {projects.length === 0 ? (
          <div style={{ color: '#6b7280', fontSize: 14, marginTop: 12 }}>Nenhum projeto ainda.</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
            {projects.map(p => (
              <li key={p.id} style={{ padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
                <strong>{p.name}</strong>
                <div style={{ fontSize: 12, color: '#6b7280', wordBreak: 'break-all' }}>{p.path}</div>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
          {error && (
            <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 12, borderRadius: 6, marginBottom: 16 }}>
              {error}
            </div>
          )}
          {auth.authenticated ? (
            <p>Pronto para trabalhar. Selecione um projeto ou adicione uma nova pasta.</p>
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
