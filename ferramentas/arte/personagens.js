// Elenco de PERSONAGENS ILUSTRADOS da Reduza (vetor, idênticos em todo post). São ilustrações/mascotes: NUNCA apresentar como funcionários reais.
// Uso: const { personagem } = require('./personagens'); personagem('lia') -> string <svg viewBox="0 0 400 480">
const P = {
  lia:    { nome: 'Lia',    papel: 'Analista tributária', pele: '#C98F6B', sombra: '#B07853', cabelo: '#1A1410', estilo: 'longo',  oculos: false, barba: false },
  caio:   { nome: 'Caio',   papel: 'Consultor fiscal',    pele: '#EFC5A5', sombra: '#D9AB88', cabelo: '#4A2F1E', estilo: 'curto',  oculos: false, barba: false },
  marta:  { nome: 'Marta',  papel: 'Auditora',            pele: '#8D5A3C', sombra: '#764830', cabelo: '#2A1D16', estilo: 'chanel', oculos: true,  barba: false },
  renato: { nome: 'Renato', papel: 'Especialista sênior', pele: '#D9A07A', sombra: '#C2886A', cabelo: '#CFC8BA', estilo: 'curto',  oculos: false, barba: true  },
};
const OURO = '#C9A227', OURO2 = '#E8C766', TERNO = '#1E1E21', CAMISA = '#F5F2EA', OLHO = '#1B1410';
function personagem(id) {
  const p = P[id]; if (!p) throw new Error('personagem desconhecido: ' + id);
  const costas = p.estilo === 'longo' ? `<path d="M104 235 C98 118 150 92 200 92 C250 92 302 118 296 235 C302 305 292 345 270 372 L130 372 C108 345 98 305 104 235Z" fill="${p.cabelo}"/>`
    : p.estilo === 'chanel' ? `<path d="M106 240 C98 118 150 94 200 94 C250 94 302 118 294 240 L294 292 C294 306 280 310 270 306 L130 306 C120 310 106 306 106 292Z" fill="${p.cabelo}"/>` : '';
  const frente = p.estilo === 'curto' ? `<path d="M114 208 C108 128 150 104 200 104 C250 104 292 128 286 208 C272 172 242 152 200 152 C158 152 128 172 114 208Z" fill="${p.cabelo}"/>`
    : `<path d="M116 212 C122 140 168 114 214 120 C252 124 286 150 286 214 C262 172 216 152 176 166 C146 176 126 192 116 212Z" fill="${p.cabelo}"/>`;
  const barba = p.barba ? `<path d="M128 252 C132 340 268 340 272 252 C252 292 148 292 128 252Z" fill="${p.cabelo}"/><path d="M168 296 C190 306 210 306 232 296" stroke="#9a5a4a" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<path d="M168 286 C190 308 210 308 232 286" stroke="#8a3f33" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const oculos = p.oculos ? `<g fill="none" stroke="#14100A" stroke-width="5"><rect x="128" y="212" width="62" height="44" rx="18"/><rect x="210" y="212" width="62" height="44" rx="18"/><path d="M190 232 H210"/></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
  ${costas}
  <path d="M30 480 C30 396 86 356 150 342 L250 342 C314 356 370 396 370 480Z" fill="${TERNO}"/>
  <path d="M150 342 L200 440 L250 342" fill="none" stroke="${OURO}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M164 342 L200 420 L236 342Z" fill="${CAMISA}"/>
  <path d="M172 306 h56 v52 c0 18 -56 18 -56 0z" fill="${p.sombra}"/>
  <ellipse cx="118" cy="238" rx="15" ry="23" fill="${p.pele}"/><ellipse cx="282" cy="238" rx="15" ry="23" fill="${p.pele}"/>
  <ellipse cx="200" cy="232" rx="84" ry="102" fill="${p.pele}"/>
  ${frente}
  <ellipse cx="143" cy="268" rx="17" ry="10" fill="#E07A6A" opacity=".22"/><ellipse cx="257" cy="268" rx="17" ry="10" fill="#E07A6A" opacity=".22"/>
  <circle cx="164" cy="234" r="7" fill="${OLHO}"/><circle cx="236" cy="234" r="7" fill="${OLHO}"/>
  <path d="M146 208 C156 200 172 200 182 206 M218 206 C228 200 244 200 254 208" stroke="${p.cabelo === '#CFC8BA' ? '#8d867a' : p.cabelo}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M200 240 C195 258 194 264 205 266" stroke="${p.sombra}" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${barba}${oculos}
  <path d="M262 392 l16 -7 l16 7 v18 c0 10 -16 16 -16 16 c0 0 -16 -6 -16 -16z" fill="${OURO}" stroke="${OURO2}" stroke-width="2"/>
  <path d="M278 394 v22 M270 402 l8 -9 l8 9" stroke="#1E1E21" stroke-width="3" fill="none"/>
</svg>`;
}
module.exports = { personagem, PERSONAGENS: P };
