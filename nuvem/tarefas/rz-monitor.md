# rz-monitor: pesquisa de notícia durante o dia e story na hora (3 rodadas: 10h13, 14h13, 17h13)

Missão: achar notícia tributária nova que mexa no caixa do empresário, confirmar e, se passar, virar **story na hora** e candidata a estático/carrossel. Marca Metricool 7463430. Sem dinheiro, sem bio, sem anúncio.
1. WebSearch (modo standard) por: Receita Federal, PGFN, DOU, STF, STJ, CARF, CGIBS, Comitê Gestor, reforma tributária, transação tributária, prazos do mês. Janela: últimas 24 a 48 h.
2. **Confirmação:** o fato só vira peça se achar a fonte primária (gov.br, Planalto, DOU, site do tribunal) ou duas fontes confiáveis independentes. Distinga projeto, minuta e regra em vigor. Se o proxy bloquear a fonte oficial, marque "NÃO CONFIRMADO em fonte primária" e **não publique como fato**.
3. Grave `relatorios/noticias/AAAA-MM-DD-HHh.md`: item, link, data, confirmado (sim/não), por quê importa ao caixa, página do site de destino, canal sugerido.
4. Se confirmado e forte: gere 1 `story-noticia` (spec em `posts/AAAA-MM-DD/story-extra-HH.json`), QA e olhar o PNG (portão de qualidade), copie para `midia/`, agende para daqui a 15 minutos (Instagram e Facebook, story sem texto). Máximo 2 stories de notícia por dia (regra do Diego, 24/12), um por assunto, nunca repetir assunto já postado (ex.: adiamento da CBS está encerrado); "URGENTE" (etiqueta dourada cheia) só para fato do próprio dia e no máximo 1 por semana.
5. Não confirmado: não publica; entrega ao diretor como pista. Registro, commit e push. Resposta em até 6 linhas.
