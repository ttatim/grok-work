# Status do Projeto — Grok Work

**Última atualização:** 28/11/2026

## Concluído

- Fundação do repositório e estrutura de pastas
- Esqueleto Electron (main + preload)
- Host service com:
  - Resolução de binário do agent
  - Isolamento de dados em `~/.grok-work`
  - Cliente ACP skeleton
- Layout básico de três colunas
- Módulo de autenticação OAuth skeleton
- Pastas de release (macos / windows / ipad)
- Integração do Host no startup do app

## Próximos passos recomendados

1. Implementar o fluxo real de OAuth (abertura do navegador + callback)
2. Conectar a interface React ao Host via IPC seguro
3. Adicionar gerenciamento de projetos e sessões
4. Preparar builds reais (electron-builder)
5. Revisar e otimizar consumo de recursos

## Repositório

https://github.com/ttatim/grok-work
