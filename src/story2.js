// ================= EXPANSÃO DA HISTÓRIA =================
// Cidades com personagens (ferreiros, mercadores, quem dá missões, recrutáveis e um traidor), 8 missões secundárias,
// 4 histórias de companheiros, escolhas com consequência, 4 finais e um arco pós-jogo de 6 capítulos ("Além do Tempo").
ERAS.push({ id: 'alem', nome: 'Além do Tempo', sub: 'Depois do recomeço', cor: '#6a5a20' });
Object.assign(COMPANIONS, {
  varek: { name: 'Varek', race: 'tiefling', cls: 'bardo', gender: 'm', st: { FOR: 10, DES: 15, CON: 12, INT: 13, SAB: 10, CAR: 17 } },
  ravena: { name: 'Ravena', race: 'humano', cls: 'patrulheiro', gender: 'f', st: { FOR: 12, DES: 17, CON: 14, INT: 10, SAB: 14, CAR: 9 } },
  odo: { name: 'Frei Odo', race: 'meioorc', cls: 'clerigo', gender: 'm', st: { FOR: 15, DES: 10, CON: 15, INT: 9, SAB: 16, CAR: 11 } },
});
Object.assign(SPEAKERS, {
  varek: { name: 'Varek' }, ravena: { name: 'Ravena' }, odo: { name: 'Frei Odo' },
  tess: { name: 'Tess Martelo-Rubro', look: ['anao', 'guerreiro', 'f'] }, brigida: { name: 'Dona Brígida', look: ['humano', 'bardo', 'f'] }, hal: { name: 'Capitão Hal', look: ['humano', 'paladino', 'm'] },
  gorm: { name: 'Mestre Gorm', look: ['meioorc', 'guerreiro', 'm'] }, coveiro: { name: 'Coveiro Anselmo', look: ['humano', 'bruxo', 'm'] }, celeste: { name: 'Irmã Celeste', look: ['aasimar', 'clerigo', 'f'] },
  iara: { name: 'Xamã Iara', look: ['elfo', 'druida', 'f'] }, kuruk: { name: 'Kuruk', look: ['draconato', 'guerreiro', 'm'] }, batedor: { name: 'Batedor Tiko', look: ['goblin', 'patrulheiro', 'm'] },
  aurel: { name: 'Aurel, Forjador de Estrelas', look: ['aasimar', 'paladino', 'm'] }, lumi: { name: 'Lumi das Nuvens', look: ['elfo', 'mago', 'f'] },
  kragg: { name: 'Kragg', look: ['meioorc', 'monge', 'm'] }, nyssa: { name: 'Nyssa, a Mercadora', look: ['elfo', 'ladino', 'f'] },
  vera: { name: 'Engenheira Vera', look: ['humano', 'guerreiro', 'f'] }, sucata: { name: 'Sucateiro Bento', look: ['anao', 'ladino', 'm'] },
  nefira: { name: 'Néfira, a Tecelã do Vazio', look: ['tiefling', 'bruxo', 'f'], dark: 1 }, dravenR: { name: 'Draven', rec: 'm_guard' },
});
// monstros novos (a aparência vem da mesma montagem dos heróis)
Object.assign(MON, {
  mercenario: { lv: 3, nome: 'Mercenário', spr: 'guard', look: ['humano', 'guerreiro', 'm'], hp: 24, ac: 15, hit: 5, dmg: '1d10+3', move: 4, jump: 2, xp: 120, dex: 1, saves: 1 },
  lobo_alfa: { lv: 6, nome: 'Lobisomem Alfa', spr: 'wogol', hp: 95, ac: 15, hit: 7, dmg: '2d8+4', move: 6, jump: 3, xp: 900, dex: 3, boss: 1, scale: 1.45, aura: '#c04040' },
  serpente_rei: { lv: 8, nome: 'Serpente-Rei', spr: 'serpent', hp: 130, ac: 16, hit: 8, dmg: '2d10+4', range: 2, move: 4, jump: 2, xp: 1400, dex: 2, boss: 1, scale: 1.55, breath: '6d6', dc: 15, aura: '#40c060' },
  eco: { lv: 12, nome: 'Eco do Tempo', spr: 'ghost', hp: 60, ac: 16, hit: 9, dmg: '2d8+5', move: 5, jump: 4, xp: 700, dex: 3, ghost: 1, undead: 1 },
  tecelao: { lv: 12, nome: 'Tecelão do Vazio', spr: 'guard', look: ['elfo', 'bruxo', 'f'], dark: 1, hp: 70, ac: 16, hit: 9, dmg: '2d10+4', range: 4, move: 4, jump: 2, xp: 800, dex: 3, fx: 'dark' },
  nefira: { lv: 13, nome: 'Néfira, a Tecelã do Vazio', spr: 'guard', look: ['tiefling', 'bruxo', 'f'], dark: 1, hp: 280, ac: 18, hit: 10, dmg: '3d8+6', range: 3, move: 4, jump: 3, xp: 4000, dex: 3, boss: 1, scale: 1.6, warp: '4d8', dc: 17, stop: 1, rewind: 1, aura: '#8a40ff', fx: 'dark' },
});
MON.draven_volta = { ...MON.draven, lv: 12, nome: 'Draven, o Rancoroso', hp: 150, ac: 18, hit: 10, dmg: '2d10+6', boss: 0, xp: 1500 };

