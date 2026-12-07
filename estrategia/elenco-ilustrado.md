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
