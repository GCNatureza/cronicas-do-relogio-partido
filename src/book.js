// ================= O LIVRO DAS ERAS =================
// A história inteira contada como um livro: registro do tempo, cenários, personagens em cena, falas, escolhas e batalhas.
// Os capítulos vividos são narrados do jeito que aconteceram (escolhas e testes registrados); os ainda não vividos ficam lacrados,
// a não ser que o leitor peça para ler tudo.
const CENA = {
  village: 'Casas de madeira com telhados baixos, lanternas penduradas de varanda em varanda, o cheiro de pão e fumaça de lenha. Uma praça de pedra no meio, e no alto da colina, o templo do Sino.',
  forest: 'Árvores tão antigas que os troncos parecem paredes. A luz entra em fios verdes, as folhas cochicham com o vento e o chão é macio de musgo e raízes.',
  fogvillage: 'Uma névoa baixa e úmida engole os caminhos. Casas de pedra de janelas fechadas, árvores secas como mãos erguidas e o silêncio de um lugar que esqueceu como é ter gente.',
  crypt: 'Corredores de pedra fria, colunas manchadas de séculos, braseiros que estalam sozinhos. Ossos empilhados nos nichos das paredes, e o eco de cada passo volta mais alto do que deveria.',
  castle: 'Tapetes vermelhos sobre pedra polida, estandartes nas colunas, estátuas de reis antigos olhando de cima. Tudo grande demais para quem não nasceu com sobrenome.',
  gothic: 'Torres pontiagudas recortadas contra uma lua vermelha. Telhados de ardósia, gárgulas, sinos que não tocam há cem anos e um frio que sobe pelos ossos.',
  manor: 'Corredores longos de madeira escura, retratos que acompanham quem passa, relógios que andam para trás e móveis cobertos com lençóis brancos como fantasmas.',
  jungle: 'Calor espesso, samambaias maiores que homens, cipós grossos e o canto de bichos que nenhum livro moderno descreve. A terra cheira a chuva e a coisa viva.',
  goldcity: 'Pirâmides de degraus cobertas de ouro, estátuas de serpentes guardando escadarias e um céu cor de mel. Tudo brilha, e tudo parece esperar alguém tocar no lugar errado.',
  temple: 'Um templo escavado na pedra, iluminado por chamas de cor estranha. Pilares enormes, inscrições mais velhas que a história, e no centro algo que respira.',
  sky: 'Tábuas de convés rangendo sobre um oceano de nuvens. Velas infladas de vento, correntes douradas prendendo ilhas que flutuam, e nenhum chão lá embaixo.',
  arena: 'Uma arena circular flutuando sobre o abismo, arquibancadas lotadas de espectadores alados. A areia do chão ainda guarda marcas de magias antigas.',
  elemental: 'Rios de lava, rochas que sangram fogo e um céu de brasas. O ar treme de calor e tudo ali parece vivo, faminto e furioso.',
  underdark: 'Cavernas infinitas iluminadas por fungos azuis. Pontes de pedra sobre abismos, estalactites como dentes e um silêncio que pesa sobre os ombros.',
  abyss: 'Um céu que sangra sobre um campo de batalha sem fim. Demônios e diabos se chocam desde antes do tempo, e o chão é feito de pedra rachada e cinza quente.',
  future: 'Ruínas de prédios altos sob um céu vermelho. Cinzas caem como neve, máquinas quebradas enferrujam pelas ruas e não há um único pássaro.',
  clockcity: 'Engrenagens do tamanho de casas girando em silêncio, canos soltando vapor, ponteiros gigantes marcando horas que não existem.',
  timewar: 'Um corredor onde todas as eras acontecem ao mesmo tempo: pedaços do festival, da selva, das nuvens e das cinzas, sobrepostos como páginas soltas.',
  tower: 'Uma torre de mármore flutuando fora do tempo, entre engrenagens do tamanho de luas. Cada tique é um século; cada taque, um mundo que poderia ter sido.',
  devour: 'O vazio. Restos de todas as eras flutuando ao redor — uma lanterna, uma árvore, um pedaço de navio — e uma escuridão que tem dentes.',
  carnival: 'Tendas listradas, fitas coloridas, cheiro de pipoca queimada e risadas que soam um pouco erradas.',
  market: 'Barracas de especiarias, tapetes e frutas, gritos de preço em todas as direções e becos estreitos onde ninguém olha nos olhos.',
  coast: 'Um cais de madeira úmida, redes de pesca penduradas, gaivotas e uma neblina salgada que chega sem aviso.',
  snow: 'Neve até os joelhos, runas brilhando em pedras antigas e um vento que corta como lâmina.',
  dungeon: 'Salas de pedra empilhadas umas sobre as outras, portas com enigmas, armadilhas esquecidas e o cheiro de magia velha.',
  regencia: 'Brisaclara, sete anos depois: estandartes dourados do Regente em cada esquina, praças vazias, casas com janelas pregadas e guardas onde antes havia músicos.',
  ponte: 'Uma ponte de luz suspensa sobre o nada, erguida pelas mãos de sete sábios. Cristais flutuam ao lado e, lá longe, a Torre do Relógio espera.',
  tear: 'Fios infinitos atravessando o vazio, cada um uma vida de Valdoria. No centro, um tear do tamanho do céu, e o som de uma lançadeira que nunca para.',
};
const ERA_ANO = { primordial: -12000, celeste: -500, sombria: 600, presente: 1000, apos: 1007, futuro: 2000, abaixo: 2001, fim: 9998, alem: 9999 };
// ---------- registro das escolhas feitas em cada capítulo ----------
const _choiceUIB = choiceUI;
choiceUI = async function (p, opts) {
  const o = await _choiceUIB(p, opts);
  if (S && S.ch != null && !S.train) { G.clog = G.clog || {}; (G.clog[S.ch] = G.clog[S.ch] || []).push({ t: o.t, ok: o.stat ? null : true, w: (o._by || o._pad != null) ? null : hero() && hero().name }); }
  return o;
};
const _diceRollB = diceRoll;
diceRoll = function (o) { const r = _diceRollB.apply(this, arguments); try { const L = G.clog && S && G.clog[S.ch]; if (L && L.length && L[L.length - 1].ok === null) { L[L.length - 1].ok = !!o.ok; L[L.length - 1].w = o.who; } } catch (e) {} return r; };
const _playChapterB = playChapter;
playChapter = async function (i, train) { if (!train) { G.clog = G.clog || {}; G.clog[i] = []; } return _playChapterB(i, train); };

