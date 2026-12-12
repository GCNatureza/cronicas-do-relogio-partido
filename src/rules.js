// ================= REGRAS NOVAS =================
// Morte por dificuldade • objetivos de batalha • nível 20 • pular cena / falas no meio da luta / "Anteriormente" •
// sábios como poderes de grupo • cenários próprios • marcadores no mapa • três espaços de save com exportar/importar
const FL = () => (G.flags || {});

// ======================= NÍVEL 20 =======================
for (const c in TALENTS) TALENTS[c].push([14, 'Veterano das Eras', { hp: 15, hit: 1 }], [17, 'Mestre do Próprio Tempo', { atk: 2, spell: 2, ac: 1 }], [20, 'Lenda de Valdoria', { save: 2, move: 1, hp: 20 }]);
Object.assign(AB, {
  golpeeras: { key: 'golpeeras', nome: 'Golpe das Eras', type: 'attack', mp: 6, range: 1, hits: 2, extra: '4d10', fx: 'slash', desc: 'Dois golpes com o peso de mil anos: cada um +4d10.' },
  chuvaestrelas: { key: 'chuvaestrelas', nome: 'Chuva de Estrelas', type: 'save', save: 'DES', spell: 1, mp: 8, range: 6, area: 2, dmg: '8d8', fx: 'fireball', desc: 'Estrelas caem numa área enorme: 8d8 (DES reduz).' },
});
for (const c in CLASSES) if (c !== 'arauto') CLASSES[c].abil.push([CLASSES[c].cast ? 'chuvaestrelas' : 'golpeeras', 16]);
// níveis dos capítulos espalhados de 1 a 20 pela ordem da campanha
(() => { const n = MAIN.length; MAIN.forEach((i, k) => { CHAPTERS[i].lv = Math.max(CHAPTERS[i].lv, Math.round(1 + k * 19 / (n - 1))); });
  CHAPTERS.forEach(C => { if (C.side && C.after != null) C.lv = Math.min(20, Math.max(C.lv, CHAPTERS[C.after].lv + 1)); }); })();

