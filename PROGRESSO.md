# Metrópole Única: progresso

As regras de trabalho estão em `REGRAS.md`.

## Estado do projeto
Jogo de construção de uma cidade única e enorme (256x256), em 3D com three.js r128, inspirado no gênero SimCity, com nome e visual próprios. Usuário joga no computador, abrindo `metropole/index.html` no navegador (precisa de internet).

### Feito
- Mapa único, vias, zonas R/C/I, serviços, especializações, grandes obras, desastres, empréstimo, mapas de dados.
- Visual 3D com sombras, janelas acesas à noite, água animada, ruas detalhadas, dia e noite.
- Cadeia de recursos (extrair, processar, estocar ou exportar) com preços que variam.
- Energia, água, esgoto e lixo distribuídos pela malha de ruas, com falta por bairro.
- Ônibus e trens, mapa de trânsito, missões, desbloqueio por população, atalhos de teclado.
- Rotina dos moradores (casa e trabalho), caminhões de lixo, bombeiros e polícia, incêndios e crimes.
- Código dividido em 9 arquivos JS + CSS + `index.html`, enviado ao GitHub (repositório copiado e conferido, conteúdo idêntico).

### Próxima etapa
**Etapa 01, limpeza do sistema da cidade.** Juntar nas funções originais de `cidade.js` as camadas que `gestao.js` e `servicos.js` redefinem: `tick`, `near`, `place`, `init`, `save`, `load`, `fresh` e `panel`. Manter a ordem de execução de hoje. Não mudar o comportamento do jogo. Branch sugerida: `etapa-01-limpeza-cidade`.

### Etapas seguintes (ordem sugerida)
- 02: limpeza do sistema gráfico/3D (`ground`, `build`, `model`, `traffic`, `put`, `rd.render` em `mundo3d.js`, `gestao.js`, `servicos.js`, `visual.js`).
- 03: mercado com compra de recursos e contratos de entrega com prazo e recompensa.
- 04: equilíbrio de custos, crescimento e dificuldade.
- 05: melhorias visuais (prédios mais variados).

### Pendências e avisos
- O usuário ainda não confirmou que o jogo abre e roda no navegador depois da divisão em arquivos. Se der tela preta ou erro, corrigir isso antes de qualquer etapa nova.
- A branch `limpeza-cidade` no GitHub é um resto de teste (parte do repositório vazio); pode ser apagada.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
(nenhuma etapa de código concluída neste fluxo ainda)
