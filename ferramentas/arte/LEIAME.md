# Arte e publicação 100% na nuvem (testado em 07/12/2026)
**Antes de qualquer postagem: `PORTAO-DE-QUALIDADE.md`.** O render faz QA automático e reprova texto pequeno, cortado, sobreposto ou com mais de 40 palavras.


Nada depende do computador do Diego. Fluxo:
1. Anexe e clone `diegociatos/diegociatos-agentes` (privado, só leitura; tem a Book Antiqua em `fontes/`), depois `sh ferramentas/arte/instalar-fontes.sh` (uma vez por sessão nova). **Não copie a fonte para este repositório: ele é público.**
2. Para usar a foto da equipe: `git clone --depth 1 -b claude/assets-equipe https://github.com/diegociatos/reduza-tributos /home/user/reduza-tributos` (repositório privado). Campos: capa `"foto": true`, slide `"tipo": "equipe"`; personagens `"personagem"`. Prévias com a foto não vão para o repositório público.
2b. Escreva um JSON (modelo: `exemplo/spec.json`; tipos: `capa`, `miolo`, `estatico`, `cta`; **no máximo 40 palavras por slide**; `==texto==` = destaque dourado itálico (uma só palavra na capa), `**texto**` = negrito dourado; no `miolo`: `dado`, `tabela`, `cartoes`, `resultado`, `destaque`; `secundario` no `cta`).
3. `NODE_PATH=$(npm root -g) node ferramentas/arte/render.js spec.json midia/AAAA-MM-DD` gera `slide-01.png`... em 1080x1350. **Abra cada PNG (Read) e confira** texto cortado, português e número.
4. Peça aprovada pela checagem do `nuvem/COMUM.md`: `git add midia/AAAA-MM-DD && git commit && git push`. O repositório `reduza-agentes` é **público**, então o arquivo vira URL pública: `https://raw.githubusercontent.com/diegociatos/reduza-agentes/<branch>/midia/AAAA-MM-DD/slide-01.png`. Confira `curl -sI` = 200 antes de agendar.
5. Agende no Metricool (marca 7463430) com essas URLs.
**Só coloque em `midia/` o que já passou na checagem e vai ser agendado**: tudo nessa pasta é público.

## O que foi testado (FATO)
- Render com Chromium na nuvem: ok (3 slides em `exemplo/saida/`, conferidos).
- **A fonte da marca é a Book Antiqua** (não Bookman Antiqua: eu tinha entendido errado). Os arquivos oficiais estão no repositório privado do Diego e são instalados na nuvem pelo script; sem eles, cai na P052 (Palatino aberta).
- URL pública via GitHub: 200 (testado com `exemplo/saida/slide-01.png`).
- Drive: criar pasta e subir PNG funcionam; **compartilhar "qualquer pessoa com o link" foi negado pelo sistema de permissões** (não contornei). Para usar o Drive como hospedagem pública, o Diego precisa permitir essa ação.
- Canva: gera desenho com o kit "REDUZA TRIBUTOS" (id kAGY_QavaAc) e exporta PNG, mas o download do arquivo exportado é **bloqueado pelo proxy** (export-download.canva.com) e a prévia veio em branco; por isso o render principal é o Chromium. NÃO SEI se a fonte do kit é a Bookman.
- Kairogen: conectado, 922 créditos (FATO em 07/12). Não usei: não precisa de IA gerativa para a arte de texto, e crédito é dinheiro.
- **Não testado:** agendar de fato no Metricool com essas URLs (agendar = publicar).

## Cloudflare e Supabase
- Os CLIs `wrangler` e `supabase` **não estão instalados** e **não há token de Cloudflare ou Supabase no ambiente** (só GitHub e Google Cloud). Mas para o site da Reduza não precisam: o deploy é pelo Cloudflare Pages ligado ao Git, então `git push` na `main` do `reduza-tributos` publica (o acesso de escrita existe).
- Para usar `wrangler` de verdade, o Diego coloca um `CLOUDFLARE_API_TOKEN` nas variáveis secretas do ambiente da nuvem (Configurações do ambiente, não o computador dele).
- O conector Supabase existe, mas a Reduza não tem banco de dados nesta operação. Não usei.