// ======================= MORTE =======================
const partyDowns = () => S.units.filter(u => u.team === 'A' && u.member && G.party.includes(u.member) && u.ko && !u.dead);
function penaltyText(train) { const d = G.diff || 'medio'; return train || d === 'facil' || d === 'medio' ? 'a batalha recomeça' : d === 'dificil' ? 'o capítulo recomeça desde o início' : 'o JOGO INTEIRO recomeça do zero'; }
function reviveScreen(downs, train) {
  return new Promise(res => {
    if (window.AUTO) { if ((G.items.fenix || 0) >= downs.length) { G.items.fenix -= downs.length; downs.forEach(u => { u.ko = false; u.hp = Math.ceil(u.maxhp / 2); }); return res(true); } return res(false); }
    hud(false); const left = new Set(downs);
    const draw = () => {
      if (!left.size) { sfx('heal'); return res(true); }
      const s = screen(`<h2 class="red">Caídos em batalha</h2><p>A batalha acabou, mas ${left.size === 1 ? 'alguém não se levantou' : 'há companheiros que não se levantaram'}. Só uma <b>Pena da Fênix</b> traz alguém de volta.</p><p class="gold">🪶 Penas da Fênix: <b>${G.items.fenix || 0}</b></p>`, 'panel-sc');
      [...left].forEach(u => { const r = h('div', 'member'); const im = document.createElement('img'); im.src = portrait(memberRecipe(u.member), 48); im.className = 'npc-face'; r.appendChild(im);
        const info = h('div', 'minfo', `<b>${esc(u.name)}</b><small>${esc(CLASSES[u.member.cls].nome)} • Nv ${u.member.level}</small>`);
        const b = btn('🪶 Usar uma Pena da Fênix', () => { if (!(G.items.fenix > 0)) return; G.items.fenix--; u.ko = false; u.hp = Math.ceil(u.maxhp / 2); left.delete(u); const [sx, sy] = unitScreen(u); burst(sx, sy - 8, 'holy'); sfx('heal'); toast(`${u.name} se levanta!`); draw(); }, 'ok');
        if (!(G.items.fenix > 0)) b.disabled = true; info.appendChild(b); r.appendChild(info); s.appendChild(r); });
      s.appendChild(h('p', '', `<small>Se alguém continuar caído, ${penaltyText(train)}.</small>`));
      s.appendChild(btn(`${G.items.fenix > 0 ? 'Não usar as penas' : 'Não há penas para todos'} — ${penaltyText(train)}`, () => res(false), 'ghost'));
    };
    draw();
  });
}
async function deathPenalty(i, train, downs) {
  hud(false); const d = G.diff || 'medio'; playSong('crypt');
  const quem = downs && downs.length ? `${downs.map(u => u.name).join(', ')} ${downs.length > 1 ? 'não se levantaram' : 'não se levantou'}.` : 'O grupo inteiro caiu.';
  if (train || d === 'facil' || d === 'medio') {
    await bigBanner('DERROTA', 'lose');
    if (window.AUTO) return retry(i, train);
    const s = screen(`<h2 class="red">Derrota</h2><p>${esc(quem)}</p><p>O tempo volta alguns instantes. A batalha recomeça.</p>`, 'panel-sc');
    s.appendChild(btn('↻ Recomeçar a batalha', () => retry(i, train), 'ok big')); return;
  }
  if (d === 'dificil') {
    await bigBanner('O CAPÍTULO RECOMEÇA', 'lose');
    if (window.AUTO) return playChapter(i, false);
    const s = screen(`<h2 class="red">O tempo se desfaz</h2><p>${esc(quem)}</p><p>No modo <b>Difícil</b>, o capítulo inteiro recomeça.</p>`, 'panel-sc');
    s.appendChild(btn('↻ Recomeçar o capítulo', () => playChapter(i, false), 'ok big')); return;
  }
  await bigBanner('FIM DE JOGO', 'lose');
  const feitos = (G.done || []).length; freshGame(); try { localStorage.removeItem(SAVE_KEY); } catch (e) {} if (typeof isHost === 'function' && isHost()) saveTableDB();
  const s = screen(`<h2 class="red">Fim de jogo</h2><p>${esc(quem)}</p><p>No modo <b>Infernal</b>, ninguém volta duas vezes. Capítulos concluídos: <b>${feitos}</b>.</p><p>O jogo salvo foi apagado. Toda linha do tempo pode começar de novo — do zero.</p>`, 'panel-sc');
  s.appendChild(btn('Começar do zero ▶', () => titleScreen(), 'ok big'));
}
battleLoop = async function (i, train) {
  const C = CHAPTERS[i]; SKIPSC = false; const r = await runBattle();
  if (G.eggAlex && i === 0 && !train) await alexArrives();
  if (r === 'lose') return deathPenalty(i, train, null);
  const downs = partyDowns();
  if (downs.length && !(await reviveScreen(downs, train))) return deathPenalty(i, train, downs);
  playSong('victory'); await bigBanner('VITÓRIA!', 'win'); hud(false);
  await results(i, train, B.xp, []);
  if (!train) { await runScript(C.outro); if (!G.done.includes(i)) G.done.push(i); G.chapter = G.done.length; }
  saveGame(); worldMap();
};

