# Portão de qualidade da arte: nada vai ao ar sem passar (vale para todo agente e para o diretor)

Criado em 07/12/2026 depois da cobrança do Diego: "você está postando uma coisa muito feia". **Quem agenda é responsável pela arte.** Sem os 5 passos abaixo, a peça fica em `bloqueado.md`, não em agendamento.

## Os 6 passos (todos, nesta ordem)
1. **QA automático:** `render.js` rodou e **todos** os slides saíram "QA ok" (fonte ≥ 28 px, ≤ 40 palavras por slide, texto dentro da moldura, sem texto cortado ou sobreposto, contraste). Se reprovou, corrija o texto ou o layout; nunca desligue o QA.
2. **Olhar cada PNG** com a ferramenta Read, slide por slide, como se fosse no celular (a imagem aparece pequena: se não lê, o público também não lê).
3. **Nota do diretor de arte** (0 a 2 em cada item; **só agenda com 8 ou mais de 10, e nenhum item zerado**):
   - Gancho: a capa para o dedo em 1 segundo? A promessa é uma só, concreta, com o risco ou o dinheiro?
   - Hierarquia: dá para ler só os títulos e entender? Há um destaque claro por slide?
   - Ritmo e respiro: sem buracos enormes, sem bloco espremido, margens iguais.
   - Marca: preto, dourado, Bookman nos títulos, logo nítido, igual aos outros slides.
   - Conteúdo: sem erro de português, número que bate com a fonte, fonte citada, ressalva presente, sem promessa de resultado.
4. **Cara de IA ou de banco de imagem?** Proibido: foto de aperto de mão, pastas, balança, colunas, calculadora, setas 3D. Só tipografia, cartões, números e diagramas simples feitos no próprio `render.js`.
5. **Personagens:** se há personagem, o balão diz "personagem ilustrado", a fala é conteúdo (nunca depoimento ou promessa) e o personagem é um dos 4 de `estrategia/elenco-ilustrado.md`, sem alterar o traço.
6. **Registro:** grave em `posts/AAAA-MM-DD/qa.md` a nota de cada item, o que corrigiu e a frase "revisado slide a slide". Sem esse arquivo, a peça não é agendada.

## Identidade e formato (decisão de 07/12/2026: referência @grupoplanning; vale sobre o que está escrito antes)
Formato copiado da @grupoplanning (copia-se o **formato**, nunca texto, arte, slogan ou foto; análise completa em `estrategia/referencia-grupoplanning.md`):
- **Capa:** título em CAIXA ALTA, até 12 palavras, ocupando 60% ou mais da arte; **uma** palavra de destaque em dourado itálico; dado gigante quando existir; etiqueta no topo ("ATENÇÃO, EMPRESÁRIO", "PRAZO"; "URGENTE" só para fato do dia, em dourado cheio); rodapé fixo "Entenda na legenda →".
- **Miolo (6 a 8 slides):** slide 2 = o problema em 1 frase; slide 3 = dado ou regra; **pelo menos 1 tabela** (2 a 3 colunas, até 5 linhas, linhas finas douradas); 1 gancho de cotidiano por post; 1 pergunta-metáfora por semana; **penúltimo = prova real** (sem nome de cliente e sem valor de causa); último = **um** CTA.
Visual: fundo preto `#0B0B0C`, texto creme, destaque dourado `#C9A227`/`#E8C766`, **nunca vermelho** (nem na letra, nem na etiqueta). **Fonte Book Antiqua** (a fonte da marca) nos títulos e Inter no resto. Logo real no rodapé. O fundo creme da primeira proposta foi descartado.

## Limites que o QA automático não pega
Foto ruim, frase confusa, argumento fraco, número errado. Isso é o passo 2 e 3: olhe e pense.

## Atualização de 07/12/2026 (12h50): padrão visual v2, a partir das artes reais da Planejar
Referência vista de verdade: `planejar-social/posts/_amostra-pagella/_previa.jpg` e `_lote.jpg` (privado do Diego). O que faz a diferença, e agora está no `render.js`:
1. **Capa = foto em tela cheia** (`"tipo":"capafoto"`), título gigante em caixa alta, uma palavra em itálico dourado, faixa dourada cheia com a etiqueta.
2. **Miolo alterna fundo escuro e creme** (`"tema":"claro"` ou `"escuro"` por slide): o ritmo das duas referências. Faixa preta com logo no pé dos slides claros.
3. **Eyebrow editorial** (texto espaçado com fio curto, sem caixa) e **corpo em serifa** (Book Antiqua).
4. Slide de **print de fonte oficial** (ver abaixo) e **retrato final com CTA** (capafoto).
Faltam, a fazer: (a) **print da fonte oficial** (a Planejar faz captura do Planalto/DOU com Chrome; aqui o proxy bloqueia gov.br, então depende de liberar o domínio); (b) arco/elemento gráfico recorrente da marca.
