import React from 'react';

export function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif', background: '#f8f9fa' }}>
      {/* Sidebar */}
      <aside style={{ width: 280, background: '#fff', borderRight: '1px solid #e5e7eb', padding: 16, overflowY: 'auto' }}>
        <h3 style={{ marginTop: 0 }}>Projetos</h3>
        <div style={{ color: '#6b7280', fontSize: 14 }}>
          Nenhum projeto ainda.<br />
          Clique em + para adicionar uma pasta.
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', background: '#fff' }}>
          <strong>Grok Work</strong>
          <span style={{ marginLeft: 12, color: '#6b7280', fontSize: 13 }}>Aguardando autenticação</span>
        </header>
        <div style={{ flex: 1, padding: 24, color: '#374151' }}>
          <p>Bem-vindo ao Grok Work.</p>
          <p>Faça login com sua conta Grok para começar.</p>
        </div>
      </main>

      {/* Side panel */}
      <aside style={{ width: 300, background: '#fff', borderLeft: '1px solid #e5e7eb', padding: 16 }}>
        <h3 style={{ marginTop: 0 }}>Ferramentas</h3>
        <div style={{ color: '#6b7280', fontSize: 14 }}>Painel lateral disponível após login.</div>
      </aside>
    </div>
  );
}
