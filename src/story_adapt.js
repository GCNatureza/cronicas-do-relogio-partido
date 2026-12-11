// ================= MORTE PERMANENTE E HISTÓRIA QUE SE ADAPTA =================
// Quem termina uma batalha caído (sem ser revivido) deixa o grupo para sempre.
// As falas de quem morreu passam para outro membro vivo, são reescritas ou deixam de existir.
const COMP_KEYS = ['borin', 'lyra', 'mirela'];
const gone = k => (G.fallen || []).some(f => f.key === k);
const inParty = k => G.party.some(m => m.key === k);
// substituto para uma fala: outro companheiro vivo; senão outro herói do grupo; senão o líder
function substitute(orig) {
  for (const k of ['borin', 'mirela', 'lyra']) if (k !== orig && inParty(k)) return k;
  const i = G.party.findIndex((m, j) => j > 0 && !COMP_KEYS.includes(m.key)); return i > 0 ? '@' + i : 'hero';
}
// need: quem precisa estar vivo para a fala original fazer sentido (padrão: quem fala)
// alt: [quem fala, texto] para a versão adaptada ('any' = substituto, null = narrador); alt: null = a fala some
const ADAPT = {
  // Festival do Sino (Borin pode cair na primeira batalha)
  'Os goblins vieram da Floresta Sussurrante. Se seguirmos o rastro, achamos o resto. Eu vou com você, {N}.': { alt: ['any', 'Os goblins vieram da Floresta Sussurrante. Se seguirmos o rastro, achamos o resto.'] },
  // Floresta Sussurrante
  'Não gosto disso. As árvores estão… sussurrando o seu nome, {N}.': { alt: ['any', 'Não gosto disso. As árvores estão… sussurrando.'] },
  'Parados aí. Mais um passo e minha flecha atravessa esse chapéu de anão.': { need: ['borin'], alt: ['lyra', 'Parados aí. Mais um passo e minha flecha atravessa vocês.'] },
  'Ei! O chapéu é sagrado!': { alt: null },
  'Os espíritos estão livres. E aqui está a sua pedra brilhante.': { alt: [null, 'Os espíritos da floresta estão livres. Entre os orcs caídos brilha a pedra que Lyra procurava: um fragmento do cristal.'] },
  'O xamã falou de um tal "Senhor do Tempo"… e de Pedravale. É a minha aldeia. Faz três dias que ninguém de lá responde aos sinais.': { alt: [null, 'Antes de fugir, o xamã gritou o nome de um tal "Senhor do Tempo"… e de Pedravale, a aldeia de Lyra. Faz três dias que ninguém de lá responde aos sinais.'] },
  'Eu vou junto. Alguém precisa garantir que vocês não morram no primeiro buraco.': { alt: null },
  'Isso foi… carinho? Acho que foi carinho.': { need: ['borin', 'lyra'], alt: null },
  // Pedravale
  'Mãe? Pai?! …Ninguém. Nem os cães.': { alt: [null, 'Pedravale, a aldeia de Lyra, está vazia. Nem os cães latem. Ela daria tudo para estar aqui agora.'] },
  'DEVOLVA A MINHA FAMÍLIA!': { alt: ['any', 'Devolva as pessoas desta aldeia! Por Lyra!'] },
  'Mãe! …Vocês estão bem. Vocês estão bem.': { alt: [null, 'Os aldeões de Pedravale estão livres. Uma mulher pergunta pela filha, Lyra. O silêncio do grupo responde por todos.'] },
  '{N}… obrigada. De verdade. Para onde vocês forem, eu vou.': { alt: null },
  // Cripta de Ossos (Mirela pode cair na batalha em que entra)
  'Escutem: os fragmentos não caíram só neste tempo. Cada um que encontramos abre uma porta para outra era — e eu sinto a próxima.': { alt: [null, 'Nas anotações que Mirela deixou, uma certeza: os fragmentos não caíram só neste tempo. Cada um que encontrarem abre uma porta para outra era.'] },
  // Rei Desaparecido
  'Ano 600. A Era Sombria. As histórias que minha avó contava para eu não sair à noite.': { alt: ['any', 'Ano 600. A Era Sombria. As histórias que contam para as crianças não saírem à noite.'] },
  // Selva e Cidade de Ouro
  'Estou suando dentro da barba. Isso devia ser proibido.': { alt: null },
  'E a maldição sai de lá. Consigo sentir. Como uma ferida aberta no tempo.': { alt: ['any', 'E a maldição sai de lá. Dá para sentir no ar. Como uma ferida aberta no tempo.'] },
  'Eu morri. Eu morri e isso é o paraíso dos anões.': { alt: null },
  'Não toque em NADA, Borin.': { need: ['borin', 'lyra'], alt: null },
  'Lyra reconhece as folhas certas. Vocês preparam remédios. +2 Poções.': { need: ['lyra'], alt: [null, 'Vocês reconhecem as folhas certas, do jeito que Lyra ensinou. Vocês preparam remédios. +2 Poções.'] },
  // Navio Celeste
  'Eu não gosto de altura. Eu não gosto de navio. Eu definitivamente não gosto de navio NAS ALTURAS.': { alt: null },
  // Subterrâneo e Abismo
  'Elfos… da escuridão. Minha mãe dizia que eram só histórias.': { alt: ['any', 'Elfos… da escuridão. Eu pensava que eram só histórias.'] },
  'É uma rachadura no tempo. Ela leva ao ano 2000. Ao meu ano.': { alt: ['any', 'É uma rachadura no tempo. Ela leva ao ano 2000. Ao ano de Mirela.'] },
  'Chegamos. Ano 2000. …Casa.': { alt: [null, 'Ano 2000. A casa de Mirela. Ela atravessou séculos para salvar este lugar, e não está aqui para vê-lo.'] },
  // Ruínas do Amanhã
  'Bem-vindos ao meu lar. O Devorador de Eras chegou no ano 1999. Ninguém sabe de onde veio.': { alt: ['any', 'Então este é o lar de Mirela. Pelas anotações dela, o Devorador de Eras chegou no ano 1999. Ninguém sabe de onde veio.'] },
  'Essa máscara… {N}… é o Mestre Eldrin!': { alt: ['any', 'Essa máscara… é o Mestre Eldrin!'] },
  'Aqui o chamam de MALAKAR, o Senhor do Tempo. Ele tentou voltar no tempo para salvar o mundo do Devorador. E falhou. Milhares de vezes.': { alt: [null, 'Um registro nas ruínas conta: aqui o chamam de MALAKAR, o Senhor do Tempo. Ele tentou voltar no tempo para salvar o mundo do Devorador. E falhou. Milhares de vezes.'] },
  'A cada tentativa, ele quebra um pouco mais o tempo. Partir o Cristal foi a última delas.': { alt: [null, 'A cada tentativa, ele quebrou um pouco mais o tempo. Partir o Cristal foi a última delas.'] },
  'Só existe uma forja capaz disso: a Cidade das Engrenagens, o antigo laboratório de Eldrin. Ela foi tomada pelas máquinas dele.': { alt: [null, 'Os fragmentos reunidos brilham e apontam para um único lugar: a Cidade das Engrenagens, o antigo laboratório de Eldrin, tomado pelas máquinas dele.'] },
  // Cidade das Engrenagens
  'Eldrin me ensinou a ler. A rezar. A rir. Se existe uma chance de trazê-lo de volta… eu quero tentar.': { alt: ['any', 'Eldrin ensinou Borin a ler, a rezar, a rir. Se existe uma chance de trazê-lo de volta… temos que tentar. Por Borin também.'] },
  'E se não existir?': { need: ['lyra'], alt: ['any', 'E se não existir?'] },
  // Guerra Temporal
  'Esse aí sou EU? Eu sou bonito assim mesmo?': { alt: null },
  // Batalha final
  'Por Pedravale.': { alt: ['any', 'Por Lyra. E por Pedravale.'] },
  'Pelo ano 2000.': { alt: ['any', 'Por Mirela. Pelo ano 2000.'] },
  'Que comece a última batalha. E que ela seja contada por mil anos!': { alt: ['any', 'Que comece a última batalha. Por Borin. E que ela seja contada por mil anos!'] },
  // Final (o sino toca de novo)
  '{N}! Finalmente! Achei que você ia perder o badalar do sino de novo. Ha!': { alt: [null, 'O sino toca. Por um instante, no meio da multidão, parece ouvir-se a risada de Borin.'] },
  'Calma, Borin. Meu aprendiz sempre chega quando precisa chegar.': { need: ['borin'], alt: ['eldrin', 'Meu aprendiz sempre chega quando precisa chegar.'] },
  '(Ano 2000… agora vai ter pássaros.)': { alt: null },
  'E então, {N}? Para onde vamos agora?': { alt: ['any', 'E agora? Para onde vamos?'] },
  // Missões secundárias
  'Finalmente alguém do meu tamanho de personalidade.': { alt: null },
};
// devolve [quem fala, texto] já adaptado, ou null se a fala não deve acontecer
function adaptLine(sp, text) {
  const r = ADAPT[text]; const need = (r && r.need) || (COMP_KEYS.includes(sp) ? [sp] : []);
  if (!need.some(gone)) return [sp, text];
  if (r && 'alt' in r) { if (!r.alt) return null; const [s2, t2] = r.alt; return [s2 === 'any' ? substitute(sp) : s2, t2]; }
  return COMP_KEYS.includes(sp) ? [substitute(sp), text] : [sp, text];
}
// luto: no capítulo seguinte à morte, o grupo se lembra de quem caiu
const MOURN = {
  borin: 'Vou erguer uma caneca por você, Borin. Toda noite. Do jeito que você gostava.',
  lyra: 'Ainda escuto os passos da Lyra atrás de mim. Sempre um pouco à frente, na verdade.',
  mirela: 'Mirela atravessou mil anos para nos salvar. Não vamos desperdiçar isso.',
};
async function mourning() {
  const list = (G.fallen || []).filter(f => !f.mourned); if (!list.length) return;
  for (const f of list) {
    f.mourned = true; await say(null, `${f.name} não está mais entre vocês. O grupo segue em silêncio por um tempo.`);
    const who = substitute(f.key); if (G.party.length > 1 || who !== 'hero') await say(who, MOURN[f.key] || `Descanse, ${f.name}. Vamos terminar o que começamos — por você também.`);
  }
}
// tira do grupo quem terminou a batalha caído
function applyPermadeath(ch) {
  const dead = S.units.filter(u => u.team === 'A' && u.member && u.ko && G.party.includes(u.member)).map(u => u.member);
  const leader = hero(); G.fallen = G.fallen || [];
  dead.forEach(m => { G.party.splice(G.party.indexOf(m), 1); G.fallen.push({ key: m.key, name: m.name, race: m.race, cls: m.cls, level: m.level, ch, owner: m.owner || null, rec: memberRecipe(m), mourned: false }); });
  if (dead.includes(leader) && hero()) toast(`${hero().name} agora lidera o grupo.`);
  return dead;
}
function memorialHTML() {
  const f = G.fallen || []; if (!f.length) return '';
  return `<div class="memorial"><h3>⚰ Memorial</h3>${f.map(x => `<div class="res-row fallen"><img src="${portrait(x.rec, 40)}"><div><b>${esc(x.name)}</b> — ${esc(RACES[x.race] ? RACES[x.race].nome : '')} ${esc(CLASSES[x.cls] ? CLASSES[x.cls].nome : '')}, nível ${x.level}<br><small>Caiu em: ${esc(CHAPTERS[x.ch] ? CHAPTERS[x.ch].nome : '')}</small></div></div>`).join('')}</div>`;
}

