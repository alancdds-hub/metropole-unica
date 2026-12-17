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

## Em andamento
Etapa 02, limpeza do sistema gráfico/3D. Branch: `etapa-02-limpeza-grafica`.

### Próxima etapa
**Etapa 02, limpeza do sistema gráfico/3D.** Juntar nas funções originais as camadas de `ground`, `build`, `model`, `traffic`, `put` e `rd.render` (`mundo3d.js`, `gestao.js`, `servicos.js`, `visual.js`). Manter a ordem de execução de hoje, sem mudar o comportamento. Branch sugerida: `etapa-02-limpeza-grafica`.

### Etapas seguintes (ordem sugerida)
- 03: mercado com compra de recursos e contratos de entrega com prazo e recompensa.
- 04: equilíbrio de custos, crescimento e dificuldade.
- 05: melhorias visuais (prédios mais variados).

### Pendências e avisos
- O jogo abre e desenha sem erros num Chromium de teste; falta o usuário confirmar no computador dele. Se der tela preta ou erro, corrigir antes de etapa nova.
- A branch `limpeza-cidade` no GitHub é um resto de teste (parte do repositório vazio); pode ser apagada.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **01, limpeza do sistema da cidade** (17/12/2026). `tick`, `near`, `place`, `init`, `save`, `load`, `fresh` e `panel` têm agora uma só definição. Testado antes e depois no Chromium, com sorteios fixos: estado igual. Commit anterior à etapa (para voltar): `12e44e5`.
