# Elenco ilustrado da Reduza (07/12/2026)

Decisão do Diego: deixar a marca mais humana com **personagens ilustrados fixos**, os mesmos em todas as postagens. Escolha feita entre três opções; a opção "pessoas geradas por IA passando por equipe real" **foi recusada** (funcionários inventados = publicidade enganosa).

## Elenco (desenhado em vetor, idêntico em todo post; arquivo `ferramentas/arte/personagens.js`)
| Personagem | Papel | Entra em |
|---|---|---|
| **Lia** | Analista tributária | decisões da Receita, notícia, "o que mudou" |
| **Caio** | Consultor fiscal | reforma tributária, regras e prazos |
| **Marta** | Auditora | risco, fiscalização, defesa, dívida |
| **Renato** | Especialista sênior | crédito a recuperar, prova, bastidor |
Uso no gabarito: campo `"personagem": "lia"` no JSON do slide (avatar pequeno no cabeçalho do miolo; na capa e no último slide, o personagem "fala" o apoio do post em um balão com `"fala"`).

## Regras para manter a credibilidade (valem para todo agente)
1. **Sempre identificado como ilustração.** O balão traz "personagem ilustrado" em toda peça. O destaque do perfil e a bio dizem "Equipe ilustrada" quando o Diego aplicar (proposta, não aplicada).
2. **Nunca se passa por pessoa real.** Proibido: "somos a Lia", "nossa equipe de contadores" como se os personagens fossem funcionários, depoimento ou caso de cliente na boca de personagem, personagem assinando parecer, prazo ou promessa de resultado.
3. **A fala é do conteúdo** (explicação, alerta, convite). Quem responde ao cliente é a equipe técnica real da Reduza, no WhatsApp.
4. **Os mesmos 4**, sem trocar traços (cor de pele, cabelo, óculos, terno com broche dourado). Um personagem por post; revezar conforme o tema da tabela acima.
5. **Equipe real, quando o Diego quiser:** fotos reais e autorizadas dos sócios e colaboradores (com nome e função verdadeiros) entram no lugar ou ao lado, em posts de bastidor e "quem responde por você". O gabarito aceita trocar o SVG por foto com recorte oval e moldura dourada. Precisa de fotos e autorização.

## Equipe real (foto enviada pelo Diego em 07/12/2026; uso autorizado por ele)
- Foto com 6 pessoas, guardada **fora do repositório público**: `reduza-tributos`, branch `claude/assets-equipe`, pasta `assets-privados/equipe/` (não é publicada no site). O gabarito a lê de `/home/user/reduza-tributos/assets-privados/equipe/equipe-reduza.png` (variável `FOTO_EQUIPE` troca o caminho).
- No gabarito: capa com `"foto": true` (retrato em moldura dourada abaixo do título, 1 de cada 3 capas, como a referência) e slide `"tipo": "equipe"` ("Quem responde por você", penúltimo slide).
- **Pendente (não inventar):** nome e função reais de cada pessoa (hoje a legenda é só "Equipe Reduza Tributos") e **termo de autorização de uso de imagem de cada pessoa** (LGPD). A confirmação de que são pessoas reais da equipe é do Diego; não tenho como verificar.
- Não commitar prévias que contenham a foto no repositório público (as prévias ficam em `midia-privada/`, ignorada pelo git, até serem agendadas).

## Retratos individuais (enviados pelo Diego em 07/12/2026)
- Dois retratos da mesma pessoa (mesa com painel Reduza; braços cruzados em fundo escuro), guardados em `reduza-tributos`, branch `claude/assets-equipe`, `assets-privados/equipe/retrato-mesa.png` e `retrato-bracos.png`.
- Capa com retrato em P&B e moldura dourada (como a referência, 1 em cada 3 capas): `{"tipo":"capa","foto":"retrato-bracos","pb":true,"alturaFoto":560,"pos":"50% 8%"}`. Slide de apresentação: `{"tipo":"pessoa","foto":"retrato-mesa","legenda":"..."}`.
- **Nome e função desta pessoa não foram informados; a legenda usa só "Equipe Reduza Tributos". Não escrever nome, cargo, OAB ou título sem o Diego informar.**

