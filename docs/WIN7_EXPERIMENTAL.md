# Branch experimental: win7-experimental

## Objetivo

Gerar um build de **teste** que possa rodar no Windows 7.

## Mudanças principais

- Electron downgrade para `^11.5.0` (uma das últimas versões com suporte a Windows 7)
- electron-builder e TypeScript ajustados para compatibilidade
- Saída dos builds em `release/win7/`
- Versão marcada como `0.1.0-win7`

## Avisos importantes

- **Esta branch é apenas para teste.**
- Electron 11 está fora de suporte há anos e possui vulnerabilidades conhecidas.
- Não use em ambiente de produção ou com dados sensíveis.
- Funcionalidades modernas podem não funcionar ou exigir ajustes adicionais.

## Como gerar o build

```bash
git checkout win7-experimental
npm install
npm run dist:win
```

O instalador será gerado em `release/win7/`.
