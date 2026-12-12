// ================= SISTEMAS DA EXPANSÃO: escolhas registradas, cidades, missões, recrutas, traição e finais =================
const flagsOf = () => (G.flags = G.flags || {});
const questsOf = () => (G.quests = G.quests || {});
// ---------- condições usadas no roteiro: ['if', 'flag:x' | '!flag:x' | 'party:k' | 'gone:k', [então], [senão]] ----------
function cond(c) {
  const neg = c[0] === '!'; const s = neg ? c.slice(1) : c; const [t, v] = s.split(':'); let r = false;
  if (t === 'flag') r = !!flagsOf()[v]; else if (t === 'party') r = inParty(v); else if (t === 'gone') r = gone(v);
  return neg ? !r : r;
}
const _runScriptBase = runScript;
runScript = async function (cmds) {
  for (const c of cmds || []) {
    if (c[0] === 'flag') { flagsOf()[c[1]] = c[2] === undefined ? true : c[2]; continue; }
    if (c[0] === 'if') { await runScript(cond(c[1]) ? c[2] : (c[3] || [])); continue; }
    await _runScriptBase([c]);
  }
};
// ---------- quando cada capítulo abre ----------
const _isOpenBase = isOpen;
isOpen = function (i) {
  const C = CHAPTERS[i]; if (!_isOpenBase(i)) return false;
  if (C.quest && !questsOf()[C.quest]) return false; if (C.need && !inParty(C.need)) return false;
  if (C.req && !flagsOf()[C.req]) return false; if (C.reqNot && flagsOf()[C.reqNot]) return false; return true;
};
// ---------- aparência montada para personagens e monstros novos ----------
const lookRec = (look, dark) => look ? memberRecipe({ race: look[0], cls: look[1], gender: look[2] }) + (dark ? '|#dark' : '') : null;
const _speakerRecBase = speakerRec;
speakerRec = function (k) { const s = SPEAKERS[k]; if (s && s.look && !G.party.some(p => p.key === k)) return lookRec(s.look, s.dark); return _speakerRecBase(k); };
const _makeEnemyW = makeEnemy;
makeEnemy = function (id, boost) { const u = _makeEnemyW(id, boost); const d = MON[id]; if (d && d.look) { u.rec = lookRec(d.look, d.dark); u.spr = u.rec; } return u; };
Object.assign(MOURN, { varek: 'Varek era mentiroso, ladrão e o pior cantor do reino. E morreu do nosso lado. Isso conta.', ravena: 'Ravena caçou o lobo dela. Agora descansa ao lado do irmão.', odo: 'Frei Odo dizia que toda sopa fica melhor dividida. Vou cozinhar por ele hoje.', alex: 'Até os deuses choram hoje. Alex desceu do céu por nós.' });
// ---------- itens únicos (recompensas de missões e das histórias dos companheiros) ----------
[['espadaHal', 'arma', 2, 'Espada do Capitão Hal', { hit: 2, atk: 2 }, WG.espada, 'weapon_regular_sword'],
 ['amuletoLuar', 'acess', 2, 'Amuleto do Luar', { save: 2, hp: 10 }, ALL_CLS, 'flask_big_yellow'],
 ['escamaSerpente', 'armadura', 3, 'Escama da Serpente-Rei', { ac: 3, save: 1, init: 1 }, AG.couro, 'flask_big_blue'],
 ['botasNuvem', 'acess', 3, 'Botas das Nuvens', { move: 2, init: 2 }, ALL_CLS, 'flask_big_yellow'],
 ['anelSombra', 'acess', 4, 'Anel da Sombra de Menzar', { ac: 2, hit: 1, crit: 19 }, ALL_CLS, 'flask_big_yellow'],
 ['colarSemente', 'acess', 4, 'Colar da Semente Eterna', { hp: 30, save: 1, st: { CON: 1 } }, ALL_CLS, 'flask_big_yellow'],
 ['marteloDurin', 'arma', 4, 'Martelo de Durin', { atk: 4, hit: 2, spell: 2 }, ['clerigo', 'guerreiro', 'paladino', 'arauto'], 'weapon_hammer'],
 ['arcoArvore', 'arma', 4, 'Arco da Árvore-Mãe', { atk: 3, hit: 3, crit: 19 }, ['ladino', 'patrulheiro'], 'weapon_bow'],
 ['cajado2000', 'arma', 4, 'Cajado do Ano 2000', { spell: 5, hit: 1 }, ['mago', 'bruxo', 'druida'], 'weapon_red_magic_staff'],
 ['coroaDeuses', 'acess', 4, 'Coroa dos Deuses', { ac: 1, st: { FOR: 2, DES: 2, CON: 2, INT: 2, SAB: 2, CAR: 2 } }, ['arauto'], 'flask_big_yellow']].forEach(([id, slot, t, nome, b, cls, icon]) => { eq(id, slot, t, nome, b, cls, icon); EQUIP[id].unique = 1; });
