# Problemas funcionais conhecidos — Fase de correção

## Corrigidos nesta rodada

- [x] `tsconfig.json` adicionado
- [x] `resolveAgentBinary` agora verifica existência e executabilidade do binário
- [x] Documentação sobre limitação do Windows 7 criada

## Ainda pendentes (antes dos instaladores finais)

1. Tratamento de erro mais detalhado na UI de login
2. AcpClient ainda não faz spawn real
3. Renderer ainda usa placeholder (data URL)
4. Scripts de build do renderer incompletos
5. Token exchange precisa de testes reais de rede
6. Suporte a Windows 7 exige Electron antigo (ver `docs/WINDOWS7_NOTES.md`)

## Processo

Continuar evoluindo funcionalidades. Antes de gerar instaladores de produção, revisar e fechar esta lista.