// ---------- personagens das cidades ----------
// role: smith (melhora equipamentos), shop (vende), quest (oferece missão), recruit (quer entrar no grupo), talk (conversa)
const HUBS = {
  presente: { nome: 'Brisaclara — Praça do Sino', desc: 'Lanternas apagadas, barracas reabrindo. A vila tenta seguir a vida enquanto o tempo racha.', npcs: [
    { k: 'tess', role: 'smith', lines: ['Martelo, bigorna e paciência. Traga o que tiver que eu deixo melhor.', 'Aço bom aguenta até goblin mordendo.'] },
    { k: 'brigida', role: 'shop', stock: ['pocao', 'eter', 'fenix'], lines: ['Poções frescas! Penas de fênix legítimas, com nota fiscal do pássaro!'] },
    { k: 'hal', role: 'quest', quest: 'hal', min: 2, offer: ['Bandidos tomaram a Estrada Velha. Roubam carroças e somem na floresta.', 'Minha guarda está desfalcada. Vocês aceitam limpar a estrada?'], wait: ['A Estrada Velha fica ao norte. Cuidado com o líder deles.'], thanks: ['A estrada está livre! Fiquem com isto — era a espada do meu pai.'], reward: 'espadaHal' },
    { k: 'varek', role: 'recruit', min: 2, until: 9, cost: 60, pitch: ['Ora, ora. Os heróis do sino! Varek, bardo, diplomata e o sujeito mais charmoso desta taverna.', 'Eu conheço cada atalho do reino. Por um pequeno adiantamento, sigo com vocês até o fim do mundo.'], joined: ['Sábia decisão. Vocês nem vão perceber que estou aqui… até precisarem.'] },
  ] },
  sombria: { nome: 'Corvo-Alto — Aldeia do Vale', desc: 'Casas de pedra escura, janelas trancadas, velas acesas o dia inteiro.', npcs: [
    { k: 'gorm', role: 'smith', lines: ['Aqui no vale, armadura fina é a diferença entre voltar para casa e virar vampiro.'] },
    { k: 'celeste', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['A Luz protege quem paga em dia. Brincadeira. Em parte.'] },
    { k: 'coveiro', role: 'quest', quest: 'coveiro', min: 5, offer: ['Toda noite o cemitério canta. Os mortos não estão em paz, e eu não durmo há semanas.', 'Façam eles calarem. Com respeito, se der.'], wait: ['O cemitério fica depois da ponte velha.'], thanks: ['Silêncio! Finalmente silêncio. Achei isto numa cova sem nome — é seu.'], reward: 'amuletoLuar' },
    { k: 'ravena', role: 'quest', quest: 'ravena', min: 6, offer: ['Sou Ravena. Caço o lobo que matou meu irmão. Ele não é um lobo comum: anda em duas pernas.', 'Sozinha eu não consigo. Me ajudem e eu sigo com vocês depois.'], wait: ['O covil fica na mata ao sul da mansão. Vou na frente.'], thanks: ['Está feito. Meu irmão pode descansar. Eu prometi, então vou junto.'] },
  ] },
  primordial: { nome: 'Tribo Sss\'tal — Clareira da Selva', desc: 'Cabanas sobre árvores gigantes e o cheiro doce de flores que não existem mais no presente.', npcs: [
    { k: 'kuruk', role: 'smith', lines: ['Obsidiana corta melhor que aço. Kuruk ensina o seu aço a cortar como obsidiana.'] },
    { k: 'iara', role: 'shop', stock: ['pocao', 'eter', 'elixir'], lines: ['Folhas, raízes e paciência. A selva cura quem sabe pedir.'] },
    { k: 'batedor', role: 'quest', quest: 'batedor', min: 9, offer: ['A Serpente-Rei fez ninho no rio. Os ovos vão chocar em três luas!', 'Se chocarem, a selva toda vira dela. Vocês vão lá antes?'], wait: ['O ninho fica rio acima. Sigam as cascas.'], thanks: ['Os ovos viraram pedra! A tribo inteira agradece. Tome, escama da própria rainha.'], reward: 'escamaSerpente' },
  ] },
  celeste: { nome: 'Porto das Nuvens', desc: 'Navios voadores ancorados em correntes de vento. Lá embaixo, só céu.', npcs: [
    { k: 'aurel', role: 'smith', lines: ['Forjo com a luz das estrelas que caem. É lento, mas o resultado brilha para sempre.'] },
    { k: 'lumi', role: 'quest', quest: 'lumi', min: 11, offer: ['Piratas do céu atacam nossas rotas no Arquipélago Flutuante.', 'Sem carga, o porto morre. Vocês podem afundar o navio deles?'], wait: ['O arquipélago fica a leste. Segurem o chapéu!'], thanks: ['As rotas estão livres! Estas botas eram do melhor capitão do porto. Agora são suas.'], reward: 'botasNuvem' },
    { k: 'odo', role: 'recruit', min: 11, cost: 0, pitch: ['Sou Frei Odo. Já fui saqueador, hoje sou só um velho que reza e cozinha.', 'Vi o que vocês fazem pelos outros. Deixem-me caminhar com vocês e curar quem cair pelo caminho.'], joined: ['Que a Luz nos guie. E que tenha sopa no acampamento.'] },
  ] },
  abaixo: { nome: 'Mercado Sombrio de Menzar', desc: 'Lanternas de fungo azul iluminam tendas onde tudo, absolutamente tudo, está à venda.', npcs: [
    { k: 'nyssa', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['Preços justos. Para quem tem luz do sol na pele, preços… criativos.'] },
    { k: 'kragg', role: 'quest', quest: 'kragg', min: 14, offer: ['A Matriarca tem prisioneiros da superfície nas minas. Minha filha está lá.', 'Eu sou um só. Vocês são muitos. Por favor.'], wait: ['As minas ficam além do lago negro.'], thanks: ['Minha filha está viva. Este anel abriu cada porta das minas — leve, vocês merecem mais.'], reward: 'anelSombra' },
    { k: 'kragg2', role: 'smith', name: 'Forja de Kragg', look: ['meioorc', 'monge', 'm'], lines: ['Quando não estou salvando a família, estou martelando. Traga o equipamento.'] },
  ] },
  futuro: { nome: 'Abrigo dos Sobreviventes', desc: 'Um bunker sob as ruínas. Crianças desenham árvores que nunca viram.', npcs: [
    { k: 'vera', role: 'smith', lines: ['Tudo aqui é sucata reaproveitada. Inclusive eu. Me dá isso que eu turbino.'] },
    { k: 'sucata', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['Achei, limpei, vendo. Não pergunto de onde veio, você não pergunta o preço.'] },
    { k: 'vera2', role: 'quest', quest: 'vera', min: 16, name: 'Engenheira Vera', look: ['humano', 'guerreiro', 'f'], offer: ['Existe uma estufa intacta no centro da cidade morta. Sementes de verdade!', 'Os autômatos de Eldrin guardam o lugar. Tragam as sementes e o futuro volta a ter verde.'], wait: ['A estufa fica sob a cúpula de vidro rachada.'], thanks: ['Sementes! Vocês trouxeram o futuro de volta. Este colar tem uma delas — nunca murcha.'], reward: 'colarSemente' },
  ] },
  fim: { nome: 'Acampamento entre as Eras', desc: 'Uma fogueira que arde fora do tempo. Viajantes de todas as eras se aquecem nela.', npcs: [
    { k: 'brigida', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['Não me pergunte como cheguei aqui. Comércio sempre encontra um caminho.'] },
    { k: 'tess', role: 'smith', lines: ['Fim dos tempos ou não, espada cega é espada cega.'] },
  ] },
  alem: { nome: 'Santuário de Eldrin', desc: 'Depois do recomeço, Eldrin ergueu um pequeno santuário onde o tempo é calmo.', npcs: [
    { k: 'eldrin', role: 'talk', lines: ['O tempo voltou a correr, mas algo puxa os fios por baixo. Uma tecelã… sinto as mãos dela em tudo.', 'Ela se chama Néfira. Fundou a Ordem da Ampulheta antes mesmo de eu nascer.', 'Fui eu que abri a porta para o Devorador. Mas foi ela quem o alimentou.'] },
    { k: 'aurel', role: 'smith', lines: ['Para o que vem aí, só luz de estrela segura.'] },
    { k: 'sucata', role: 'shop', stock: ['pocao', 'eter', 'fenix', 'elixir'], lines: ['Vim do futuro só para ver se o futuro deu certo. Até agora, tá meio torto.'] },
  ] },
};

