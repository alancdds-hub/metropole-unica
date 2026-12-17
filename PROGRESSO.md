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
Pedido do usuário (17/12/2026): as construções e o terreno estão com muita cara de IA; quer **mais detalhes e variações**, e ruas 3D realistas. Vem antes da etapa 04. Fazer na ordem, uma parte por commit:

1. ~~Levar as ruas 3D para a `main`.~~ Feito.
2. **Casas** (próxima; zona residencial nível 1): novo `js/predios.js`, várias versões com telhado inclinado, chaminé, varanda, garagem, quintal, cerca e árvores; frente virada para a rua.
3. **Residenciais altos e comércio**: prédios com sacadas e coberturas; lojas com vitrine, toldo e letreiro; torres de formatos diferentes.
4. **Indústrias**: galpões, chaminés, silos, tanques, contêineres.
5. **Terreno**: variação de cor sem quadriculado, água e margens, florestas com várias espécies, arbustos e pedras.
6. Depois: serviços e grandes obras (etapa 06).

Dicas para as partes 2 a 5:
- Uma geometria por modelo com `InstancedMesh` e um atlas de texturas em canvas (ver `fachada` em `js/amostra.js`). Cuidar do desempenho na cidade grande.
- Em `mundo3d.js`: `build()` desenha zonas e florestas (trocar ali, sem redefinir a função); em `ground()`, tingir a zona só onde `lvl` é 0 e tirar os pontinhos que criam o quadriculado; baixar o brilho das janelas à noite (`win.material.emissiveIntensity`).
- Teste: `npm i three@0.128.0 playwright`, Chromium em `/opt/pw-browsers` (`executablePath`) com `--use-gl=swiftshader`, redirecionando o three.js do CDN para o arquivo local. Mostrar antes e depois.

### Pendências e avisos
- O usuário precisa testar as ruas (03c) no computador. Testadas só no Chromium sem placa de vídeo; desempenho em cidade grande com placa real não medido.
- O usuário ainda precisa aprovar o estilo da `metropole/amostra.html` e confirmar se a 03a roda bem.
- O brilho (bloom) da 03a em `luz.js` estoura as janelas à noite. Na amostra o passe foi suavizado (corte 0.6, intensidade 1.5, raio 9).
- Em `controles.js`, `frame` ainda calcula luz e céu que `rd.render` substitui em seguida. Juntar tudo em `luz.js` numa próxima mexida.
- Branches antigas sem uso (podem ser apagadas): `limpeza-cidade`, `etapa-02-limpeza-grafica`, `etapa-03b-quadra`, `etapa-03c-ruas`.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **03c, ruas em 3D** (17/12/2026). Novo `js/ruas.js`. Commit anterior à etapa (para voltar): `351fe80`.
- **03b, quadra de amostra** (17/12/2026). Novos `metropole/amostra.html` e `js/amostra.js` (independentes do jogo): duas quadras 12x12 em maquete, era atual e futura, com dia/entardecer/noite. Commit anterior à etapa (para voltar): `383fc71`.
- **03a, luz e efeitos** (17/12/2026). Novo `js/luz.js`: céu e sol por hora, paleta do terreno, reflexo nas janelas, brilho e tilt-shift (tecla O). Commit anterior à etapa (para voltar): `3aeb0f4`.
- **02, limpeza do sistema gráfico/3D** (17/12/2026). Uma só definição por função em `mundo3d.js`. Commit anterior: `bb0bc0e`.
- **01, limpeza do sistema da cidade** (17/12/2026). Uma só definição por função. Commit anterior: `12e44e5`.
