# Andamento da etapa 03b (quadra de amostra)

Branch: `etapa-03b-quadra`. Commit da `main` anterior à etapa: `383fc71`.

## Feito
- `metropole/amostra.html` + `metropole/js/amostra.js`: página à parte (não mexe no jogo) com duas quadras 12x12, era atual (esquerda) e era futura (direita), em maquete, com dia/entardecer/noite, carros em movimento, pessoas, drones, trilho suspenso e passe de miniatura.
- Testada no Chromium sem placa de vídeo: sem erros no console, imagens de dia, entardecer e noite conferidas.

## Falta
- Mostrar as imagens ao usuário (a aprovação do estilo é o objetivo da etapa).
- Levar para a `main` em um commit só (sem este arquivo) e atualizar PROGRESSO.md, ROADMAP.md e MAPA.md.

## Testado
- Sintaxe (`node --check`), carregamento em ordem e render em Chromium headless (swiftshader). Desempenho em placa de vídeo real não medido.