// ---------- capítulos novos (sempre no fim da lista, para não mudar os números dos antigos) ----------
const ch = (o) => { CHAPTERS.push(Object.assign({ npcs: {}, bsong: 'battle', song: 'town' }, o)); return CHAPTERS.length - 1; };
// Missões secundárias
ch({ side: 1, after: 2, quest: 'hal', era: 'presente', lv: 3, nome: 'Os Bandidos da Estrada Velha', sub: 'Missão do Capitão Hal', theme: 'forest', seed: 261, gold: 220, mapPos: [45, 20],
  enemies: [['mercenario', 2], ['assass', 1]],
  intro: [['music', 'forest'], ['n', 'Carroças viradas, sacos rasgados, rastros de botas pesadas. A Estrada Velha virou terra de ninguém.'],
    ['s', 'borin', 'Bandidos. Nada de magia, nada de demônio. Só gente ruim mesmo. Quase sinto saudade.'],
    ['choice', 'Entre as árvores, uma emboscada se prepara.', [
      { t: 'Perceber a armadilha antes', stat: 'SAB', dc: 12, ok: [['n', 'Você vê o fio esticado no chão e o desarma. A emboscada perde a surpresa!'], ['eff', 'init']], no: [['n', 'Uma rede cai do alto! Vocês se soltam a tempo, mas cercados.']] },
      { t: 'Gritar que a guarda está chegando', stat: 'CAR', dc: 13, ok: [['n', 'Um dos bandidos acredita e foge correndo. Um a menos!'], ['eff', 'removeEnemy']], no: [['n', 'Risadas na floresta. Ninguém caiu nessa.']] }]],
    ['show', 'enemies'], ['music', 'battle'], ['s', 'hal', 'Não deixem nenhum escapar!']],
  outro: [['music', 'town'], ['n', 'Os bandidos que restam fogem. Entre os sacos roubados, a guarda reconhece o cofre da vila.'], ['n', 'Voltem a falar com o Capitão Hal em Brisaclara para receber a recompensa.']] });
