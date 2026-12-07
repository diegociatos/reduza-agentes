# Auditoria do agente atual da Reduza (07/12/2026)

Base (FATO, lido no repositório `reduza-agentes`): `EQUIPE.md`, `nuvem/COMUM.md`, `nuvem/ROTINAS.md`, 8 arquivos em `nuvem/tarefas/`, `estrategia/`. Metricool lido em modo leitura. Nada foi publicado, agendado ou alterado.

## Como esta entrega foi executada
O ambiente tem agendador, mas **não criei rotinas nem especialistas novos**: o seu pedido proíbe rotinas concorrentes e eu não tinha confirmação de que as rotinas planejadas existem. Executei as quatro frentes (Site/SEO, LinkedIn, YouTube, Instagram) **como quatro papéis dentro desta mesma sessão**, reaproveitando o desenho dos agentes `rz-*`.

## Estado real (FATO)
- `ROTINAS.md`: **"NENHUMA rotina criada ainda."** A Etapa A (arquivos) está pronta; a Etapa B (agendar) depende de 5 testes não feitos (Metricool dentro da rotina, URL pública das imagens, push na `main`, credencial Cloudflare, custo).
- Não existem pastas `pesquisa/`, `posts/`, `linkedin/`, `artigos/`, nem `relatorios/diretor/linha-de-base.md` no repositório: nenhum agente produziu saída ainda.
- O Metricool mostra 16 carrosséis publicados entre 20/11 e 05/12 e 1 story em 05/12 (FATO). O repositório de agentes foi criado em 06/12. **NÃO SEI quem ou o que publicou esses posts.**
- Redes conectadas no Metricool: Instagram, Facebook, LinkedIn. YouTube e TikTok não (FATO, `getBrandSettings`: só `facebookData`, `instagramData`, `linkedinData`).

## Manter
1. Separação rígida das marcas e a trava "nunca publicar na marca 6914536 (Diego)".
2. Checagem antes de publicar (`COMUM.md`): fonte oficial, sem promessa, contato único (31) 99712-9789, frase fixa dos R$ 50 milhões, rodapé tributário, filtro anti-IA, sem travessão nos artigos.
3. Marcação FATO / ESTIMATIVA / NÃO SEI e a regra "nunca inventar número".
4. O ciclo do diretor (relatório de segunda, decisão "cresceu ou mudou a estratégia", teste A/B com uma variável) e as pendências do Diego em arquivo próprio.
5. Artigo do blog como motor de SEO (3 por semana) com mínimo de 1.500 palavras e `VERIFICAR` onde faltar fonte primária.

## Corrigir
1. **Medir antes de produzir.** `linha-de-base.md` não existe. Já há dados: 2.120 seguidores, mediana de 7 de alcance por post, 42,8% da audiência fora do Brasil (ver `relatorios/auditoria/estrategia-instagram-2026-12-06.md`). O painel do diretor não pede **país/idioma da audiência** nem **saldo de seguidores**: incluir.
2. **Frequência.** `EQUIPE.md` fixa 1 carrossel por dia, e o seu pedido manda manter até confirmar a fila. Mantive. Minha recomendação (3 por semana, melhores) segue como **proposta para o Diego**, não como mudança.
3. **Aprovação.** `EQUIPE.md` registra a decisão do Diego de 06/12: publicar sozinho, sem aprovar peça a peça. O seu pedido exige **um responsável que confere a versão final e separa preparado/aprovado/agendado/publicado**. As duas coisas conflitam. Aqui tratei tudo como **preparado** e nada como aprovado. Decisão do Diego: quem é o responsável final por canal.
4. **Identidade visual, três fontes diferentes.** (a) `rz-design.md`/`EQUIPE.md`: capa clara em creme, sem preto e dourado "do @diegociatos"; (b) seu pedido: preservar preto e dourado e o logo oficial; (c) `DESIGN.md` do site: preto + creme + ouro, títulos em Fraunces; o Diego disse que a letra é Bookman Antiqua. Os posts publicados são pretos com dourado. **Decisão pendente do Diego**; até lá, os rascunhos desta entrega usam preto e dourado.
5. **Horário.** `rz-redes.md` planeja Instagram às 12h; o Metricool mostra publicação por volta das 15h. Não mudei.
6. **Instrução ambígua sobre rosto/vídeo.** `EQUIPE.md`: sem vídeo no início, A/B só com evidência. Seu pedido inclui Reels e YouTube. O roteiro do Reel desta entrega **não usa rosto** (voz e texto na tela), compatível com as duas regras.

## Falta
| Função | Situação | O que falta |
|---|---|---|
| Evidência de demanda (Search Console + palavras-chave) | Nenhum agente tem fonte de dado de busca | Acesso ao Search Console; pesquisa de palavras-chave (a ferramenta paga cobra créditos: precisa de aprovação) |
| YouTube | Sem conexão e sem agente | Decisão do Diego de conectar o canal e quem grava |
| Reels e Stories próprios | `rz-design` só faz carrossel | Papel de roteiro de Reel/Story |
| Ficha única por pauta e calendário | Não existe | Criada nesta entrega (`pauta-01-certidao/ficha.md`) |
| Controle de estado (preparado, aprovado, agendado, publicado) | Não existe | Coluna de status na ficha |
| Contato qualificado e origem | Link com `ref:reduza` existe; ninguém conta | Contagem semanal informada pelo Diego (WhatsApp/formulário) |
| Acesso ao site no ar e a fontes oficiais | Proxy bloqueia reduzatributos.com.br, gov.br e planalto.gov.br | Verificar as fontes em outro ambiente antes de publicar |
