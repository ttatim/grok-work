# Problemas funcionais conhecidos — Fase de correção final

Estes itens serão corrigidos **antes** da geração dos instaladores.

## Lista de issues

1. **ensureDataDirs** — já parcialmente corrigido na branch dev (cria pastas). Confirmar após merge.
2. **resolveAgentBinary** — não verifica se o arquivo do agent existe ou é executável.
3. **tsconfig.json ausente** — build TypeScript não funciona ainda.
4. **Tratamento de erro na UI** — login e status de autenticação não mostram erros detalhados ao usuário.
5. **Token exchange** — implementado como skeleton; precisa de testes reais e tratamento de falha de rede.
6. **AcpClient** — ainda não faz spawn real do processo agent.
7. **Renderer não é carregado** — main process usa data URL placeholder em vez do bundle real.
8. **package.json scripts** — faltam scripts completos de build do renderer e copia de estáticos.

## Processo

- Continuar evoluindo funcionalidades.
- Antes de gerar instaladores (macOS / Windows / notas iPad), executar uma fase dedicada de correção desta lista.
- Após correções, validar novamente e só então gerar os builds.
