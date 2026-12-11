// ================= EVOLUÇÃO: habilidades e talentos em todo nível, pontos de atributo e equipamentos =================
// ---------- novas habilidades ativas (níveis 4, 7, 10 e 12) ----------
Object.assign(AB, {
  investida: { nome: 'Investida Precisa', type: 'attack', mp: 1, range: 1, hitMod: 2, extra: '1d8', fx: 'slash', desc: '+2 no acerto, +1d8 de dano.' },
  redemoinho: { nome: 'Redemoinho de Aço', type: 'attack', mp: 3, range: 0, area: 1, extra: '2d6', fx: 'slash', desc: 'Gira a arma: todos os adjacentes, +2d6.' },
  sismico: { nome: 'Golpe Sísmico', type: 'save', save: 'CON', mp: 4, range: 0, area: 2, dmg: '4d8', fx: 'fireball', desc: 'Racha o chão ao redor: 4d8 (CON reduz).' },
  campeao: { nome: 'Fúria do Campeão', type: 'attack', mp: 5, range: 1, hits: 3, extra: '1d10', fx: 'slash', desc: 'Três golpes seguidos, cada um +1d10.' },
  acida: { nome: 'Flecha Ácida', type: 'save', save: 'DES', spell: 1, mp: 2, range: 5, dmg: '3d6', debuff: 2, fx: 'missile', desc: '3d6 de ácido e −2 no próximo ataque do alvo.' },
  conegelo: { nome: 'Cone de Gelo', type: 'save', save: 'CON', spell: 1, mp: 4, range: 0, area: 2, dmg: '5d8', fx: 'missile', desc: 'Frio cortante ao redor: 5d8.' },
  desintegrar: { nome: 'Desintegrar', type: 'save', save: 'DES', spell: 1, mp: 6, range: 5, dmg: '10d6+10', fx: 'dark', desc: 'Um raio verde que apaga o alvo: 10d6+10.' },
  parartempo: { nome: 'Parar o Tempo', type: 'save', save: 'SAB', spell: 1, mp: 8, range: 6, area: 2, stop: 1, fx: 'missile', desc: 'Congela no tempo todos os inimigos da área.' },
  armaesp: { nome: 'Arma Espiritual', type: 'attack', spell: 1, mp: 2, range: 4, dmg: '2d8', fx: 'holy', desc: 'Uma arma de luz golpeia à distância: 2d8.' },
  guardiao: { nome: 'Guardiões da Fé', type: 'save', save: 'DES', spell: 1, mp: 4, range: 5, area: 1, dmg: '4d8', fx: 'holy', desc: 'Sentinelas sagradas: 4d8 em área.' },
  curacompleta: { nome: 'Cura Completa', type: 'heal', spell: 1, mp: 6, range: 1, heal: '8d8+M', fx: 'heal', desc: 'Cura enorme em um aliado (não revive).' },
  tempdivina: { nome: 'Tempestade Divina', type: 'save', save: 'DES', spell: 1, mp: 7, range: 6, area: 2, dmg: '6d10', fx: 'holy', desc: 'Colunas de luz: 6d10 em área grande.' },
  envenenada: { nome: 'Flecha Envenenada', type: 'attack', mp: 1, hitMod: 1, extra: '2d6', fx: 'arrow', desc: '+1 no acerto, +2d6 de veneno.' },
  atordoante: { nome: 'Tiro Atordoante', type: 'attack', mp: 2, extra: '1d6', stun: 'CON', fx: 'arrow', desc: 'Pode deixar o alvo atordoado (CON).' },
  laminas: { nome: 'Chuva de Lâminas', type: 'attack', mp: 3, range: 5, area: 1, extra: '2d6', fx: 'arrow', desc: 'Lâminas em área: +2d6.' },
  assassino: { nome: 'Golpe do Assassino', type: 'attack', mp: 5, hitMod: 4, extra: '8d6', fx: 'arrow', desc: '+4 no acerto, +8d6.' },
  escudofe: { nome: 'Escudo da Fé', type: 'buff', spell: 1, mp: 1, range: 4, acUp: 1, fx: 'holy', desc: 'Um aliado ganha CA +2 por 2 turnos.' },
  trovejante: { nome: 'Golpe Trovejante', type: 'attack', mp: 3, range: 1, extra: '3d8', stun: 'CON', fx: 'holy', desc: '+3d8 e pode atordoar (CON).' },
  luzcurativa: { nome: 'Luz Curativa', type: 'heal', spell: 1, mp: 5, range: 0, area: 2, heal: '4d8+M', fx: 'heal', desc: 'Cura os aliados ao redor (não revive).' },
  julgamento: { nome: 'Julgamento', type: 'attack', mp: 6, range: 1, hitMod: 2, extra: '6d8', undeadExtra: '3d8', fx: 'holy', desc: '+6d8 sagrado (+3d8 em mortos-vivos).' },
  dissonancia: { nome: 'Dissonância', type: 'save', save: 'SAB', spell: 1, mp: 2, range: 0, area: 1, dmg: '3d6', debuff: 2, fx: 'dark', desc: 'Acorde horrível ao redor: 3d6 e −2 no ataque.' },
  bravura: { nome: 'Canção de Bravura', type: 'buff', spell: 1, mp: 3, range: 0, area: 2, inspireAll: 1, fx: 'heal', desc: 'Inspira todos os aliados próximos (+1d6 no próximo ataque).' },
  grito: { nome: 'Grito Destruidor', type: 'save', save: 'CON', spell: 1, mp: 5, range: 5, dmg: '6d8+10', fx: 'missile', desc: 'Uma nota que estilhaça: 6d8+10.' },
  balada: { nome: 'Balada da Esperança', type: 'heal', spell: 1, mp: 6, range: 0, area: 3, heal: '4d8+M', fx: 'heal', desc: 'Cura todo o grupo por perto (não revive).' },
  marca: { nome: 'Marca do Caçador', type: 'attack', mp: 1, hitMod: 2, extra: '1d6', fx: 'arrow', desc: '+2 no acerto, +1d6.' },
  flecharel: { nome: 'Flecha Relâmpago', type: 'save', save: 'DES', spell: 1, mp: 3, range: 6, area: 1, dmg: '4d8', fx: 'missile', desc: 'A flecha vira um raio: 4d8 em área.' },
  espinhos: { nome: 'Chuva de Espinhos', type: 'attack', mp: 4, range: 6, area: 2, extra: '1d10', fx: 'arrow', desc: 'Flechas com espinhos em área grande.' },
  tiroperf: { nome: 'Tiro Perfeito', type: 'attack', mp: 5, hitMod: 5, extra: '6d8', fx: 'arrow', desc: '+5 no acerto, +6d8.' },
  toque: { nome: 'Toque Arrepiante', type: 'attack', spell: 1, mp: 1, range: 4, dmg: '2d8', drain: 1, fx: 'dark', desc: '2d8 e rouba metade como PV.' },
  adagas: { nome: 'Nuvem de Adagas', type: 'save', save: 'DES', spell: 1, mp: 3, range: 5, area: 1, dmg: '4d6', fx: 'dark', desc: 'Adagas espectrais: 4d6 em área.' },
  circulo: { nome: 'Círculo da Morte', type: 'save', save: 'CON', spell: 1, mp: 6, range: 6, area: 2, dmg: '6d8', fx: 'dark', desc: 'Energia negativa: 6d8 em área grande.' },
  pacto: { nome: 'Pacto Sombrio', type: 'attack', spell: 1, mp: 7, range: 5, dmg: '8d10', drain: 1, fx: 'dark', desc: '8d10 e rouba metade como PV.' },
  chutevoador: { nome: 'Chute Voador', type: 'attack', mp: 1, range: 1, hitMod: 2, extra: '1d8', fx: 'slash', desc: '+2 no acerto, +1d8.' },
  tripla: { nome: 'Rajada Tripla', type: 'attack', mp: 3, range: 1, hits: 3, fx: 'slash', desc: 'Três golpes rápidos.' },
  toquemorte: { nome: 'Toque da Morte Silenciosa', type: 'attack', mp: 5, range: 1, extra: '8d6', fx: 'slash', desc: '+8d6 com um único toque.' },
  corpovazio: { nome: 'Corpo de Diamante', type: 'selfheal', mp: 4, once: 1, heal: '8d8+L', fx: 'heal', desc: 'Recupera 8d8 + nível PV. 1x por batalha.' },
  muralha: { nome: 'Muralha de Espinhos', type: 'save', save: 'DES', spell: 1, mp: 2, range: 4, area: 1, dmg: '3d6', fx: 'missile', desc: 'Espinhos brotam do chão: 3d6 em área.' },
  tempgelo: { nome: 'Tempestade de Gelo', type: 'save', save: 'DES', spell: 1, mp: 4, range: 6, area: 1, dmg: '5d6', fx: 'missile', desc: 'Granizo pesado: 5d6 em área.' },
  furianat: { nome: 'Fúria da Natureza', type: 'save', save: 'DES', spell: 1, mp: 6, range: 6, area: 2, dmg: '7d6', fx: 'fireball', desc: 'A terra se revolta: 7d6 em área grande.' },
  renascer: { nome: 'Renascer da Floresta', type: 'heal', spell: 1, mp: 7, range: 0, area: 3, heal: '5d8+M', fx: 'heal', desc: 'Cura todo o grupo por perto (não revive).' },
});
const NEW_ACTIVES = { guerreiro: ['investida', 'redemoinho', 'sismico', 'campeao'], mago: ['acida', 'conegelo', 'desintegrar', 'parartempo'], clerigo: ['armaesp', 'guardiao', 'curacompleta', 'tempdivina'],
  ladino: ['envenenada', 'atordoante', 'laminas', 'assassino'], paladino: ['escudofe', 'trovejante', 'luzcurativa', 'julgamento'], bardo: ['dissonancia', 'bravura', 'grito', 'balada'],
  patrulheiro: ['marca', 'flecharel', 'espinhos', 'tiroperf'], bruxo: ['toque', 'adagas', 'circulo', 'pacto'], monge: ['chutevoador', 'tripla', 'toquemorte', 'corpovazio'], druida: ['muralha', 'tempgelo', 'furianat', 'renascer'] };
