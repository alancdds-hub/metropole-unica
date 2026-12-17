# Regras de trabalho

O Claude pode ajustar este arquivo quando isso ajudar o andamento do projeto, avisando o usuário do que mudou e por quê. As regras fixas das instruções do Projeto valem acima destas.

## Fluxo de cada conversa
1. Leia `PROGRESSO.md` e `metropole/MAPA.md`. Use o mapa para abrir só os arquivos necessários.
2. Faça só a etapa marcada em "Próxima etapa". Ao terminar, pare.
3. Crie a branch a partir da `main`, com o nome `etapa-NN-assunto`.
4. Antes de gravar, faça um teste simulado (sintaxe e carregamento em ordem). Diga o que foi e o que não foi testado: o Claude não vê o jogo na tela.
5. Na mesma branch, atualize o `PROGRESSO.md` ("Feito", "Próxima etapa", "Pendências") e o `MAPA.md` se algum arquivo mudou.
6. Diga ao usuário o nome da branch e o que testar antes de juntar.

## Cuidados com o código
- Os arquivos são densos e dependem da ordem dos scripts (escopo global). Antes de mudar uma função, procure o nome dela em todos os arquivos, pois muitas são redefinidas depois.
