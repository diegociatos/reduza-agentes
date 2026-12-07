# Rotinas na nuvem da Reduza (atualizado em 06/12/2026)

**Estado: NENHUMA rotina criada ainda.** A Etapa A (arquivos) está pronta. A Etapa B (criar as rotinas) depende dos
testes abaixo. Fuso America/Sao_Paulo. Gerenciar em claude.ai/code/routines.

## Plano (a confirmar na Etapa B)
| Agente | Quando | Conectores | Repositórios |
|---|---|---|---|
| rz-pesquisa-tributaria | seg a sex 6h30 | nenhum | reduza-agentes |
| rz-redator | seg, qua, sex 6h | Metricool (7463430) | reduza-agentes, reduza-tributos |
| rz-nichos (obra) | seg, qua, sex 7h | nenhum | reduza-agentes, tributaobra |
| rz-nichos (agro) | seg, qua, sex 8h | nenhum | reduza-agentes, tributaagro |
| rz-design | todo dia 7h | Metricool | reduza-agentes (+ mídia pública) |
| rz-redes | todo dia 8h; medição segunda | Metricool | reduza-agentes |
| rz-concorrencia | segunda 6h | Metricool (leitura) | reduza-agentes |
| rz-servicos | quinzenal, segunda 7h | nenhum | reduza-agentes, reduza-tributos |
| rz-diretor | segunda 9h; dia 1 9h | Metricool (leitura) | reduza-agentes |

## Testes antes de ligar (NÃO SEI até testar)
1. O Metricool funciona dentro de uma rotina nova? (leitura de `getBrandSettings` da marca 7463430).
2. Onde as imagens ficam em URL pública para o Metricool? (precisa de repositório público de mídia da Reduza.)
3. A rotina consegue fazer push no `main` de reduza-tributos, tributaobra e tributaagro?
4. Credencial da Cloudflare para o deploy da TributaObra e do Tributa Agro (hoje: manual).
5. Custo de cada rotina (não sei; o diretor registra o consumo na primeira semana).

## Atualização de 07/12/2026: diretor diário (criado a pedido do Diego)
Duas rotinas disparam nesta mesma sessão da Reduza (não são sessões novas), fuso America/Sao_Paulo, todo dia:
| Rotina | Quando | Id | O que faz |
|---|---|---|---|
| Reduza: diretor, manhã | 07h19 | `trig_01Je7s8eTEi2YFVrxuXK7CUY` | fila, produção do que falta, notícia, plano do dia |
| Reduza: diretor, noite | 18h43 | `trig_013TH11ymcPLWBf7Vg3J78Lq` | contagem do dia e da semana, notícia, relatório, ação de amanhã |
Protocolo e metas: `nuvem/tarefas/rz-diretor-diario.md`. Relatórios: `relatorios/diretor/diario/`. As demais rotinas planejadas acima **continuam não criadas**. Para pausar: `update_trigger` com `enabled=false`. Custo: NÃO SEI (registrar na primeira semana).

## Atualização de 07/12/2026 (noite): equipe assume as redes a partir de 08/12
Produção diária 06h30 (`rz-producao-diaria`), monitor 10h13/14h13/17h13 (`rz-monitor`), diretor manhã 07h19, **cobranças 12h47 e 16h23**, noite 18h43. Ids no registro abaixo.
| Rotina (todas nesta sessão da Reduza, fuso São Paulo) | Quando | Id |
|---|---|---|
| Produção e agendamento do dia | 06h30 | `trig_01Gy82tg2vfQpUYkMst9rfFV` |
| Monitor de notícias e story na hora | 10h13, 14h13, 17h13 | `trig_01QMn8ya91TF6K4tLYfjj4YR` |
| Diretor, manhã | 07h19 | `trig_01Je7s8eTEi2YFVrxuXK7CUY` |
| Diretor cobra | 12h47 | `trig_01BhT7VaYFbbeT4DLBE12YjG` |
| Diretor cobra (tarde) | 16h23 | ver `list_triggers` ("Reduza: diretor cobra (16h23)") |
| Diretor, noite | 18h43 | `trig_013TH11ymcPLWBf7Vg3J78Lq` |
Pausar tudo: `update_trigger` com `enabled=false` em cada id. Custo: NÃO SEI (medir na 1ª semana). Primeira rodada de produção: 07/12/2026 às 06h30.