for (const c in NEW_ACTIVES) NEW_ACTIVES[c].forEach((a, i) => { AB[a].key = a; CLASSES[c].abil.push([a, [4, 7, 10, 12][i]]); });
// ---------- talentos passivos (níveis 2, 5, 8 e 11) ----------
// ac: CA • move: deslocamento • hp/mp: máximo • atk: dano das armas • hit: acerto • spell: dano e cura de magias • crit: crítico a partir de • save: resistências • init: iniciativa
const TALENTS = {
  guerreiro: [[2, 'Estilo Defensivo', { ac: 1 }], [5, 'Mestria em Armas', { atk: 2 }], [8, 'Robustez', { hp: 12 }], [11, 'Crítico Aprimorado', { crit: 19 }]],
  mago: [[2, 'Recuperação Arcana', { mp: 3 }], [5, 'Potencializar Magia', { spell: 2 }], [8, 'Mente Afiada', { save: 1, mp: 3 }], [11, 'Mestre Arcano', { spell: 3 }]],
  clerigo: [[2, 'Bênção da Fé', { spell: 1 }], [5, 'Armadura Abençoada', { ac: 1 }], [8, 'Golpe Divino', { atk: 3 }], [11, 'Intervenção Divina', { hp: 10, spell: 2 }]],
  ladino: [[2, 'Ação Ardilosa', { move: 1 }], [5, 'Esquiva Sobrenatural', { ac: 1 }], [8, 'Mãos Precisas', { hit: 1 }], [11, 'Golpe de Sorte', { crit: 19 }]],
  paladino: [[2, 'Estilo de Proteção', { ac: 1 }], [5, 'Ataque Extra', { atk: 2 }], [8, 'Aura de Coragem', { save: 2 }], [11, 'Golpe Radiante', { atk: 3 }]],
  bardo: [[2, 'Pau para Toda Obra', { init: 2 }], [5, 'Fonte de Inspiração', { mp: 3 }], [8, 'Segredos Mágicos', { spell: 2 }], [11, 'Inspiração Superior', { hit: 1, mp: 2 }]],
  patrulheiro: [[2, 'Explorador Nato', { move: 1 }], [5, 'Ataque Extra', { atk: 2 }], [8, 'Pés Ligeiros', { init: 2, ac: 1 }], [11, 'Olhos de Águia', { hit: 2 }]],
  bruxo: [[2, 'Invocação Agonizante', { spell: 1 }], [5, 'Pele de Sombras', { ac: 1 }], [8, 'Favor do Patrono', { mp: 4 }], [11, 'Arcano Místico', { spell: 3 }]],
  monge: [[2, 'Movimento sem Armadura', { move: 1 }], [5, 'Ataque Extra', { atk: 2 }], [8, 'Evasão', { ac: 1, save: 1 }], [11, 'Corpo Perfeito', { hp: 15 }]],
  druida: [[2, 'Círculo da Terra', { mp: 3 }], [5, 'Pele de Casca', { ac: 1 }], [8, 'Fúria Natural', { spell: 2 }], [11, 'Corpo Atemporal', { hp: 10, save: 1 }]],
};
const BONUS_TXT = { ac: v => `CA +${v}`, move: v => `+${v} de deslocamento`, hp: v => `+${v} PV`, mp: v => `+${v} PM`, atk: v => `+${v} de dano com armas`, hit: v => `+${v} no acerto`, spell: v => `+${v} no dano e na cura das magias`, crit: v => `crítico com ${v}–20`, save: v => `+${v} nas resistências`, init: v => `+${v} de iniciativa`, st: o => Object.entries(o).map(([k, v]) => `${k} +${v}`).join(', ') };
const bonusText = b => Object.entries(b).map(([k, v]) => BONUS_TXT[k] ? BONUS_TXT[k](v) : '').filter(Boolean).join(', ');

