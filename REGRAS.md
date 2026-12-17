# Regras de trabalho

O Claude pode ajustar este arquivo quando isso ajudar o andamento do projeto, avisando o usuário do que mudou e por quê. As regras fixas das instruções do Projeto valem acima destas.

## Fluxo de cada conversa
1. Leia `PROGRESSO.md` e `metropole/MAPA.md`. Use o mapa para abrir só os arquivos necessários.
2. Faça só a etapa marcada em "Próxima etapa". Ao terminar, pare.
3. O usuário autorizou gravar direto na `main`, sem pedir confirmação.
4. Antes de gravar, faça um teste simulado (sintaxe e carregamento em ordem). Diga o que foi e o que não foi testado: o Claude não vê o jogo na tela.
5. Grave cada etapa em um único commit de código. Anote no `PROGRESSO.md` o commit anterior à etapa, para poder voltar se algo quebrar.
6. Atualize o `PROGRESSO.md` ("Feito", "Próxima etapa", "Pendências") e o `MAPA.md` se algum arquivo mudou.
7. Diga ao usuário o que testar no jogo.

## Cuidados com o código
- Os arquivos são densos e dependem da ordem dos scripts (escopo global). Antes de mudar uma função, procure o nome dela em todos os arquivos, pois muitas são redefinidas depois.
