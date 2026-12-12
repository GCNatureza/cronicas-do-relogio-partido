// ================= REESCRITA DA SAGA =================
// Quatro fios novos tecidos na campanha (personagens e nomes próprios):
//  1) Kael, o amigo de infância plebeu que vira rival — e a Crônica Real que apaga o herói (narrada pela arquivista Corina Valtes)
//  2) Sacrifício e resgate — Borin é arrancado do tempo por Malakar e o grupo volta ao instante exato para buscá-lo
//  3) Sete anos depois — o herói fica selado no Sino, acorda num reino dominado e desperta seis sábios, um por era; o Véu revela quem é
//  4) Paradoxos — a tataravó de Mirela, a Lâmina-Ponteiro consertada em outra era, um boneco de areia no lugar de Borin
ERAS.splice(ERAS.findIndex(e => e.id === 'fim'), 0, { id: 'apos', nome: 'Sete Anos Depois', sub: 'Ano 1007 do Sino', cor: '#5a4a3a' });
COMPANIONS.kael = { name: 'Kael', race: 'humano', cls: 'ladino', gender: 'm', st: { FOR: 12, DES: 16, CON: 13, INT: 12, SAB: 10, CAR: 15 } };
Object.assign(SPEAKERS, {
  kael: { name: 'Kael', spr: 'knight_m' },
  nina: { name: 'Nina', spr: 'elf_f', look: ['humano', 'bardo', 'f'] },
  veu: { name: 'O Véu', spr: 'elf_f', look: ['elfo', 'ladino', 'f'], dark: 1 },
  arquivista: { name: 'Corina Valtes, arquivista', spr: 'wizzard_f', look: ['humano', 'mago', 'f'] },
  lina: { name: 'Lina', spr: 'elf_f', look: ['humano', 'druida', 'f'] },
  regente: { name: 'Regente Kael', spr: 'knight_m', look: ['humano', 'ladino', 'm'], dark: 1 },
});
Object.assign(MON, {
  guarda_regente: { lv: 10, nome: 'Guarda do Regente', spr: 'guard', look: ['humano', 'guerreiro', 'm'], hp: 52, ac: 17, hit: 8, dmg: '2d8+4', move: 4, jump: 2, xp: 500, dex: 1, saves: 1 },
  kael_regente: { lv: 11, nome: 'Regente Kael', spr: 'guard', look: ['humano', 'ladino', 'm'], dark: 1, hp: 210, ac: 18, hit: 10, dmg: '3d6+6', move: 5, jump: 3, xp: 3000, dex: 4, boss: 1, scale: 1.4, aura: '#e0b040', warp: '4d6', dc: 16 },
});
MON.morvana_regente = { ...MON.rivalmage, lv: 11, nome: 'Regente Morvana', hp: 200, ac: 17, hit: 10, dmg: '3d8+4', xp: 3000, boss: 1, scale: 1.4, aura: '#c040a0', warp: '4d8', dc: 16 };

// ---------- ajudas para costurar falas nos capítulos que já existem ----------
const at = (arr, pred) => { const k = arr.findIndex(c => typeof pred === 'function' ? pred(c) : (c[1] === pred || c[2] === pred)); if (k < 0) console.warn('trecho não achado', pred); return k; };
const insAfter = (arr, pred, cmds) => { const k = at(arr, pred); arr.splice(k + 1, 0, ...cmds); };
const insBefore = (arr, pred, cmds) => { const k = at(arr, pred); arr.splice(Math.max(0, k), 0, ...cmds); };
const afterMusic = (arr, cmds) => arr.splice(arr[0] && arr[0][0] === 'music' ? 1 : 0, 0, ...cmds);
const ARQ = t => ['s', 'arquivista', t];
const IFK = (cmds, alt) => ['if', 'party:kael', cmds, alt || []];
const IFR = (cmds, alt) => ['if', 'flag:kaelRival', cmds, alt || []];

