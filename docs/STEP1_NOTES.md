# Passo 1 — Importação e adaptação do Grok-Desktop

## Concluído nesta etapa

- Esqueleto do processo principal Electron
- Preload com isolamento de contexto
- Host service skeleton (`src/host/index.ts`)
- Merge da fundação na main

## Próximas ações do passo 1

1. Trazer módulos principais do Grok-Desktop:
   - Resolve do binário agent
   - Cliente ACP (JSON-RPC over stdio)
   - Gerenciamento de sessões e projetos
2. Ajustar diretório de dados para `~/.grok-work`
3. Garantir isolamento de permissões (renderer não acessa FS diretamente)

## Fonte de referência

https://github.com/fanghui-li/Grok-Desktop
