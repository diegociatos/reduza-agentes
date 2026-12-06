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