// ---------- PRÓLOGO e Festival: Kael e Nina ----------
{ const C = CHAPTERS[0]; C.npcs.kael = [5, 5];
  afterMusic(C.intro, [ARQ('Meu nome é Corina Valtes, arquivista real de Altamura. Ano 1300 do Sino.'),
    ARQ('Toda criança aprende a Crônica Real: como a Coroa salvou Valdoria quando o tempo se partiu.'),
    ARQ('Mas no porão do templo de Brisaclara eu achei cadernos escritos por quem estava lá. Eles contam outra história.')]);
  insAfter(C.intro, '{N}, preste atenção. Quando o sino tocar, sinta o fluxo do tempo. Você tem o dom — mais do que imagina.', [
    ['s', 'kael', 'Ei, aprendiz de mago! Guardei o melhor lugar perto do sino. A Nina fez pão doce para você.'],
    ['s', 'nina', 'Só UM! O resto é para vender. Alguns de nós pagam aluguel ao Duque, sabia?'],
    ['s', 'kael', 'Um dia, Nina. Um dia ninguém vai cobrar aluguel de quem nasceu sem sobrenome.'],
    ['s', 'eldrin', 'Kael. Você cresceu neste templo junto com {N}. Hoje à noite, fique perto do grupo.'], ['join', 'kael']]);
  insAfter(C.outro, 'Os goblins vieram da Floresta Sussurrante. Se seguirmos o rastro, achamos o resto. Eu vou com você, {N}.', [
    IFK([['s', 'kael', 'Nina, volte para Altamura. Lá é mais seguro. Eu cuido de {N}… como sempre.'], ['s', 'nina', 'Quem cuida de quem, irmão? Volta inteiro.']])]); }
// Pedravale e a Cripta: a diferença entre nobres e plebeus
insAfter(CHAPTERS[2].outro, 'O Arauto levava um mapa. Marca uma cripta nas colinas e o nome de um necromante: Vorgath.', [
  IFK([['s', 'kael', 'Três dias sem resposta e nenhum soldado do Duque apareceu. Se fosse uma vila de nobres, o exército inteiro estaria aqui.']])]);
insAfter(CHAPTERS[3].outro, 'Um rei some no mesmo dia em que o tempo se parte? Isso não é coincidência nenhuma.', [
  IFK([['s', 'kael', 'Altamura… a Nina trabalha nas cozinhas do castelo. Se tem perigo lá, eu vou na frente.']])]);
// ---------- O Rei Desaparecido: a ruptura ----------
{ const C = CHAPTERS[4];
  insAfter(C.intro, 'Que simpatia. Ela ou está escondendo algo… ou quer que pensemos que está.', [
    ['s', 'nina', 'Kael?! {N}?! O que vocês fazem aqui? A cozinha está trancada desde ontem e os guardas mandaram a gente ficar quieta!'],
    IFK([['s', 'kael', 'Fica atrás de mim, Nina.']])]);
  insAfter(C.outro, c => c[1] === 'draven', [
    ['n', 'Antes que alguém se mova, um encapuzado da Ordem agarra Nina e a arrasta na direção do espelho.'],
    ['s', 'morvana', 'Arqueiros! Derrubem o encapuzado. Se a criada estiver no caminho… paciência. Uma plebeia não vale um trono.'],
    ['fx', 'shake'], ['n', 'As flechas voam. O encapuzado cai, Nina cai junto, e os dois atravessam o espelho. O vidro explode em luz.'],
    IFK([['s', 'kael', 'NINA! NÃO!'], ['n', 'Kael se joga no espelho antes que alguém consiga segurá-lo. A luz se fecha. Do outro lado, ninguém.'], ['eff', 'kaelLeave'], ['fx', 'flash'],
      ['s', 'morvana', 'Lamentável. Mas o reino tem problemas maiores do que dois órfãos.'], ['s', 'hero', 'Eles tinham nome, Duquesa. Kael e Nina.']],
      [['s', 'morvana', 'Lamentável. O reino tem problemas maiores do que uma criada.']]),
    ['n', 'Aos poucos, o vidro se recompõe sozinho.']]); }
// ---------- interlúdios da arquivista ----------
afterMusic(CHAPTERS[5].intro, [IFR([ARQ('A Crônica Real diz que Kael morreu naquele espelho. Os Cadernos dizem que foi ali que ele começou.')],
  [ARQ('Os Cadernos dizem que, depois do espelho, o grupo acordou seiscentos anos antes. A Crônica Real não fala de espelhos.')])]);