ch({ side: 1, after: 5, quest: 'coveiro', era: 'sombria', lv: 5, nome: 'O Cemitério que Canta', sub: 'Missão do Coveiro', theme: 'gothic', seed: 271, song: 'crypt', gold: 340, mapPos: [35, 85],
  enemies: [['ghost', 2], ['esq', 2]],
  intro: [['music', 'crypt'], ['n', 'Uma melodia triste sobe das covas. Não há ninguém cantando. E, ao mesmo tempo, há centenas.'],
    ['choice', 'Uma das vozes chama pelo nome de alguém.', [
      { t: 'Responder com uma canção de ninar', stat: 'CAR', dc: 13, ok: [['n', 'Algumas vozes se acalmam e se calam. Os espíritos restantes ficam mais fracos.'], ['eff', 'removeEnemy']], no: [['n', 'As vozes gritam mais alto. Eles não querem canções — querem companhia.']] },
      { t: 'Procurar o túmulo de onde vem a canção', stat: 'INT', dc: 12, ok: [['n', 'Uma lápide quebrada sem nome. Vocês a endireitam e acendem uma vela. +1 Éter encontrado.'], ['eff', 'chest']], no: [['n', 'Todas as lápides parecem iguais no escuro.']] }]],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'crypt'], ['n', 'A canção termina numa última nota, quase um agradecimento. O cemitério dorme.'], ['n', 'O Coveiro Anselmo, em Corvo-Alto, vai querer saber.']] });
ch({ side: 1, after: 6, quest: 'ravena', era: 'sombria', lv: 6, nome: 'O Lobo de Ravena', sub: 'Missão de Ravena', theme: 'forest', seed: 281, song: 'forest', bsong: 'boss', gold: 380, mapPos: [60, 60],
  enemies: [['wogol', 2]], boss: 'lobo_alfa',
  intro: [['music', 'forest'], ['n', 'Pegadas enormes na lama, ossos roídos, árvores com marcas de garras na altura de um homem.'],
    ['s', 'ravena', 'É ele. O Alfa. Ele levou o meu irmão numa noite como esta.'],
    ['s', 'ravena', 'Prata nas flechas, coragem no peito. Se eu cair, terminem o trabalho.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', 'forest'], ['s', 'ravena', 'Acabou. Descanse, irmão.'], ['s', 'ravena', 'Eu prometi. A partir de hoje, minhas flechas são de vocês.'], ['eff', 'recruit:ravena']] });