// ---------- FIM DE JOGO: o herói criado pelo jogador morreu ----------
function freshGame() { Object.assign(G, { ver: 2, party: [], gold: 0, items: { pocao: 2, eter: 1, fenix: 0, elixir: 0 }, chapter: 0, done: [], fallen: [], seen: {}, gear: [], diff: G.diff || 'medio' }); }
async function gameOver(ch, m) {
  playSong('crypt'); await bigBanner('FIM DE JOGO', 'lose'); hud(false);
  const nome = m ? m.name : 'O herói', titulo = m && m.gender === 'f' ? 'a heroína' : 'o herói';
  await say(null, `${nome} caiu e não se levanta mais. Sem ${titulo} do sino, o Cristal de Cronos nunca será reunido.`);
  await say(null, 'As eras se desfazem uma a uma, como areia escorrendo de uma ampulheta quebrada. Esta linha do tempo chegou ao fim.');
  const feitos = (G.done || []).length, rec = m ? memberRecipe(m) : null; const caidos = [m, ...(G.party || []).filter(x => x !== m)];
  const fallen = (G.fallen || []).slice();
  freshGame(); try { localStorage.removeItem(SAVE_KEY); } catch (e) {} if (typeof isHost === 'function' && isHost()) { saveTableDB(); netMenu('Fim de jogo. O herói principal caiu — a aventura recomeça do zero.'); }
  const s = screen(`<h2 class="red">Fim de jogo</h2>${rec ? `<div class="res-row fallen"><img src="${portrait(rec, 48)}"><div><b>⚰ ${esc(nome)}</b> — ${m ? `${esc(RACES[m.race].nome)} ${esc(CLASSES[m.cls].nome)}, nível ${m.level}` : ''}<br><small>Caiu em: ${esc(CHAPTERS[ch].nome)}</small></div></div>` : ''}
    <p>Capítulos concluídos: <b>${feitos}</b></p>${fallen.length ? `<p><small>Tombaram antes: ${fallen.map(f => esc(f.name)).join(', ')}</small></p>` : ''}
    <p>O jogo salvo foi apagado. Toda linha do tempo pode começar de novo — mas desta vez, do zero.</p>`, 'panel-sc');
  s.appendChild(btn('Começar do zero ▶', () => titleScreen(), 'ok big'));
}