// ---------- equipamentos ----------
const ALL_CLS = Object.keys(CLASSES);
const WG = { espada: ['guerreiro', 'paladino', 'bardo'], martelo: ['guerreiro', 'paladino', 'clerigo'], arco: ['ladino', 'patrulheiro'], cajado: ['mago', 'druida', 'bruxo'], maca: ['clerigo', 'druida'], punhos: ['monge'], adaga: ['ladino', 'bardo', 'bruxo'] };
const AG = { tecido: ALL_CLS, couro: ALL_CLS.filter(c => c !== 'mago' && c !== 'monge'), malha: ['guerreiro', 'paladino', 'clerigo', 'patrulheiro'], placas: ['guerreiro', 'paladino'] };
const EQUIP = {};
const eq = (id, slot, tier, nome, b, cls, icon, desc) => { EQUIP[id] = { id, slot, tier, nome, b, cls: cls || ALL_CLS, icon, preco: [0, 60, 150, 320, 600][tier] + (slot === 'acess' ? 20 : 0), desc }; };
// armas (ícones do conjunto 0x72)
[['espada', 'weapon_regular_sword', ['Espada Curta', 'Espada Longa', 'Espada Rúnica', 'Lâmina do Alvorecer']], ['martelo', 'weapon_hammer', ['Martelo de Guerra', 'Malho de Ferro', 'Martelo Trovejante', 'Martelo dos Titãs']],
 ['arco', 'weapon_bow', ['Arco Curto', 'Arco Longo', 'Arco Élfico', 'Arco das Estrelas']], ['cajado', 'weapon_red_magic_staff', ['Cajado de Carvalho', 'Cajado Rúnico', 'Cajado Arcano', 'Cetro das Eras']],
 ['maca', 'weapon_mace', ['Maça Simples', 'Maça Abençoada', 'Maça Solar', 'Maça do Amanhecer']], ['punhos', 'weapon_knife', ['Faixas de Couro', 'Manoplas de Ferro', 'Punhos do Vento', 'Punhos do Dragão']],
 ['adaga', 'weapon_knife', ['Adaga', 'Adaga Afiada', 'Adaga Sombria', 'Presa do Eclipse']]].forEach(([g, icon, names]) => names.forEach((n, i) => {
  const t = i + 1; const caster = g === 'cajado'; const b = caster ? { spell: t, hit: t > 2 ? 1 : 0 } : g === 'maca' ? { atk: t - 1, spell: Math.ceil(t / 2), hit: t > 2 ? 1 : 0 } : { hit: Math.min(2, t), atk: t - 1 }; if (t === 4 && !caster) b.crit = 19; Object.keys(b).forEach(k => { if (!b[k]) delete b[k]; });
  eq(`${g}${t}`, 'arma', t, n, b, WG[g], icon); }));
