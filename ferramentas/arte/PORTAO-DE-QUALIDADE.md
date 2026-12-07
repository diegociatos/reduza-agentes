# Portão de qualidade da arte: nada vai ao ar sem passar (vale para todo agente e para o diretor)

Criado em 07/12/2026 depois da cobrança do Diego: "você está postando uma coisa muito feia". **Quem agenda é responsável pela arte.** Sem os 5 passos abaixo, a peça fica em `bloqueado.md`, não em agendamento.

## Os 5 passos (todos, nesta ordem)
1. **QA automático:** `render.js` rodou e **todos** os slides saíram "QA ok" (fonte ≥ 28 px, ≤ 40 palavras por slide, texto dentro da moldura, sem texto cortado ou sobreposto, contraste). Se reprovou, corrija o texto ou o layout; nunca desligue o QA.
2. **Olhar cada PNG** com a ferramenta Read, slide por slide, como se fosse no celular (a imagem aparece pequena: se não lê, o público também não lê).
3. **Nota do diretor de arte** (0 a 2 em cada item; **só agenda com 8 ou mais de 10, e nenhum item zerado**):
   - Gancho: a capa para o dedo em 1 segundo? A promessa é uma só, concreta, com o risco ou o dinheiro?
   - Hierarquia: dá para ler só os títulos e entender? Há um destaque claro por slide?
   - Ritmo e respiro: sem buracos enormes, sem bloco espremido, margens iguais.
   - Marca: preto, dourado, Bookman nos títulos, logo nítido, igual aos outros slides.
   - Conteúdo: sem erro de português, número que bate com a fonte, fonte citada, ressalva presente, sem promessa de resultado.
4. **Cara de IA ou de banco de imagem?** Proibido: foto de aperto de mão, pastas, balança, colunas, calculadora, setas 3D. Só tipografia, cartões, números e diagramas simples feitos no próprio `render.js`.
5. **Registro:** grave em `posts/AAAA-MM-DD/qa.md` a nota de cada item, o que corrigiu e a frase "revisado slide a slide". Sem esse arquivo, a peça não é agendada.

## Identidade (decisão de 07/12/2026, vale sobre o que está escrito antes)
Preto `#0B0B0C` com dourado `#C9A227` / `#E8C766`, texto creme `#F5F2EA`, alerta `#EF6B57` só para risco. Títulos em Bookman (URW Bookman na nuvem; Bookman Antiqua quando houver o arquivo), resto em Inter. Logo real no rodapé. **O fundo creme da primeira proposta foi descartado**: ficou parecendo documento e não combina com a grade que o perfil já tem.

## Limites que o QA automático não pega
Foto ruim, frase confusa, argumento fraco, número errado. Isso é o passo 2 e 3: olhe e pense.