ch({ side: 1, after: 9, quest: 'batedor', era: 'primordial', lv: 8, nome: 'O Ninho da Serpente-Rei', sub: 'Missão do Batedor Tiko', theme: 'jungle', seed: 291, song: 'forest', bsong: 'boss', gold: 600, mapPos: [35, 85],
  enemies: [['lizard', 2], ['lizshaman', 1]], boss: 'serpente_rei',
  intro: [['music', 'forest'], ['n', 'O rio cheira a enxofre. Ovos do tamanho de barris pulsam sob folhas podres.'],
    ['s', 'batedor', 'Ela está acordada! Ela está MUITO acordada!'],
    ['choice', 'A Serpente-Rei ergue a cabeça.', [
      { t: 'Quebrar os ovos primeiro', stat: 'FOR', dc: 13, ok: [['n', 'Os ovos se partem. A rainha urra e perde a calma — e a precisão.'], ['eff', 'bossWeak']], no: [['n', 'As cascas são duras como pedra. Agora ela está furiosa.']] },
      { t: 'Esconder-se na água e atacar de surpresa', stat: 'DES', dc: 13, ok: [['n', 'Vocês surgem do rio antes que ela perceba!'], ['eff', 'init']], no: [['n', 'A correnteza denuncia vocês.']] }]],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', 'forest'], ['n', 'Os ovos endurecem e viram pedra. A selva respira aliviada.'], ['n', 'O Batedor Tiko espera vocês na clareira da tribo.']] });
ch({ side: 1, after: 11, quest: 'lumi', era: 'celeste', lv: 9, nome: 'Piratas do Arquipélago', sub: 'Missão de Lumi das Nuvens', theme: 'sky', seed: 301, gold: 700, mapPos: [55, 85],
  enemies: [['pirate', 3], ['skypirate', 1]],
  intro: [['music', 'forest'], ['n', 'Ilhas flutuantes, pontes de corda e uma bandeira negra com uma ampulheta bordada.'],
    ['s', 'lumi', 'A ampulheta… esses piratas trabalham para a Ordem!'],
    ['show', 'enemies'], ['music', 'battle'], ['n', 'Ganchos voam. Os piratas abordam!']],
  outro: [['music', 'town'], ['n', 'O navio pirata despenca entre as nuvens. As rotas do porto estão livres.'], ['n', 'Lumi espera por vocês no Porto das Nuvens.']] });
ch({ side: 1, after: 14, quest: 'kragg', era: 'abaixo', lv: 10, nome: 'Os Escravos da Matriarca', sub: 'Missão de Kragg', theme: 'underdark', seed: 311, song: 'crypt', gold: 850, mapPos: [80, 25],
  enemies: [['drow', 3], ['drowp', 1]],
  intro: [['music', 'crypt'], ['n', 'Correntes, picaretas, e o som de gente cantando baixinho para não chorar.'],
    ['choice', 'Os guardas drow ainda não perceberam vocês.', [
      { t: 'Soltar os prisioneiros em silêncio', stat: 'DES', dc: 14, ok: [['n', 'As correntes caem. Os prisioneiros fogem pelos túneis — e um deles derruba um guarda no caminho!'], ['eff', 'removeEnemy']], no: [['n', 'Uma corrente bate na pedra. CLANG. Os guardas se viram.']] },
      { t: 'Atacar antes que deem o alarme', ok: [['eff', 'init'], ['n', 'Vocês avançam como sombras!']] }]],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'town'], ['n', 'Os prisioneiros sobem para a luz, alguns pela primeira vez em anos.'], ['n', 'Kragg está esperando no Mercado Sombrio.']] });
ch({ side: 1, after: 16, quest: 'vera', era: 'futuro', lv: 11, nome: 'O Último Jardim', sub: 'Missão da Engenheira Vera', theme: 'future', seed: 321, song: 'future', gold: 1000, mapPos: [50, 85],
  enemies: [['golem', 1], ['devil', 2], ['imp', 1]],
  intro: [['music', 'future'], ['n', 'Sob uma cúpula de vidro rachado, plantas verdes. As únicas do ano 2000.'],
    ['n', 'Entre elas, autômatos de Eldrin podam as folhas com cuidado. E demônios rondam do lado de fora, famintos.'],
    ['choice', 'Os autômatos não parecem hostis.', [
      { t: 'Mostrar o diário de Eldrin aos autômatos', stat: 'INT', dc: 13, ok: [['n', 'Os autômatos reconhecem a letra do mestre e se afastam. Só os demônios lutarão.'], ['eff', 'removeEnemy']], no: [['n', 'Os autômatos leem, processam… e entram em modo de defesa.']] },
      { t: 'Proteger as plantas a qualquer custo', ok: [['flag', 'jardim'], ['n', 'Vocês se posicionam entre as flores e os demônios.']] }]],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'ending'], ['flag', 'jardim'], ['n', 'Vocês enchem os bolsos de sementes. Pela primeira vez, o futuro tem cheiro de terra molhada.'], ['n', 'Vera vai querer ver isso.']] });
// O traidor
ch({ side: 1, after: 10, req: 'varekBetrayed', reqNot: 'varekDead', era: 'primordial', lv: 9, nome: 'O Preço da Traição', sub: 'Acerto de contas com Varek', theme: 'goldcity', seed: 331, song: 'crypt', bsong: 'boss', gold: 500, mapPos: [80, 80],
  enemies: [['mercenario', 3]],
  intro: [['music', 'crypt'], ['n', 'Pistas, moedas deixadas para trás, o perfume barato de sempre. Varek não sabe se esconder.'],
    ['s', 'varek', 'Vocês… me acharam. Claro que acharam. Vocês são insuportavelmente bons nisso.'],
    ['s', 'varek', 'A Ordem me pagou para vigiar vocês. Mas no fim, nem eles confiaram em mim. Contrataram estes aí para me calar.'],
    ['choice', 'Os mercenários cercam todos. Varek olha para vocês, perdido.', [
      { t: 'Perdoar Varek e lutar ao lado dele', stat: 'CAR', dc: 13, ok: [['flag', 'varekForgive'], ['s', 'varek', '…Ninguém nunca me deu uma segunda chance. Vocês não vão se arrepender. Prometo.']], no: [['s', 'varek', 'Perdão? Para mim? Não, não. Eu sei como isso termina.'], ['eff', 'varekSpawn'], ['n', 'Varek saca as adagas — contra vocês.']] },
      { t: 'Exigir o ouro de volta e acabar com isso', ok: [['eff', 'varekSpawn'], ['s', 'varek', 'Então é assim. Sem plateia, sem aplausos.']] }]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'town'], ['if', 'flag:varekForgive', [['s', 'varek', 'Devolvo o ouro. E as penas. E… obrigado.'], ['eff', 'varekRejoin'], ['flag', 'varekRedeemed']],
    [['n', 'Entre os pertences de Varek, o ouro roubado e uma carta da Ordem: "Elimine-o quando não for mais útil."'], ['eff', 'varekGold']]]] });
// Histórias dos companheiros
ch({ side: 1, after: 7, need: 'borin', era: 'presente', lv: 6, nome: 'A Forja do Avô', sub: 'História de Borin', theme: 'dungeon', seed: 341, song: 'crypt', bsong: 'boss', gold: 400, mapPos: [88, 60],
  enemies: [['golem', 1], ['orcm', 2]],
  intro: [['music', 'crypt'], ['s', 'borin', 'Esta montanha… é Pedra-Funda. A forja do meu avô Durin ficava aqui embaixo.'],
    ['s', 'borin', 'Ele dizia que o martelo dele cantava quando batia no aço certo. Eu nunca ouvi. Ele morreu antes.'],
    ['n', 'O salão da forja está tomado por orcs da Presa Rubra. E por um golem que ainda guarda a bigorna, fiel a um dono morto.'],
    ['choice', 'O golem ergue os punhos de pedra.', [
      { t: 'Borin fala com o golem em anão antigo', stat: 'SAB', dc: 12, ok: [['n', 'O golem reconhece o sangue de Durin e se ajoelha. Ele luta ao lado de vocês contra os orcs!'], ['eff', 'removeEnemy']], no: [['s', 'borin', 'Ele não me reconhece… Desculpe, velho amigo.']] },
      { t: 'Lutar com tudo', ok: [['s', 'borin', 'Pelo meu avô!']] }]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'ending'], ['n', 'No fundo da forja, coberto de pó, o martelo de Durin. Borin o levanta. O aço canta.'], ['s', 'borin', '…Eu ouvi, vovô. Eu ouvi.'], ['eff', 'give:marteloDurin']] });
ch({ side: 1, after: 8, need: 'lyra', era: 'primordial', lv: 7, nome: 'A Árvore-Mãe', sub: 'História de Lyra', theme: 'forest', seed: 351, song: 'forest', gold: 480, mapPos: [65, 78],
  enemies: [['orc', 2], ['xama', 1], ['lodo', 1]],
  intro: [['music', 'forest'], ['s', 'lyra', 'Esta árvore… minha avó dizia que todos os elfos de Pedravale nasceram de uma semente dela.'],
    ['s', 'lyra', 'Doze mil anos antes de mim. E está morrendo.'], ['n', 'Orcs ancestrais arrancam a casca para fazer lanças. Um xamã queima as raízes.'],
    ['choice', 'A árvore geme como uma pessoa.', [
      { t: 'Lyra canta para a árvore', stat: 'CAR', dc: 12, ok: [['n', 'As folhas brilham. Raízes saem do chão e prendem um dos orcs!'], ['eff', 'removeEnemy']], no: [['s', 'lyra', 'Ela não me ouve… ainda.']] },
      { t: 'Atacar o xamã antes de tudo', ok: [['eff', 'bossWeak'], ['n', 'Vocês avançam direto contra o fogo.']] }]],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'ending'], ['n', 'A Árvore-Mãe respira. Um galho se curva até Lyra e deixa cair um arco de madeira viva.'], ['s', 'lyra', 'Obrigada… vó.'], ['eff', 'give:arcoArvore']] });