// ======================= OBJETIVOS =======================
const GOALS = {
  6: { k: 'levers', n: 3, icon: '🪞', txt: 'Quebre os 3 espelhos amaldiçoados (pise neles)' },
  9: { k: 'escape', txt: 'Alguém do grupo precisa alcançar a SAÍDA antes que a cidade desabe' },
  11: { k: 'boss', reinf: 'skypirate', txt: 'Derrote a Capitã — os piratas continuam abordando' },
  15: { k: 'escape', txt: 'Atravesse a guerra até a fenda no tempo (SAÍDA)' },
  18: { k: 'survive', n: 5, txt: 'Resista às sombras por 5 rodadas' },
  28: { k: 'boss', reinf: 'wogol', txt: 'Derrote o Lobisomem Alfa — a matilha não para de chegar' },
  31: { k: 'levers', n: 3, icon: '⛓', txt: 'Solte as correntes dos 3 grupos de prisioneiros' },
  32: { k: 'survive', n: 5, txt: 'Proteja o jardim por 5 rodadas' },
  40: { k: 'escape', txt: 'Cruze o deserto até a porta sem paredes (SAÍDA)' },
  42: { k: 'levers', n: 3, icon: '✂', txt: 'Corte os 3 fios do Vazio — ou derrote o guardião' },
  43: { k: 'boss', reinf: 'eco', txt: 'Derrote Néfira — os ecos continuam sendo tecidos' },
  44: () => FL().borinAway ? { k: 'escort', vip: ['borin_p', 'Borin (do passado)', 'anao', 'clerigo', 'm'], txt: 'Leve o Borin do passado até a fenda (SAÍDA) sem deixá-lo cair' } : { k: 'survive', n: 4, txt: 'Resista até a visão terminar (4 rodadas)' },
  45: { k: 'levers', n: 3, icon: '🔔', txt: 'Acenda as 3 runas da Porta do Sino' },
  46: { k: 'escape', txt: 'Fuja do templo cercado (SAÍDA)' },
  49: { k: 'survive', n: 5, txt: 'Segure a torre até o Rei escapar (5 rodadas)' },
  50: { k: 'boss', reinf: 'guarda_regente', txt: 'Derrote quem está no trono — os guardas continuam chegando' },
};
function groundReach(sx, sy) {
  const seen = new Map([[keyOf(sx, sy), 0]]); const q = [[sx, sy]];
  while (q.length) { const [x, y] = q.shift(); const d = seen.get(keyOf(x, y));
    for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy, k = keyOf(nx, ny); if (seen.has(k)) continue; const t = tile(S.map, nx, ny); if (!t || !t.t || !walkable(S.map, nx, ny)) continue; if (Math.abs(t.h - tH(x, y)) > 2) continue; seen.set(k, d + 1); q.push([nx, ny]); } }
  return [...seen].map(([k, d]) => { const [x, y] = k.split(',').map(Number); return { x, y, d }; });
}
let goalBox = null;
function goalLine() {
  const g = S.goal; if (!g) return '';
  const prog = g.k === 'levers' ? ` <b>${g.lv.filter(l => l.on).length}/${g.lv.length}</b>` : g.k === 'survive' ? ` <b>rodada ${Math.min(B.round || 1, g.n)}/${g.n}</b>` : '';
  return `🎯 ${esc(g.txt)}${prog}`;
}
function showGoal() { if (!goalBox) { goalBox = document.createElement('div'); goalBox.id = 'goalbox'; document.body.appendChild(goalBox); } if (S.goal) { goalBox.innerHTML = goalLine(); goalBox.className = 'show'; } else goalBox.className = ''; }
async function setupGoal() {
  S.goal = null; let g = GOALS[S.ch]; if (typeof g === 'function') g = g(); if (!g) return showGoal();
  g = { ...g }; S.goal = g; g.spawned = 0; g.r0 = 1;
  const lead = S.units.find(u => u.team === 'A' && u.member) || { x: S.map.pc[0], y: S.map.pc[1] };
  const R = groundReach(lead.x, lead.y).filter(c => !S.units.some(u => u.visible && !u.dead && u.x === c.x && u.y === c.y)); const maxD = Math.max(...R.map(c => c.d));
  if (g.k === 'escape' || g.k === 'escort') g.exit = R.sort((a, b) => b.d - a.d)[0];
  if (g.k === 'levers') { const cand = R.filter(c => c.d >= maxD * .35 && c.d <= maxD * .9); g.lv = [];
    while (g.lv.length < g.n && cand.length) { cand.sort((a, b) => Math.min(...[lead, ...g.lv].map(o => dist(o, b))) - Math.min(...[lead, ...g.lv].map(o => dist(o, a)))); const c = cand.shift(); g.lv.push({ x: c.x, y: c.y, on: 0 }); } }
  if (g.k === 'escort') { const [key, name, race, cls, gender] = g.vip; const m = newMember(key, name, race, cls, gender, { FOR: 12, DES: 12, CON: 14, INT: 10, SAB: 12, CAR: 10 }); m.eq = {}; while (m.level < avgLevel()) levelUp(m); autoSpend(m);
    await prepSprites([memberRecipe(m)]); const u = makeHeroUnit(m); u.vip = 1; u.aura = '#40ff90'; place(u, nearestFree(lead.x, lead.y)); S.units.push(u); if (typeof isHost === 'function' && isHost()) emitT('unit', unitStatic(u)); }
  EFX.push({ t: 0, life: 1e9, draw(gx, p, e) {
    if (!S.goal || S.goal !== g) { e.t = e.life + 1; return; } const T = performance.now() / 260; const pts = [];
    if (g.exit) pts.push([g.exit, '#40ff90', 'SAÍDA']); (g.lv || []).forEach(l => pts.push([l, l.on ? '#40ff90' : '#ffd040', l.on ? '✓' : g.icon]));
    pts.forEach(([c, col, lab]) => { const [sx, sy] = toScreen(c.x, c.y, tH(c.x, c.y)); gx.globalAlpha = .45 + .25 * Math.sin(T); gx.fillStyle = col; gx.beginPath(); gx.ellipse(sx, sy, 13, 6.5, 0, 0, 7); gx.fill();
      gx.globalAlpha = 1; gx.font = 'bold 10px sans-serif'; gx.textAlign = 'center'; gx.fillText(lab, sx, sy - 16 - Math.sin(T) * 2); });
    gx.globalAlpha = 1; } });
  showGoal();
}
const _runBattleR = runBattle;
runBattle = async function () {
  await setupGoal(); if (S.goal) { await bigBanner('OBJETIVO'); toast('🎯 ' + S.goal.txt); }
  try { return await _runBattleR(); } finally { S.goal = null; showGoal(); }
};
const _checkEndR = checkEnd;
checkEnd = function () {
  const r = _checkEndR(); const g = S.goal; if (!g || (B && B.forceEnd)) return r;
  const party = S.units.filter(u => u.team === 'A' && u.member && G.party.includes(u.member) && isActor(u));
  if (!party.length) return 'lose';
  const on = (u, c) => c && u.x === c.x && u.y === c.y;
  if (g.k === 'escort') { const v = S.units.find(u => u.vip); if (!v || v.ko || v.dead) { toast(`${v ? v.name : 'Quem vocês protegiam'} caiu!`); return 'lose'; } if (on(v, g.exit)) return 'win'; }
  if (g.k === 'escape' && party.some(u => on(u, g.exit))) return 'win';
  if (g.k === 'levers') { g.lv.forEach(l => { if (!l.on && S.units.some(u => u.team === 'A' && isActor(u) && on(u, l))) { l.on = 1; sfx('select'); const [sx, sy] = toScreen(l.x, l.y, tH(l.x, l.y)); floatText(sx, sy - 20, '✓', '#40ff90', 1); } }); if (g.lv.every(l => l.on)) return 'win'; }
  if (g.k === 'survive' && B.round > g.n) return 'win';
  if (g.reinf && B.round !== g.r0) { g.r0 = B.round; const boss = S.units.find(u => u.team === 'E' && u.boss); if (B.round % 2 === 0 && g.spawned < 6 && !(boss && boss.dead)) {
    for (let n = 0; n < (S.units.filter(u => u.team === 'E' && isActor(u)).length < 3 ? 2 : 1); n++) { const id = g.reinf; const u = makeEnemy(id, (S.lv || 1) - (MON[id].lv || 1)); const c = nearestFree(S.map.ec[0], S.map.ec[1]); if (!c) break; place(u, c); u.fx = 1; u.visible = true; u.alpha = 1; S.units.push(u); g.spawned++; if (typeof isHost === 'function' && isHost()) emitT('unit', unitStatic(u)); }
    toast('⚠ Reforços inimigos!'); } }
  showGoal();
  return r === 'lose' ? null : r;
};

