# Passo 1 — Progresso atualizado

## Módulos adicionados (adaptação do Grok-Desktop)

- `src/host/resolve-agent.ts` — resolução do binário do agent
- `src/host/paths.ts` — isolamento de dados em `~/.grok-work`
- `src/host/acp-client.ts` — cliente ACP (JSON-RPC over stdio)

## Próximo foco

Integrar esses módulos no Host principal e no fluxo de login OAuth.