// ---------- da linguagem de roteiro para a prosa ----------
function bookName(k) { if (k === 'hero') return hero() ? hero().name : 'o herói'; if (k && k[0] === '@') return (G.party[+k.slice(1)] || hero() || {}).name || 'alguém'; const m = (G.party || []).find(p => p.key === k); if (m) return m.name; return (SPEAKERS[k] || COMPANIONS[k] || { name: k }).name; }
let VERB_I = 0;
function verbo(t) { if (/^\(.*\)$/.test(t.trim())) return 'pensou'; if (/\?["”]?$/.test(t.trim())) return 'perguntou'; if (/!["”]?$/.test(t.trim())) return ['exclamou', 'gritou'][VERB_I++ % 2]; if (/…$/.test(t.trim())) return 'murmurou'; return ['disse', 'respondeu', 'falou', 'completou', 'disse'][VERB_I++ % 5]; }
const listaPt = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
function enemiesProse(C) {
  const cnt = {}; C.enemies.forEach(([id, n]) => { if (id === 'shadow') return; const nm = MON[id] ? MON[id].nome : id; cnt[nm] = (cnt[nm] || 0) + n; });
  const parts = Object.entries(cnt).map(([nm, n]) => n > 1 ? `${n} × ${nm}` : nm); if (C.enemies.some(([id]) => id === 'shadow')) parts.push('as sombras do próprio grupo');
  const boss = C.boss && MON[C.boss] ? MON[C.boss].nome : null; return { parts, boss };
}
function proseOf(cmds, ctx) {
  const out = [];
  for (const c of cmds || []) {
    const [op, a, b] = c;
    if (op === 'n') { const L = adaptLine(null, a); if (L && !/^✦/.test(L[1])) out.push(`<p>${esc(fmt(L[1]))}</p>`); else if (L) out.push(`<p class="bk-frag">${esc(L[1])}</p>`); }
    else if (op === 's') { const L = adaptLine(a, b); if (!L) continue; const [k, t] = L; const tx = fmt(t); if (k === 'arquivista') out.push(`<p class="bk-arq">${esc(tx)}</p>`); else out.push(`<p>— ${esc(tx.replace(/^\((.*)\)$/, '$1'))} — ${verbo(tx)} <b>${esc(bookName(k))}</b>.</p>`); ctx.cast.add(k); }
    else if (op === 'join') out.push(`<p class="bk-note">${esc(bookName(a))} juntou-se ao grupo.</p>`);
    else if (op === 'fx') { if (a === 'bell') out.push('<p class="bk-note">O sino tocou.</p>'); else if (a === 'shake') out.push('<p class="bk-note">O chão tremeu.</p>'); else if (a === 'portal') out.push('<p class="bk-note">Um portal se abriu no ar, rodopiando em luz.</p>'); }
    else if (op === 'show' && a === 'enemies') { const C = ctx.C; const { parts, boss } = enemiesProse(C); const g = typeof GOALS !== 'undefined' ? (typeof GOALS[ctx.i] === 'function' ? GOALS[ctx.i]() : GOALS[ctx.i]) : null;
      out.push(`<p class="bk-battle">⚔ E então veio a batalha${parts.length ? ` — contra ${esc(listaPt(parts))}` : ''}${boss ? `, sob o comando de <b>${esc(boss)}</b>` : ''}.${g ? ` O que importava ali: ${esc(g.txt.charAt(0).toLowerCase() + g.txt.slice(1))}.` : ''}${ctx.lived ? ' O grupo saiu vitorioso.' : ''}</p>`); ctx.battle = true; }
    else if (op === 'choice') {
      const log = ctx.lived && ctx.log ? ctx.log[ctx.ci++] : null; const opt = log && b.find(o => o.t === log.t);
      if (opt) { out.push(`<p class="bk-choice">⚖ ${esc(fmt(a))} ${log.w ? esc(String(log.w).replace(/^Teste de [^—]+— /, '')) : 'O grupo'} escolheu: <i>${esc(opt.t)}</i>${opt.stat ? (log.ok ? ' — e deu certo.' : ' — e não deu certo.') : '.'}</p>`); out.push(...proseOf(opt.stat && !log.ok ? opt.no : opt.ok, ctx)); }
      else out.push(`<p class="bk-choice">⚖ ${esc(fmt(a))} Havia caminhos possíveis: ${esc(listaPt(b.map(o => '«' + o.t + '»')))}.</p>`);
    }
    else if (op === 'if') out.push(...proseOf(cond(a) ? b : (c[3] || []), ctx));
    else if (op === 'eff') {
      const k = String(a);
      if (k === 'fenixGift') out.push('<p class="bk-note">Eldrin entregou uma Pena da Fênix a cada discípulo.</p>');
      else if (k.startsWith('page:')) { const n = +k.slice(5); out.push(ctx.lived || ctx.spoil ? `<p class="bk-page">📜 Entre os restos, uma página do diário de Eldrin: “${esc(PAGES[n - 1])}”</p>` : ''); }
      else if (k.startsWith('give:')) { const e = EQUIP[k.slice(5)]; if (e) out.push(`<p class="bk-note">O grupo recebeu: <b>${esc(e.nome)}</b>.</p>`); }
      else if (k.startsWith('recruit:')) out.push(`<p class="bk-note">${esc(bookName(k.slice(8)))} passou a seguir o grupo.</p>`);
      else if (k === 'removeEnemy') out.push('<p class="bk-note">Um dos inimigos saiu do caminho antes da luta.</p>');
      else if (k === 'init') out.push('<p class="bk-note">O grupo tomou a iniciativa.</p>');
      else if (k === 'bossWeak') out.push('<p class="bk-note">O inimigo começou a luta enfraquecido.</p>');
      else if (k === 'chest' || k === 'potions') out.push('<p class="bk-note">Encontraram suprimentos pelo caminho.</p>');
      else if (k === 'varekBetray') out.push('<p class="bk-note">Varek levou metade do ouro e uma Pena da Fênix, e passou para o outro lado.</p>');
      else if (k === 'kaelRejoin') out.push('<p class="bk-note">Kael voltou ao grupo.</p>');
      else if (k === 'back:borin') out.push('<p class="bk-note">Borin voltou ao grupo.</p>');
      else if (k === 'ending' || k === 'ending2') { const E = G.endings || {}; const t = { saga_verdadeiro: 'Final Verdadeiro', saga_recomeco: 'Final do Recomeço', saga_guardiao: 'Final do Guardião', saga_amargo: 'Final Amargo', alem: 'Epílogo de Além do Tempo' }; const got = Object.keys(E).filter(x => t[x]).map(x => t[x]); if (ctx.lived && got.length) out.push(`<p class="bk-note">Desfecho registrado: <b>${esc(got.join(' • '))}</b>.</p>`); }
    }
    else if (op === 'credits') out.push('<p class="bk-end">✦ ✦ ✦</p>');
  }
  return out;
}
function bookChapter(i, spoil) {
  const C = CHAPTERS[i], era = ERAS.find(e => e.id === C.era) || { nome: '', sub: '' }; const lived = (G.done || []).includes(i);
  const head = `<div class="bk-head"><small>${C.side ? 'Missão secundária' : `Capítulo ${mainNum(i)}`}</small><h2>${esc(C.nome)}</h2><div class="bk-time">⌛ ${esc(era.nome)} — ${esc(era.sub)} • ${esc(C.sub)}</div></div>`;
  if (!lived && !spoil) return head + `<p class="bk-locked">🔒 Estas páginas ainda estão em branco. A história só se escreve quando é vivida${isOpen(i) ? ' — e este capítulo já pode ser vivido.' : '.'}</p>`;
  VERB_I = i; const ctx = { C, i, lived, spoil, cast: new Set(), log: (G.clog || {})[i], ci: 0 };
  const intro = proseOf(C.intro, ctx), outro = proseOf(C.outro, ctx);
  if (!ctx.battle) intro.push(`<p class="bk-battle">⚔ Houve luta — e ${lived ? 'o grupo sobreviveu a ela' : 'o grupo teria de sobreviver a ela'}.</p>`);
  const cast = [...ctx.cast].filter(k => k !== 'arquivista').map(bookName); const party = lived ? '' : '';
  return head + `<p class="bk-scene">${esc(CENA[C.theme] || '')}</p>${cast.length ? `<p class="bk-cast">Em cena: ${esc(listaPt([...new Set(cast)]))}.</p>` : ''}${party}` + intro.join('') + '<p class="bk-sep">❦</p>' + outro.join('');
}
function bookOrder(spoil) {
  const done = (G.done || []).slice(); if (!spoil) return done.concat(MAIN.filter(i => !done.includes(i))).concat(CHAPTERS.map((c, i) => i).filter(i => CHAPTERS[i].side && !done.includes(i)));
  const out = []; MAIN.forEach(i => { out.push(i); CHAPTERS.forEach((c, j) => { if (c.side && c.after === i) out.push(j); }); }); return out;
}
function bookTimeline() {
  const eras = ERAS.slice().sort((a, b) => (ERA_ANO[a.id] ?? 0) - (ERA_ANO[b.id] ?? 0));
  return `<div class="bk-head"><small>Apêndice</small><h2>Registro do Tempo</h2><div class="bk-time">As eras de Valdoria, da mais antiga à mais distante</div></div>
    <p class="bk-arq">Os Cadernos não seguem a ordem do calendário: o grupo pulou de era em era. Aqui, Corina Valtes pôs tudo na ordem do tempo.</p>
    <p><b>Há mais de mil anos</b> — Oito sábios forjam o Cristal de Cronos. ${(G.pages || []).length >= 6 || (G.flags || {}).oitava ? 'A oitava, Néfira, quer tecer o tempo sozinha e é presa no Tear do Vazio.' : 'Uma das cadeiras da Sala dos Sábios fica vazia. Ninguém lembra por quê.'}</p>` +
    eras.map(e => { const chs = CHAPTERS.map((c, i) => i).filter(i => CHAPTERS[i].era === e.id); return `<p><b>${esc(e.sub)}</b> — <i>${esc(e.nome)}</i><br>${chs.map(i => `${(G.done || []).includes(i) ? '✓' : '·'} ${esc(CHAPTERS[i].nome)}`).join(' &nbsp; ')}</p>`; }).join('');
}
function bookCover(spoil) {
  const lidos = (G.done || []).length; const hr = hero();
  return `<div class="bk-cover"><small>Os Cadernos de Brisaclara</small><h1>O Livro das Eras</h1><p class="bk-time">transcritos por Corina Valtes, arquivista real — Ano 1300 do Sino</p></div>
    <p class="bk-arq">Toda criança aprende a Crônica Real. Este livro conta a outra história: a de ${hr ? `<b>${esc(hr.name)}</b>` : 'quem estava lá'} e dos amigos que não desistiram uns dos outros.</p>
    <p>Capítulos escritos até agora: <b>${lidos}</b> de ${CHAPTERS.length}.</p>`;
}
let BOOK = { p: 0, spoil: false };
function bookScreen(back) {
  if (!G.party || !G.party.length) { const s = screen('<h2>O Livro das Eras</h2><p>Carregue ou comece um jogo para abrir o livro.</p>', 'panel-sc'); s.appendChild(btn('← Voltar', back || titleScreen, 'ghost')); return; }
  const order = bookOrder(BOOK.spoil); const pages = ['cover', 'toc', ...order, 'time']; BOOK.p = clamp(BOOK.p, 0, pages.length - 1); const pg = pages[BOOK.p];
  let html = '';
  if (pg === 'cover') html = bookCover();
  else if (pg === 'time') html = bookTimeline();
  else if (pg === 'toc') html = `<div class="bk-head"><h2>Sumário</h2></div><div class="bk-toc">${order.map((i, k) => `<a data-p="${k + 2}" class="${(G.done || []).includes(i) ? 'lived' : 'sealed'}">${CHAPTERS[i].side ? '★' : mainNum(i) + '.'} ${esc(CHAPTERS[i].nome)} <small>${esc((ERAS.find(e => e.id === CHAPTERS[i].era) || {}).sub || '')}</small></a>`).join('')}<a data-p="${pages.length - 1}">⌛ Registro do Tempo</a></div>`;
  else html = bookChapter(pg, BOOK.spoil);
  const wrap = h('div', 'book'); wrap.innerHTML = `<div class="bk-pagecount">página ${BOOK.p + 1} de ${pages.length}</div><div class="bk-text">${html}</div>`;
  wrap.querySelectorAll('.bk-toc a[data-p]').forEach(a => { a.onclick = () => { BOOK.p = +a.dataset.p; bookScreen(back); }; });
  const nav = h('div', 'row-btns');
  nav.appendChild(btn('◀ Anterior', () => { BOOK.p--; bookScreen(back); }, BOOK.p ? '' : 'ghost'));
  nav.appendChild(btn('☰ Sumário', () => { BOOK.p = 1; bookScreen(back); }, 'ghost'));
  nav.appendChild(btn('Próxima ▶', () => { BOOK.p++; bookScreen(back); }, 'ok'));
  wrap.appendChild(nav);
  const opt = h('div', 'row-btns'); opt.appendChild(btn(BOOK.spoil ? '🔓 Lendo tudo (com spoilers)' : '🔒 Só o que foi vivido', () => { BOOK.spoil = !BOOK.spoil; BOOK.p = 1; bookScreen(back); }, 'ghost'));
  opt.appendChild(btn('✕ Fechar o livro', back || (() => worldMap()), 'ghost')); wrap.appendChild(opt);
  screen(wrap, 'panel-sc book-sc'); const sc = $('#screen'); if (sc) sc.scrollTop = 0;
}
// acesso: mapa, acampamento e tela de título
const _worldMapBk = worldMap;
worldMap = function (eraId) { _worldMapBk(eraId); if (isGuest()) return; const row = document.querySelector('#screen .row-btns:last-of-type') || document.querySelector('#screen .row-btns'); if (row && !row.querySelector('.bk-btn')) { const b = btn('📕 Livro', () => { BOOK.p = 0; bookScreen(() => worldMap(eraId)); }, 'bk-btn'); row.appendChild(b); } };
const _campBk = camp;
camp = function (tab = 'grupo', sel) { _campBk(tab, sel); const seg = document.querySelector('#screen .camp .seg'); if (seg && !seg.querySelector('.bk-btn')) seg.appendChild(btn('📕 Livro', () => { BOOK.p = 0; bookScreen(() => camp('grupo')); }, 'bk-btn')); };
const _titleBk = titleScreen;
titleScreen = function () { _titleBk(); const box = document.querySelector('#screen .menu'); if (!box) return; const b = btn('📕 O Livro das Eras', () => { if (!G.party || !G.party.length) { const s = ['1', '2', '3'].find(k => slotData(k)); if (s) { setSlot(s); loadGame(); } } BOOK.p = 0; bookScreen(titleScreen); }, 'ghost'); const ref = [...box.querySelectorAll('button')].find(x => /Como jogar/.test(x.textContent)); if (ref) box.insertBefore(b, ref); else box.appendChild(b); };