// ======================= RITMO =======================
let SKIPSC = false, RS_DEPTH = 0;
window.skipScene = () => { if (RS_DEPTH <= 0) return false; SKIPSC = true; const d = $('#dlg'); if (d.onclick) { d.onclick(); if (d.onclick) d.onclick(); } return true; };
const _runScriptR = runScript;
runScript = async function (c) { RS_DEPTH++; try { return await _runScriptR(c); } finally { RS_DEPTH--; if (!RS_DEPTH) SKIPSC = false; } };
const _sayR = say;
say = function (k, t) {
  if (SKIPSC) { if (k && typeof k === 'string' && k !== 'tip' && k !== 'hero' && k[0] !== '@') (G.met = G.met || {})[k] = 1; return Promise.resolve(); }
  const p = _sayR.apply(this, arguments);
  if (RS_DEPTH > 0) { const d = $('#dlg'); if (!d.querySelector('.skipb')) { const b = document.createElement('button'); b.className = 'skipb'; b.innerHTML = '⏭ Pular cena <small>(Esc / B)</small>'; b.onclick = e => { e.stopPropagation(); window.skipScene(); }; d.appendChild(b); } }
  return p;
};
// falas no meio da luta, quando o chefe perde metade da vida
const MID = {
  2: [['arauto', 'A areia está escorrendo… pelos MEUS dedos?!']], 3: [['vorgath', 'Ele não me mostrou ESTE futuro!']], 4: [['draven', 'Teimosos. Iguais ao rei que vocês tanto amam.']],
  7: [['valdrek', 'Sangue de outra era… tem gosto de ferrugem e coragem.']], 10: [['sacerdote', 'O deusss acorda com a minha dor!']], 11: [['capita', 'Tá bom, vocês sabem brigar! Mas eu sei TRAPACEAR!']],
  13: [['ignis', 'VOCÊS ESTÃO APAGANDO O MEU FUTURO!']], 14: [['xyrel', 'A Matriarca não sangra. A Matriarca… sangra?']], 16: [['ignaroth', 'EU DEVOREI O SOL! NÃO VOU CAIR PARA FORMIGAS!']],
  17: [['forjador', 'DANO CRÍTICO. PROTOCOLO FINAL: LEMBRAR DO MESTRE.']], 19: [['malakar', 'Quatro mil vezes eu vi vocês caírem… por que não CAEM?!'], ['mirela', 'Porque desta vez não estamos sozinhos!']],
  20: [['devorador', 'EU TENHO FOME DE CADA SEGUNDO DE VOCÊS!'], ['eldrin', 'Agora! Ele hesitou! Juntos!']], 28: [['ravena', 'Ele está sangrando! Pelo meu irmão, AGORA!']], 29: [['batedor', 'A rainha está furiosa! Isso é bom? Diz que isso é bom!']],
  43: [['nefira', 'Vocês puxam os fios errados… e o tecido inteiro treme!']],
  50: () => FL().kaelRival ? [['kael', 'Eu não vou voltar a ser só o órfão da cozinha!'], ['nina', 'Você nunca foi SÓ isso, Kael!']] : [['morvana', 'Um trono não se entrega a plebeus com espadas!']],
};
const _damageR = damage;
damage = async function (t) {
  await _damageR.apply(this, arguments);
  if (t && t.team === 'E' && t.boss && !t._half && !t.dead && t.hp > 0 && t.hp <= t.maxhp / 2 && S && !S._mid && B && B.on) { t._half = 1; S._mid = 1; let L = MID[S.ch]; if (typeof L === 'function') L = L(); if (L) for (const [k, tx] of L) await say(k, tx); }
};
// "Anteriormente…" ao continuar um jogo salvo
function recapScreen(next) {
  const doneMain = MAIN.filter(i => G.done.includes(i)); if (!doneMain.length) return next();
  const last = doneMain[doneMain.length - 1], C = CHAPTERS[last], nx = nextMain();
  const lines = (C.outro || []).filter(c => (c[0] === 'n' || c[0] === 's') && typeof (c[0] === 'n' ? c[1] : c[2]) === 'string' && !/^✦/.test(c[1] || ''))
    .map(c => c[0] === 'n' ? adaptLine(null, c[1]) : adaptLine(c[1], c[2])).filter(Boolean).slice(-3)
    .map(([k, t]) => `<p class="npc-line">${k ? `<b>${esc(k === 'hero' ? hero().name : (G.party.find(m => m.key === k) || SPEAKERS[k] || { name: k }).name)}:</b> ` : ''}“${esc(fmt(t))}”</p>`).join('');
  const s = screen(`<h2>Anteriormente…</h2><p><b>${esc(C.nome)}</b> <small>— ${esc(C.sub)}</small></p>${lines}${nx != null ? `<p class="gold">Próximo: Capítulo ${mainNum(nx)} — ${esc(CHAPTERS[nx].nome)}</p>` : ''}`, 'panel-sc');
  s.appendChild(btn('Continuar ▶', next, 'ok big'));
}

