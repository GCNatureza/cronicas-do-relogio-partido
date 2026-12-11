// ================= FÚRIA (aliado caído) E CONFIANÇA (inimigo derrotado) =================
// Fúria: enquanto houver companheiros caídos, os vivos causam +2 de dano por caído (até +6) e andam +1 casa por caído (até +2).
// Dura até o fim da batalha ou até o caído ser levantado com a Pena da Fênix.
function furyN(u) { if (!u || u.team !== 'A' || !u.member || u.ko || !S || !S.units) return 0; return S.units.filter(o => o.team === 'A' && o.member && o.ko && o.visible).length; }
function dmgBonusOf(u) { return Math.min(6, furyN(u) * 2) + (u.conf || 0); }
function furySync() {
  S.units.filter(o => o.team === 'A' && o.member && !o.ko && o.visible).forEach(o => {
    const want = Math.min(2, furyN(o)), had = o.furyMove || 0; if (want !== had) { o.move += want - had; o.furyMove = want; }
    if (want && !o._auraSaved) { o._auraSaved = 1; o._aura0 = o.aura; o.aura = '#ff4a30'; } else if (!want && o._auraSaved) { o._auraSaved = 0; o.aura = o._aura0; }
  });
}
function onAllyDown(t) {
  if (!t.member) return; furySync(); if (G.eggAlex && S.ch === 0 && t.member.key === 'hero') B.forceEnd = 'egg';
  S.units.filter(o => o.team === 'A' && o.member && !o.ko && o.visible).forEach(o => { const [sx, sy] = unitScreen(o); floatText(sx, sy - 52, 'Fúria!', '#ff5a3a', true); emit(sx, sy - 12, 16, { c: '#ff5030', sp: 1, vy: -.6, life: 34, s: 2 }); });
  if (typeof banner === 'function') banner(`Fúria! Vinguem ${t.name}!`, 'A');
}
function onAllyRevive(t) { if (!t.member) return; if (t.furyMove) { t.move -= t.furyMove; t.furyMove = 0; } if (t._auraSaved) { t._auraSaved = 0; t.aura = t._aura0; } furySync(); }
// Confiança: cada inimigo derrotado dá +1 no acerto, +1 de dano e +1 de CA (máximo 3) até o fim da batalha. Vale para heróis e monstros.
function gainConf(u) {
  if ((u.conf || 0) >= 3) return; u.conf = (u.conf || 0) + 1; u.ac += 1;
  const [sx, sy] = unitScreen(u); floatText(sx, sy - 58, u.conf === 3 ? 'Confiança máxima!' : 'Confiante!', '#ffd24a'); emit(sx, sy - 12, 12, { c: '#ffe070', sp: .8, vy: -.7, life: 30, s: 2 });
}