## Banco de fotos da "pessoa 2" (6 fotos enviadas em 07/12/2026; declaradas pelo Diego como pessoa real e autorizada)
Guardadas em `reduza-tributos`, branch `claude/assets-equipe`, `assets-privados/equipe/pessoa2-*.png`. Uso por tema (sugestão do diretor de arte):
| Arquivo | Cena | Usar em |
|---|---|---|
| `pessoa2-apresentando` | apresenta um gráfico para duas pessoas | slide "Quem responde por você", explicação de números |
| `pessoa2-quadro` | explica no quadro branco | passo a passo, "como funciona" |
| `pessoa2-reuniao` | atende à mesa, com caderno | CTA, "fale com a equipe" |
| `pessoa2-auditorio` | retrato em pé, auditório | capa com retrato P&B (1 em 3 capas) |
| `pessoa2-atelie` | retrato em um ateliê de alfaiataria | bastidor, post de "feito sob medida" (cena não é a de um escritório: não usar para sugerir sede) |
| `pessoa2-microfone` | close gravando com microfone | vídeo/podcast, Reel |
**Nome e função NÃO informados.** A legenda é só "Equipe Reduza Tributos". Não escrever nome, cargo, OAB ou título; não usar a foto "ateliê" ou "microfone" para dizer que é local ou programa que não existam. Prévias com rosto ficam fora do repositório público.

## Retrato da pessoa 3 (enviado em 07/12/2026)
`retrato-pessoa3.png` (privado, mesma branch): retrato sorrindo com o painel da Reduza ao fundo, camiseta da Reduza. Uso: capa com retrato em cor (`"foto":"retrato-pessoa3","pos":"50% 14%"`), posts de bastidor e "quem responde por você". Nome e função **não informados**; legenda só "Equipe Reduza Tributos".
Ajuste de layout (07/12): a legenda "Equipe Reduza Tributos" agora fica **abaixo** da moldura da foto (não sobre ela), para nunca cobrir rosto ou logo da camiseta.

## Retrato da pessoa 4 (enviado em 07/12/2026)
`retrato-pessoa4.png` (privado, mesma branch): retrato de óculos e barba, braços cruzados, painel da Reduza ao fundo. Uso: capa com retrato (`"foto":"retrato-pessoa4","pos":"50% 6%"`), bastidor, "quem responde por você". Nome e função **não informados**.
**Biblioteca privada hoje:** foto da equipe (6 pessoas), 2 retratos da pessoa 1 (mesa, braços cruzados), 6 fotos da pessoa 2, retrato da pessoa 3 e retrato da pessoa 4. Faltam nome e função de todos.

## Retrato da pessoa 5 (enviado em 07/12/2026)
`retrato-pessoa5.png` (privado, mesma branch): retrato de óculos, cabelo longo, braços cruzados, painel da Reduza ao fundo. Uso: capa com retrato (`"foto":"retrato-pessoa5","pos":"50% 6%"`), bastidor, "quem responde por você". Nome e função **não informados**.

## Retrato da pessoa 6 (enviado em 07/12/2026)
`retrato-pessoa6.png` (privado, mesma branch): retrato de barba, braços cruzados, painel da Reduza ao fundo. Uso: capa com retrato (`"foto":"retrato-pessoa6","pos":"50% 6%"`), bastidor, "quem responde por você". Nome e função **não informados**.

## Foto da equipe trabalhando (enviada em 07/12/2026)
`equipe-trabalho.png` (privada, mesma branch, 1536x1024): seis pessoas analisando documentos e notebooks, painel da Reduza ao fundo. Uso: slide "Como analisamos" (`{"tipo":"pessoa","foto":"equipe-trabalho","pos":"50% 30%"}`), meio do carrossel de explicação, CTA. Testada e aprovada no QA (formato horizontal encaixa bem na moldura). Atenção ao texto: a foto sugere "a equipe analisa em conjunto"; só afirmar isso se for verdade na prática da Reduza. Legenda: "Equipe Reduza Tributos".

## Foto do escritório amplo (enviada em 07/12/2026)
`escritorio-amplo.png` (privada, mesma branch, 16:9): cerca de dez pessoas de camiseta/polo da Reduza trabalhando em mesas coletivas, painel da marca ao fundo. Uso: capa de post institucional ("quem somos"), fundo de slide de bastidor.
**Cuidado de credibilidade:** a foto sugere um escritório grande e uma equipe de uns dez. Só usar com texto que o Diego confirme (número de pessoas, sede, cidade). Nunca escrever "equipe de 10+" ou "nossa sede" sem confirmação; sem número, a legenda é "Equipe Reduza Tributos".

## Nomes informados pelo Diego
- **Pessoa 3 (`retrato-pessoa3.png`): Maria** (informado em 07/12/2026). Só o primeiro nome; **função e sobrenome NÃO informados**: legenda "Maria · Equipe Reduza Tributos", sem cargo e sem texto que diga o que ela faz (ex.: não usar "quem confere o seu cálculo" ao lado do nome dela).