// armaduras
[['tecido', ['Túnica Reforçada', 'Manto do Aprendiz', 'Manto Arcano', 'Manto das Eras'], t => ({ ac: t > 2 ? 1 : 0, mp: t + 1, spell: t > 2 ? t - 2 : 0 })],
 ['couro', ['Gibão de Couro', 'Couro Batido', 'Couro de Dragão', 'Couro Sombrio'], t => ({ ac: Math.ceil(t / 2), init: t > 2 ? 1 : 0 })],
 ['malha', ['Cota de Malha', 'Brunea', 'Malha Élfica', 'Malha Celestial'], t => ({ ac: [1, 2, 2, 3][t - 1], save: t > 2 ? 1 : 0 })],
 ['placas', ['Meia-Armadura', 'Armadura de Placas', 'Placas Rúnicas', 'Placas do Paladino Eterno'], t => ({ ac: [1, 2, 3, 3][t - 1], hp: t > 2 ? 8 * (t - 2) : 0 })]].forEach(([g, names, f]) => names.forEach((n, i) => {
  const t = i + 1, b = f(t); Object.keys(b).forEach(k => { if (!b[k]) delete b[k]; }); eq(`${g}${t}`, 'armadura', t, n, b, AG[g], 'flask_big_blue'); }));
// acessórios
[['anelfor', 'Anel da Força', [1, 1, 2, 2], v => ({ st: { FOR: v } })], ['aneldes', 'Anel da Agilidade', [1, 1, 2, 2], v => ({ st: { DES: v } })], ['amulsab', 'Amuleto da Sabedoria', [1, 1, 2, 2], v => ({ st: { SAB: v } })],
 ['amulint', 'Amuleto do Intelecto', [1, 1, 2, 2], v => ({ st: { INT: v } })], ['broche', 'Broche do Carisma', [1, 1, 2, 2], v => ({ st: { CAR: v } })], ['colar', 'Colar Vital', [6, 10, 16, 24], v => ({ hp: v, st: v > 10 ? { CON: 1 } : undefined })],
 ['botas', 'Botas Velozes', [1, 1, 1, 2], (v, t) => ({ move: v, init: t })], ['protecao', 'Anel de Proteção', [1, 1, 2, 2], v => ({ ac: v, save: v })], ['talisma', 'Talismã da Sorte', [1, 1, 2, 2], v => ({ hit: v, crit: 19 })]].forEach(([g, nome, vals, f]) => vals.forEach((v, i) => {
  const t = i + 1; if (g === 'talisma' && t < 3) return; const b = f(v, t); Object.keys(b).forEach(k => { if (b[k] === undefined) delete b[k]; }); eq(`${g}${t}`, 'acess', t, nome + ['', ' +1', ' +2', ' Lendário'][i], b, ALL_CLS, 'flask_big_yellow'); }));
