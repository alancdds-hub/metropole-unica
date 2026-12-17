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
- Código dividido em 9 arquivos JS + CSS + `index.html`, sem funções redefinidas.

### Próxima etapa
**Etapa 03, base visual futurista.** Paleta, luz, céu, sombras, materiais com reflexo, bloom, tilt-shift e uma quadra de amostra para o usuário aprovar o estilo. Seguir o `GDD.md`. Branch sugerida: `etapa-03-base-visual`.

### Pendências e avisos
- O jogo carrega e roda sem erros num Chromium de teste; falta o usuário confirmar no computador dele. Se der tela preta ou erro, corrigir antes de etapa nova.
- Em `controles.js`, `frame` ainda calcula luz e céu que `rd.render` substitui em seguida (código sem efeito, pode sair numa próxima mexida no arquivo).
- As branches `limpeza-cidade` e `etapa-02-limpeza-grafica` não são mais usadas; podem ser apagadas.
- Conector do GitHub: o app "Claude Github MCP Connector" precisa estar instalado na conta `alancdds-hub` para o Claude gravar.

## Histórico de etapas concluídas
- **02, limpeza do sistema gráfico/3D** (17/12/2026). `ground`, `build`, `model`, `traffic`, `put` e `rd.render` têm agora uma só definição, em `mundo3d.js`. Testado antes e depois no Chromium, com sorteios fixos: instâncias 3D, pixels do chão, luzes e estado iguais. Commit anterior à etapa (para voltar): `bb0bc0e`.
- **01, limpeza do sistema da cidade** (17/12/2026). `tick`, `near`, `place`, `init`, `save`, `load`, `fresh` e `panel` têm agora uma só definição. Testado antes e depois no Chromium, com sorteios fixos: estado igual. Commit anterior à etapa (para voltar): `12e44e5`.