afterMusic(CHAPTERS[8].intro, [ARQ('Doze mil anos antes do Sino. Nenhum historiador acreditaria. Mas há escamas de verdade guardadas entre as páginas.')]);
afterMusic(CHAPTERS[11].intro, [ARQ('Aqui a letra dos Cadernos fica tremida, como a de quem escreve num navio que balança.')]);
afterMusic(CHAPTERS[16].intro, [ARQ('O ano 2000. Para mim, um futuro que nunca chegou. Os Cadernos juram que ele existiu, em cinzas.')]);
afterMusic(CHAPTERS[18].intro, [ARQ('A partir daqui, os Cadernos param de ter datas.'),
  ['n', 'Os seis sábios e o Véu erguem as mãos ao mesmo tempo. Uma ponte de luz se estende sobre o vazio: a Ponte dos Sete.']]);
// ---------- Paradoxo: a tataravó de Mirela (Mansão Valdrek) ----------
insAfter(CHAPTERS[6].intro, 'Figuras pálidas em vestidos de noiva atravessam as paredes. Elas choram sem som.', [
  ['if', 'party:mirela', [['n', 'Uma menina de tranças corre pelo corredor, fugindo de uma cria vampírica. Mirela fica pálida e, por um segundo, TRANSPARENTE.'],
    ['s', 'mirela', 'Lina… Lina Valtes. A minha tataravó! Se ela morrer esta noite, eu nunca nasço!'],
    ['choice', 'A cria salta sobre a menina.', [
      { t: 'Pular na frente da menina', stat: 'DES', dc: 13, ok: [['n', 'Você agarra Lina e rola pelo chão. A cria erra o bote e se desfaz contra a parede.'], ['eff', 'removeEnemy'], ['flag', 'linaSaved']], no: [['n', 'Vocês puxam Lina no último instante, mas a cria escapa para a batalha.'], ['flag', 'linaSaved']] },
      { t: 'Mirela congela o tempo ao redor dela', stat: 'INT', dc: 13, ok: [['n', 'O tempo para em volta da menina. A cria fica pendurada no ar, inofensiva — e Mirela volta a ficar sólida.'], ['eff', 'removeEnemy'], ['flag', 'linaSaved']], no: [['s', 'mirela', 'Não dá! Eu… estou sumindo… alguém segure ela!'], ['n', 'Lyra puxa Lina pelo braço. Por pouco.'], ['flag', 'linaSaved']] }]]], []]]);
afterMusic(CHAPTERS[6].outro, [['if', 'flag:linaSaved', [['s', 'lina', 'Vocês… vocês são anjos?'], ['s', 'mirela', 'Quase isso. Cresça, Lina. Tenha filhos. Muitos. É sério, é importante.'], ['s', 'mirela', 'Estou sólida de novo. Nunca mais reclamo de uma batalha difícil.']], []]]);
// ---------- O Torneio: Kael reaparece ----------
insBefore(CHAPTERS[12].intro, c => c[0] === 'show', [IFR([
  ['n', 'Entre os campeões rivais, um rosto que vocês conhecem. Mais velho. Mais duro.'],
  ['s', 'kael', '{N}. Cinco anos para mim, desde o espelho. E para você? Algumas semanas?'],
  ['s', 'kael', 'Acordei neste céu sozinho. Malakar me achou. Ele me ensinou que o tempo pertence a quem tem coragem de pegá-lo.'],
  ['s', 'kael', 'A Nina morreu porque uma duquesa decidiu que ela não valia nada. Eu vou construir um mundo onde ninguém decide isso por mim.'],
  ['s', 'hero', 'Kael, esse não é você!'], ['s', 'kael', 'É quem eu precisei virar.'], ['eff', 'kaelSpawn']])]);
insAfter(CHAPTERS[12].outro, c => c[0] === 'music', [IFR([['n', 'Kael recua até a beira da arena, ferido, e sorri.'],
  ['s', 'kael', 'Vocês lutam bem. Mas guerras não são vencidas por quem luta bem. São vencidas por quem sabe esperar.'],
  ['n', 'Ele salta no abismo. Um portal com o símbolo da Ampulheta o engole antes da queda.']])]);
