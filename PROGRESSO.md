# Metrópole Única: progresso

As regras de trabalho estão em `REGRAS.md`, o desenho do jogo em `GDD.md` e a ordem das etapas em `ROADMAP.md`.

## Em andamento
**Etapa S, segurança do código** (17/12/2026, pedida pelo usuário depois da análise de riscos). Commit anterior (para voltar): `239e8e6`. Se esta seção tiver mais de 3 horas e nenhum commit novo, a conversa foi abandonada: continue pela primeira parte sem [x].
- [ ] S1: laço de desenho à prova de erro, erro visível na tela, three.js reserva, testes automáticos em `teste/`.
- [ ] S2: desempenho: recriar a cidade só quando muda, casas simples quando longe, efeitos e sombras desligam sozinhos se o jogo ficar lento.
- [ ] S3: salvamento seguro (`js/salvar.js`): abre a cidade salva, autosave, backup, versão, exportar e importar.
- [ ] S4: regras e documentos novos (REGRAS, README, GDD, ROADMAP).
Depois da S4, apagar esta seção e seguir com a "Próxima etapa".

## A testar pelo usuário
Marque [x] quando aprovar; o Claude anota aqui tudo o que pedir para testar.
- [ ] 03a luz e efeitos: o brilho (bloom) à noite ainda estoura as janelas?
- [ ] 03b: aprovar o estilo de `metropole/amostra.html`.
- [ ] 03c ruas 3D e 03d casas: abrir `metropole/index.html`, conferir ruas e casas e ver se roda fluido numa cidade grande.

## Como voltar atrás
Para desfazer uma etapa: ler cada arquivo alterado no "commit anterior" (`get_file_contents` com `ref` = hash) e regravar todos na `main` num único commit, anotando aqui "reverte etapa X".

## Estado do projeto
Jogo de construção de uma cidade única e enorme (256x256), em 3D com three.js r128, futurista, inspirado no gênero SimCity, com nome e visual próprios. Usuário joga no computador, abrindo `metropole/index.html` no navegador (precisa de internet).

### Feito
- Mapa único, vias, zonas R/C/I, serviços, especializações, grandes obras, desastres, empréstimo, mapas de dados.
- Visual 3D com sombras, janelas acesas à noite, água animada, dia e noite.
- Ruas em 3D e casas variadas (6 formatos x 2 paletas).
- Cadeia de recursos (extrair, processar, estocar ou exportar) com preços que variam.
- Energia, água, esgoto e lixo distribuídos pela malha de ruas, com falta por bairro.
- Ônibus e trens, mapa de trânsito, missões, desbloqueio por população, atalhos de teclado.
- Rotina dos moradores, caminhões de lixo, bombeiros e polícia, incêndios e crimes.
- Página `metropole/amostra.html`: quadra de amostra nas eras atual e futura (03b).

### Próxima etapa
Pedido do usuário (17/12/2026): construções e terreno com muita cara de IA; quer **mais detalhes e variações**. Vem antes da etapa 04. Uma parte por commit:

1. ~~Ruas 3D.~~ Feito.
2. ~~Casas.~~ Feito.
3. **Residenciais altos e comércio** (próxima): prédios com sacadas e coberturas; lojas com vitrine, toldo e letreiro; torres de formatos diferentes. Em `js/predios.js`, no mesmo esquema das casas.
4. **Indústrias**: galpões, chaminés, silos, tanques, contêineres.
5. **Terreno**: cor sem quadriculado (pontinhos em `ground()`), água e margens, florestas com várias espécies, arbustos e pedras.
6. Depois: serviços e grandes obras (etapa 06).

Teste: `npm i three@0.128.0 playwright`, Chromium em `/opt/pw-browsers` (`executablePath`) com `--use-gl=swiftshader`, redirecionando o three.js do CDN para o arquivo local. Mostrar antes e depois.

### Pendências e avisos
- O usuário precisa testar ruas e casas no computador. Testadas só no Chromium sem placa de vídeo; desempenho em cidade grande não medido (cada casa é um modelo detalhado; limite de 6000 por variação).
- O usuário ainda precisa aprovar o estilo da `metropole/amostra.html` e confirmar se a 03a roda bem.
- O brilho (bloom) da 03a em `luz.js` estoura as janelas à noite. Na amostra o passe foi suavizado (corte 0.6, intensidade 1.5, raio 9).
- Em `controles.js`, `frame` ainda calcula luz e céu que `rd.render` substitui em seguida. Juntar tudo em `luz.js` numa próxima mexida.
- Branches antigas sem uso (podem ser apagadas): `limpeza-cidade`, `etapa-02-limpeza-grafica`, `etapa-03b-quadra`, `etapa-03c-ruas`.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **03d parte 2, casas** (17/12/2026). Novo `js/predios.js`. Commit anterior (para voltar): `3c7bb66`.
- **03c, ruas em 3D** (17/12/2026). Novo `js/ruas.js`. Commit anterior: `351fe80`.
- **03b, quadra de amostra** (17/12/2026). `metropole/amostra.html` e `js/amostra.js`. Commit anterior: `383fc71`.
- **03a, luz e efeitos** (17/12/2026). `js/luz.js`. Commit anterior: `3aeb0f4`.
- **02, limpeza do sistema gráfico/3D** (17/12/2026). Commit anterior: `bb0bc0e`.
- **01, limpeza do sistema da cidade** (17/12/2026). Commit anterior: `12e44e5`.
