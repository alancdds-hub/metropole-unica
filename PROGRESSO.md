# Metrópole Única: progresso

As regras de trabalho estão em `REGRAS.md`, o desenho do jogo em `GDD.md` e a ordem das etapas em `ROADMAP.md`.

## Estado do projeto
Jogo de construção de uma cidade única e enorme (256x256), em 3D com three.js r128, futurista, inspirado no gênero SimCity, com nome e visual próprios. Usuário joga no computador, abrindo `metropole/index.html` no navegador (precisa de internet).

### Feito
- Mapa único, vias, zonas R/C/I, serviços, especializações, grandes obras, desastres, empréstimo, mapas de dados.
- Visual 3D com sombras, janelas acesas à noite, água animada, dia e noite.
- Ruas em 3D: asfalto texturizado, calçadas, faixas de pedestres, canteiros, árvores, pontes com mureta, veículos modelados.
- Cadeia de recursos (extrair, processar, estocar ou exportar) com preços que variam.
- Energia, água, esgoto e lixo distribuídos pela malha de ruas, com falta por bairro.
- Ônibus e trens, mapa de trânsito, missões, desbloqueio por população, atalhos de teclado.
- Rotina dos moradores (casa e trabalho), caminhões de lixo, bombeiros e polícia, incêndios e crimes.
- Código dividido em arquivos JS + CSS + `index.html`, sem funções redefinidas.
- Página `metropole/amostra.html`: quadra de amostra nas eras atual e futura (03b).

### Próxima etapa
**Etapa 03d, gráficos do mapa em geral** (pedido do usuário, depois das ruas): terreno, água, margens e florestas em 3D, e suavizar o brilho noturno em `luz.js`. Antes, ouvir o que o usuário achou das ruas. Depois vem a 04. Ver `ROADMAP.md`.

### Pendências e avisos
- O usuário precisa testar as ruas (03c) no computador. Testadas só no Chromium sem placa de vídeo; desempenho em cidade grande com placa real não medido.
- O usuário ainda precisa aprovar o estilo da `metropole/amostra.html` (antes da 05).
- O usuário ainda precisa confirmar no computador se a 03a (luz e efeitos) roda bem no jogo.
- O brilho (bloom) da 03a em `luz.js` estoura as janelas à noite (viram blocos claros). Na amostra o passe foi suavizado (corte de brilho 0.6, intensidade 1.5, raio 9); aplicar na 03d.
- Em `controles.js`, `frame` ainda calcula luz e céu que `rd.render` substitui em seguida; `luz.js` também ajusta luz e céu por cima. Juntar tudo em `luz.js` numa próxima mexida.
- As branches `limpeza-cidade`, `etapa-02-limpeza-grafica`, `etapa-03b-quadra` e `etapa-03c-ruas` não são mais usadas; podem ser apagadas.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **03c, ruas em 3D** (17/12/2026). Novo `js/ruas.js`. Commit anterior à etapa (para voltar): `351fe80`.
- **03b, quadra de amostra** (17/12/2026). Novos `metropole/amostra.html` e `js/amostra.js` (independentes do jogo): duas quadras 12x12 em maquete, era atual (tijolo, telhas, toldos, fonte) e futura (torre de vidro curva, prédio em terraços verdes, galpão com telhado verde e solar, estufa, passarela, trilho suspenso, drones), com dia/entardecer/noite. Commit anterior à etapa (para voltar): `383fc71`.
- **03a, luz e efeitos** (17/12/2026). Novo `js/luz.js`: céu e sol por hora, paleta do terreno, reflexo nas janelas, brilho e tilt-shift (tecla O). Commit anterior à etapa (para voltar): `3aeb0f4`.
- **02, limpeza do sistema gráfico/3D** (17/12/2026). Uma só definição por função em `mundo3d.js`. Commit anterior: `bb0bc0e`.
- **01, limpeza do sistema da cidade** (17/12/2026). Uma só definição por função. Commit anterior: `12e44e5`.