// ---------- Sacrifício: Borin é arrancado do tempo ----------
insAfter(CHAPTERS[13].outro, 'Vocês querem ver o fundo das coisas? Então vejam.', [['if', 'party:borin', [
  ['s', 'borin', 'NÃO! Se ele quer alguém, que leve um anão teimoso!'],
  ['n', 'Borin se joga contra Malakar e prende o braço dele com as duas mãos. O feitiço que ia apagar o grupo inteiro atinge só ele.'],
  ['s', 'borin', '{N}… cuida da minha caneca.'], ['fx', 'flash'],
  ['n', 'Borin se desfaz em areia dourada.'], ['eff', 'away:borin'],
  ['s', 'malakar', 'Tolo. Corajoso, mas tolo.']], []]]);
afterMusic(CHAPTERS[14].intro, [['if', 'flag:borinAway', [
  ARQ('Esta página está manchada. Alguém chorou escrevendo. Fala de um anão que virou areia dourada.'),
  ['s', 'lyra', 'O Borin… ele…'],
  ['s', 'mirela', 'Não. Eu vi: areia dourada, não sangue. Malakar não o matou, arrancou-o do tempo. Ainda existe um instante em que ele está vivo.'],
  ['s', 'hero', 'Então nós vamos voltar para esse instante. Custe o que custar.']],
  [ARQ('Esta página fala de uma prisão sem luz e de uma fuga que nenhum outro livro registrou.')]]]);
// Malakar queria destruir a ameaça verdadeira — o diário deixa isso mais claro
insAfter(CHAPTERS[17].intro, '"Dia 40. Ele se alimenta de tempo. Eu o chamei de Devorador. Fui EU que o deixei entrar."', [
  ['n', '"Dia 900. Fiz uma Ampulheta-Semente. Ela leva quem a segura ao último instante de alguém que se ama. Nunca tive coragem de usá-la."'],
  ['n', '"Dia 4.312. Não sou um vilão. Sou um homem tentando fechar a porta que abriu. Se me virem de máscara, lembrem disso."']]);
// ---------- Torre e Devorador: o destino de Kael ----------
insBefore(CHAPTERS[19].outro, c => c[1] === 'devorador', [['if', 'flag:kaelFled', [
  ['fx', 'portal'], ['s', 'kael', 'O coração do relógio! Se ninguém vai segurar o tempo… eu seguro!'],
  ['n', 'Kael surge de um portal e estica a mão para o Cristal. Eldrin o empurra para trás com a última magia que lhe resta.'],
  ['s', 'eldrin', 'Rapaz, eu já fui você. Fuja enquanto pode.'],
  ['s', 'kael', 'Quando o tempo recomeçar, eu estarei no trono. Lembrem-se disso.'], ['n', 'Kael desaparece no portal.']], []]]);
insAfter(CHAPTERS[20].intro, 'Por TODOS os tempos!', [['if', 'party:kael', [['s', 'kael', 'Pela Nina. E por todo mundo que nasceu sem sobrenome.']], []],
  ['if', 'party:borin', [['s', 'borin', 'Eu já virei areia uma vez. Não tenho medo de mais nada!']], []]]);
{ const O = CHAPTERS[20].outro; insBefore(O, c => c[0] === 'credits', [
  ['if', 'flag:kaelRedeemed', [['n', 'No novo tempo, Kael e Nina abrem uma escola em Brisaclara para quem nasceu sem sobrenome. Ela nunca cobra aluguel.']],
    [['if', 'flag:kaelFled', [['n', 'No novo tempo, um rapaz chamado Kael sobe depressa na corte de Altamura. Em dez anos é coroado. Ninguém sabe dizer exatamente como.']], []]]],
  ARQ('A Crônica Real conta a história de quem usou a coroa. Os Cadernos contam a de quem salvou o tempo: {N} e seus amigos.'),
  ['if', 'flag:linaSaved', [ARQ('E eu sei disso porque descendo de uma menina chamada Lina, salva numa mansão assombrada no ano 600.')], []]]); }