// ======================= SÁBIOS =======================
const SAGES = [['selva', 47, 'Raízes de Iara', 'Cura todo o grupo (3d8+10).'], ['noite', 47, 'Lanterna de Ilsa', 'Todos os inimigos −2 no acerto nesta batalha.'],
  ['ceu', 48, 'Asas de Zelhara', 'Grupo +2 de movimento nesta batalha.'], ['fundo', 48, 'Rocha de Kragg', 'Grupo +2 de CA nesta batalha.'],
  ['amanha', 49, 'Engrenagens de Vera', '4d10 de dano em todos os inimigos.'], ['coroa', 49, 'Juramento do Rei', 'Todo o grupo ganha +1 de Confiança.'],
  ['sino', 50, 'Badalada de Nina', 'Todos os inimigos perdem o próximo turno.']];
SAGES.forEach(([k, ch, nome, desc]) => { AB['sabio_' + k] = { key: 'sabio_' + k, nome: '✦ ' + nome, type: 'selfheal', sage: k, mp: 0, range: 0, once: 1, desc: 'Poder de sábio, 1x por batalha. ' + desc }; });
const _mhSage = makeHeroUnit;
makeHeroUnit = function (m) { const u = _mhSage(m); if (m && m.key === 'hero' && G.party[0] === m) SAGES.forEach(([k, ch]) => { if ((G.done || []).includes(ch) && !u.abil.includes('sabio_' + k)) u.abil.push('sabio_' + k); }); return u; };
async function sageEffect(u, k) {
  const allies = S.units.filter(o => o.team === 'A' && isActor(o)), foes = S.units.filter(o => o.team === 'E' && isActor(o));
  const fx = (o, txt, col) => { const [sx, sy] = unitScreen(o); burst(sx, sy - 8, 'holy'); floatText(sx, sy - 28, txt, col); };
  if (k === 'selva') for (const a of allies) await heal(a, rollDice('3d8+10'));
  if (k === 'noite') foes.forEach(f => { f.hit -= 2; fx(f, '−2 acerto', '#c8a8ff'); });
  if (k === 'ceu') allies.forEach(a => { a.move += 2; fx(a, '+2 Mov', '#9fe0ff'); });
  if (k === 'fundo') allies.forEach(a => { a.ac += 2; fx(a, '+2 CA', '#ffd27a'); });
  if (k === 'amanha') for (const f of foes) { B.lastAttacker = u; await damage(f, rollDice('4d10'), false, '#ffb040'); }
  if (k === 'coroa') allies.forEach(a => gainConf(a));
  if (k === 'sino') { sfx('bell'); V.flash = 8; foes.forEach(f => { f.stopped = 1; fx(f, 'Congelado', '#c8a8ff'); }); }
}
const _useAbilityR = useAbility;
useAbility = async function (u, k, x, y) { const ab = AB[k]; if (ab && ab.sage) { u.used[k] = 1; banner(ab.nome, u.team); sfx('holy'); await sageEffect(u, ab.sage); await sleep(400); return true; } return _useAbilityR(u, k, x, y); };

