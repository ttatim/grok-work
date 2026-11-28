# Instaladores Windows

## Build experimental para Windows 7

A branch `win7-experimental` contém a configuração com Electron 11 (compatível com Windows 7).

### Como gerar o instalador

1. Faça checkout da branch:
   ```bash
   git checkout win7-experimental
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Gere o build:
   ```bash
   npm run dist:win
   ```
4. O instalador `.exe` será criado em `release/win7/`.

### Alternativa via GitHub Actions

Existe um workflow em `.github/workflows/win7-build.yml` que pode ser executado manualmente na branch `win7-experimental`. O artefato gerado pode ser baixado e colocado aqui.

**Aviso:** Este build é apenas para teste. Electron 11 não recebe mais atualizações de segurança.