ch({ side: 1, after: 16, need: 'mirela', era: 'futuro', lv: 11, nome: 'O Ano que Não Veio', sub: 'História de Mirela', theme: 'future', seed: 361, song: 'future', bsong: 'boss', gold: 950, mapPos: [85, 75],
  enemies: [['devil', 2], ['chort', 1], ['imp', 1]],
  intro: [['music', 'future'], ['s', 'mirela', 'Rua das Acácias, 42. Minha casa. Eu tinha nove anos quando o céu ficou vermelho.'],
    ['s', 'mirela', 'Meus pais me esconderam no porão e saíram para buscar ajuda. Nunca voltaram.'],
    ['n', 'No porão, uma caixa de música ainda toca, presa num laço de tempo. Demônios rondam, atraídos pela melodia.'],
    ['choice', 'Mirela segura a caixa de música.', [
      { t: 'Mirela usa a caixa para parar o tempo dos demônios', stat: 'INT', dc: 13, ok: [['n', 'A melodia congela um dos demônios no meio do salto!'], ['eff', 'removeEnemy']], no: [['s', 'mirela', 'Não… ela só sabe tocar.']] },
      { t: 'Proteger a casa com tudo', ok: [['s', 'mirela', 'Ninguém mais entra aqui.']] }]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'ending'], ['n', 'Dentro da caixa de música, um bilhete com a letra da mãe: "Se você ler isto, você sobreviveu. Era tudo o que importava."'],
    ['s', 'mirela', '…Eu sobrevivi, mãe. E não estou mais sozinha.'], ['eff', 'give:cajado2000']] });
ch({ side: 1, after: 12, need: 'alex', era: 'celeste', lv: 9, nome: 'O Julgamento dos Deuses', sub: 'História de Alex', theme: 'temple', seed: 371, song: 'ending', bsong: 'boss', gold: 800, mapPos: [85, 60],
  enemies: [['sentinela', 3], ['fireelem', 1]],
  intro: [['music', 'ending'], ['n', 'Um templo acima das nuvens. As estátuas têm o rosto de Alex.'],
    ['s', 'alex', 'Este é o Salão da Deusa do Tempo. Minha mãe. Ela me mandou para proteger vocês… e agora quer saber se eu me tornei humano demais.'],
    ['s', 'alex', 'Se eu falhar no julgamento, volto para os céus e nunca mais desço.'],
    ['choice', 'As sentinelas divinas se aproximam.', [
      { t: 'Alex se recusa a lutar sozinho e pede ajuda ao grupo', stat: 'SAB', dc: 11, ok: [['n', 'Uma voz ecoa no templo: "Ele aprendeu o que os deuses nunca aprendem: a pedir ajuda." Uma sentinela abaixa a lança.'], ['eff', 'removeEnemy']], no: [['n', 'As estátuas permanecem em silêncio.']] },
      { t: 'Provar a força do grupo', ok: [['s', 'alex', 'Então vamos mostrar a ela.']] }]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'ending'], ['n', 'A voz da Deusa do Tempo enche o salão: "Fique, meu filho. Seu lugar é entre eles."'], ['s', 'alex', 'Obrigado, mãe. Eu fico.'], ['eff', 'give:coroaDeuses']] });

// ---------- Pós-jogo: Além do Tempo ----------
ch({ era: 'alem', lv: 12, nome: 'Ecos no Festival', sub: 'Brisaclara, de novo', theme: 'village', seed: 381, song: 'town', bsong: 'battle', gold: 1200, mapPos: [15, 72],
  enemies: [['eco', 3], ['cult', 1]],
  intro: [['music', 'town'], ['n', 'Um ano depois do recomeço. Festival do Sino outra vez. Mas o sino toca… e o som vem de trás para a frente.'],
    ['s', 'eldrin', '{N}. Os ecos voltaram. Pedaços das linhas do tempo que apagamos estão escorrendo para cá.'],
    ['n', 'Na praça, figuras translúcidas repetem os mesmos passos de mil anos atrás — e se viram para vocês.'],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'title'], ['n', 'Os ecos se desfazem, mas deixam para trás um fio prateado, fino como cabelo, que some no céu.'],
    ['s', 'eldrin', 'Um fio do Tear… Alguém está costurando o tempo de volta do jeito antigo. Precisamos achar a Biblioteca Infinita.']] });
