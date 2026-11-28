# Próximos Passos — Sequência 1 a 4

## 1. Importar e adaptar o código base do Grok-Desktop

- Clonar https://github.com/fanghui-li/Grok-Desktop
- Adaptar estrutura de pastas para `src/`
- Ajustar referências de dados para `~/.grok-work`
- Manter arquitetura Host + ACP + Electron

## 2. Integrar melhorias de interface

Inspiração de:
- https://github.com/winfunc/opcode
- https://github.com/siteboon/claudecodeui

Foco em:
- Layout de três colunas mais limpo
- Navegação de projetos/sessões
- Painel lateral de arquivos e ferramentas

## 3. Implementar login oficial OAuth (Grok Web)

- Fluxo de login no navegador (mesmo do Grok Web / CLI)
- Sem credenciais fixas
- Isolamento por usuário
- Validação de sessão SuperGrok / X

## 4. Preparar pastas de instaladores

```
release/
├── macos/          # DMG universal (Intel + Apple Silicon)
├── windows/        # Instalador NSIS (Windows 10+ recomendado)
└── ipad/           # Notas e projeto separado (Capacitor/WebView)
```

### Notas de compatibilidade
- Windows 7: não suportado de forma estável por Electron moderno
- macOS: versão mínima depende do Electron utilizado
- iPad: não usa Electron; requer abordagem diferente
