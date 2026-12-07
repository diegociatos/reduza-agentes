// Renderiza slides 1080x1350 da Reduza (Instagram 4:5) a partir de um JSON. Roda 100% na nuvem (Chromium).
// Uso: NODE_PATH=$(npm root -g) node render.js especificacao.json pasta-de-saida
// Especificação: { "slides": [ { "tipo": "capa|miolo|cta|estatico", ... } ] }  (ver exemplo/spec.json)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const logo = fs.readFileSync(path.join(__dirname, 'assets/logo-reduza-header.png')).toString('base64');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class=r>$1</b>').replace(/==(.+?)==/g, '<span class=g>$1</span>');
const CSS = `*{margin:0;box-sizing:border-box}
:root{--preto:#0B0B0C;--creme:#F5F2EA;--ouro:#C9A227;--ouroesc:#7A5E10;--verm:#A81E12;--corpo:#3A3833;--aux:#6E6A62}
body{width:1080px;height:1350px;background:var(--creme);color:var(--preto);position:relative;overflow:hidden;font-family:'Inter',sans-serif}
.serif{font-family:'Bookman Antiqua','Bookman Old Style','URW Bookman','DejaVu Serif',serif;font-weight:700}
.eb{position:absolute;left:90px;top:84px;font-size:28px;font-weight:600;letter-spacing:.16em;color:var(--ouroesc);text-transform:uppercase}
.pg{position:absolute;right:90px;top:84px;font-size:28px;font-weight:600;color:var(--aux)}
.band{position:absolute;left:0;right:0;bottom:0;height:150px;background:var(--preto);border-top:3px solid var(--ouro);display:flex;align-items:center;justify-content:space-between;padding:0 90px}
.band img{height:104px}.band span{color:var(--creme);font-size:28px;font-weight:500;letter-spacing:.04em}
.src{position:absolute;left:90px;right:90px;bottom:182px;font-size:28px;color:var(--aux)}
.r{color:var(--verm)}.g{color:var(--ouroesc)}
.t{position:absolute;left:90px;right:90px}.b{position:absolute;left:90px;right:90px;font-size:44px;line-height:1.38;color:var(--corpo)}
.box{position:absolute;left:90px;right:90px;border-left:10px solid var(--verm);padding:6px 0 6px 32px;font-size:42px;line-height:1.3;font-weight:600}
.btn{position:absolute;left:90px;font-size:32px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:var(--preto);color:var(--creme);padding:22px 38px;border-radius:8px}`;
const band = `<div class=band><img src="data:image/png;base64,${logo}"><span>@reduzatributos</span></div>`;
const T = {
  capa: s => `<div class=eb>${esc(s.etiqueta)}</div><h1 class="t serif" style="top:190px;font-size:88px;line-height:1.12">${rich(s.titulo)}</h1>
   <div class=b style="top:800px;right:110px">${rich(s.apoio)}</div><div class=btn style="top:1030px">Entenda →</div>${band}`,
  miolo: s => `<div class=eb>${esc(s.etiqueta)}</div><div class=pg>${esc(s.pagina)}</div>
   <h2 class="t serif" style="top:170px;font-size:68px;line-height:1.14">${rich(s.titulo)}</h2>
   <div class=b style="top:500px">${rich(s.corpo)}</div>${s.destaque ? `<div class=box style="top:880px">${rich(s.destaque)}</div>` : ''}
   <div class=src>${esc(s.fonte)}</div>${band}`,
  estatico: s => `<div class=eb>${esc(s.etiqueta)}</div><h1 class="t serif" style="top:190px;font-size:80px;line-height:1.14">${rich(s.titulo)}</h1>
   <div class=b style="top:760px">${rich(s.corpo)}</div><div class=src>${esc(s.fonte)}</div>${band}`,
  cta: s => `<div class=eb>${esc(s.etiqueta || 'Próximo passo')}</div><div class=pg>${esc(s.pagina)}</div>
   <h2 class="t serif" style="top:190px;font-size:76px;line-height:1.14">${rich(s.titulo)}</h2>
   <div class=b style="top:560px">${rich(s.corpo)}</div>
   <div class=box style="top:800px;border-left-color:var(--ouro)">${rich(s.contato || 'WhatsApp (31) 99712-9789')}</div>
   <div class=src>${esc(s.rodape || 'Conteúdo informativo; cada caso exige análise individual.')}</div>${band}`,
};
(async () => {
  const [spec, out] = [JSON.parse(fs.readFileSync(process.argv[2])), process.argv[3] || 'saida'];
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  let i = 1;
  for (const s of spec.slides) {
    if (!T[s.tipo]) throw new Error('tipo desconhecido: ' + s.tipo);
    await p.setContent(`<style>${CSS}</style>${T[s.tipo](s)}`); await p.evaluate(() => document.fonts.ready);
    const f = path.join(out, `slide-${String(i++).padStart(2, '0')}.png`);
    await p.screenshot({ path: f }); console.log(f);
  }
  await b.close();
})();