ch({ era: 'alem', lv: 12, nome: 'A Biblioteca Infinita', sub: 'Onde cada livro é um ano', theme: 'manor', seed: 391, song: 'crypt', gold: 1300, mapPos: [35, 38],
  enemies: [['eco', 2], ['tecelao', 1], ['ghost', 1]],
  intro: [['music', 'crypt'], ['n', 'Estantes até onde a vista alcança. Cada livro narra um ano de Valdoria. Muitos estão em branco.'],
    ['s', 'eldrin', 'Alguém está apagando as páginas. Não o futuro… o passado.'],
    ['choice', 'Um livro brilha sozinho numa estante alta.', [
      { t: 'Ler o livro brilhante', stat: 'INT', dc: 14, ok: [['n', 'Uma única linha: "Néfira fundou a Ordem para alimentar o Devorador. Agora que ele se foi, ela mesma vai devorar o tempo."'], ['eff', 'bossWeak']], no: [['n', 'As letras fogem da página como formigas.']] },
      { t: 'Esconder-se e observar', stat: 'DES', dc: 13, ok: [['n', 'Vocês veem um tecelão do vazio arrancando páginas. A surpresa é de vocês!'], ['eff', 'init']], no: [['n', 'Um livro cai. Todos os olhos da biblioteca se viram para vocês.']] }]],
    ['show', 'enemies'], ['music', 'battle']],
  outro: [['music', 'title'], ['n', 'Nas páginas que sobraram, um nome se repete: Néfira, a Tecelã do Vazio.'], ['s', 'eldrin', 'Ela está tecendo um tempo sem nenhum de nós. Primeiro apaga o passado, depois o presente.']] });
ch({ era: 'alem', lv: 13, nome: 'O Deserto das Horas', sub: 'Areia que já foi tempo', theme: 'goldcity', seed: 401, song: 'future', gold: 1400, mapPos: [55, 70],
  enemies: [['tecelao', 2], ['goldguard', 2]],
  intro: [['music', 'future'], ['n', 'Dunas douradas até o horizonte. Cada grão de areia é um segundo esquecido.'],
    ['n', 'Ampulhetas gigantes, enterradas pela metade, despejam areia para cima.'],
    ['show', 'enemies'], ['music', 'battle'], ['n', 'Guardiões de ouro se erguem da areia, comandados por tecelões.']],
  outro: [['music', 'title'], ['n', 'No centro do deserto, uma porta sem paredes. Do outro lado, uma cidade de gente que nunca nasceu.']] });
ch({ era: 'alem', lv: 13, nome: 'A Cidadela dos Não-Nascidos', sub: 'Quem poderia ter sido', theme: 'gothic', seed: 411, song: 'crypt', bsong: 'boss', gold: 1500, mapPos: [72, 30],
  enemies: [['eco', 2], ['tecelao', 1], ['vspawn', 2]],
  intro: [['music', 'crypt'], ['n', 'Ruas cheias de pessoas pálidas que nunca nasceram: filhos de escolhas que ninguém fez.'],
    ['if', 'flag:dravenJailed', [['n', 'Entre elas, uma figura de armadura conhecida. Os olhos queimam de ódio.'], ['s', 'dravenR', 'Lembram de mim? Vocês me deixaram apodrecer numa cela. Néfira me tirou de lá.'], ['eff', 'spawnDraven']],
      [['if', 'flag:dravenSpared', [['n', 'Um cavaleiro abre caminho entre os não-nascidos: Draven.'], ['s', 'dravenR', 'Vocês me deram uma vida. Esta cidadela não vai tirar a de vocês.'], ['eff', 'removeEnemy']], []]]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'title'], ['n', 'Os não-nascidos sussurram em coro: "O coração… ela está no coração do relógio."']] });
ch({ era: 'alem', lv: 13, nome: 'O Coração do Relógio', sub: 'O motor de todas as eras', theme: 'clockcity', seed: 421, song: 'future', bsong: 'boss', gold: 1600, mapPos: [86, 65],
  enemies: [['golem', 2], ['tecelao', 2]], boss: 'forjador',
  intro: [['music', 'future'], ['n', 'Engrenagens do tamanho de montanhas. No centro, um coração de cristal batendo devagar demais.'],
    ['s', 'eldrin', 'Se o coração parar, o tempo para de vez. Néfira quer arrancá-lo.'],
    ['choice', 'O guardião do coração desperta, corrompido por fios do vazio.', [
      { t: 'Cortar os fios que o controlam', stat: 'DES', dc: 14, ok: [['n', 'Alguns fios se rompem. O guardião hesita entre dois mestres.'], ['eff', 'bossWeak']], no: [['n', 'Os fios se enrolam nas suas mãos e queimam.']] },
      { t: 'Proteger o coração com o corpo', ok: [['n', 'Vocês fazem uma parede viva diante do cristal.']] }]],
    ['show', 'enemies'], ['music', 'boss']],
  outro: [['music', 'title'], ['n', 'O coração do relógio volta a bater no ritmo certo. Todos os fios do Tear tremem — e apontam para um único lugar.'],
    ['s', 'eldrin', 'O Tear do Vazio. Ela está lá. Esta é a última porta.']] });