const SLOT_NOME = { arma: 'Arma', armadura: 'Armadura', acess: 'Acessório' };
function gearOf(m) { const e = m.eq || {}; return ['arma', 'armadura', 'acess'].map(s => (G.gear || []).find(g => g.uid === e[s])).filter(Boolean).map(g => EQUIP[g.id]).filter(Boolean); }
function talentsOf(m) { return (TALENTS[m.cls] || []).filter(([l]) => m.level >= l); }
function sumBonus(list) { const o = { st: {} }; list.forEach(b => { for (const k in b) { if (k === 'st') { for (const s in b.st) o.st[s] = (o.st[s] || 0) + b.st[s]; } else if (k === 'crit') o.crit = Math.min(o.crit || 20, b.crit); else o[k] = (o[k] || 0) + b[k]; } }); return o; }
// aplica talentos e equipamentos à unidade de batalha
const _makeHeroUnitBase = makeHeroUnit;
makeHeroUnit = function (m) {
  const u = _makeHeroUnitBase(m); const cl = CLASSES[m.cls];
  const b = sumBonus([...talentsOf(m).map(t => t[2]), ...gearOf(m).map(e => e.b)]);
  u.st = { ...m.st }; for (const s in b.st) u.st[s] = m.godly ? u.st[s] + b.st[s] : Math.min(22, u.st[s] + b.st[s]);
  u.ac = cl.ac(u) + (b.ac || 0); u.move += b.move || 0; u.initMod = mod(u.st.DES) + (b.init || 0);
  u.maxhp += b.hp || 0; u.hp = u.maxhp; u.maxmp += b.mp || 0; u.mp = u.maxmp;
  u.hitB = b.hit || 0; u.atkB = b.atk || 0; u.spellB = b.spell || 0; u.critMin = b.crit || 20; u.saveB = b.save || 0;
  return u;
};
// ---------- pontos de atributo a cada nível ----------
const _levelUpBase = levelUp;
levelUp = function (m) {
  const keepSt = { ...m.st }; const notes = _levelUpBase(m); m.st = keepSt; // o aumento automático de atributo foi trocado por pontos à escolha
  const pts = ((m.level === 4 || m.level === 8 || m.level === 12) ? 3 : 1) * (m.godly ? 4 : 1); m.pts = (m.pts || 0) + pts;
  const out = notes.filter(n => !/^[A-Z]{3} \+2$/.test(n)); out.push(`+${pts} ponto${pts > 1 ? 's' : ''} de atributo`);
  (TALENTS[m.cls] || []).forEach(([l, nome, b]) => { if (l === m.level) out.push(`Novo talento: ${nome} (${bonusText(b)})`); });
  return out;
};
function spendPoint(m, s) {
  if (!m.pts || m.st[s] >= (m.godly ? 9999 : 20)) return; const before = { con: mod(m.st.CON), cast: CLASSES[m.cls].cast ? mod(m.st[CLASSES[m.cls].cast]) : 0 };
  m.st[s]++; m.pts--;
  if (mod(m.st.CON) > before.con) m.hpMax += m.level; // CON maior: PV retroativos, como em D&D
  const cast = CLASSES[m.cls].cast; if (cast && mod(m.st[cast]) > before.cast) m.mpMax += 1;
}
function autoSpend(m) { const prio = CLASSES[m.cls].prio; const cap = m.godly ? 9999 : 20; let guard = 500; while (m.pts > 0 && guard--) { const s = prio.find(x => m.st[x] < cap && (x === prio[0] || m.st[prio[0]] >= cap || m.st[x] < m.st[prio[0]] - 3)) || prio.find(x => m.st[x] < cap); if (!s) break; spendPoint(m, s); } }
// ---------- tesouros ----------
function tierFor(lv) { return lv <= 3 ? 1 : lv <= 6 ? 2 : lv <= 9 ? 3 : 4; }
function newGear(id) { G.gear = G.gear || []; const g = { uid: 'g' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), id }; G.gear.push(g); return g; }
function rollLoot(ch, train) {
  if (train && Math.random() > .3) return null; const C = CHAPTERS[ch]; const t = Math.min(4, tierFor(C.lv) + (C.boss && Math.random() < .35 ? 1 : 0));
  const cls = G.party.map(m => m.cls); const pool = Object.values(EQUIP).filter(e => !e.unique && e.tier === t && e.cls.some(c => cls.includes(c)));
  const e = pool[Math.floor(Math.random() * pool.length)]; return e ? newGear(e.id) : null;
}
function shopTier() { return Math.min(4, 1 + Math.floor((G.done || []).length / 6)); }
// ---------- telas do acampamento ----------
function gearLabel(e) { return `<b>${esc(e.nome)}</b> <small>(${bonusText(e.b) || 'sem bônus'})</small>`; }
function campMemberExtras(m, c) {
  const box = h('div', 'prog');
  const tal = talentsOf(m); if (tal.length) box.appendChild(h('div', 'mini', '✦ Talentos: ' + tal.map(([, n, b]) => `<span title="${esc(bonusText(b))}">${esc(n)}</span>`).join(' · ')));
  const gs = gearOf(m); box.appendChild(h('div', 'mini', '⚔ ' + (gs.length ? gs.map(e => esc(e.nome)).join(' · ') : 'Sem equipamentos — veja a aba Equipamento')));
  if (m.pts > 0) {
    box.appendChild(h('div', 'pts', `★ ${m.pts} ponto${m.pts > 1 ? 's' : ''} de atributo para distribuir`)); const row = h('div', 'ptrow');
    STATS.forEach(s => { const b = btn(`+${s} <small>${m.st[s]}</small>`, () => { spendPoint(m, s); saveGame(); camp('grupo'); }, 'mini-btn'); if (m.st[s] >= (m.godly ? 9999 : 20)) b.disabled = true; row.appendChild(b); });
    row.appendChild(btn('Automático', () => { autoSpend(m); saveGame(); camp('grupo'); }, 'mini-btn ghost')); box.appendChild(row);
  }
  (c.querySelector('.minfo') || c).appendChild(box);
}
function campEquip(wrap, sel) {
  G.gear = G.gear || []; wrap.appendChild(h('p', '', 'Toque num espaço para trocar o item. Cada personagem só usa o que combina com a sua classe.'));
  G.party.forEach((m, mi) => { m.eq = m.eq || {}; const r = h('div', 'member'); r.appendChild(spriteCanvas(memberRecipe(m), 1)); const info = h('div', 'minfo', `<b>${esc(m.name)}</b> <small>${CLASSES[m.cls].nome} • Nv ${m.level}</small>`);
    ['arma', 'armadura', 'acess'].forEach(slot => { const g = G.gear.find(x => x.uid === m.eq[slot]); const e = g && EQUIP[g.id];
      info.appendChild(btn(`${SLOT_NOME[slot]}: ${e ? gearLabel(e) : '<i>vazio</i>'}`, () => camp('equip', { mi, slot }), 'slot-btn' + (sel && sel.mi === mi && sel.slot === slot ? ' on' : ''))); });
    r.appendChild(info); wrap.appendChild(r);
    if (sel && sel.mi === mi) { const list = h('div', 'gear-list'); const cur = m.eq[sel.slot];
      const usedBy = uid => G.party.find(p => p.eq && Object.values(p.eq).includes(uid));
      const opts = G.gear.filter(g => EQUIP[g.id] && EQUIP[g.id].slot === sel.slot && EQUIP[g.id].cls.includes(m.cls));
      if (cur) list.appendChild(btn('Tirar o item', () => { delete m.eq[sel.slot]; saveGame(); camp('equip', sel); }, 'ghost'));
      if (!opts.length) list.appendChild(h('p', 'mini', 'Nenhum item compatível no inventário. Compre na Loja ou encontre nos baús dos chefes.'));
      opts.sort((a, b) => EQUIP[b.id].tier - EQUIP[a.id].tier).forEach(g => { const e = EQUIP[g.id], who = usedBy(g.uid); if (g.uid === cur) return;
        list.appendChild(btn(`${gearLabel(e)}${who ? ` <small>— com ${esc(who.name)}</small>` : ''}`, () => { if (who) { for (const k in who.eq) if (who.eq[k] === g.uid) delete who.eq[k]; } m.eq[sel.slot] = g.uid; sfx('select'); saveGame(); camp('equip', sel); })); });
      wrap.appendChild(list); }
  });
}
function shopGear(wrap) {
  const t = shopTier(); wrap.appendChild(h('h3', '', `Ferreiro e joalheiro <small>(itens até o nível ${t} de 4 — melhora conforme a campanha avança)</small>`));
  const cls = G.party.map(m => m.cls);
  Object.values(EQUIP).filter(e => !e.unique && e.tier <= t && e.tier >= Math.max(1, t - 1) && e.cls.some(c => cls.includes(c))).sort((a, b) => a.slot.localeCompare(b.slot) || a.tier - b.tier).forEach(e => {
    const r = h('div', 'shop'); const owned = (G.gear || []).filter(g => g.id === e.id).length; const quem = G.party.filter(m => e.cls.includes(m.cls)).map(m => m.name).join(', ');
    r.appendChild(h('div', '', `${gearLabel(e)} <small>• ${SLOT_NOME[e.slot]} • para: ${esc(quem)}${owned ? ` • você tem ${owned}` : ''}</small>`));
    const b = btn(`${e.preco} po`, () => { if (G.gold < e.preco) { toast('Ouro insuficiente'); return; } G.gold -= e.preco; newGear(e.id); sfx('coin'); toast(`${e.nome} comprado! Equipe na aba Equipamento.`); saveGame(); camp('loja'); }, 'ok'); if (G.gold < e.preco) b.disabled = true; r.appendChild(b); wrap.appendChild(r); });
}