// ======================= CENÁRIOS PRÓPRIOS =======================
Object.assign(THEMES, {
  regencia: { base: ['stone', 'moss'], path: 'carpet', maxH: 2, objs: [['house', 5], ['banner', 8], ['statue', 3], ['deadtree', 3], ['brazier', 4]], ring: [['banner', .06], ['house', .05], ['deadtree', .06]], deco: [['bones', .02]] },
  ponte: { shape: 'ship', base: ['marble'], maxH: 1, objs: [['crystal', 8], ['lantern', 6]] },
  tear: { shape: 'circle', base: ['obsidian', 'metal'], maxH: 3, terrace: 1, objs: [['portal', 5], ['crystal', 7]] },
});
Object.assign(VIS, {
  regencia: { sky: ['#1c1a14', '#4a4030', '#a88a50'], layers: [['#2a2418', .55, 30, .3, 'city'], ['#1e1a12', .65, 14, .5]], atmos: { dark: .38, tint: 'rgba(220,180,90,.1)', rays: '230,200,120', fog: '160,150,120' }, amb: 'fog' },
  ponte: { sky: ['#fff6dc', '#ffd890', '#b07ad8'], stars: 1, clock: 1, layers: [['#ffffff', .8, 12, .2, 'clouds']], atmos: { dark: .02, tint: 'rgba(255,230,160,.1)', rays: '255,240,190', fog: 0 }, amb: 'gold' },
  tear: { sky: ['#06020e', '#2a0a4a', '#8a40ff'], stars: 1, layers: [['#14062a', .6, 40, .3, 'spikes']], atmos: { dark: .3, tint: 'rgba(160,80,255,.14)', rays: '220,160,255', fog: '120,60,200' }, amb: 'void' },
});
CHAPTERS[46].theme = 'regencia'; CHAPTERS[18].theme = 'ponte'; CHAPTERS[43].theme = 'tear';

