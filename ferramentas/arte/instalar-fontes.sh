#!/bin/sh
# Instala as fontes na sessão de nuvem. Rodar uma vez por sessão nova.
# Book Antiqua (fonte da marca): vem do repositório PRIVADO diegociatos/diegociatos-agentes (pasta fontes/), anexado com add_repo e clonado em /home/user/diegociatos-agentes.
# NÃO copie esses arquivos para este repositório (é público e a fonte é licenciada).
mkdir -p ~/.fonts
if [ -f /home/user/diegociatos-agentes/fontes/BKANT.TTF ]; then
  cp /home/user/diegociatos-agentes/fontes/BKANT.TTF /home/user/diegociatos-agentes/fontes/ANTQUAB.TTF /home/user/diegociatos-agentes/fontes/ANTQUAI.TTF ~/.fonts/ && fc-cache -f
else
  echo "AVISO: Book Antiqua não encontrada; usando a equivalente P052 (Palatino aberta)."
  fc-list | grep -qi "P052" || { apt-get update -qq && apt-get install -y -qq fonts-urw-base35 && fc-cache -f; }
fi
fc-list | grep -qi "Book Antiqua" && echo "Book Antiqua ok" || echo "usando substituta"