// ---------- níveis de dificuldade: somam o mesmo valor a todos os status dos inimigos ----------
// (PV, CA, acerto, dano, CD das magias, resistências e iniciativa; o deslocamento não muda para ninguém ficar parado)
const DIFF = { facil: { d: -4, nome: 'Fácil', desc: 'Inimigos com −4 em todos os status' }, medio: { d: -2, nome: 'Médio', desc: 'Inimigos com −2 em todos os status' },
  dificil: { d: 0, nome: 'Difícil', desc: 'Inimigos como foram criados' }, infernal: { d: 3, nome: 'Infernal', desc: 'Inimigos com +3 em todos os status' } };
const DIFF_ORDER = ['facil', 'medio', 'dificil', 'infernal'];
function applyDiff(u) { const d = (DIFF[G.diff || 'dificil'] || DIFF.dificil).d; u.diffD = d; if (!d) return u;
  u.maxhp = Math.max(1, u.maxhp + d); u.hp = u.maxhp; u.ac = Math.max(5, u.ac + d); u.hit += d; u.dmgB = (u.dmgB || 0) + d; u.dc = (u.dc || 12) + d; u.initMod = (u.initMod || 0) + d; return u; }
const _makeEnemyBase = makeEnemy; makeEnemy = function (id, boost) { return applyDiff(_makeEnemyBase(id, boost)); };
const _makeShadowBase = makeShadow; makeShadow = function (m) { return applyDiff(_makeShadowBase(m)); };
