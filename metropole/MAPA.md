# Metrópole Única: mapa do projeto

Jogo de construção de cidade em 3D. Abrir `index.html` no navegador (precisa de internet para o three.js r128).

| Ordem | Arquivo | O que tem | Tamanho |
|---|---|---|---|
| 1 | `js/dados.js` | Catálogo de construções (add), custos, efeitos e variáveis globais | 5 KB |
| 2 | `js/cidade.js` | Mapa/terreno (init), construir (place), cobertura (refresh), economia e crescimento (tick), salvar/carregar | 7 KB |
| 3 | `js/menu.js` | Categorias e botões de ferramentas | 2 KB |
| 4 | `js/mundo3d.js` | Cena 3D, chão (ground), modelos (put, model, build), carros (traffic), luz por hora (rd.render) | 9 KB |
| 5 | `js/controles.js` | Demolir, zonear, desastres, câmera, mouse, teclado, laço de desenho (frame) | 7 KB |
| 6 | `js/gestao.js` | Recursos, energia/água/esgoto/lixo por rua (net), missões, ônibus e trens (transit), painel (`panel`), atalhos | 7 KB |
| 7 | `js/servicos.js` | Relógio, ida ao trabalho, caminhões, incêndios e crimes (plan, life) | 3 KB |
| 8 | `js/visual.js` | Sombras, texturas e malhas de janelas, água, postes e árvores | 2 KB |
| 9 | `js/luz.js` | Céu e sol por hora, paleta do terreno, reflexo, brilho e tilt-shift (tecla O) | 3 KB |
| 10 | `js/ruas.js` | Ruas em 3D e formato dos veículos e postes. Refaz sozinho quando `road` muda | 8 KB |
| 11 | `js/predios.js` | Casas (residencial nível 1): 6 formatos x 2 paletas (`CASAS`, `casa`, chamada por `build`) | 5 KB |
| 12 | `js/main.js` | Inicialização (carregar por último) | 1 KB |

Estrutura da página: `index.html`. Aparência dos menus: `css/estilo.css`.

## Amostra de estilo (separada do jogo)
`amostra.html` + `js/amostra.js` (37 KB): duas quadras 12x12 em maquete, era atual e era futura, com dia/entardecer/noite, carros, pessoas, drones, trilho suspenso e miniatura. Não usa nenhum arquivo do jogo; serve de referência de materiais, fachadas (texturas em canvas) e volumes para as etapas 05 a 08. Funções reaproveitáveis: `fachada`/`parede` (texturas de janela com mapa de luz), `volume`, `telhado`, `torre`, `terracos`, `carro`, `ciclo` (trajeto dos veículos).

## Como alterar
1. Ler este mapa e abrir só os arquivos ligados à mudança.
2. A ordem dos scripts importa: eles compartilham o escopo global.
3. Cada função tem uma só definição. As de `mundo3d.js` usam objetos criados em arquivos posteriores (ex.: `win`, `lamp`, `flow`, `hour`, `casa`), o que funciona porque só rodam depois de tudo carregado.
4. Ao criar ou mover um arquivo, atualizar `index.html` e este mapa.

Próximas etapas: ver `ROADMAP.md`. Direção de arte: ver `GDD.md`.
