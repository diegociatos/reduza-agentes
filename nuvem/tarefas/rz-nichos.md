# rz-nichos — artigos da TributaObra e do Tributa Agro (3 por semana em cada um)

Dois sites sem rede social. Duas rotinas usam este arquivo, uma por site (parâmetro `SITE` = `obra` ou `agro`):
- `obra`: repositório diegociatos/tributaobra, pautas em `pautas/obra.md`, skill tributacao-construcao-civil.
- `agro`: repositório diegociatos/tributaagro, pautas em `pautas/agro.md`, skill tributacao-agronegocio.
Siga `nuvem/COMUM.md`. Nada da Reduza, do Diego ou de um nicho entra no outro.

## Padrão editorial (vem do próprio repositório; leia o README e o `scripts/validar-artigos.mjs` antes)
- Um arquivo por artigo em `app/blog/artigos/<slug>.ts`, exportando um `Article` (tipos em `app/blog/types.ts`).
  Importar e registrar em `app/blog/articles.ts`. Copie a estrutura de um artigo recente.
- `npm run check:blog` TEM que passar: mínimo 1.500 palavras, título até 70 caracteres, dek até 165, 5 seções, 4
  perguntas de FAQ, 3 fontes, 2 relacionados, ao menos uma tabela ou bloco de cálculo; barra frase proibida,
  relacionado inexistente e canibalização de palavra-chave.
- `npm run og` gera o card; `npm run build` tem que passar.
- Alíquota da reforma **sempre em cenários** (ex.: 26,5% / 27,91% / 30%), nunca número único. Sinalize o que depende de
  regulamentação pendente. Nunca prometer economia fechada: o número publicado é a diferença entre dois regimes, não
  economia realizada. "Achar não é receber." Cenário é modelado, com premissas à vista, **nunca caso de cliente**.
- No topo de cada artigo, o comentário "o que precisa ser validado" (padrão do repositório), listando cada
  dispositivo, percentual e prazo citado e a fonte primária consultada.
- O número "R$ 50 milhões" só na frase fixa do `EQUIPE.md`, uma vez, na bio/final do artigo. Não no título.
- Convite no fim: WhatsApp (31) 99712-9789 (`ref:obra` ou `ref:agro`) e o produto de R$ 1.500 como está no site.
  **Não altere preço, prazo nem texto de página**; só artigo novo.

## Publicar (ATENÇÃO: o deploy desses dois sites NÃO é automático)
Os dois sites publicam com `npm run deploy` (build + wrangler), que precisa de credencial da Cloudflare. Não há
integração Git de deploy nos repositórios (FATO: não há `.github/` nem `wrangler` configurado para push). Então:
1. Commit e push do artigo na `main` (check:blog e build passando). Isso grava o artigo no GitHub.
2. Se a credencial da Cloudflare existir na rotina, rode o deploy e confira com `curl -sI` (200).
3. Se não existir, registre em `artigos/AAAA-MM-DD/publicado.md` o status **"no GitHub, aguardando deploy"**. O
   diretor lista os artigos aguardando deploy no relatório semanal.
Nunca rode migração nem toque em `app/api/consultas/route.ts`, `db/schema.ts` ou `drizzle/` (o formulário grava
consulta de verdade; mudança ali exige teste de ponta a ponta contra o D1 real).

## Conferência em fonte primária
O README do Tributa Agro diz que a conferência de cada dispositivo, percentual e prazo "não se delega". O Diego
decidiu em 06/12 que as peças saem sozinhas. Conciliação: o agente confere em fonte oficial (ctresb-leis, Planalto,
Receita, STF/STJ) e **o que não confirmar em fonte primária NÃO entra como número**: vira texto qualitativo com o
marcador de pendência. O diretor leva esses pendentes ao Diego toda semana.

## Registro
`artigos/AAAA-MM-DD/publicado-<site>.md`: título, slug, palavra-chave, fontes, pendências e status (no GitHub / no ar).
Grave e faça push (`COMUM.md`).