// ======================= MARCADORES NO MAPA =======================
const PAGE_CH = { 0: 1, 1: 2, 3: 3, 7: 4, 10: 5, 13: 6, 16: 7 };
const CHOICE_CH = [4, 6, 33, 38, 41, 50, 20, 12];
const _worldMapR = worldMap;
worldMap = function (eraId) {
  _worldMapR(eraId);
  document.querySelectorAll('#screen .node[data-ch]').forEach(n => { const i = +n.dataset.ch; if (G.done.includes(i)) return; let t = '';
    if (PAGE_CH[i] && !(G.pages || []).includes(PAGE_CH[i])) t += '📜'; if (CHOICE_CH.includes(i)) t += '⚖'; if (GOALS[i]) t += '🎯';
    if (t) { const b = document.createElement('span'); b.className = 'nodeic'; b.textContent = t; n.appendChild(b); } });
  const leg = document.querySelector('#screen .legend-ic'); if (!leg) { const row = document.querySelector('#screen .row-btns'); if (row) row.parentNode.insertBefore(h('p', 'hint legend-ic', '📜 página do diário • ⚖ escolha importante • 🎯 objetivo especial'), row); }
};

// ======================= ESPAÇOS DE SAVE =======================
function setSlot(s) { SAVE_SLOT = s; SAVE_KEY = slotKey(s); try { localStorage.setItem('cronicas_slot', s); } catch (e) {} }
function slotData(s) { try { const j = localStorage.getItem(slotKey(s)); return j ? JSON.parse(j) : null; } catch (e) { return null; } }
const anySave = () => ['1', '2', '3'].some(s => slotData(s));
function slotScreen(mode) {
  const s = screen(`<h2>${mode === 'new' ? 'Novo jogo — escolha um espaço' : 'Continuar — escolha um jogo salvo'}</h2>`, 'panel-sc');
  ['1', '2', '3'].forEach(k => {
    const g = slotData(k), hr = g && (g.party || [])[0]; const r = h('div', 'member');
    const info = h('div', 'minfo', `<b>Espaço ${k}</b><small>${g ? `${esc(hr ? hr.name : '?')} • Nv ${hr ? hr.level : '?'} • ${(g.done || []).length} capítulos • ${esc((DIFF[g.diff] || {}).nome || '')}` : 'vazio'}</small>`);
    const row = h('div', 'row-btns');
    if (mode === 'new') row.appendChild(btn(g ? 'Sobrescrever' : 'Usar este espaço', () => { setSlot(k); createScreen(); }, g ? 'ghost' : 'ok'));
    if (mode === 'load' && g) row.appendChild(btn('Carregar ▶', () => { setSlot(k); loadGame(); recapScreen(() => worldMap()); }, 'ok'));
    if (g) row.appendChild(btn('⬇ Exportar', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([localStorage.getItem(slotKey(k))], { type: 'application/json' })); a.download = `cronicas-save-${k}.json`; a.click(); }, 'ghost'));
    row.appendChild(btn('⬆ Importar arquivo', () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(t => { try { const j = JSON.parse(t); if (!j.party) throw 0; localStorage.setItem(slotKey(k), t); toast('Jogo importado ✔'); slotScreen(mode === 'new' ? 'load' : mode); } catch (e) { toast('Arquivo inválido'); } }); }; inp.click(); }, 'ghost'));
    info.appendChild(row); r.appendChild(info); s.appendChild(r);
  });
  s.appendChild(btn('← Voltar', titleScreen, 'ghost'));
}
const _titleR = titleScreen;
titleScreen = function () {
  _titleR(); const box = document.querySelector('#screen .menu'); if (!box) return; const bs = [...box.querySelectorAll('button')];
  const nb = bs.find(b => b.textContent.trim() === 'Novo Jogo'); if (nb) nb.onclick = e => { e.stopPropagation(); auInit(); sfx('select'); slotScreen('new'); };
  const cb = bs.find(b => b.textContent.trim() === 'Continuar');
  if (cb) cb.onclick = e => { e.stopPropagation(); auInit(); sfx('select'); slotScreen('load'); }; else if (anySave() && nb) { const c = btn('Continuar', () => slotScreen('load'), 'big'); nb.after(c); }
};

