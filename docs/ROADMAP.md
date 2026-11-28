# Roadmap — Grok Work

## Regras de trabalho

1. **Trabalhamos por tópico completo**, não item a item.
2. Cada tópico vira uma (ou mais) PRs que cobrem o escopo inteiro do tópico.
3. **Antes de fechar qualquer PR**, fazemos uma checagem completa:
   - O código compila?
   - Os fluxos principais funcionam?
   - Não introduzimos regressões?
   - Itens de segurança estão ok?
4. Se a checagem encontrar falhas, **corrigimos antes de mergear**.

---

## Tópico 1 — Funcionalidade completa (release 100% funcional)

Escopo deste tópico:
- Spawn real do agent via ACP
- Carregamento do renderer real (sem data URL placeholder)
- Scripts de build do frontend completos
- Troca de tokens + refresh token testados
- Gerenciamento de sessões de chat (criar, listar, retomar)
- Abertura de projeto de ponta a ponta com o agent
- Suporte básico a anexos e referências a arquivos
- Configuração de modelo e permissões
- Builds funcionais para macOS (universal) e Windows 10+
- Testes manuais do fluxo login → projeto → chat

**Status:** Pendente

---

## Tópico 2 — Correção de falhas e ajustes de segurança

Escopo deste tópico:
- Falhas críticas (renderer, ACP, Windows 7 experimental)
- Falhas não críticas (tratamento de erro, feedback de loading, resolução de agent)
- Ajustes de segurança (isolamento, armazenamento de token, validação de callback, marcação clara da branch Win7)

**Status:** Pendente

---

## Tópico 3 — Melhorias da versão final

Escopo deste tópico:
- Tema claro/escuro
- Busca e arquivamento de sessões
- Painel lateral com arquivos e diff
- Indicador de status do agent
- Atalhos de teclado
- Exportação de conversas
- Configurações de usuário
- Atualização automática
- Documentação para o usuário final
- Builds assinados
- Otimização de tamanho e memória

**Status:** Pendente

---

## Ordem sugerida de execução

1. Tópico 1 (funcionalidade completa)
2. Tópico 2 (correções e segurança)
3. Tópico 3 (melhorias finais)

Cada tópico só é considerado concluído após a checagem pré-merge e o merge da PR correspondente.
