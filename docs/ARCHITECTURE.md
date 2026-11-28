# Arquitetura — Grok Work

## Base

- Estrutura e conexões baseadas em [fanghui-li/Grok-Desktop](https://github.com/fanghui-li/Grok-Desktop)
- Interface e UX inspiradas em:
  - [winfunc/opcode](https://github.com/winfunc/opcode)
  - [siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)

## Autenticação

- Login obrigatório via fluxo oficial Grok Web (OAuth no navegador)
- Nenhuma credencial fixa ou embutida
- Cada usuário autentica com a própria conta
- Token armazenado localmente de forma isolada (`~/.grok-work`)

## Plataformas alvo

| Plataforma | Status | Observação |
|------------|--------|-------------|
| macOS (Intel + Apple Silicon) | Planejado | DMG universal (x64 + arm64) |
| Windows | Planejado | NSIS installer (recomendado Windows 10+) |
| iPad (9ª geração+) | Futuro | Requer stack diferente de Electron (Capacitor ou nativo) |

## Notas de compatibilidade

- Electron moderno não suporta oficialmente Windows 7.
- macOS: versões mínimas dependem da versão do Electron/Chromium usada.
- iPad não executa Electron; será tratado como projeto separado ou wrapper WebView.

## Próximos passos

1. Importar e adaptar o código base do Grok-Desktop
2. Implementar login oficial OAuth
3. Otimizar consumo de recursos
4. Configurar builds multiplataforma
5. Preparar pasta de instaladores