// ======================= CAPÍTULOS NOVOS (entre a Cidade das Engrenagens e a Guerra Temporal) =======================
const chN = o => { CHAPTERS.push(Object.assign({ npcs: {}, bsong: 'boss', song: 'title' }, o)); return CHAPTERS.length - 1; };
chN({ ord: 17.1, era: 'futuro', lv: 11, nome: 'O Instante Roubado', sub: 'A Ampulheta-Semente', theme: 'elemental', seed: 501, gold: 1050, mapPos: [45, 80],
  enemies: [['fireelem', 2], ['sentinela', 2]],
  intro: [['music', 'future'],
    ['if', 'flag:borinAway', [
      ['s', 'mirela', 'A Ampulheta-Semente do diário! Ela leva quem a segura ao último instante de alguém que amamos.'],
      ['s', 'lyra', 'O instante em que o Borin virou areia.'],
      ['s', 'mirela', 'Mas cuidado: se ele simplesmente não sumir, Malakar percebe, o passado muda e nós nunca caímos no subterrâneo. Paradoxo.'],
      ['s', 'hero', 'Então deixamos o passado ver o que precisa ver.'],
      ['fx', 'portal'], ['n', 'O Plano do Fogo, de novo. Lá longe, vocês mesmos estão parados diante de Malakar. Falta um minuto.'],
      ['choice', 'Como trocar Borin sem que ninguém perceba?', [
        { t: 'Moldar um boneco de areia com a forma dele', stat: 'INT', dc: 13, ok: [['n', 'Areia dourada, barba de areia, até a caneca de areia. Perfeito.'], ['eff', 'init']], no: [['n', 'O boneco ficou… parecido. De longe. No escuro.']] },
        { t: 'Distrair o próprio Malakar', stat: 'CAR', dc: 14, ok: [['n', 'Um grito no lugar certo faz Malakar olhar para o lado no segundo exato. As sentinelas dele hesitam.'], ['eff', 'removeEnemy']], no: [['n', 'Malakar não olha. Mas as sentinelas dele, sim.']] }]],
      ['n', 'As sentinelas do passado notam os intrusos do futuro.']],
      [['s', 'mirela', 'A Ampulheta-Semente do diário de Eldrin… ela mostra o último instante de alguém que amamos.'],
        ['n', 'A areia gira e mostra o primeiro dia de Eldrin no laboratório, antes de qualquer erro. As máquinas do passado despertam com a visita.']]],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', 'ending'],
    ['if', 'flag:borinAway', [
      ['n', 'No mesmo segundo em que o feitiço de Malakar atinge Borin, vocês puxam o anão pela gola. O feitiço desfaz o boneco de areia. O passado vê exatamente o que precisava ver.'],
      ['eff', 'back:borin'],
      ['s', 'borin', '…Eu morri? Isso é o paraíso dos anões? Por que vocês estão chorando?'],
      ['s', 'lyra', 'Ninguém está chorando. Cala a boca e vem.'],
      ['s', 'borin', 'Vocês voltaram no TEMPO por mim? …Tá. Agora eu choro.']],
      [['n', 'A visão termina. Eldrin, jovem, escreve na primeira página: "Que ninguém tenha que lutar sozinho." A Ampulheta-Semente vira pó.']]]] });
chN({ ord: 17.2, era: 'presente', lv: 11, nome: 'A Porta do Sino', sub: 'Templo de Brisaclara', theme: 'village', seed: 503, gold: 1100, mapPos: [62, 24],
  enemies: [['cult', 2], ['assass', 2], ['guard', 1]],
  intro: [['music', 'title'],
    ['n', 'De volta ao ano 1000. Sob o templo de Brisaclara, onde o Cristal nasceu, existe uma porta que ninguém abre há mil anos: a Porta do Sino.'],
    ['s', 'mirela', 'A Chave das Eras abre a Torre. Mas só a partir daqui, do lugar onde o tempo começou a ser contado.'],
    IFR([['s', 'kael', 'Eu sabia que vocês viriam para cá.'], ['s', 'kael', 'Malakar me mandou buscar a chave. Mas eu não trabalho para ele. Trabalho para mim.'],
      ['s', 'hero', 'Kael… a Nina não ia querer isso.'], ['s', 'kael', 'A Nina não pode querer mais nada. Peguem-nos!']],
      [['s', 'morvana', 'A Chave das Eras. Com ela, a Casa Morvana nunca mais disputa o trono com ninguém.'], ['s', 'morvana', 'Ordem da Ampulheta: tragam-me a chave!']]),
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', null],
    ['n', 'O caminho está livre. {N} encaixa a Chave das Eras na Porta do Sino.'], ['fx', 'bell'],
    ['n', 'Uma voz que parece vir de todos os sinos do mundo: "PORTADOR. SEU CORAÇÃO É CORAJOSO, MAS O TEMPO AINDA NÃO O MOLDOU. DESCANSE ATÉ ESTAR PRONTO."'],
    ['fx', 'flash'], ['n', 'A luz engole {N}. O corpo fica preso dentro do cristal, como um inseto em âmbar.'],
    IFR([['n', 'No silêncio, passos. Kael levanta a Chave das Eras caída no chão. A porta se abre para ELE.'], ['s', 'kael', 'Obrigado, {N}. Você sempre abriu as portas para mim.']],
      [['n', 'No silêncio, passos. A Duquesa Morvana levanta a Chave das Eras caída no chão. A porta se abre para ELA.']]),
    ['n', 'E o mundo continua. Sem {N}.'], ['n', 'SETE ANOS SE PASSAM.']] });