// ======================= QUEM FALA APARECE EM CENA =======================
// Personagens que falam numa cena e não estão no mapa entram em cena ao lado do grupo (menos vozes de fora da cena, como a arquivista).
Object.values(SPEAKERS).forEach(s => { if (!s.spr) s.spr = 'knight_m'; });
const VOZ_FORA = new Set(['arquivista', 'sombra']);
function ensureOnStage(k) {
  if (!k || typeof k !== 'string' || k === 'tip' || k === 'hero' || k[0] === '@' || VOZ_FORA.has(k)) return;
  if (!S || !S.map || !S.units || !SPEAKERS[k] || MON[k]) return;
  if (G.party.some(m => m.key === k)) return;
  if (S.units.some(u => !u.dead && (u.key === k || (u.member && u.member.key === k)))) return; // já está (ou foi escondido pelo roteiro)
  const sp = SPEAKERS[k]; if (S.units.some(u => u.team === 'E' && !u.dead && u.def && (u.def.spr === sp.spr && !sp.look))) return; // inimigo que vai aparecer com a batalha
  const lead = S.units.find(u => u.team === 'A' && u.visible && !u.dead) || { x: S.map.pc[0], y: S.map.pc[1] };
  const c = nearestFree(lead.x + 2, lead.y - 1) || nearestFree(lead.x, lead.y); if (!c) return;
  const u = npcUnit(k); place(u, c); face(u, lead.x, lead.y); u.alpha = 0; u.visible = true; S.units.push(u);
  if (typeof isHost === 'function' && isHost()) emitT('unit', unitStatic(u));
  const [sx, sy] = unitScreen(u); emit(sx, sy - 8, 14, { c: '#ffe7a0', sp: .8, life: 26, s: 2 });
  (async () => { for (let i = 0; i <= 12; i++) { u.alpha = i / 12; await nextFrame(); } })();
}
const _sayStage = say;
say = function (k) { try { if (!SKIPSC) ensureOnStage(k); } catch (e) {} return _sayStage.apply(this, arguments); };
