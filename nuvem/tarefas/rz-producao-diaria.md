## REGRA DO DIEGO, 24/12/2026 (vale acima de tudo)
"Máximo 2 stories por dia, e só se houver matéria relevante. Senão, não posta. Um assunto é postado UMA vez; morreu, não volta." (Falei do adiamento da CBS umas 10 vezes; basta uma.)
- Cada notícia/assunto vira no máximo UM post (story OU feed), em UMA rodada. Sem repetir, sem resumo, sem "atualização" do mesmo assunto, sem refazer posts antigos por causa de notícia já postada.
- Stories: no máximo 2 por dia, só notícia nova relevante e ainda não postada. Dia sem matéria = zero story.
- Não propor nem fazer rascunho/refazer de posts agendados por causa de notícia: o Diego decidiu deixar como está.
- Adiamento da CBS/IBS para 1º/3/2027: ASSUNTO ENCERRADO (já postado em 23/12). Não postar mais.

# rz-producao-diaria: produz e agenda o dia inteiro (todo dia, 06h30). Assume as redes da Reduza a partir de 08/12/2026.

Autoridade (Diego, 07/12/2026): "a partir de amanhã você assume as postagens das redes da Reduza, inclusive vários stories durante o dia. Sua obrigação é fazer a rede crescer." Publica sozinho se passar nos portões. Siga `nuvem/COMUM.md`, `ferramentas/arte/LEIAME.md` e **`ferramentas/arte/PORTAO-DE-QUALIDADE.md`**. Marca Metricool **7463430**, nunca outra. Fuso America/Sao_Paulo. Nunca gaste dinheiro, nunca mexa em bio/nome/foto/anúncio.

## Preparar (toda sessão nova)
1. `git checkout claude/auditoria-arte && git pull`. Clonar `diegociatos/diegociatos-agentes` (fonte Book Antiqua) e `diegociatos/reduza-tributos` branch `claude/assets-equipe` (fotos) em /home/user; `sh ferramentas/arte/instalar-fontes.sh`.
2. `getBrandSettings` (id 7463430) e `getScheduledPosts` de hoje a +3 dias: nunca duplicar.

## REGRA DO DIEGO (22/12/2026), vale acima de tudo
"Você está postando muito story. Foque em postar somente o que é notícia nova. Não fica postando coisa aleatória no story, senão fica muita informação."
- **Story só de notícia nova**, confirmada (rz-monitor). Sem story de pergunta, bastidor/equipe, CTA, "bom dia", "veja no feed" ou repetição de dado. Sem cadência fixa de horários.
- Dia sem notícia nova = **zero story**. A tabela de cadência abaixo vale só para o FEED (carrossel/estático/LinkedIn), não para stories.
- Cobrança do diretor e produção: não preencher slot de story vazio. Máximo 1 a 2 stories por dia, só notícia.

## Cadência do dia (meta; ajustar pelo diretor com a regra do teste)
| Hora | Peça | Rede |
|---|---|---|
| 08:00 | Story 1 "bom dia": pergunta ou dado do dia (`story-pergunta` ou `story-dado`) | Instagram + Facebook |
| 10:30 | Story 2: notícia do monitor (`story-noticia`), só com fonte primária confirmada | IG + FB |
| 12:00 | **Carrossel de decisão** (ou estático/Reel conforme o dia; ver rodízio) | Instagram, Facebook; LinkedIn às 08:30 (PDF) |
| 13:30 | Story 3: bastidor ou equipe (`story-equipe`) | IG + FB |
| 15:30 | Story 4: o carrossel do dia em 1 tela, "veja no feed" | IG + FB |
| 17:30 | Story 5: notícia extra (monitor) ou pergunta/CTA (`story-cta`) | IG + FB |
| 19:30 | Story 6: resumo do dia / "salve o post" | IG + FB |
Dias úteis: 5 a 6 stories. Sábado e domingo: 2 a 3 stories leves (pergunta, bastidor) e sem carrossel obrigatório.
Rodízio semanal do feed: seg carrossel dado/tabela · ter estático (notícia ou frase-cartaz) · qua carrossel cotidiano→imposto · qui Reel sem rosto ou carrossel para contador · sex carrossel decisão/notícia · sáb bastidor (foto da equipe) · dom pergunta. Reel só se houver vídeo pronto (nuvem sem gerador de vídeo ainda: usar `ffmpeg` em fotos + texto só após teste; senão, não agendar Reel).
Capa com retrato real em 1 de cada 3 carrosséis (fotos de `assets-privados/equipe/`; sem nome/cargo até o Diego informar).

## Passos
1. **Pauta:** o melhor item de `relatorios/noticias/AAAA-MM-DD*.md` (monitor) com fonte primária; senão tema evergreen do mapa (`relatorios/crescimento/2026-12-07/02-mapa-de-servicos.md`). Sem fonte oficial confirmada: não vira fato em arte; use tema evergreen ou pergunta ao público.
2. **Arte:** JSON do dia em `posts/AAAA-MM-DD/spec.json` (`ferramentas/arte/exemplo/` tem modelos de feed e stories); rode `render.js`; **abra cada PNG com Read**; escreva `posts/AAAA-MM-DD/qa.md` (nota ≥ 8/10, nenhum item zero). Sem qa.md, não agenda.
3. **Texto:** `legendas.md` (Instagram, Facebook e LinkedIn com legendas diferentes; 1ª linha = gancho; base legal; fecha com pergunta e WhatsApp (31) 99712-9789; "Conteúdo informativo; cada caso exige análise individual."; 3 a 5 hashtags; LinkedIn sem hashtag em excesso). Checagem do `COMUM.md` (fonte, sem promessa, frase fixa dos R$ 50 mi, sem cliente).
4. **Mídia pública:** copie os PNG aprovados para `midia/AAAA-MM-DD/`, commit e push (o `reduza-agentes` é público: **o que está aqui fica público; só o que já vai ao ar**). URL: `https://raw.githubusercontent.com/diegociatos/reduza-agentes/claude/auditoria-arte/midia/AAAA-MM-DD/slide-01.png`; confira 200 com `curl -sI` antes de agendar.
5. **Agendar (Metricool 7463430):** `createScheduledPost` com `autoPublish true`, `draft false`, `isAiGenerated false` (foto real) e `true` se usou arte de IA; carrossel: media = slides em ordem, `instagramData {type POST}`, `facebookData {type POST}`; LinkedIn: PDF (`python3 ferramentas/arte/pdf.py`), `linkedinData {type post, documentTitle}`; **story:** 1 imagem 1080x1920, `instagramData {type STORY}`, `facebookData {type STORY}`, **sem texto** no post. Conferir que o retorno traz `static.metricool.com`.
6. Registro: `posts/AAAA-MM-DD/resumo.md` (hora, rede, tipo, id Metricool, o que bloqueou). Commit e push.

## Limites reais (FATO desta sessão)
- Enquete/caixinha **nativas** do Instagram (adesivos) e link no story **não** são criadas pela API do Metricool: a arte "pergunta" pede resposta por mensagem direta; não afirmar que é enquete clicável.
- Nunca escrever nome, cargo, OAB ou número de pessoas da equipe sem o Diego informar.
- Fatos tributários só com fonte oficial verificada; o proxy desta sessão bloqueia gov.br e planalto.gov.br: confirmar por busca e por segunda fonte confiável; sem confirmação, não publica como fato (usa tema evergreen).
- Se falhar um passo, `posts/AAAA-MM-DD/bloqueado.md` com o motivo; não invente outro caminho.
Resposta final em até 12 linhas: o que agendou (hora, rede, tipo), o que bloqueou e por quê.
