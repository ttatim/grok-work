# OAuth Callback — Implementação e checagens

## O que foi implementado

1. **Servidor local de callback** (`src/auth/callback-server.ts`)
   - Escuta em `http://127.0.0.1:56121/callback`
   - Captura `code`, `error` e `state`
   - Fecha automaticamente após receber a resposta
   - Timeout de 5 minutos

2. **Fluxo integrado** (`src/auth/oauth.ts`)
   - Gera `state` aleatório para proteção CSRF
   - Abre o navegador no endpoint oficial `auth.x.ai`
   - Aguarda o callback
   - Valida o `state`
   - Persiste resultado em `~/.grok-work/auth.json` (placeholder até a troca de token)

## Checagens de segurança

- [x] Redirect apenas em loopback (127.0.0.1)
- [x] Validação de `state`
- [x] Timeout para evitar servidor pendurado
- [x] Nenhuma credencial fixa
- [x] Token armazenado apenas localmente

## Pendente

- Troca real do `code` por tokens no endpoint `/oauth2/token`
- Refresh token handling
- Tratamento de erros mais detalhado na UI
