# Regras de trabalho

O Claude pode ajustar este arquivo quando isso ajudar o andamento do projeto, avisando o usuário do que mudou e por quê. As regras fixas das instruções do Projeto valem acima destas.

## Fluxo de cada conversa
1. Leia `PROGRESSO.md` e `metropole/MAPA.md`. Use o mapa para abrir só os arquivos necessários.
2. Faça a etapa marcada em "Próxima etapa", uma parte por vez. Ao terminar a etapa, pare.
3. **Sempre juntar na `main`, sem perguntar.** O usuário já autorizou de forma permanente.
4. Antes de gravar, faça um teste simulado (sintaxe e carregamento em ordem). Diga o que foi e o que não foi testado: o Claude não vê o jogo na tela do usuário.
5. Anote no `PROGRESSO.md` o commit anterior à etapa, para poder voltar se algo quebrar.
6. Atualize o `PROGRESSO.md` ("Feito", "Próxima etapa", "Pendências"), o `ROADMAP.md` e o `MAPA.md` se algum arquivo mudou.
7. Diga ao usuário o que testar no jogo.

## Os tokens podem acabar a qualquer momento
Planeje todo trabalho contando com isso. Outro Claude precisa conseguir continuar só com o que está no GitHub.
1. Antes de mexer no código, anote no `PROGRESSO.md` a etapa dividida em partes pequenas.
2. Cada parte pronta e testada vai direto para a `main`, num único commit (`push_files`) com o código e o `PROGRESSO.md` dizendo o que foi feito e o que falta.
3. O jogo precisa funcionar depois de cada commit. Nada importante fica só no computador de trabalho do Claude.
4. Não abrir pull request nem apagar arquivos: o app pede aprovação em janela e isso trava o andamento.
5. Se a tarefa não couber com segurança na conversa, apenas registre-a para a próxima.

## Gráficos
Toda mudança visual segue a direção de arte e o padrão de qualidade do `GDD.md`. Antes de entregar, tire imagens no navegador de teste, olhe com olhar crítico e mostre ao usuário.

## Cuidados com o código
- Os arquivos são densos e dependem da ordem dos scripts (escopo global). Antes de mudar uma função, procure o nome dela em todos os arquivos.
