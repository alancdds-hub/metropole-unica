# Metrópole Única: progresso

As regras de trabalho estão em `REGRAS.md`, o desenho do jogo em `GDD.md` e a ordem das etapas em `ROADMAP.md`.

## Estado do projeto
Jogo de construção de uma cidade única e enorme (256x256), em 3D com three.js r128, futurista, inspirado no gênero SimCity, com nome e visual próprios. Usuário joga no computador, abrindo `metropole/index.html` no navegador (precisa de internet).

### Feito
- Mapa único, vias, zonas R/C/I, serviços, especializações, grandes obras, desastres, empréstimo, mapas de dados.
- Visual 3D com sombras, janelas acesas à noite, água animada, ruas detalhadas, dia e noite.
- Cadeia de recursos (extrair, processar, estocar ou exportar) com preços que variam.
- Energia, água, esgoto e lixo distribuídos pela malha de ruas, com falta por bairro.
- Ônibus e trens, mapa de trânsito, missões, desbloqueio por população, atalhos de teclado.
- Rotina dos moradores (casa e trabalho), caminhões de lixo, bombeiros e polícia, incêndios e crimes.
- Código dividido em arquivos JS + CSS + `index.html`, sem funções redefinidas.

### Em andamento
**Etapa 03b, quadra de amostra.** Branch: `etapa-03b-quadra`. Commit da `main` anterior à etapa (para voltar): `383fc71`. Detalhes em `ANDAMENTO.md` na branch.

### Próxima etapa
**Etapa 03b, quadra de amostra.** Uma quadra na era atual e outra na futura, com materiais e volumes do `GDD.md`, para o usuário aprovar o estilo. Branch sugerida: `etapa-03b-quadra`.

### Pendências e avisos
- O usuário precisa confirmar no computador dele se a 03a roda bem (testada só no Chromium sem placa de vídeo; desempenho não medido).
- Em `controles.js`, `frame` ainda calcula luz e céu que `rd.render` substitui em seguida; `luz.js` também ajusta luz e céu por cima. Juntar tudo em `luz.js` numa próxima mexida.
- As branches `limpeza-cidade` e `etapa-02-limpeza-grafica` não são mais usadas; podem ser apagadas.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **03a, luz e efeitos** (17/12/2026). Novo `js/luz.js`: céu e sol por hora, paleta do terreno, reflexo nas janelas, brilho e tilt-shift (tecla O). Commit anterior à etapa (para voltar): `3aeb0f4`.
- **02, limpeza do sistema gráfico/3D** (17/12/2026). Uma só definição por função em `mundo3d.js`. Commit anterior: `bb0bc0e`.
- **01, limpeza do sistema da cidade** (17/12/2026). Uma só definição por função. Commit anterior: `12e44e5`.
