// ================= EASTER EGG: ALEX, O SEMI-DEUS =================
// Digitar "Alex" como nome na criação revela a raça Semi-deus e a classe Arauto dos Deuses.
// Alex não é o herói: depois de criá-lo, o jogador cria o seu herói. Na primeira luta o jogador só assiste,
// o herói cai e Alex desce dos céus, derrota os inimigos, revive o herói e entra no grupo.
RACES.semideus = { ...RACES.aasimar, nome: 'Semi-deus', bonus: { FOR: 2, DES: 2, CON: 2, INT: 2, SAB: 2, CAR: 2 }, move: 1, secret: 1, desc: 'Filho de um deus com uma mortal. +2 em tudo, voa sobre o terreno e tem as Mãos Celestiais.' };
Object.assign(AB, {
  lancadivina: { key: 'lancadivina', nome: 'Lança dos Deuses', type: 'attack', spell: 1, mp: 1, range: 6, dmg: '4d10', fx: 'holy', desc: 'Uma lança de luz atravessa o alvo: 4d10.' },
  juizofinal: { key: 'juizofinal', nome: 'Juízo Final', type: 'save', save: 'DES', spell: 1, mp: 3, range: 6, area: 2, dmg: '8d10', fx: 'holy', desc: 'O céu se abre sobre os inimigos: 8d10 em área.' },
  bencaodivina: { key: 'bencaodivina', nome: 'Bênção Divina', type: 'heal', spell: 1, mp: 2, range: 0, area: 3, heal: '6d8+M', fx: 'heal', desc: 'Cura todo o grupo por perto (não revive).' },
});
CLASSES.arauto = { ...CLASSES.paladino, nome: 'Arauto dos Deuses', hd: 12, mp: 12, mpLv: 3, move: 6, jump: 3, ac: () => 22, secret: 1,
  desc: 'Mensageiro dos deuses. Atributos, experiência e pontos de atributo quatro vezes maiores.',
  abil: [['atacar', 1], ['lancadivina', 1], ['juizofinal', 1], ['bencaodivina', 1], ['julgamento', 4], ['tempdivina', 7], ['parartempo', 10]] };
