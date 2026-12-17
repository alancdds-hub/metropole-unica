# Metrópole Única: mapa do projeto

Jogo de construção de cidade em 3D. Abrir `index.html` no navegador (precisa de internet para o three.js r128).

| Ordem | Arquivo | O que tem | Tamanho |
|---|---|---|---|
| 1 | `js/dados.js` | Catálogo de construções (add), custos, efeitos e variáveis globais | 5 KB |
| 2 | `js/cidade.js` | Mapa/terreno (init), construir (place), cobertura (refresh), economia e crescimento (tick), salvar/carregar | 7 KB |
| 3 | `js/menu.js` | Categorias e botões de ferramentas | 2 KB |
| 4 | `js/mundo3d.js` | Cena 3D, chão (ground), modelos dos prédios (model, build), carros (traffic) | 6 KB |
| 5 | `js/controles.js` | Demolir, zonear, desastres, câmera, mouse, teclado, laço de desenho (frame) | 7 KB |
| 6 | `js/gestao.js` | Recursos, energia/água/esgoto/lixo por rua (net), missões, ônibus e trens, painel, atalhos | 9 KB |
| 7 | `js/servicos.js` | Relógio, ida ao trabalho, caminhões, incêndios e crimes | 4 KB |
| 8 | `js/visual.js` | Sombras, janelas, água, postes, árvores, detalhes das ruas, dia e noite | 5 KB |
| 9 | `js/main.js` | Inicialização (carregar por último) | 1 KB |

Estrutura da página: `index.html`. Aparência dos menus: `css/estilo.css`.

## Como alterar
1. Ler este mapa e abrir só os arquivos ligados à mudança.
2. A ordem dos scripts importa: eles compartilham o escopo global.
3. Arquivos posteriores **redefinem** funções anteriores (`tick`, `near`, `place`, `ground`, `build`, `model`, `traffic`, `put`, `init`, `panel`, `rd.render`). Antes de mudar uma delas, procurar o nome em todos os arquivos.
4. Ao criar ou mover um arquivo, atualizar `index.html` e este mapa.

## Próximas etapas
- Mercado com compra de recursos e contratos com prazo.
- Equilíbrio de custos, crescimento e dificuldade.
- Juntar as funções redefinidas nos arquivos originais.
