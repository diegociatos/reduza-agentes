// Renderiza slides 1080x1350 da Reduza (Instagram 4:5) a partir de um JSON, com QA automático. 100% na nuvem (Chromium).
// Uso: NODE_PATH=$(npm root -g) node render.js especificacao.json pasta-de-saida
// Saída: slide-NN.png + qa.json. Código de saída 1 se QUALQUER slide reprovar no QA automático.
// O QA automático NÃO substitui a conferência visual (Read em cada PNG): ver LEIAME.md.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { personagem, PERSONAGENS } = require('./personagens');
const FOTO = process.env.FOTO_EQUIPE || '/home/user/reduza-tributos/assets-privados/equipe/equipe-reduza.png';
const DIRFOTO = path.dirname(FOTO);
const foto = (id) => 'data:image/png;base64,' + fs.readFileSync(!id || id === true || id === 'equipe' ? FOTO : path.join(DIRFOTO, id + '.png')).toString('base64');
const logo = fs.readFileSync(path.join(__dirname, 'assets/logo-reduza-header.png')).toString('base64');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class=al>$1</b>').replace(/==(.+?)==/g, '<span class=ou>$1</span>');
const CSS = `*{margin:0;box-sizing:border-box}
:root{--preto:#0B0B0C;--creme:#F5F2EA;--ouro:#C9A227;--ouroclaro:#E8C766;--aux:#B9B2A4}
body{width:1080px;height:1350px;background:#0B0B0C;color:var(--creme);position:relative;overflow:hidden;font-family:'Inter',sans-serif}
.bg{position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,rgba(201,162,39,.20),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(201,162,39,.10),transparent 60%),#0B0B0C}
.frame{position:absolute;inset:36px;border:1.5px solid rgba(201,162,39,.38)}
.serif{font-family:'Book Antiqua','Palatino Linotype','P052','Palatino','DejaVu Serif',serif;font-weight:700}
.head{position:absolute;left:90px;right:90px;top:80px;display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ouroclaro)}
.head i{font-style:normal;color:var(--aux);letter-spacing:.04em;text-transform:none}
.chip{display:inline-block;padding:0;border:0;letter-spacing:.26em;font-weight:600;position:relative;padding-bottom:20px}.chip::after{content:'';position:absolute;left:0;bottom:0;width:90px;height:3px;background:var(--ouro)}
.chip.cheio{background:linear-gradient(90deg,#E8C766,#C9A227);color:#14100A;border-color:transparent}
.main{position:absolute;left:90px;right:90px;top:170px;bottom:210px;display:flex;flex-direction:column}
.foot{position:absolute;left:90px;right:90px;bottom:70px;display:flex;justify-content:space-between;align-items:center;border-top:1.5px solid rgba(201,162,39,.38);padding-top:26px}
.foot img{height:92px}.foot span{font-size:28px;font-weight:600;letter-spacing:.1em;color:var(--ouroclaro);text-transform:uppercase}
h1,h2{color:var(--creme)}
.ou{background:linear-gradient(90deg,#F1D783,#C9A227);-webkit-background-clip:text;color:transparent;font-style:italic}
.al{color:var(--ouroclaro);font-weight:700}
.p{font-family:'Book Antiqua','Palatino Linotype','P052',serif;font-size:46px;line-height:1.38;color:#E9E4D8}.src{font-size:28px;line-height:1.35;color:var(--aux)}
.dado{white-space:nowrap;font-size:230px;line-height:1;font-weight:700;background:linear-gradient(90deg,#F1D783,#C9A227);-webkit-background-clip:text;color:transparent;letter-spacing:-.02em}
.dado-r{font-size:44px;line-height:1.3;color:#E9E4D8;margin-top:14px}
.card{border:1.5px solid rgba(201,162,39,.45);background:rgba(255,255,255,.035);border-left:8px solid var(--ouro);padding:24px 34px;margin-bottom:22px}
.card small{display:block;font-size:28px;color:var(--aux)}.card b{display:block;font-size:76px;line-height:1.05;font-weight:700;color:var(--ouroclaro)}
.res{border:2px solid var(--ouro);background:rgba(201,162,39,.12);padding:26px 34px;font-size:44px;line-height:1.25;font-weight:600}
.warn{margin-top:34px;border-left:8px solid var(--ouro);padding:6px 0 6px 30px;font-size:42px;line-height:1.3;font-weight:600}
table{width:100%;border-collapse:collapse;margin-top:10px}
th{font-size:28px;letter-spacing:.1em;text-transform:uppercase;color:var(--ouroclaro);text-align:left;padding:0 18px 16px 0;border-bottom:3px solid var(--ouro);font-weight:600}
td{font-size:42px;line-height:1.25;padding:36px 18px 36px 0;border-bottom:1.5px solid rgba(201,162,39,.4);vertical-align:top;color:#E9E4D8}
td:first-child{font-weight:700;color:var(--ouroclaro);width:120px}table.t3 td:first-child{width:300px;white-space:nowrap}table.t3 td{padding:46px 18px 46px 0}td.src2{font-size:30px;color:var(--aux)}
.row{position:absolute;left:90px;right:90px;bottom:206px;display:flex;align-items:flex-end;gap:26px}
.badge{width:280px;height:340px;flex:none;border-radius:50%/45%;background:radial-gradient(circle at 50% 38%,#4a3b14,#14110a);overflow:hidden;display:flex;align-items:flex-end;border:3px solid #C9A227}
.fala{flex:1;border:2px solid var(--ouro);background:rgba(201,162,39,.10);border-radius:24px 24px 24px 4px;padding:24px 28px;margin-bottom:40px}
.fala small{display:block;font-size:28px;font-weight:600;letter-spacing:.06em;color:var(--ouroclaro);margin-bottom:10px;text-transform:uppercase}.fala div{font-size:40px;line-height:1.28;color:#F5F2EA}
.full{position:absolute;inset:0;overflow:hidden}.full img{width:100%;height:100%;object-fit:cover}.full.pb img{filter:grayscale(1) contrast(1.1) brightness(.8)}
.full::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,12,.55) 0%,rgba(11,11,12,.05) 30%,rgba(11,11,12,.55) 52%,rgba(11,11,12,.96) 78%,#0B0B0C 100%)}
.fc{position:absolute;left:70px;right:70px;z-index:2}.fc .tag{display:inline-block;background:linear-gradient(90deg,#E8C766,#C9A227);-webkit-text-fill-color:#14100A;color:#14100A;font-weight:800;font-size:34px;letter-spacing:.12em;text-transform:uppercase;padding:14px 30px;margin-bottom:34px}
.fc h1{font-size:112px;line-height:1.02;text-transform:uppercase;color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.6)}.fc .ou{font-style:italic}
.fc .sub{font-size:42px;line-height:1.3;color:#F5F2EA;margin-top:30px}

body.claro{background:#F5F2EA;color:#0B0B0C}.claro .bg{background:#F5F2EA}
.claro h1,.claro h2{color:#0B0B0C}.claro .p{color:#3A3833}.claro .head{color:#7A5E10}.claro .head i{color:#6E6A62}
.claro .chip::after{background:#7A5E10}.claro .ou{background:none;-webkit-background-clip:initial;color:#7A5E10}
.claro .dado{background:linear-gradient(90deg,#9A7A1A,#7A5E10);-webkit-background-clip:text;color:transparent}.claro .dado-r{color:#3A3833}
.claro .src{color:#6E6A62}.claro .al{color:#7A5E10}
.claro .card{background:#fff;border-color:rgba(122,94,16,.35);border-left-color:#7A5E10}.claro .card small{color:#6E6A62}.claro .card b{color:#7A5E10}
.claro .res{background:rgba(122,94,16,.08);border-color:#7A5E10}.claro .warn{border-left-color:#7A5E10;color:#0B0B0C}
.claro th{color:#7A5E10;border-bottom-color:#7A5E10}.claro td{color:#2A2822;border-bottom-color:rgba(122,94,16,.35)}.claro td:first-child{color:#7A5E10}.claro td.src2{color:#6E6A62}
.claro .legfora{color:#7A5E10}.claro .fotobox{border-color:#7A5E10}
.claro .wa{background:#fff;border-color:#7A5E10}.claro .wa div{color:#6E6A62}.claro .wa strong{color:#7A5E10}
.claro .pill{color:#7A5E10;border-color:#7A5E10}
.claro .foot{left:0;right:0;bottom:0;padding:0 70px;height:170px;background:#0B0B0C;border-top:3px solid #C9A227}.claro .foot span{color:#E8C766}
.fotobox{position:relative;width:100%;height:410px;border:3px solid var(--ouro);border-radius:18px;overflow:hidden;margin-bottom:34px}.fotobox img{width:100%;height:100%;object-fit:cover;object-position:50% 26%;filter:contrast(1.04) saturate(.92)}.fotobox.pb img{filter:grayscale(1) contrast(1.08) brightness(.95)}.legfora{font-size:28px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ouroclaro);margin:-14px 0 28px}.fotobox .leg{position:absolute;left:0;right:0;bottom:0;background:rgba(11,11,12,.9);border-top:2px solid rgba(201,162,39,.6);padding:14px 28px;font-size:28px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ouroclaro)}
.av{width:64px;height:64px;border-radius:50%;overflow:hidden;border:2px solid var(--ouro);background:#2a220c;display:inline-flex;align-items:flex-end;vertical-align:middle;margin-left:18px}
.pill{display:inline-block;border:2px solid var(--ouro);color:var(--ouroclaro);font-size:32px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:20px 40px;border-radius:999px}
.wa{display:flex;align-items:center;gap:30px;border:2px solid var(--ouro);background:rgba(201,162,39,.10);padding:34px 40px;border-radius:20px}
.wa svg{width:84px;height:84px;flex:none}.wa div{font-size:30px;color:var(--aux)}.wa strong{display:block;font-size:58px;color:var(--ouroclaro)}`;
const WA = `<svg viewBox="0 0 64 64"><path d="M32 6C17.6 6 6 17.4 6 31.5c0 4.7 1.3 9.1 3.6 12.9L6 58l14-3.5c3.6 1.9 7.6 3 11.9 3C46.400 57.500 58 46.100 58 32S46.400 6 32 6z" fill="none" stroke="#C9A227" stroke-width="4"/><path d="M24 20c1 0 2 0 2.6 1.4l1.8 4c.3.8.1 1.5-.5 2.2l-1.2 1.3c1.8 3.4 4.4 5.9 7.9 7.7l1.5-1.6c.6-.6 1.3-.8 2.1-.4l4 1.9c1 .5 1.2 1.3.9 2.4-.5 2.4-2.8 4.2-5.5 4C27 40.8 19.2 31.7 19.5 25.4 19.6 22.3 21.700 20 24 20z" fill="#E8C766"/></svg>`;
const frame = (body, tema) => `<div class=bg></div>${tema === 'claro' ? '' : '<div class=frame></div>'}${body}`;
const chip = e => `<span class="chip ${/^urgente/i.test(e) ? 'cheio' : ''}">${esc(e)}</span>`;
const av = s => s.personagem ? `<span class=av>${personagem(s.personagem)}</span>` : '';
const head = s => `<div class=head>${chip(s.etiqueta)}<i>${esc(s.pagina || '@reduzatributos')}${av(s)}</i></div>`;
const fala = (s, texto) => { const p = PERSONAGENS[s.personagem]; return `<div class=row><div class=badge>${personagem(s.personagem)}</div><div class=fala><small>${p.nome} · ${p.papel} · personagem ilustrado</small><div>${rich(texto)}</div></div></div>`; };
const foot = (txt = 'Entenda na legenda →') => `<div class=foot><img src="data:image/png;base64,${logo}"><span>${esc(txt)}</span></div>`;
const tabela = t => `<table class="${t.colunas.length > 2 && !/^\d/.test(t.linhas[0][0]) ? 't3' : ''}"><tr>${t.colunas.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${t.linhas.map(l => `<tr>${l.map((c, i) => `<td class="${i === l.length - 1 && t.fonteNaUltima ? 'src2' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
// Formato de referência: @grupoplanning (formato, nunca texto/arte): título enorme em caixa alta, 1 palavra de destaque, dado gigante, tabela, "Entenda na legenda".
const T = {
  capafoto: s => `<div class=full ${s.pb ? 'style="" ' : ''}><div class="full ${s.pb ? 'pb' : ''}" style="position:absolute;inset:0"><img src="${foto(s.foto)}" style="object-position:${s.pos || '50% 10%'};transform:translateY(${s.dy || 0}px) scale(${s.zoom || 1});transform-origin:50% 0"></div></div>
    <div class=fc style="top:${s.topoTag || 96}px"><span class=tag>${esc(s.etiqueta)}</span></div>
    <div class=fc style="bottom:250px"><h1 class=serif id=fit data-max="${s.maxTitulo || 560}">${rich(s.titulo)}</h1>${s.apoio ? `<div class=sub>${rich(s.apoio)}</div>` : ''}</div>
    <div class=foot style="z-index:3;left:70px;right:70px;border-top:2px solid rgba(232,199,102,.7)"><img src="data:image/png;base64,${logo}"><span>Entenda na legenda →</span></div>`,
  capa: s => frame(`${head({ ...s, personagem: null })}<div class=main style="justify-content:${s.personagem || s.foto ? 'flex-start' : 'center'};${s.personagem || s.foto ? 'padding-top:30px' : ''}">
    ${s.dado ? `<div class=dado>${esc(s.dado)}</div>` : ''}
    <h1 class=serif id=fit style="font-size:120px;line-height:1.06;text-transform:uppercase;letter-spacing:-.005em">${rich(s.titulo)}</h1></div>
    ${s.foto ? `<div class=row style="display:block"><div class="fotobox ${s.pb ? 'pb' : ''}" style="${s.alturaFoto ? 'height:' + s.alturaFoto + 'px' : ''}"><img src="${foto(s.foto)}" style="object-position:${s.pos || '50% 26%'}"></div><div class=legfora>${esc(s.legenda || 'Equipe Reduza Tributos')}</div></div>` : ''}${s.personagem ? fala(s, s.fala) : ''}
    ${s.fonte && !s.personagem && !s.foto ? `<div class=src style="position:absolute;left:90px;right:90px;bottom:204px">${esc(s.fonte)}</div>` : ''}${foot()}`),
  miolo: s => frame(`${head(s)}<div class=main>
    <h2 class=serif style="font-size:64px;line-height:1.14;margin:30px 0 34px">${rich(s.titulo)}</h2>
    ${s.dado ? `<div class=dado>${esc(s.dado)}</div><div class=dado-r>${rich(s.corpo || '')}</div>` : (s.corpo ? `<div class=p style="margin-bottom:34px">${rich(s.corpo)}</div>` : '')}
    ${s.tabela ? tabela(s.tabela) : ''}
    ${(s.cartoes || []).map(c => `<div class=card><small>${esc(c.rotulo)}</small><b>${esc(c.valor)}</b></div>`).join('')}
    ${s.resultado ? `<div class=res>${rich(s.resultado)}</div>` : ''}
    <div style="flex:1"></div>${s.destaque ? `<div class=warn>${rich(s.destaque)}</div>` : ''}
    ${s.fonte ? `<div class=src style="margin-top:26px">${esc(s.fonte)}</div>` : ''}</div>${foot('Arraste →')}`),
  estatico: s => frame(`${head(s)}<div class=main>
    <h1 class=serif style="font-size:84px;line-height:1.1;margin:30px 0 40px;text-transform:uppercase">${rich(s.titulo)}</h1>
    <div class=p>${rich(s.corpo)}</div><div style="flex:1"></div>${s.fonte ? `<div class=src>${esc(s.fonte)}</div>` : ''}</div>${foot()}`),
  equipe: s => frame(`${head(s)}<div class=main>
    <h2 class=serif style="font-size:66px;line-height:1.12;margin:30px 0 34px">${rich(s.titulo)}</h2>
    <div class=fotobox style="height:600px;margin-bottom:30px"><img src="${foto()}" style="object-position:50% 24%"></div><div class=legfora>${esc(s.legenda || 'Equipe Reduza Tributos')}</div>
    <div class=p>${rich(s.corpo || '')}</div><div style="flex:1"></div>${s.fonte ? `<div class=src style="margin-top:30px">${esc(s.fonte)}</div>` : ''}</div>${foot('Arraste →')}`),
  pessoa: s => frame(`${head(s)}<div class=main>
    <h2 class=serif style="font-size:64px;line-height:1.12;margin:30px 0 30px">${rich(s.titulo)}</h2>
    <div class="fotobox ${s.pb ? 'pb' : ''}" style="height:640px;margin-bottom:30px"><img src="${foto(s.foto)}" style="object-position:${s.pos || '50% 14%'}"></div><div class=legfora>${esc(s.legenda || 'Equipe Reduza Tributos')}</div>
    <div class=p>${rich(s.corpo || '')}</div><div style="flex:1"></div>${s.fonte ? `<div class=src style="margin-top:30px">${esc(s.fonte)}</div>` : ''}</div>${foot('Arraste →')}`),
  cta: s => frame(`${head({ etiqueta: s.etiqueta || 'Próximo passo', pagina: s.pagina })}<div class=main>
    <h2 class=serif style="font-size:76px;line-height:1.12;margin:30px 0 34px">${rich(s.titulo)}</h2>
    <div class=p>${rich(s.corpo)}</div>${s.personagem ? `<div style="flex:1"></div><div style="display:flex;align-items:flex-end;gap:26px;margin-bottom:30px"><div class=badge style="width:230px;height:280px">${personagem(s.personagem)}</div><div class=fala style="margin-bottom:20px"><small>${PERSONAGENS[s.personagem].nome} · ${PERSONAGENS[s.personagem].papel} · personagem ilustrado</small><div>${rich(s.fala)}</div></div></div>` : '<div style="flex:1"></div>'}
    <div class=wa>${WA}<div>${esc(s.chamada || 'Fale com a equipe técnica')}<strong>${esc(s.contato || '(31) 99712-9789')}</strong></div></div>
    <div class=src style="margin-top:26px">${esc(s.rodape || 'Conteúdo informativo; cada caso exige análise individual.')}</div></div>${foot('@reduzatributos')}`),
};
// ---- QA automático (executado no navegador) ----
const QA = () => {
  const out = { erros: [], avisos: [], palavras: 0 };
  const lum = c => { const m = c.match(/[\d.]+/g).map(Number); const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const rects = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; const seen = new Set();
  while ((n = walker.nextNode())) {
    const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement;
    if (el.closest('svg')) continue;
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect();
    const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize);
    if (innerHeight === 1920 && (b.top < 250 || b.bottom > 1600)) out.erros.push(`fora da zona segura do story: "${t.slice(0, 30)}"`);
    if (!el.closest('.head,.foot,.src')) out.palavras += t.split(/\s+/).length;
    if (fs < 28) out.erros.push(`fonte ${fs}px < 28px: "${t.slice(0, 30)}"`);
    if (b.left < 36 || b.right > 1044 || b.top < 36 || b.bottom > innerHeight - 36) out.erros.push(`texto fora da moldura: "${t.slice(0, 30)}"`);
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible') out.erros.push(`texto cortado: "${t.slice(0, 30)}"`);
    let bg = null, e = el; while (e && !bg) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba?\(0, 0, 0, 0\)/.test(c)) bg = c; e = e.parentElement; }
    bg = bg || 'rgb(11,11,12)'; let col = cs.color; if (/rgba?\(0, 0, 0, 0\)/.test(col) || cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)') col = 'rgb(232,199,102)';
    const need = fs >= 48 || (fs >= 37 && cs.fontWeight >= 700) ? 3 : 4.5; const rt = ratio(col, 'rgb(11,11,12)');
    if (rt < need && !/rgba/.test(bg)) out.avisos.push(`contraste ${rt.toFixed(1)}:1 baixo: "${t.slice(0, 30)}"`);
    const key = Math.round(b.top) + ':' + Math.round(b.left); if (!seen.has(key)) { seen.add(key); rects.push({ b, t, blk: el.closest('h1,h2,.p,.pill,.card,.res,.warn,.wa,.head,.foot,.src') }); }
  }
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    if (rects[i].blk === rects[j].blk) continue; const a = rects[i].b, c = rects[j].b, ix = Math.min(a.right, c.right) - Math.max(a.left, c.left), iy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
    if (ix > 6 && iy > 10) out.erros.push(`textos sobrepostos: "${rects[i].t.slice(0, 20)}" e "${rects[j].t.slice(0, 20)}"`);
  }
  const bl = Array.from(document.querySelectorAll('h1,h2,.row,.warn,.res,.wa,table,.p,.dado,.dado-r,.card,.src,.foot,.head')).map(e => ({ e, r: e.getBoundingClientRect() }));
  for (let i = 0; i < bl.length; i++) for (let j = i + 1; j < bl.length; j++) {
    if (bl[i].e.contains(bl[j].e) || bl[j].e.contains(bl[i].e)) continue;
    const a = bl[i].r, c = bl[j].r, ix = Math.min(a.right, c.right) - Math.max(a.left, c.left), iy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
    if (ix > 4 && iy > 4) out.erros.push(`blocos sobrepostos: <${bl[i].e.tagName.toLowerCase()}.${bl[i].e.className}> e <${bl[j].e.tagName.toLowerCase()}.${bl[j].e.className}>`);
  }
  if (out.palavras > 40) out.erros.push(`${out.palavras} palavras (máx. 40 por slide)`);
  return out;
};
const sHead = s => `<div class=head style="top:258px">${chip(s.etiqueta)}<i>@reduzatributos</i></div>`;
const sFoot = txt => `<div class=foot style="bottom:330px"><img src="data:image/png;base64,${logo}"><span>${esc(txt || 'Veja mais no feed')}</span></div>`;
const S = {
  'story-noticia': s => frame(`${sHead(s)}<div class=main style="top:390px;bottom:520px"><h1 class=serif id=fit data-max="760" style="font-size:100px;line-height:1.08;text-transform:uppercase">${rich(s.titulo)}</h1><div style="flex:1"></div><div class=p>${rich(s.corpo || '')}</div>${s.fonte ? `<div class=src style="margin-top:24px">${esc(s.fonte)}</div>` : ''}</div>${sFoot(s.rodape)}`),
  'story-dado': s => frame(`${sHead(s)}<div class=main style="top:420px;bottom:520px"><h2 class=serif style="font-size:64px;line-height:1.14;margin-bottom:40px">${rich(s.titulo)}</h2><div class=dado>${esc(s.dado)}</div><div class=dado-r>${rich(s.corpo || '')}</div><div style="flex:1"></div>${s.fonte ? `<div class=src>${esc(s.fonte)}</div>` : ''}</div>${sFoot(s.rodape)}`),
  'story-pergunta': s => frame(`${sHead(s)}<div class=main style="top:420px;bottom:520px"><h1 class=serif id=fit data-max="620" style="font-size:90px;line-height:1.1">${rich(s.titulo)}</h1><div style="flex:1"></div><div style="display:flex;gap:24px;margin-bottom:34px"><span class=pill style="flex:1;text-align:center">${esc(s.opcaoA || 'Sim')}</span><span class=pill style="flex:1;text-align:center">${esc(s.opcaoB || 'Não')}</span></div><div class=p>${rich(s.corpo || 'Responda por mensagem direta.')}</div></div>${sFoot(s.rodape || 'Responda no direct')}`),
  'story-equipe': s => frame(`${sHead(s)}<div class=main style="top:390px;bottom:520px"><h2 class=serif style="font-size:70px;line-height:1.12;margin-bottom:34px">${rich(s.titulo)}</h2><div class="fotobox ${s.pb ? 'pb' : ''}" style="height:700px"><img src="${foto(s.foto)}" style="object-position:${s.pos || '50% 20%'}"></div><div class=legfora>${esc(s.legenda || 'Equipe Reduza Tributos')}</div><div class=p style="font-size:42px">${rich(s.corpo || '')}</div></div>${sFoot(s.rodape)}`),
  'story-cta': s => frame(`${sHead(s)}<div class=main style="top:420px;bottom:520px"><h1 class=serif id=fit data-max="560" style="font-size:88px;line-height:1.1">${rich(s.titulo)}</h1><div class=p style="margin-top:34px">${rich(s.corpo || '')}</div><div style="flex:1"></div><div class=wa>${WA}<div>${esc(s.chamada || 'Fale com a equipe técnica')}<strong>${esc(s.contato || '(31) 99712-9789')}</strong></div></div><div class=src style="margin-top:24px">${esc(s.rodape2 || 'Conteúdo informativo; cada caso exige análise individual.')}</div></div>${sFoot('@reduzatributos')}`),
};
Object.assign(T, S);
(async () => {
  const [spec, out] = [JSON.parse(fs.readFileSync(process.argv[2])), process.argv[3] || 'saida'];
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  let i = 1, ruim = 0; const rel = [];
  for (const s of spec.slides) {
    if (!T[s.tipo]) throw new Error('tipo desconhecido: ' + s.tipo);
    const H = s.tipo.startsWith('story-') ? 1920 : 1350; await p.setViewportSize({ width: 1080, height: H }); await p.setContent(`<style>${CSS}body{height:${H}px}</style><div class="${s.tema === 'claro' ? 'claro' : ''}" style="position:relative;width:1080px;height:${H}px">${T[s.tipo](s)}</div>`); await p.evaluate((c) => { if (c) document.body.classList.add('claro'); }, s.tema === 'claro'); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => { const d = document.querySelector('.dado'); if (d) { let g = 230; while (d.scrollWidth > 900 && g > 90) { g -= 6; d.style.fontSize = g + 'px'; } } const h = document.getElementById('fit'); if (h) { let f = 124; h.style.fontSize = f + 'px'; const row = document.querySelector('.row'); const lim = () => row ? row.getBoundingClientRect().top - 28 : null; while (((lim() !== null ? h.getBoundingClientRect().bottom > lim() : h.getBoundingClientRect().height > (+h.dataset.max || (document.querySelector('.dado') ? 520 : 780)))) && f > 56) { f -= 4; h.style.fontSize = f + 'px'; } } });
    const q = await p.evaluate(QA); const f = path.join(out, `slide-${String(i++).padStart(2, '0')}.png`);
    await p.screenshot({ path: f }); rel.push({ arquivo: f, ...q }); if (q.erros.length) ruim++;
    console.log(f, q.erros.length ? 'REPROVADO ' + JSON.stringify(q.erros) : 'QA ok', q.avisos.length ? 'avisos ' + JSON.stringify(q.avisos) : '', q.palavras + ' palavras');
  }
  fs.writeFileSync(path.join(out, 'qa.json'), JSON.stringify(rel, null, 1)); await b.close(); process.exit(ruim ? 1 : 0);
})();