chN({ ord: 17.3, era: 'apos', lv: 11, nome: 'Sete Anos Depois', sub: 'Ano 1007 do Sino', theme: 'fogvillage', seed: 505, song: 'crypt', gold: 1150, mapPos: [14, 70],
  enemies: [['guarda_regente', 3], ['cult', 1]],
  intro: [['music', 'crypt'], ARQ('Sete anos que, oficialmente, nunca existiram. A Crônica Real pula direto para a coroação. Os Cadernos não.'),
    ['n', 'O cristal racha. {N} cai de joelhos no chão frio do templo. As mãos estão maiores. A voz, mais grave. Sete anos se passaram.'],
    ['s', 'veu', 'Finalmente. Acorde, portador. Valdoria esperou demais.'], ['s', 'hero', 'Quem… quem é você?'],
    ['s', 'veu', 'Pode me chamar de Véu. Só isso, por enquanto.'],
    IFR([['s', 'veu', 'Com a Chave das Eras, Kael abriu portais em todas as eras. Hoje ele é o Regente Kael. Diz que acabou com os nobres. Na verdade, só trocou o nome deles pelo dele.']],
      [['s', 'veu', 'Com a Chave das Eras, a Duquesa Morvana abriu portais em todas as eras. Hoje é a Regente Morvana. Ninguém sem sobrenome tem direito a nada.']]),
    ['s', 'veu', 'Seus amigos o esperaram. Escute.'],
    ['s', 'borin', '{N}! SETE ANOS! Minha barba ficou branca e você está IGUALZINHO! Isso é injusto!'],
    ['s', 'lyra', 'Eu contei os dias. Todos eles. Não comente.'],
    ['s', 'mirela', 'Sete anos é muito tempo para mim também. E olha que eu viajo no tempo.'],
    ['n', 'Do lado de fora, botas. Uma patrulha do Regente cerca o templo.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'battle']],
  outro: [['music', 'title'],
    ['s', 'veu', 'Para chegar à Torre, a Chave não basta mais. É preciso uma ponte que só sete sábios podem erguer.'],
    ['s', 'veu', 'Seis deles vivem em eras diferentes e ainda não sabem quem são. Você precisa despertá-los.'],
    ['s', 'veu', 'No altar está a Lâmina-Ponteiro, a espada feita do ponteiro do primeiro relógio. Com ela você atravessa as eras. Mas está partida.'],
    ['s', 'hero', 'E o sétimo sábio?'], ['s', 'veu', 'Você vai saber quando chegar a hora.']] });
chN({ ord: 17.4, era: 'apos', lv: 11, nome: 'A Noite e a Selva', sub: 'Os primeiros sábios', theme: 'jungle', seed: 507, song: 'forest', gold: 1200, mapPos: [34, 32],
  enemies: [['lizard', 2], ['lizshaman', 1], ['vspawn', 2]],
  intro: [['music', 'forest'],
    ['n', 'Com o cabo da Lâmina-Ponteiro na mão, {N} corta o ar. O ar se abre. Do outro lado, calor, samambaias e o cheiro de chuva: a Era Primordial.'],
    ['s', 'kuruk', 'A pedra que caiu do céu? Kuruk guarda. Kuruk sabia que alguém viria buscar. A pedra-estrela conserta qualquer coisa que o tempo quebrou.'],
    ['s', 'iara', 'Eu sonho com vocês há anos. No sonho, eu acendia uma ponte de folhas sobre o nada.'],
    ['s', 'mirela', 'Ela é a Sábia da Selva. E ainda nem sabe disso.'],
    ['n', 'As crias do Regente atravessam o portal atrás de vocês. Junto com os homens-lagarto que os seguem pelo cheiro de tempo.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'battle']],
  outro: [['music', 'ending'],
    ['n', 'Kuruk bate a pedra-estrela na bigorna sete vezes. A lâmina partida volta a ser inteira e passa a marcar as horas sozinha.'], ['eff', 'give:ponteiro'],
    ['s', 'iara', 'Eu me lembro agora. A Selva me escolheu. Quando a ponte precisar de folhas, eu estarei lá.'],
    ['n', 'Um segundo corte no ar. Ano 600. O Vale, agora com sol.'],
    ['s', 'aldea', 'Vocês voltaram! E… mais velhos? A minha neta Lina não para de falar de vocês.'],
    ['s', 'aldea', 'A noite me ensinou a esperar. Se a ponte precisar de uma lanterna, eu acendo. A Sábia da Noite está desperta.']] });
chN({ ord: 17.5, era: 'apos', lv: 12, nome: 'O Céu e as Profundezas', sub: 'Mais dois sábios', theme: 'sky', seed: 509, song: 'town', gold: 1300, mapPos: [55, 72],
  enemies: [['skypirate', 2], ['drow', 2], ['guarda_regente', 1]],
  intro: [['music', 'town'],
    ['n', 'A Lâmina-Ponteiro corta o céu. Ilhas flutuantes, correntes douradas: o Reino Celeste.'],
    ['s', 'rainha', 'Campeões. Eu menti para vocês uma vez. Hoje digo a verdade: eu os vi chegar em todos os meus sonhos desta semana.'],
    ['s', 'veu', 'Rainha Zelhara, a senhora é a Sábia do Céu. A ponte precisa das suas asas.'],
    ['n', 'Os guardas do Regente invadem o salão real por um portal. E piratas aproveitam a confusão.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'battle']],
  outro: [['music', 'title'],
    ['s', 'rainha', 'Minhas asas estão despertas. Quando chamarem, eu estarei sobre o vazio.'],
    ['n', 'Outro corte, para baixo, muito para baixo. O Mercado Sombrio de Menzar.'],
    ['s', 'kragg', 'Vocês salvaram minha filha. Kragg não esquece. Se precisarem de uma pedra para segurar a ponte… Kragg é a pedra.'],
    ['n', 'O chão do mercado brilha sob os pés de Kragg. O Sábio das Profundezas está desperto.']] });
chN({ ord: 17.6, era: 'apos', lv: 12, nome: 'O Amanhã e a Coroa', sub: 'Os últimos sábios', theme: 'castle', seed: 511, song: 'future', gold: 1400, mapPos: [74, 30],
  enemies: [['golem', 1], ['guarda_regente', 2], ['devil', 1]],
  intro: [['music', 'future'],
    ['n', 'Ano 2000. O Abrigo dos Sobreviventes. Mas algo mudou: há uma árvore pequena crescendo na entrada.'],
    ['s', 'vera', 'Quando o tempo se partiu de novo, o futuro inteiro tremeu. Eu sonhei com uma ponte feita de engrenagens. Eu sei construir engrenagens.'],
    ['s', 'mirela', 'Sábia do Amanhã. Claro que seria uma engenheira.'],
    ['n', 'E mais um corte. Altamura, ano 1007. O Rei Aldric está preso na própria torre, vigiado pelos guardas do Regente.'],
    ['s', 'rei', 'Eu voltei do ano 600 para encontrar meu reino tomado. Talvez eu mereça. Quem governa sem escutar o povo acaba sem povo para governar.'],
    ['s', 'veu', 'Majestade, a Coroa também é um sábio. O último antes de mim.'],
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'battle']],
  outro: [['music', 'title'],
    ['s', 'vera', 'Engrenagens prontas. Ponte do futuro: ok.'],
    ['s', 'rei', 'E eu juro diante de vocês: a coroa vai escutar. Sábio da Coroa, desperto.'],
    ['s', 'veu', 'Seis sábios. Falta um. E falta acertar contas com quem está no trono.']] });
const ROSTO = chN({ ord: 17.7, era: 'apos', lv: 12, nome: 'O Rosto sob o Véu', sub: 'Salão do trono de Altamura', theme: 'castle', seed: 513, gold: 1800, mapPos: [88, 72],
  enemies: [['guarda_regente', 2], ['assass', 1]],
  intro: [['music', 'title'],
    ['n', 'O salão do trono. O mesmo espelho onde tudo começou, agora coberto por um pano negro.'],
    IFR([['s', 'kael', 'Sete anos, {N}. Eu acabei com os duques. Com os aluguéis. Com os sobrenomes.'], ['s', 'hero', 'E colocou o seu no lugar de todos eles.'],
      ['s', 'kael', 'Alguém tinha que mandar. Melhor eu do que uma Morvana.']],
      [['s', 'morvana', 'O portador acordou. Que inconveniente. Eu tive sete anos de paz.'], ['s', 'hero', 'Paz para você. Medo para todo mundo.']]),
    ['s', 'veu', 'Antes da luta… eu preciso mostrar o meu rosto. Está na hora.'],
    ['n', 'O Véu tira a máscara. Cabelo curto, uma cicatriz de flecha no ombro. E o mesmo sorriso de quem vendia pão doce no festival.'],
    ['s', 'nina', 'Sou eu. Nina.'],
    ['s', 'nina', 'A flecha não me matou. O espelho me jogou para dentro do Sino, e o Sino me guardou como guardou você. Quando acordei, eu era a Sábia do Sino. A sétima.'],
    IFR([['s', 'kael', '…Não. Não! É mais um truque de Malakar! A Nina MORREU! Eu VI!'], ['s', 'kael', 'Guardas! Ninguém sai deste salão!']],
      [['s', 'morvana', 'A criada. Que comovente. Guardas!']]),
    ['show', 'enemies'], ['fx', 'shake'], ['music', 'boss']],
  outro: [['music', 'title'],
    IFR([['n', 'Kael cai de joelhos, sem fôlego, a espada longe da mão.'],
      ['choice', 'Nina se aproxima do irmão.', [
        { t: 'Deixar Nina falar com ele (CAR)', stat: 'CAR', dc: 13, ok: [
          ['s', 'nina', 'Kael. Lembra do pão doce? Você sempre roubava um antes de eu vender. Eu sempre fingia que não via.'],
          ['s', 'kael', '…Nina. É você mesmo.'], ['s', 'kael', 'Eu fiz tudo isso por você. E virei exatamente aquilo que te matou.'],
          ['s', 'nina', 'Eu não morri. E você ainda pode parar.'],
          ['n', 'Kael tira a coroa e a coloca no chão. Depois entrega a Chave das Eras a {N}.'],
          ['s', 'kael', 'Se ainda tiver lugar no grupo… eu quero consertar o que eu quebrei.'], ['flag', 'kaelRedeemed'], ['eff', 'kaelRejoin']],
          no: [['s', 'kael', 'Não. Não vou cair nessa. Se a Nina estivesse viva, ela teria me procurado!'], ['s', 'nina', 'Eu procurei, Kael. Você é que não estava mais lá.'],
            ['n', 'Kael abre um portal com a Chave das Eras e foge para dentro dele.'], ['flag', 'kaelFled']] }]]],
      [['n', 'A Regente Morvana é levada acorrentada pelos guardas que, até ontem, a obedeciam.'], ['s', 'rei', 'Ela será julgada. Por um tribunal que inclui plebeus.']]),
    ['s', 'nina', 'Agora, os sete. Para a Ponte.'],
    ['n', 'Em sete eras ao mesmo tempo, sete pessoas erguem as mãos. Entre todas elas, uma ponte de luz começa a nascer até a Torre do Relógio Partido.']] });
Object.defineProperty(CHAPTERS[ROSTO], 'boss', { get: () => (typeof G !== 'undefined' && G.flags && G.flags.kaelRival) ? 'kael_regente' : 'morvana_regente', enumerable: true });
// a dificuldade do fim acompanha os capítulos novos
CHAPTERS[18].lv = 12; CHAPTERS[19].lv = 12;
