# Metrópole Única: GDD

## Visão
Construir e administrar uma cidade única e enorme (256x256), em 3D, com pegada **bem futurista**. A referência de sensação é o SimCity (2013): cidade com cara de miniatura viva, informação clara e tudo em movimento. Nome, arte, ícones e modelos são próprios; nada é copiado.

## Jogo (o que já existe)
Vias, zonas residencial/comercial/industrial, serviços, especializações, grandes obras, cadeia de recursos, energia/água/esgoto/lixo pela malha de ruas, ônibus e trens, missões, desastres, empréstimo, mapas de dados, dia e noite.

## Direção de arte
Meta: gráficos de tudo o mais bonitos e bem acabados possível, com muitos detalhes, **sem cara de coisa feita por IA**.

- **Miniatura:** câmera com desfoque tilt-shift, sombras suaves, luz quente de dia.
- **Futurismo limpo:** vidro, metal claro, curvas, jardins em terraços, painéis solares, passarelas, trens suspensos, drones.
- **Noite viva:** janelas, faróis, letreiros e brilho (bloom) com moderação.
- **Informação:** nos mapas de dados a cidade fica clara e neutra, e só o dado ganha cor.
- **Interface:** painéis translúcidos e ícones desenhados para o jogo.

## Padrão de qualidade
- Paleta fechada e definida antes de modelar.
- Várias versões de cada prédio por zona e nível, com variação de altura, rotação e cor.
- Cada serviço e grande obra reconhecível só pela silhueta.
- Detalhe em três escalas: silhueta, volumes (recuos, varandas, coberturas) e miudezas (antenas, dutos, árvores, pessoas).
- Escala coerente entre portas, janelas, veículos e árvores.
- Movimento em toda parte: veículos, água, vegetação, vapor, luzes.
- Evitar: caixas repetidas, emojis como ícones, gradiente roxo genérico, neon em tudo, enfeite sem função.
- Cada etapa visual mostra imagens de antes e depois, e o usuário aprova o estilo.

## Limites técnicos
- three.js r128, aberto direto do `index.html`. O navegador bloqueia carregar modelos e texturas de arquivos locais, então a arte é gerada por código ou embutida no JS. Se isso limitar a qualidade, discutir com o usuário (modelos 3D prontos ou publicar o jogo na web).
- A cidade é enorme: usar instâncias e níveis de detalhe para manter a fluidez.
