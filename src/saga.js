// ================= SISTEMAS DA SAGA REESCRITA =================
// Kael sai do grupo no espelho e pode voltar; Borin fica "fora do tempo" até ser resgatado; a Lâmina-Ponteiro.
eq('ponteiro', 'arma', 4, 'Lâmina-Ponteiro', { hit: 3, atk: 4, spell: 3, crit: 19 }, [...ALL_CLS, 'arauto'], 'weapon_regular_sword'); EQUIP.ponteiro.unique = 1;
MOURN.kael = 'Kael queria um mundo sem sobrenomes. Vamos construir esse mundo por ele.';
// quem está fora do tempo conta como ausente para as falas (o substituto fala no lugar)
const _adaptLineSaga = adaptLine;
adaptLine = function (sp, t) {
  const a = G.away || []; if (!a.length) return _adaptLineSaga(sp, t);
  const f = G.fallen; G.fallen = [...(f || []), ...a.map(x => ({ key: x.key }))];
  try { return _adaptLineSaga(sp, t); } finally { G.fallen = f; }
};
function leaveParty(k) {
  const m = G.party.find(p => p.key === k); if (!m) return null; G.party.splice(G.party.indexOf(m), 1);
  if (typeof S !== 'undefined' && S && S.units) { const u = S.units.find(u => u.member === m); if (u) { u.visible = false; S.units.splice(S.units.indexOf(u), 1); } }
  return JSON.parse(JSON.stringify(m));
}
function rejoinParty(m) { if (!m || inParty(m.key)) return; const target = avgLevel(); while (m.level < target) levelUp(m); m.xp = Math.max(m.xp, XP_LV[m.level]); autoSpend(m); m.eq = m.eq || {}; G.party.push(m); }
const _effectSaga = effect;
effect = async function (k) {
  const F = flagsOf();
  if (k === 'kaelLeave') { const m = leaveParty('kael'); if (m) { G.kaelM = m; F.kaelRival = true; } return; }
  if (k === 'kaelSpawn') { if (!G.kaelM) return; const u = makeShadow(G.kaelM); u.name = 'Kael'; u.key = 'kael_shadow'; u.boss = true; u.aura = '#e0b040'; await spawnFoe(u); return; }
  if (k === 'kaelRejoin') { if (G.kaelM) { const m = G.kaelM; m.eq = {}; rejoinParty(m); G.kaelM = null; } else addRecruit('kael'); toast('Kael voltou ao grupo!'); sfx('level'); return; }
  if (k.startsWith('away:')) { const key = k.slice(5); const m = leaveParty(key); if (m) { G.away = (G.away || []).filter(x => x.key !== key); G.away.push({ key, m }); F[key + 'Away'] = true; } return; }
  if (k.startsWith('back:')) { const key = k.slice(5); const a = (G.away || []).find(x => x.key === key); if (a) { G.away = G.away.filter(x => x !== a); rejoinParty(a.m); toast(`${a.m.name} voltou ao grupo!`); sfx('level'); } F[key + 'Away'] = false; return; }
  return _effectSaga(k);
};
// cidade da era "Sete Anos Depois"
HUBS.apos = { nome: 'Taverna da Resistência — Brisaclara, 1007', desc: 'Um porão cheio de mapas, velas e gente que se recusa a obedecer ao Regente.', npcs: [
  { k: 'tess', role: 'smith', lines: ['Sete anos forjando em segredo. Agora finalmente forjo às claras.'] },
  { k: 'brigida', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['Contrabando de poções para a resistência! Desconto para quem acordou de um cristal.'] },
  { k: 'veu', role: 'talk', lines: ['Cada sábio desperto deixa a ponte um pouco mais forte. Não perca tempo — por mais irônico que isso soe.', 'Os sete sábios: Selva, Noite, Céu, Profundezas, Amanhã, Coroa… e o Sino.'] },
] };
