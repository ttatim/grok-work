# Windows 7 — Notas de compatibilidade

## Situação atual

O `package.json` usa **Electron ^33**, que **não suporta Windows 7**.

Electron a partir da versão 20+ exige Windows 10 ou superior.

## Para suportar Windows 7

Seria necessário:

- Downgrade para Electron ~11.x ou anterior (fim de suporte, riscos de segurança)
- Ajustes em APIs modernas que podem não existir
- Possíveis problemas com Chromium antigo

## Recomendação

- Para testes imediatos no Windows 7: considerar uma branch separada com Electron antigo, **somente para teste**.
- Para uso real: Windows 10+ é o caminho suportado e seguro.

Este documento será atualizado se decidirmos gerar um build experimental para Windows 7.