TALENTS.arauto = [[2, 'Sangue Divino', { hp: 30 }], [5, 'Presença Divina', { ac: 2 }], [8, 'Asas de Luz', { move: 2 }], [11, 'Avatar', { spell: 5, atk: 5 }]];
const RACE_SPR = { semideus: 'aasimar' }, CLS_SPR = { arauto: 'paladino' };
let EGG_PENDING = null;
const normName = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
const eggOn = (mode, name) => mode !== 'guest' && mode !== 'add' && !EGG_PENDING && normName(name) === 'alex';
function eggPair(st, which) {
  if (which === 'race') { if (st.race === 'semideus') st.cls = 'arauto'; else if (st.cls === 'arauto') st.cls = 'guerreiro'; }
  else { if (st.cls === 'arauto') st.race = 'semideus'; else if (st.race === 'semideus') st.race = 'humano'; }
}
function eggReset(st, mode) { if (!eggOn(mode, st.name) && (st.race === 'semideus' || st.cls === 'arauto')) { st.race = 'humano'; st.cls = 'guerreiro'; } }
function eggStore(m) { m.key = 'alex'; m.name = 'Alex'; m.godly = 1; m.x4 = 1; m.eq = {}; EGG_PENDING = m; sfx('holy'); }
// o herói do easter egg é sorteado: o jogador não escolhe nada
function randomHero() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const race = pick(Object.keys(RACES).filter(k => !RACES[k].secret)), cls = pick(Object.keys(CLASSES).filter(k => !CLASSES[k].secret)), gender = pick(['m', 'f']);
  let name = pick(NAMES); while (normName(name) === 'alex') name = pick(NAMES);
  const vals = rollStats().map(r => r.v).sort((a, b) => b - a), st = {}; CLASSES[cls].prio.forEach((s, i) => st[s] = vals[i] + (RACES[race].bonus[s] || 0));
  const m = newMember('hero', name, race, cls, gender, st); m.eq = {}; toast(`O destino escolheu o herói: ${name}, ${RACES[race].nome} ${CLASSES[cls].nome}.`); return m;
}
// primeira luta: o jogador só assiste; o herói cai no segundo turno dele
async function eggTurn(u) {
  if (!B.eggNote) { B.eggNote = 1; banner('Apenas assista…', 'A'); }
  setActions(`Turno de ${esc(u.name)}…`, []);
  if (u.member && u.member.key === 'hero') { u.eggTurns = (u.eggTurns || 0) + 1; const foes = foesOf(u);
    if (u.eggTurns >= 2 || foes.length <= 1) { const f = foes.sort((a, b) => (Math.abs(a.x - u.x) + Math.abs(a.y - u.y)) - (Math.abs(b.x - u.x) + Math.abs(b.y - u.y)))[0];
      if (f) { await say(null, `De repente, ${f.name} surge pelas costas de ${u.name}. Não há tempo para reagir.`); B.lastAttacker = f; sfx('crit', u); flashAt(u); await damage(u, u.hp + 999, true); }
      B.forceEnd = 'egg'; return; } }
  return autoAlly(u);
}
function flashAt(u) { const [sx, sy] = unitScreen(u); emit(sx, sy - 12, 24, { c: '#ff5050', sp: 1.4, vy: -.4, life: 30, s: 2 }); V.shake = 8; }
async function alexArrives() {
  const am = G.eggAlex; if (!am) return; const hero0 = S.units.find(u => u.team === 'A' && u.member && u.member.key === 'hero');
  SPEAKERS.alex = { name: 'Alex', rec: memberRecipe(am) }; await prepSprites([memberRecipe(am)]);
  stopSong(); await sleep(600);
  await say(null, `${hero0 ? hero0.name : 'O herói'} cai sobre as pedras da praça. Por um instante, Brisaclara inteira fica em silêncio.`);
  playSong('ending'); V.flash = 18; sfx('bell'); await sleep(500); V.flash = 14; sfx('holy');
  await say(null, 'Então o sino toca sozinho. Uma coluna de luz dourada rasga o céu e desce sobre a praça.');
  const au = makeHeroUnit(am); const spot = nearestFree(hero0 ? hero0.x : 5, hero0 ? hero0.y : 5); if (spot) place(au, spot); au.visible = true; au.alpha = 1; au.aura = '#ffe070'; S.units.push(au); V.focus = au;
  { const [sx, sy] = unitScreen(au); for (let i = 0; i < 4; i++) emit(sx, sy - 20, 30, { c: ['#fff6c0', '#ffe070', '#ffffff', '#ffd040'][i], sp: 2, vy: -1, life: 50, s: 3 }); }
  await sleep(900);
  await say('alex', `Ainda não, ${hero0 ? hero0.name : 'herói'}. Os deuses ainda não terminaram com você.`);
  for (const f of S.units.filter(o => o.team === 'E' && isActor(o))) { const [sx, sy] = unitScreen(f); burst(sx, sy - 10, 'holy'); sfx('holy'); B.lastAttacker = au; await damage(f, f.hp + 9999, true); await sleep(250); }
  await say(null, `Com um gesto, Alex desfaz os inimigos em luz. Depois se ajoelha e toca a testa de ${hero0 ? hero0.name : 'herói'}. O coração volta a bater.`);
  for (const a of S.units.filter(o => o.team === 'A' && o.member && o.ko)) { await heal(a, a.maxhp, true); const [sx, sy] = unitScreen(a); emit(sx, sy - 12, 20, { c: '#ffe070', sp: 1, vy: -.8, life: 40, s: 2 }); }
  await say('alex', 'Sou Alex, Arauto dos Deuses. O Cristal de Cronos está em perigo, e você também. Daqui em diante, caminho ao seu lado.');
  if (G.party.some(m => m.key === 'borin')) await say('borin', 'Pela barba do meu avô… aquilo foi um SEMI-DEUS?! E ele vai andar com a gente?!');
  am.godly = 1; G.party.splice(1, 0, am); delete G.eggAlex; toast('Alex entrou no grupo!'); sfx('level');
}

