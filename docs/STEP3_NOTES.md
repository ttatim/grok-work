# Passo 3 — Login oficial OAuth (Grok Web)

## Requisitos

- Mesmo fluxo de autenticação do Grok Web e do CLI oficial
- Sem credenciais fixas ou embutidas
- Cada usuário faz login na própria conta
- Token armazenado localmente de forma isolada

## Implementado nesta etapa

- Módulo skeleton `src/auth/oauth.ts`
- Funções: `startGrokWebLogin`, `isAuthenticated`, `logout`

## Próximos

- Integrar com o Host
- Abrir navegador no fluxo OAuth oficial
- Persistir sessão em `~/.grok-work`