// o Arauto (Alex) usa as armas e armaduras do paladino e do mago
Object.values(EQUIP).forEach(e => { if (!e.cls.includes('arauto') && (e.cls.includes('paladino') || e.cls.includes('mago'))) e.cls = [...e.cls, 'arauto']; });
// ---------- efeitos novos do roteiro ----------
function addRecruit(k) {
  if (inParty(k) || gone(k)) return; if (S && S.units && S.units.length && S.map && S.map.pc) { joinCompanion(k); return; }
  const c = COMPANIONS[k]; const m = newMember(k, c.name, c.race, c.cls, c.gender, c.st); const target = avgLevel(); while (m.level < target) levelUp(m); m.xp = XP_LV[m.level]; autoSpend(m); m.eq = {}; G.party.push(m);
}
async function spawnFoe(u) { await prepSprites([u.rec]); const e = S.units.find(o => o.team === 'E' && !o.dead); const ec = (S.map && S.map.ec) || (e ? [e.x, e.y] : [5, 5]); place(u, nearestFree(ec[0], ec[1])); u.visible = false; u.alpha = 0; S.units.push(u); if (typeof isHost === 'function' && isHost()) emitT('unit', unitStatic(u)); return u; }
const _effectBase = effect;
effect = async function (k) {
  const F = flagsOf();
  if (k.startsWith('recruit:')) { addRecruit(k.slice(8)); toast(`${COMPANIONS[k.slice(8)].name} entrou no grupo!`); sfx('level'); return; }
  if (k.startsWith('give:')) { const id = k.slice(5); newGear(id); toast(`🎁 ${EQUIP[id].nome}! Equipe no acampamento.`); sfx('coin'); return; }
  if (k === 'varekBetray') { const m = G.party.find(p => p.key === 'varek'); if (!m) return; G.varekM = JSON.parse(JSON.stringify(m)); G.party.splice(G.party.indexOf(m), 1);
    S.units = S.units.filter(u => u.member !== m); const stolen = Math.floor(G.gold / 2); G.gold -= stolen; G.varekStolen = stolen; if (G.items.fenix > 0) { G.items.fenix--; G.varekFenix = 1; }
    F.varekBetrayed = true; const u = makeShadow(m); u.name = 'Varek, o Traidor'; u.key = 'varek_traitor'; await spawnFoe(u); toast(`Varek levou ${stolen} de ouro${G.varekFenix ? ' e uma Pena da Fênix' : ''}!`); return; }
  if (k === 'varekSpawn') { if (!G.varekM) return; const u = makeShadow(G.varekM); u.name = 'Varek, o Traidor'; u.key = 'varek_traitor'; u.boss = true; await spawnFoe(u); return; }
  if (k === 'varekRejoin') { if (!G.varekM || inParty('varek')) return; const m = G.varekM; const target = avgLevel(); while (m.level < target) levelUp(m); autoSpend(m); G.party.push(m); G.gold += G.varekStolen || 0; if (G.varekFenix) G.items.fenix++; G.varekStolen = 0; G.varekFenix = 0; toast('Varek voltou ao grupo — e devolveu tudo!'); sfx('level'); return; }
  if (k === 'varekGold') { G.gold += G.varekStolen || 0; if (G.varekFenix) G.items.fenix++; toast(`+${G.varekStolen || 0} de ouro recuperado`); G.varekStolen = 0; G.varekFenix = 0; F.varekDead = true; sfx('coin'); return; }
  if (k === 'spawnDraven') { const C = CHAPTERS[S.ch]; const u = makeEnemy('draven_volta', Math.max(0, C.lv - (MON.draven_volta.lv || C.lv))); await spawnFoe(u); return; }
  if (k === 'ending') return endingSaga();
  if (k === 'ending2') return endingPostGame();
  return _effectBase(k);
};
// quem matou o traidor em batalha não o encontra de novo
const _applyPermadeathW = applyPermadeath;
applyPermadeath = function (ch) { if (CHAPTERS[ch] && CHAPTERS[ch].req === 'varekBetrayed' && S.units.some(u => u.key === 'varek_traitor' && u.dead)) flagsOf().varekDead = true; return _applyPermadeathW(ch); };
// ---------- os quatro finais da saga ----------
const COMP3 = ['borin', 'lyra', 'mirela'];
async function showEnding(id, titulo, linhas) {
  G.endings = G.endings || {}; G.endings[id] = 1; playSong('ending'); await bigBanner(titulo, 'win');
  for (const l of linhas) await say(null, l);
  toast(`Final descoberto: ${titulo} (${Object.keys(G.endings).filter(k => k.startsWith('saga')).length} de 4)`);
}
async function endingSaga() {
  const F = flagsOf(), caidos = COMP3.filter(gone).length, nomes = (G.fallen || []).map(f => f.name).join(', ');
  if (F.endGuardian) return showEnding('saga_guardiao', 'Final do Guardião', ['Fora do tempo, uma figura solitária vigia as rachaduras entre as eras.', 'Lá embaixo, em Brisaclara, ninguém lembra do herói. Mas todo ano, no Festival do Sino, alguém deixa uma lanterna acesa a mais — sem saber por quê.']);
  if (caidos >= 2) return showEnding('saga_amargo', 'Final Amargo — O Sino Silencioso', [`O tempo recomeça. O sino toca. Mas há lugares vazios na mesa do festival: ${nomes}.`, 'Vencer custou caro demais. O herói promete que, nesta nova linha do tempo, ninguém mais vai lutar sozinho.']);
  if (caidos === 0 && (F.dravenSpared || F.varekRedeemed || F.kaelRedeemed)) return showEnding('saga_verdadeiro', 'Final Verdadeiro — O Sino de Todos', ['Ninguém ficou para trás. Nem os amigos, nem quem um dia foi inimigo.', `${F.dravenSpared ? 'Draven, exilado, volta para o festival e pede desculpas ao Rei. ' : ''}${F.kaelRedeemed ? 'Kael e Nina dançam no meio da praça, como quando eram crianças. ' : ''}${F.varekRedeemed ? 'Varek canta na praça — mal, como sempre — e ninguém se importa. ' : ''}O sino toca, e desta vez soa como uma promessa.`]);
  return showEnding('saga_recomeco', 'Final do Recomeço', ['O tempo recomeça. Algumas feridas ficam, outras se fecham.', 'O herói olha para os amigos ao redor e entende: o futuro não é cinza. É só uma página em branco.']);
}
async function endingPostGame() {
  const F = flagsOf(); const linhas = ['Valdoria acorda numa manhã comum. Comum, depois de tudo, é a coisa mais bonita do mundo.'];
  if (F.jardim) linhas.push('No ano 2000, crianças correm por um jardim que brota das sementes que vocês salvaram.');
  if (F.varekRedeemed) linhas.push('Varek abre uma taverna. As bebidas são caras e as músicas, piores. Está sempre cheia.');
  if (F.dravenSpared) linhas.push('Draven treina a nova guarda de Brisaclara. Ensina primeiro a poupar, depois a lutar.');
  if (F.kaelRedeemed) linhas.push(F.kaelLate ? 'Kael carrega uma culpa que não cabe em nenhuma crônica. Todo dia, ensina na escola de Nina mesmo assim.' : 'Kael e Nina ensinam na escola de Brisaclara. Ninguém lá precisa de sobrenome.');
  if (F.kaelLost) linhas.push('O nome de Kael some de todas as crônicas, a Real e os Cadernos. Só Nina ainda o diz em voz alta.');
  if (F.morvanaSaved) linhas.push('A Duquesa Morvana abre os celeiros da Casa Morvana todo inverno. Diz que é estratégia política. Ninguém acredita.');
  if (F.morvanaLeft) linhas.push('A Casa Morvana nunca se recuperou dos ecos. O brasão dela hoje decora a parede de uma taverna.');
  linhas.push('Os sete sábios voltam às suas eras. Na Sala dos Sábios, a oitava cadeira continua vazia. Desta vez, de propósito.');
  if (inParty('alex')) linhas.push('Alex ficou entre os mortais. Diz que a comida daqui é melhor que a dos deuses.');
  if ((G.fallen || []).length) linhas.push(`Em Brisaclara, uma estátua nova: ${(G.fallen || []).map(f => f.name).join(', ')}. Todo festival, alguém deixa flores.`);
  linhas.push('FIM — ALÉM DO TEMPO. Obrigado por jogar.');
  G.endings = G.endings || {}; G.endings.alem = 1; playSong('ending'); await bigBanner('Epílogo — Além do Tempo', 'win'); for (const l of linhas) await say(null, l);
}
// ---------- cidades: personagens que não são inimigos ----------
const npcName = n => n.name || (SPEAKERS[n.k] && SPEAKERS[n.k].name) || (COMPANIONS[n.k] && COMPANIONS[n.k].name) || n.k;
const npcRec = n => n.look ? lookRec(n.look) : COMPANIONS[n.k] ? memberRecipe(COMPANIONS[n.k]) : speakerRec(n.k);
function npcVisible(n) {
  if (n.min != null && !G.done.includes(n.min)) return false; if (n.until != null && G.done.includes(n.until)) return false;
  if (n.role === 'recruit' && (inParty(n.k) || gone(n.k) || (n.k === 'varek' && flagsOf().varekBetrayed))) return false;
  if (n.role === 'quest' && n.k === 'ravena' && (inParty('ravena') || gone('ravena'))) return false;
  return true;
}
const questCh = q => CHAPTERS.findIndex(C => C.quest === q);
async function hubScreen(era) {
  const H = HUBS[era]; if (!H) return worldMap(era); const list = H.npcs.filter(npcVisible);
  await prepSprites(list.map(npcRec).filter(Boolean));
  const wrap = h('div', 'hub'); wrap.innerHTML = `<h2>🏘 ${esc(H.nome)}</h2><p class="hint">${esc(H.desc)}</p><div class="gold-line">💰 ${G.gold} po • 🧪 ${G.items.pocao} • 🔷 ${G.items.eter} • 🪶 ${G.items.fenix} • 💚 ${G.items.elixir || 0}</div>`;
  const ROLE = { smith: '⚒ Ferreiro', shop: '🛍 Mercador', quest: '📜 Tem uma missão', recruit: '🤝 Quer entrar no grupo', talk: '💬 Conversa' };
  list.forEach(n => { const q = n.quest && questsOf()[n.quest]; const qd = n.quest && G.done.includes(questCh(n.quest)); const badge = n.role === 'quest' ? (!q ? ' • nova missão!' : qd && !(G.qr || {})[n.quest] ? ' • recompensa esperando!' : qd ? ' • missão cumprida' : ' • missão aceita') : '';
    const c = h('div', 'member npc'); const im = document.createElement('img'); im.src = portrait(npcRec(n), 56); im.className = 'npc-face'; c.appendChild(im);
    const info = h('div', 'minfo', `<b>${esc(npcName(n))}</b><small>${ROLE[n.role]}${badge}</small>`); info.appendChild(btn('Falar', () => npcScreen(era, n), 'mini-btn')); c.appendChild(info); wrap.appendChild(c); });
  if (!list.length) wrap.appendChild(h('p', '', 'Não há ninguém por aqui agora.'));
  wrap.appendChild(btn('← Voltar ao mapa', () => worldMap(era), 'ghost')); screen(wrap, 'panel-sc');
}
function npcScreen(era, n, msg) {
  const wrap = h('div', 'hub'); const name = npcName(n); const say1 = arr => arr[Math.floor(Math.random() * arr.length)];
  const top = h('div', 'member npc'); const im = document.createElement('img'); im.src = portrait(npcRec(n), 72); im.className = 'npc-face'; top.appendChild(im);
  const talk = h('div', 'minfo'); talk.innerHTML = `<b>${esc(name)}</b>`; top.appendChild(talk); wrap.appendChild(top);
  const line = t => talk.appendChild(h('p', 'npc-line', '“' + esc(fmt(t)) + '”'));
  const back = () => npcScreen(era, n);
  if (msg) wrap.appendChild(h('p', 'gold', msg));
  if (n.role === 'smith') { line(say1(n.lines));
    const cand = (G.gear || []).map(g => ({ g, e: EQUIP[g.id] })).filter(x => x.e && !x.e.unique);
    if (!cand.length) wrap.appendChild(h('p', 'hint', 'Vocês não têm equipamentos para melhorar. Comprem na loja do acampamento ou ganhem em batalha.'));
    cand.forEach(({ g, e }) => { const m = e.id.match(/^(.*?)(\d)$/); const nx = m && EQUIP[m[1] + (+m[2] + 1)]; const r = h('div', 'shop');
      const dono = G.party.find(p => p.eq && Object.values(p.eq).includes(g.uid));
      r.appendChild(h('div', '', `${gearLabel(e)}${dono ? ` <small>— com ${esc(dono.name)}</small>` : ''}${nx ? `<br><small>→ ${esc(nx.nome)}: ${bonusText(nx.b)}</small>` : '<br><small>Já está no máximo.</small>'}`));
      if (nx) { const cost = Math.round(nx.preco * .55); const b = btn(`Melhorar • ${cost} po`, () => { if (G.gold < cost) return; G.gold -= cost; g.id = nx.id; sfx('slash'); saveGame(); npcScreen(era, n, `${e.nome} virou ${nx.nome}!`); }, 'ok'); if (G.gold < cost) b.disabled = true; r.appendChild(b); }
      wrap.appendChild(r); }); }
  else if (n.role === 'shop') { line(say1(n.lines));
    SHOP.filter(s => n.stock.includes(s.id)).forEach(s => { const r = h('div', 'shop'); r.appendChild(h('div', '', `<b>${esc(s.nome)}</b> <small>${esc(s.desc)} • você tem ${G.items[s.id] || 0}</small>`));
      const b = btn(`${s.preco} po`, () => { if (G.gold < s.preco) return; G.gold -= s.preco; G.items[s.id] = (G.items[s.id] || 0) + 1; sfx('coin'); saveGame(); npcScreen(era, n, `${s.nome} comprado!`); }, 'ok'); if (G.gold < s.preco) b.disabled = true; r.appendChild(b); wrap.appendChild(r); }); }
  else if (n.role === 'quest') { const q = n.quest, acc = questsOf()[q], ci = questCh(q), done = G.done.includes(ci); G.qr = G.qr || {};
    if (!acc) { n.offer.forEach(line); wrap.appendChild(btn('📜 Aceitar a missão', () => { questsOf()[q] = 1; sfx('select'); saveGame(); npcScreen(era, n, `Nova missão no mapa: ${CHAPTERS[ci].nome}`); }, 'ok')); }
    else if (!done) { n.wait.forEach(line); wrap.appendChild(h('p', 'hint', `Missão: ${CHAPTERS[ci].nome} — procure o ★ no mapa desta era.`)); }
    else if (!G.qr[q]) { n.thanks.forEach(line); wrap.appendChild(btn('🎁 Receber a recompensa', () => { G.qr[q] = 1; let t = ''; if (n.reward) { newGear(n.reward); t = EQUIP[n.reward].nome; } G.gold += 150; sfx('level'); saveGame(); npcScreen(era, n, `Recebido: ${t ? t + ' e ' : ''}150 de ouro.`); }, 'ok')); }
    else line('Obrigado de novo. Valdoria tem sorte de ter vocês.'); }
  else if (n.role === 'recruit') { n.pitch.forEach(line);
    const b = btn(`🤝 Convidar para o grupo${n.cost ? ` • ${n.cost} po` : ''}`, () => { if (G.gold < n.cost) return; G.gold -= n.cost; addRecruit(n.k); sfx('level'); saveGame(); const w2 = h('div', 'hub'); w2.innerHTML = `<h2>${esc(name)} entrou no grupo!</h2>`; n.joined.forEach(t => w2.appendChild(h('p', 'npc-line', '“' + esc(fmt(t)) + '”'))); w2.appendChild(btn('Continuar ▶', () => hubScreen(era), 'ok')); screen(w2, 'panel-sc'); }, 'ok');
    if (G.gold < n.cost) b.disabled = true; wrap.appendChild(b); }
  else n.lines.forEach(line);
  wrap.appendChild(btn('← Voltar', () => hubScreen(era), 'ghost')); screen(wrap, 'panel-sc');
}
// botão da cidade no mapa do mundo
const _worldMapBase = worldMap;
worldMap = function (eraId) {
  _worldMapBase(eraId); if (isGuest()) return; const era = MAP_ERA; const H = HUBS[era];
  const row = document.querySelector('#screen .row-btns'); if (!H || !row) return;
  const n = H.npcs.filter(npcVisible); const novo = n.some(x => (x.role === 'quest' && (!questsOf()[x.quest] || (G.done.includes(questCh(x.quest)) && !(G.qr || {})[x.quest]))) || x.role === 'recruit');
  const b = btn(`🏘 ${esc(H.nome.split(' — ')[0])}${novo ? ' <b class="badge">!</b>' : ''}`, () => hubScreen(era), 'ok'); row.insertBefore(b, row.firstChild);
};