// ---------- golpes elementais do Arauto: sempre em área, ferem inimigos e curam aliados ----------
Object.assign(AB, {
  golpecel: { key: 'golpecel', nome: 'Golpe Celestial', type: 'divine', elem: 'luz', mp: 0, range: 1, area: 1, dmg: '2d10', heal: '1d8+M', desc: 'Explosão de luz em volta do alvo: fere inimigos e cura aliados.' },
  raioceu: { key: 'raioceu', nome: 'Raio dos Céus', type: 'divine', elem: 'raio', mp: 1, range: 6, area: 1, dmg: '3d10', heal: '2d8+M', desc: 'Relâmpagos caem do céu na área: fere inimigos, cura aliados.' },
  infernodiv: { key: 'infernodiv', nome: 'Inferno Divino', type: 'divine', elem: 'fogo', mp: 2, range: 5, area: 2, dmg: '4d8', heal: '2d8+M', desc: 'Colunas de fogo sagrado: fere inimigos, cura aliados.' },
  maremoto: { key: 'maremoto', nome: 'Maremoto Celestial', type: 'divine', elem: 'agua', mp: 2, range: 0, area: 3, dmg: '3d8', heal: '4d8+M', desc: 'Uma onda gigante parte de Alex: fere inimigos, cura muito os aliados.' },
  ciclone: { key: 'ciclone', nome: 'Ciclone Sagrado', type: 'divine', elem: 'vento', mp: 3, range: 6, area: 2, dmg: '5d8', heal: '2d8+M', desc: 'Um tornado de luz varre a área: fere inimigos, cura aliados.' },
  furiaterra: { key: 'furiaterra', nome: 'Fúria da Terra', type: 'divine', elem: 'terra', mp: 3, range: 5, area: 2, dmg: '6d8', heal: '3d8+M', desc: 'Espinhos de pedra rompem o chão: fere inimigos, cura aliados.' },
  cataclismo: { key: 'cataclismo', nome: 'Cataclismo dos Deuses', type: 'divine', elem: 'todos', mp: 6, range: 7, area: 3, dmg: '10d10', heal: '6d8+M', desc: 'Raio, fogo, água, vento e terra de uma vez só.' },
});
CLASSES.arauto.abil = [['golpecel', 1], ['raioceu', 1], ['infernodiv', 1], ['maremoto', 1], ['ciclone', 3], ['furiaterra', 5], ['cataclismo', 9]];
CLASSES.arauto.desc = 'Mensageiro dos deuses. Golpes elementais (raio, fogo, água, vento, terra) sempre em área: ferem inimigos e curam aliados.';
// efeitos visuais desenhados por cima da cena (no espaço do pixel art)
const EFX = [];
function efx(life, draw) { EFX.push({ t: 0, life, draw }); }
function bolt(g, x0, y0, x1, y1, w, col) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); const n = 9; for (let i = 1; i < n; i++) { const k = i / n; g.lineTo(x0 + (x1 - x0) * k + (Math.random() - .5) * 18, y0 + (y1 - y0) * k + (Math.random() - .5) * 6); } g.lineTo(x1, y1); g.stroke(); }
const tileXY = c => { const [sx, sy] = toScreen(c.x, c.y, tH(c.x, c.y)); return [sx, sy]; };
async function elemFx(u, ab, cx, cy) {
  const tiles = areaTiles(cx, cy, ab.area); const [ox, oy] = tileXY({ x: cx, y: cy }); const els = ab.elem === 'todos' ? ['raio', 'fogo', 'agua', 'vento', 'terra'] : [ab.elem];
  playAnim(u, 'cast', 3); { const [ux, uy] = unitScreen(u); emit(ux, uy - 20, 30, { c: '#ffe070', sp: 1.5, vy: -1, life: 40, s: 2 }); }
  const TINT = { raio: '180,210,255', fogo: '255,110,30', agua: '60,150,255', vento: '190,255,220', terra: '170,120,60', luz: '255,240,170' };
  for (const el of els) {
    efx(26, (g, k) => { g.save(); g.fillStyle = `rgba(${TINT[el]},${.38 * (1 - k)})`; g.fillRect(0, 0, V.bw, V.bh); g.restore(); });
    { const [ux, uy] = unitScreen(u); efx(30, (g, k) => { g.save(); g.globalCompositeOperation = 'lighter'; const R = 10 + k * 60; const gr = g.createRadialGradient(ux, uy - 20, 0, ux, uy - 20, R); gr.addColorStop(0, `rgba(${TINT[el]},${.9 * (1 - k)})`); gr.addColorStop(1, `rgba(${TINT[el]},0)`); g.fillStyle = gr; g.fillRect(ux - R, uy - 20 - R, R * 2, R * 2); g.restore(); }); }
    if (el === 'raio') { sfx('boom'); try { playSample('p_thunder', 1); } catch (e) {} V.flash = 10; V.shake = 6;
      efx(30, (g, k) => { if (k > .7 && Math.random() < .5) return; g.save(); g.globalCompositeOperation = 'lighter'; tiles.forEach((c, i) => { if ((i + Math.floor(k * 12)) % 2) return; const [x, y] = tileXY(c); bolt(g, x + (Math.random() - .5) * 40, -10, x, y - 4, 7, 'rgba(120,180,255,.55)'); bolt(g, x + (Math.random() - .5) * 20, -10, x, y - 4, 3, 'rgba(190,225,255,.95)'); bolt(g, x, -10, x, y - 4, 1.5, '#ffffff'); const gr = g.createRadialGradient(x, y - 4, 0, x, y - 4, 26); gr.addColorStop(0, 'rgba(220,240,255,.9)'); gr.addColorStop(1, 'rgba(120,180,255,0)'); g.fillStyle = gr; g.fillRect(x - 26, y - 30, 52, 52); }); g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 4, 10, { c: '#c8e8ff', sp: 1.6, vy: -.8, life: 22, s: 2 }); }); }
    if (el === 'fogo') { sfx('fire'); V.shake = 5;
      efx(42, (g, k) => { g.save(); g.globalCompositeOperation = 'lighter'; const R = 10 + k * (ab.area * 32 + 20); g.strokeStyle = `rgba(255,140,40,${1 - k})`; g.lineWidth = 6 * (1 - k) + 1; g.beginPath(); g.ellipse(ox, oy, R, R / 2, 0, 0, 7); g.stroke();
        tiles.forEach(c => { const [x, y] = tileXY(c); const hh = 75 * Math.sin(Math.min(1, k * 1.5) * Math.PI); const wv = 9 + Math.sin(k * 30 + x) * 2; const gr = g.createLinearGradient(0, y - hh, 0, y); gr.addColorStop(0, 'rgba(255,250,170,0)'); gr.addColorStop(.3, 'rgba(255,190,60,.9)'); gr.addColorStop(1, 'rgba(255,60,20,1)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - wv, y); g.quadraticCurveTo(x - wv * .6, y - hh * .6, x, y - hh); g.quadraticCurveTo(x + wv * .6, y - hh * .6, x + wv, y); g.fill(); }); g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 6, 14, { c: ['#ff6020', '#ffb040', '#ffe070'][Math.floor(Math.random() * 3)], sp: .8, vy: -1.6, life: 40, s: 2 }); }); }
    if (el === 'agua') { sfx('potion'); try { playSample('p_freeze', .9, .7); } catch (e) {} V.shake = 4;
      efx(48, (g, k) => { g.save(); for (let w = 0; w < 3; w++) { const kk = Math.max(0, k - w * .12); const R = 8 + kk * (ab.area * 34 + 20); g.strokeStyle = `rgba(80,170,255,${(1 - kk) * .9})`; g.lineWidth = 7 * (1 - kk) + 1; g.beginPath(); g.ellipse(ox, oy, R, R / 2, 0, 0, 7); g.stroke();
        g.fillStyle = `rgba(200,240,255,${(1 - kk) * .5})`; for (let a = 0; a < 6.28; a += .5) g.fillRect(ox + Math.cos(a + k * 3) * R, oy + Math.sin(a + k * 3) * R / 2 - 4 * Math.sin(k * 9 + a), 2, 2); } g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 2, 10, { c: ['#4aa8ff', '#9ad8ff', '#ffffff'][Math.floor(Math.random() * 3)], sp: 1.2, vy: -1.8, g: .08, life: 36, s: 2 }); }); }
    if (el === 'vento') { sfx('slash'); try { playSample('swing_3', 1, .6); playSample('swing', 1, .5, .15); } catch (e) {}
      efx(50, (g, k) => { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 160; i++) { const hgt = (i / 160) * 130, r = 8 + hgt * .55, a = i * .45 + k * 26; g.fillStyle = i % 3 ? `rgba(220,255,240,${.85 * (1 - k)})` : `rgba(255,255,255,${1 - k})`; g.fillRect(ox + Math.cos(a) * r, oy - hgt + Math.sin(a) * r * .3, i % 3 ? 2 : 3, 2); }
        tiles.forEach((c, j) => { const [x, y] = tileXY(c); g.strokeStyle = `rgba(200,255,230,${.6 * (1 - k)})`; g.lineWidth = 1; g.beginPath(); g.arc(x, y - 8, 6 + 4 * Math.sin(k * 10 + j), k * 12, k * 12 + 4); g.stroke(); }); g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 6, 8, { c: '#d8ffee', sp: 2, vy: -.6, life: 28, s: 1.5, glow: 0 }); }); }
    if (el === 'terra') { sfx('boom'); try { playSample('p_quake', 1); } catch (e) {} V.shake = 14;
      efx(46, (g, k) => { g.save(); tiles.forEach((c, j) => { const [x, y] = tileXY(c); const up = Math.sin(Math.min(1, k * 2) * Math.PI) * (30 + (j % 3) * 10); if (up <= 0) return; g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x, y - up); g.lineTo(x + 10, y); g.fill(); g.fillStyle = '#6a4a2e'; g.beginPath(); g.moveTo(x + 4, y); g.lineTo(x + 9, y - up * .55); g.lineTo(x + 13, y); g.fill(); g.fillStyle = '#a8865a'; g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x, y - up); g.lineTo(x + 3, y); g.fill(); g.fillStyle = '#5a3e26'; g.fillRect(x - 8, y - 1, 16, 2); }); g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 4, 10, { c: ['#8a6a4a', '#5a4a3a', '#c0a070'][Math.floor(Math.random() * 3)], sp: 1.6, vy: -2.2, g: .12, life: 34, s: 2, glow: 0 }); }); }
    if (el === 'luz') { sfx('holy'); V.flash = 6;
      efx(30, (g, k) => { g.save(); g.globalCompositeOperation = 'lighter'; const R = 6 + k * 50; const gr = g.createRadialGradient(ox, oy - 6, 0, ox, oy - 6, R); gr.addColorStop(0, `rgba(255,250,200,${1 - k})`); gr.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gr; g.fillRect(ox - R, oy - 6 - R, R * 2, R * 2); g.restore(); });
      tiles.forEach(c => { const [x, y] = tileXY(c); emit(x, y - 6, 8, { c: '#fff2a0', sp: 1.2, vy: -1, life: 26, s: 2 }); }); }
    await sleep(els.length > 1 ? 420 : 650);
  }
}
async function divineStrike(u, ab, x, y) {
  if (B) B.lastAttacker = u; u.mp -= ab.mp || 0; const cx = ab.range === 0 ? u.x : x, cy = ab.range === 0 ? u.y : y;
  if (ab.range) face(u, cx, cy); banner('✨ ' + ab.nome + ' ✨', u.team);
  await elemFx(u, ab, cx, cy);
  const ts = areaTiles(cx, cy, ab.area).map(c => S.units.find(o => o.visible && !o.dead && o.team !== 'N' && o.x === c.x && o.y === c.y)).filter(o => o && !o.ko);
  for (const t of ts) {
    if (t.team !== u.team) { B.lastAttacker = u; await damage(t, rollDice(ab.dmg, u) + castMod(u) + (u.spellB || 0), false, '#ffe070'); }
    else await heal(t, rollDice(ab.heal, u) + (u.spellB || 0));
  }
  await sleep(300);
}
const _useAbilityBase = useAbility;
useAbility = async function (u, abKey, x, y) { const ab = AB[abKey]; if (ab && ab.type === 'divine') return divineStrike(u, abInfo(u, abKey), x, y); return _useAbilityBase(u, abKey, x, y); };
const _targetsForBase = targetsFor;
targetsFor = function (u, ab, x, y) { if (ab.type === 'divine') return areaTiles(ab.range === 0 ? u.x : x, ab.range === 0 ? u.y : y, ab.area).map(c => S.units.find(o => o.visible && !o.dead && o.team !== 'N' && o.x === c.x && o.y === c.y)).filter(o => o && !o.ko); return _targetsForBase(u, ab, x, y); };
// o Arauto não tem ataque comum: até o golpe básico é em área
const _makeHeroUnitEgg = makeHeroUnit; makeHeroUnit = function (m) { const u = _makeHeroUnitEgg(m); if (m.cls === 'arauto') { u.abil = u.abil.filter(a => a !== 'atacar'); u.aura = '#ffe070'; } return u; };
