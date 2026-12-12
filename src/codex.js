// ================= OS CADERNOS DE BRISACLARA =================
// Aba do acampamento com personagens conhecidos, o diário perdido de Eldrin, a lore desvendada e as escolhas que pesaram.
const PAGES = [
  'Dia 1 desta linha. O sino tocou pela milésima vez. Meu aprendiz não sabe, mas eu já vi este festival quatro mil vezes. Desta vez parto o Cristal antes que Ele chegue.',
  'Os sábios antigos forjaram o Cristal com sete pedaços de sete eras. Se eu o partir, cada pedaço volta para a sua era e o tempo congela. Em teoria.',
  'Vorgath, Valdrek, o sacerdote, Ignis, a Matriarca, Ignaroth, o Arauto. Eu não escolhi esses guardiões. Alguém os escolheu por mim. Quem?',
  'Na Sala dos Sábios existe uma OITAVA cadeira. Vazia, coberta de pó. Ninguém lembra de quem era. Sinto frio quando passo perto dela.',
  'Lembrei. A máquina de ver o futuro não foi ideia minha. Uma voz de mulher me ditou cada engrenagem em sonhos. Eu achei que fosse genialidade.',
  'A voz tem nome: Néfira. A oitava sábia. Quis tecer o tempo sozinha e os outros sete a prenderam no Tear do Vazio. O Devorador é a fome dela, solta no mundo.',
  'Se alguém ler isto: não confie em mim, nem em nenhum herói que lute sozinho. Os sete sábios venceram juntos. É a única coisa que sempre funcionou.',
];
const F_ = () => (G.flags || {}), D_ = i => (G.done || []).includes(i);
const BIOS = {
  eldrin: () => 'Mestre de {N}. ' + (D_(16) ? 'Foi Malakar, o Senhor do Tempo: viveu quatro mil linhas tentando consertar o erro de ter deixado o Devorador entrar. ' : 'Sumiu quando o sino parou. ') + (F_().oitava && (G.pages || []).length >= 5 ? 'Uma voz de mulher lhe ditou a máquina.' : ''),
  borin: () => 'Anão clérigo, o melhor amigo de {N}. ' + (F_().durin ? 'Neto de Durin, o ferreiro que refundiu o Sino de Brisaclara. ' : '') + (F_().borinAway ? 'Arrancado do tempo por Malakar. Ainda existe um instante em que está vivo.' : D_(44) ? 'Virou areia dourada e foi buscado de volta no instante exato.' : ''),
  lyra: () => 'Arqueira de Pedravale. ' + (F_().lyraLineage ? 'Descende da Xamã Iara, a Sábia da Selva.' : 'Fala pouco e erra menos ainda.'),
  mirela: () => 'Cronomante do ano 2000, veio do futuro em cinzas. ' + (F_().linaSaved ? 'Tataraneta de Lina Valtes, salva na Mansão Valdrek.' : ''),
  kael: () => F_().kaelRedeemed ? 'Amigo de infância de {N}. Virou Regente de Valdoria e voltou atrás quando reencontrou a irmã.' + (F_().kaelLate ? ' Precisou de uma segunda chance.' : '') : F_().kaelLost ? 'Escolheu a Tecelã até o fim.' : F_().kaelFled ? 'Fugiu com a Chave das Eras. A Crônica Real o chama de rei.' : F_().kaelRival ? 'Pulou no espelho atrás da irmã. Voltou mais velho, com raiva e com a ajuda de Malakar.' : 'Amigo de infância de {N}, plebeu, irmão de Nina. Sonha com um mundo sem sobrenomes.',
  nina: () => 'Irmã de Kael. Vendia pão doce no festival. ' + (D_(50) ? 'Era o Véu: a Sábia do Sino, a sétima.' : 'Caiu no espelho de Altamura.'),
  veu: () => D_(50) ? 'Era Nina o tempo todo.' : 'Guia mascarada que esperou {N} acordar do cristal. Diz que é a sétima sábia… talvez.',
  arquivista: () => 'Corina Valtes, arquivista real no ano 1300. Encontrou os Cadernos no porão do templo.' + (F_().linaSaved ? ' Descende de Lina.' : ''),
  lina: () => 'Menina do ano 600, neta da velha Ilsa. Tataravó de Mirela.',
  morvana: () => 'Duquesa de Altamura. "Uma plebeia não vale um trono." ' + (F_().morvanaSaved ? 'No novo tempo, foi salva por quem ela nem conhecia.' : F_().morvanaLeft ? 'No novo tempo, ninguém foi salvá-la.' : ''),
  draven: () => 'Capitão que traiu o Rei pela Ordem. ' + (F_().dravenSpared ? 'Foi poupado e pagou a dívida.' : F_().dravenJailed ? 'Foi preso e guardou rancor.' : ''),
  rei: () => 'Rei Aldric, levado ao ano 600 pelo espelho. ' + (D_(49) ? 'O Sábio da Coroa.' : ''),
  aldea: () => 'Velha Ilsa, do Vale Sem Sol. ' + (D_(47) ? 'A Sábia da Noite.' : ''),
  iara: () => 'Xamã da Era Primordial. ' + (D_(47) ? 'A Sábia da Selva.' : ''),
  rainha: () => 'Rainha Zelhara do Reino Celeste. ' + (D_(48) ? 'A Sábia do Céu.' : ''),
  kragg: () => 'Meio-orc de Menzar que resgatou a filha. ' + (D_(48) ? 'O Sábio das Profundezas.' : ''),
  vera: () => 'Engenheira do ano 2000. ' + (D_(49) ? 'A Sábia do Amanhã.' : ''),
  capita: () => 'Capitã Corvo-Negro, pirata do céu que rouba navios e séculos. Às vezes do lado certo, sempre pelo preço certo.',
  varek: () => F_().varekRedeemed ? 'Bardo, espião da Ordem, traidor… e perdoado.' : F_().varekBetrayed ? 'Bardo que vendeu o grupo para a Ordem da Ampulheta.' : 'Bardo charmoso de Brisaclara.',
  halvara: () => 'A Maga Louca. Construiu uma masmorra de trezentos andares e os primeiros andares da Biblioteca Infinita.',
  grimbo: () => 'O Bufão do Carnaval Goblin. O festival nunca acaba se você bagunçar o tempo direito.',
  vorgath: () => 'Necromante da Cripta de Ossos. Guardião do terceiro fragmento.', valdrek: () => 'Conde vampiro do ano 600. Tinha um contrato com a Senhora dos Fios.',
  sacerdote: () => 'Sumo-sacerdote do deus serpente. Guardião do quinto fragmento.', ignis: () => 'Senhor das Chamas. Os fios dela queimavam nele.',
  xyrel: () => 'Matriarca drow. Uma mulher sem rosto lhe ofereceu o contrato num sonho.', ignaroth: () => 'Demônio do ano 2000. Guardião do sétimo fragmento.',
  malakar: () => D_(16) ? 'O Senhor do Tempo. Era Eldrin, sob a máscara.' : 'O Senhor do Tempo. Ninguém sabe quem está sob a máscara.',
  devorador: () => 'O apetite do tempo. ' + ((G.pages || []).length >= 6 ? 'A fome de Néfira, solta no mundo.' : ''),
  nefira: () => 'A Tecelã do Vazio. A oitava sábia, presa há mil anos. Fundou a Ordem da Ampulheta.' + (inParty('alex') ? ' Irmã da Deusa do Tempo, tia de Alex.' : ''),
  ravena: () => 'Caçadora que vingou o irmão.', odo: () => 'Frei Odo, ex-saqueador que hoje reza e cozinha.', tess: () => 'Ferreira de Brisaclara.', alex: () => 'Arauto dos Deuses, filho da Deusa do Tempo.',
};
BIOS.dravenR = BIOS.draven;
const LORE = [
  ['A Crônica Real e os Cadernos', () => true, 'A história oficial dá a vitória à Coroa. Os Cadernos de Brisaclara contam quem realmente lutou.'],
  ['A Ordem da Ampulheta', () => D_(2), 'Fanáticos que "colhem" o tempo das pessoas. Servem ao Senhor do Tempo… e, por trás dele, à Senhora dos Fios.'],
  ['A Oitava Cadeira', () => F_().oitava || (G.pages || []).length >= 4, 'Todas as lendas falam de sete sábios. A pedra do templo serpente mostra oito. O rosto da oitava foi raspado.'],
  ['Os Sete Sábios', () => D_(46), 'Selva, Noite, Céu, Profundezas, Amanhã, Coroa e Sino. Herdeiros dos que forjaram o Cristal. Juntos erguem a Ponte dos Sete.'],
  ['O Devorador de Eras', () => D_(16), 'Entrou pela máquina de Eldrin no ano 1999. Se alimenta de tempo.'],
  ['O Tear do Vazio', () => (G.pages || []).length >= 6, 'A prisão onde os sete sábios trancaram Néfira. De lá, ela tece sonhos.'],
  ['O Sino de Durin', () => F_().durin, 'O Sino de Brisaclara foi refundido por Durin, avô de Borin. Bate no ritmo do coração do relógio.'],
  ['A linhagem de Lina', () => F_().linaSaved, 'Lina Valtes, do ano 600 → Mirela, do ano 2000 → e Corina Valtes, a arquivista.'],
];
function choicesList() {
  const F = F_(), L = [];
  if (F.dravenSpared) L.push('Poupou Draven no castelo.'); if (F.dravenJailed) L.push('Entregou Draven à justiça.');
  if (F.linaSaved) L.push('Salvou Lina, a tataravó de Mirela.');
  if (F.varekRedeemed) L.push('Perdoou Varek.'); else if (F.varekDead) L.push('Não perdoou Varek.');
  if (D_(44) && F.borinAway === false) L.push('Buscou Borin no instante roubado.');
  if (F.kaelRedeemed) L.push(F.kaelLate ? 'Deu a Kael uma segunda chance na Cidadela.' : 'Nina trouxe Kael de volta no salão do trono.'); else if (F.kaelLost) L.push('Kael escolheu a Tecelã.'); else if (F.kaelFled) L.push('Kael fugiu com a Chave das Eras.');
  if (F.endRestart) L.push('Recomeçou o tempo junto dos amigos.'); if (F.endGuardian) L.push('Ficou fora do tempo como guardião.');
  if (F.morvanaSaved) L.push('Salvou a Duquesa Morvana dos ecos.'); if (F.morvanaLeft) L.push('Deixou Morvana à própria sorte.');
  if (F.jardim) L.push('Salvou as sementes do Último Jardim.');
  (G.fallen || []).forEach(f => L.push(`Perdeu ${f.name} para sempre.`));
  return L;
}
function codexHTML() {
  const met = Object.keys(G.met || {}).filter(k => BIOS[k] && SPEAKERS[k]);
  const pages = (G.pages || []).slice().sort((a, b) => a - b);
  const lore = LORE.filter(l => l[1]()); const ch = choicesList();
  return `<div class="codex"><h3>📜 Diário perdido de Eldrin — ${pages.length}/7 páginas</h3>${pages.length ? pages.map(n => `<p class="npc-line"><b>Página ${n}.</b> “${esc(PAGES[n - 1])}”</p>`).join('') : '<p class="hint">As páginas estão espalhadas junto com os fragmentos do Cristal.</p>'}
    <h3>🕯 O que se sabe</h3>${lore.map(l => `<p><b>${esc(l[0])}.</b> ${esc(l[2])}</p>`).join('')}
    <h3>👥 Personagens (${met.length})</h3>${met.map(k => `<p><b>${esc(SPEAKERS[k].name)}</b> — ${esc(fmt(BIOS[k]()))}</p>`).join('') || '<p class="hint">Ninguém ainda.</p>'}
    <h3>⚖ Escolhas que pesaram</h3>${ch.length ? '<ul>' + ch.map(c => `<li>${esc(c)}</li>`).join('') + '</ul>' : '<p class="hint">Nenhuma ainda.</p>'}</div>`;
}
// aba nova no acampamento
const _campC = camp;
camp = function (tab = 'grupo', sel) {
  _campC(tab === 'cadernos' ? 'grupo' : tab, sel);
  const w = document.querySelector('#screen .camp'); if (!w) return; const seg = w.querySelector('.seg');
  if (seg) { const b = btn('📖 Cadernos', () => camp('cadernos'), tab === 'cadernos' ? 'on' : ''); seg.appendChild(b); if (tab === 'cadernos') seg.querySelectorAll('button').forEach(x => { if (x !== b) x.classList.remove('on'); }); }
  if (tab === 'cadernos') { const kids = [...w.children]; const back = kids[kids.length - 1]; kids.forEach(k => { if (k !== seg && k !== back && k.tagName !== 'H2') k.remove(); }); const d = h('div', ''); d.innerHTML = codexHTML(); w.insertBefore(d, back); }
};
// registrar quem já apareceu na história
const _sayC = say;
say = function (k, t) { if (k && typeof k === 'string' && k !== 'tip' && k !== 'hero' && k[0] !== '@' && typeof G !== 'undefined') (G.met = G.met || {})[k] = 1; return _sayC.apply(this, arguments); };
// condições novas no roteiro: done:N
const _condC = cond;
cond = function (c) { const neg = c[0] === '!'; const s = neg ? c.slice(1) : c; if (s.startsWith('done:')) { const r = (G.done || []).includes(+s.slice(5)); return neg ? !r : r; } return _condC(c); };
// personagens da cidade que só aparecem com uma escolha feita
const _npcVisibleC = npcVisible;
npcVisible = function (n) { if (n.flag && !F_()[n.flag]) return false; return _npcVisibleC(n); };
HUBS.apos.npcs.push({ k: 'varek', role: 'talk', flag: 'varekRedeemed', lines: ['Bem-vindo de volta, dorminhoco! Eu cuido da taverna da resistência. Sim, eu. Ironia é o meu instrumento favorito.', 'A Ordem me pagava para espionar. Agora eu espiono a Ordem de graça. Muito mais divertido.'] });
HUBS.apos.npcs.push({ k: 'dravenR', name: 'Draven', role: 'talk', flag: 'dravenSpared', look: ['humano', 'guerreiro', 'm'], lines: ['Treino os rebeldes à noite. Primeiro ensino a poupar. Depois a lutar.'] });
// efeitos novos
const _effectC = effect;
effect = async function (k) {
  if (k.startsWith('page:')) { const n = +k.slice(5); G.pages = G.pages || []; if (!G.pages.includes(n)) { G.pages.push(n); toast(`📜 Página ${n} do diário de Eldrin (veja nos Cadernos)`); sfx('coin'); } return; }
  if (k === 'kaelEcho') { const m = G.party.find(p => p.key === 'kael') || G.kaelM; if (!m) return; const u = makeShadow(m); u.name = 'Regente Kael (eco)'; u.key = 'kael_echo'; u.aura = '#e0b040'; await spawnFoe(u); return; }
  return _effectC(k);
};
