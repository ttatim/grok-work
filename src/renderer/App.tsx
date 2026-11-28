import React from 'react';

export function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui' }}>
      {/* Sidebar — projects / sessions */}
      <aside style={{ width: 280, borderRight: '1px solid #ddd', padding: 16 }}>
        <h3>Projetos</h3>
        <p style={{ color: '#666' }}>Lista de projetos e sessões (inspirado em OpCode / ClaudeCodeUI)</p>
      </aside>

      {/* Main chat */}
      <main style={{ flex: 1, padding: 16 }}>
        <h2>Grok Work</h2>
        <p>Interface principal — chat e ferramentas</p>
      </main>

      {/* Side panel — files & tools */}
      <aside style={{ width: 320, borderLeft: '1px solid #ddd', padding: 16 }}>
        <h3>Arquivos & Ferramentas</h3>
        <p style={{ color: '#666' }}>Painel lateral</p>
      </aside>
    </div>
  );
}
