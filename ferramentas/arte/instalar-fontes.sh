#!/bin/sh
# Instala a URW Bookman (clone aberto da Bookman) na sessão de nuvem. Rodar uma vez por sessão nova.
# A Bookman Antiqua (Monotype) não é obtenível aqui; o render usa 'Bookman Antiqua' primeiro e cai na URW Bookman.
fc-list | grep -qi "URW Bookman" && { echo "fontes ok"; exit 0; }
apt-get update -qq && apt-get install -y -qq fonts-urw-base35 && fc-cache -f && echo "fontes instaladas"
