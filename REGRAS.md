# Regras de trabalho

O Claude pode ajustar este arquivo quando isso ajudar o andamento do projeto, avisando o usuário do que mudou e por quê. As regras fixas das instruções do Projeto valem acima destas.

## Fluxo de cada conversa
1. Leia `PROGRESSO.md` e `metropole/MAPA.md`. Use o mapa para abrir só os arquivos necessários.
2. Faça só a etapa marcada em "Próxima etapa". Ao terminar, pare.
3. O usuário autorizou gravar direto na `main`, sem pedir confirmação.
4. Antes de gravar, faça um teste simulado (sintaxe e carregamento em ordem). Diga o que foi e o que não foi testado: o Claude não vê o jogo na tela do usuário.
5. Grave cada etapa em um único commit de código na `main`. Anote no `PROGRESSO.md` o commit anterior à etapa, para poder voltar se algo quebrar.
6. Atualize o `PROGRESSO.md` ("Feito", "Próxima etapa", "Pendências"), o `ROADMAP.md` e o `MAPA.md` se algum arquivo mudou.
7. Diga ao usuário o que testar no jogo.

## Proteção contra interrupção
O limite de uso pode acabar no meio de uma etapa, e outro Claude precisa conseguir continuar só com o que está no GitHub.
1. Antes de mexer no código, anote no `PROGRESSO.md` da `main`, numa seção "Em andamento": a etapa e o nome da branch.
2. A cada parte pronta, grave na branch da etapa (não na `main`), junto com o arquivo `ANDAMENTO.md` nessa branch: o que foi feito, o que falta e o que já foi testado.
3. Ao terminar e testar, leve o resultado para a `main` num único commit, sem o `ANDAMENTO.md`, e apague a seção "Em andamento".
4. Se ao começar uma conversa houver algo "Em andamento", leia o `ANDAMENTO.md` da branch e continue dali em vez de recomeçar. Se a branch ou o arquivo não existirem, comece a etapa do início. Teste tudo antes de levar para a `main`.

## Gráficos
Toda mudança visual segue a direção de arte e o padrão de qualidade do `GDD.md`. Antes de entregar, tire imagens no navegador de teste, olhe com olhar crítico e mostre ao usuário.

## Cuidados com o código
- Os arquivos são densos e dependem da ordem dos scripts (escopo global). Antes de mudar uma função, procure o nome dela em todos os arquivos.