ch({ era: 'alem', lv: 14, nome: 'O Tear do Vazio', sub: 'A última batalha', theme: 'devour', seed: 431, song: 'boss', bsong: 'boss', gold: 3000, mapPos: [50, 15],
  enemies: [['tecelao', 2], ['eco', 2]], boss: 'nefira',
  intro: [['music', 'boss'], ['n', 'Um tear do tamanho do céu. Nos fios, todas as vidas de Valdoria. Uma mulher de olhos vazios tece sem parar.'],
    ['s', 'nefira', 'Os heróis do sino. Vocês recomeçaram o tempo e acharam que ganharam.'],
    ['s', 'nefira', 'O tempo é um tecido. Eu só estou tirando os fios que sobram. E vocês, queridos, são fios que sobram.'],
    ['if', 'flag:varekRedeemed', [['s', 'varek', 'Néfira! Lembra de mim? O espião que você mandou matar? Hoje eu canto a sua derrota.']], []],
    ['if', 'flag:jardim', [['n', 'Das mãos do grupo escapam sementes do Último Jardim. Brotam no vazio e prendem os pés dos tecelões.'], ['eff', 'removeEnemy']], []],
    ['s', 'hero', 'Fios que sobram costuram coisas novas. Saia do tear, Néfira.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', null], ['s', 'nefira', 'Impossível… o tecido… está se costurando… sozinho…'], ['fx', 'flash'], ['fx', 'bell'], ['music', 'ending'],
    ['n', 'O Tear do Vazio se desfaz. Os fios voltam para as vidas de onde foram tirados.'],
    ['s', 'eldrin', 'Não existe tecelã capaz de desfazer amigos que se seguram uns nos outros.'],
    ['eff', 'ending2'], ['credits']] });

// ---------- escolhas com consequência nos capítulos antigos ----------
CHAPTERS[4].outro.push(['choice', 'Draven está de joelhos, desarmado. O que fazer com ele?', [
  { t: 'Poupar Draven e mandá-lo para o exílio', ok: [['flag', 'dravenSpared'], ['s', 'draven', '…Por quê? Eu teria matado vocês. Não vou esquecer isso.']] },
  { t: 'Entregá-lo à justiça do Rei', ok: [['flag', 'dravenJailed'], ['n', 'Os guardas levam Draven acorrentado. Ele lança um último olhar cheio de ódio.']] }]]);
{ const I = CHAPTERS[19].intro; const k = I.findIndex(c => c[0] === 'show'); I.splice(k + 1, 0, ['if', 'flag:dravenSpared', [['n', 'Passos ecoam na torre. Uma figura de armadura surge entre as engrenagens: Draven.'], ['s', 'dravenR', 'Eu disse que não ia esquecer. Vão em frente — eu seguro as sentinelas.'], ['eff', 'removeEnemy']], []]); }
// a traição de Varek acontece na Cidade de Ouro Perdida
CHAPTERS[9].intro.unshift(['if', 'party:varek', [
  ['s', 'varek', 'Que lugar lindo. Ouro, ouro e mais ouro. Sabe o que é mais lindo ainda? Um contrato bem pago.'],
  ['s', 'varek', 'Nada pessoal. A Ordem da Ampulheta paga melhor que a amizade. Sempre pagou.'],
  ['eff', 'varekBetray'], ['fx', 'shake'],
  ['n', 'Varek leva metade do ouro do grupo e uma Pena da Fênix — e se junta aos guardiões da cidade!']], []]);
CHAPTERS[9].outro.unshift(['if', 'flag:varekBetrayed', [['if', '!flag:varekDead', [['n', 'Quando a poeira baixa, Varek sumiu numa nuvem de fumaça — levando o ouro de vocês. As pegadas dele somem na selva…'], ['n', 'Uma nova missão apareceu no mapa: O Preço da Traição.']], []]], []]);
// final da saga: a escolha sobre o Cristal
{ const O = CHAPTERS[20].outro; const k = O.findIndex(c => c[0] === 's' && /Usem o Cristal/.test(c[2] || ''));
  const tail = O.splice(k + 1).filter(c => c[0] !== 'credits' && !(c[0] === 'n' && /FIM DO PRIMEIRO CICLO/.test(c[1] || '')));
  O.push(['choice', 'O Cristal de Cronos pulsa nas suas mãos. A escolha é sua.', [
    { t: 'Recomeçar o tempo — juntos', ok: [['flag', 'endRestart'], ...tail] },
    { t: 'Ficar fora do tempo como guardião das eras', ok: [['flag', 'endGuardian'],
      ['s', 'hero', 'Alguém precisa vigiar as rachaduras. Para que nenhum Devorador volte a entrar.'],
      ['s', 'eldrin', 'Você escolhe a solidão que eu escolhi. Mas, diferente de mim, você não vai esquecer por quê.'],
      ['map', 0, ['eldrin']], ['n', 'Brisaclara. O sino toca. No meio da festa, os amigos do herói olham para o céu e sentem saudade de alguém que não conseguem lembrar.']] }]]);
  O.push(['eff', 'ending'], ['credits'], ['n', 'Mas no silêncio depois do sino… algo começa a puxar os fios do tempo. Um novo arco se abre no mapa: ALÉM DO TEMPO.']); }
