// ================= A TRAMA COSTURADA =================
// Uma mitologia só, do Festival ao Tear do Vazio:
// Há mil anos, OITO sábios forjaram o Cristal de Cronos. A oitava, Néfira, quis tecer o tempo sozinha e foi presa pelos outros sete no Tear do Vazio.
// De lá ela sussurra em sonhos: fundou a Ordem da Ampulheta, escolheu os guardiões dos fragmentos, ditou a Eldrin a máquina que deixou o Devorador entrar
// e recrutou Kael. Os sábios de hoje são herdeiros dos sete antigos. Cada fragmento traz uma página perdida do diário de Eldrin.
const PAGE = n => ['eff', 'page:' + n];
const fragAt = (i, n) => insAfter(CHAPTERS[i].outro, c => c[0] === 'n' && String(c[1]).startsWith('✦ Fragmentos'), [PAGE(n)]);
[[0, 1], [1, 2], [3, 3], [7, 4], [10, 5], [13, 6], [16, 7]].forEach(([i, n]) => fragAt(i, n));
// ---------- os guardiões dos fragmentos servem à mesma senhora ----------
insAfter(CHAPTERS[2].outro, c => c[0] === 'n' && /ampulheta do Arauto se quebra/.test(c[1]), [['n', 'Antes de virar pó, o Arauto sussurra para a areia: "A Senhora dos Fios… vai cobrar…"']]);
insAfter(CHAPTERS[3].outro, 'Impossível… ele… ele viu este futuro… e não me contou…', [['s', 'vorgath', '…ou foi ELA que não me contou… a Tecelã… sempre ela…']]);
insAfter(CHAPTERS[7].outro, 'O sol… eu tinha esquecido… a cor do sol…', [['s', 'valdrek', 'Digam à Senhora dos Fios… que eu rasgo o contrato…']]);
insAfter(CHAPTERS[10].outro, c => c[0] === 'n' && /Sumo-Sacerdote cai/.test(c[1]), [
  ['n', 'Na base da estátua, uma inscrição muito mais antiga que o templo: OITO figuras de mãos dadas em volta de um cristal. O rosto da oitava foi raspado da pedra.'],
  ['s', 'mirela', 'Oito? Todas as lendas falam de SETE sábios.'], ['flag', 'oitava']]);
insAfter(CHAPTERS[13].outro, c => c[0] === 'n' && /Ignis se apaga/.test(c[1]), [['n', 'Antes de se apagar de vez, Ignis crepita: "fios… os fios dela ainda queimam em mim…"']]);
insAfter(CHAPTERS[14].outro, 'Vocês… venceram… mas não há saída… este lugar fica sobre o Abismo…', [['s', 'xyrel', 'Malakar paga… mas quem me ofereceu o contrato foi uma mulher sem rosto… num sonho…']]);
insAfter(CHAPTERS[16].outro, c => c[0] === 'n' && /Ignaroth desaba/.test(c[1]), [['n', 'Ignaroth ri enquanto se desfaz: "O Senhor do Tempo… é uma marionete… VOCÊS TODOS SÃO… OS FIOS…"']]);
insAfter(CHAPTERS[19].outro, '{N}… Em quatro mil linhas do tempo, eu lutei sozinho. Esse foi o meu erro.', [
  ['s', 'eldrin', 'E houve outro. Havia uma voz… de mulher… que me ditou a máquina de ver o futuro, peça por peça, em sonhos. Eu achei que fosse a minha genialidade.']]);
insAfter(CHAPTERS[20].outro, 'IMPOSSÍVEL… MORTAIS… QUE NÃO… DESISTEM…', [['s', 'devorador', 'ELA… VAI… ME… TECER… DE NOVO…']]);
// ---------- linhagens: o passado explica o presente ----------
insAfter(CHAPTERS[47].intro, 'Eu sonho com vocês há anos. No sonho, eu acendia uma ponte de folhas sobre o nada.', [['if', 'party:lyra', [
  ['s', 'iara', 'Você tem os meus olhos, arqueira. Engraçado. Eu nem tenho filhos… ainda.'],
  ['s', 'lyra', 'Minha avó dizia que a nossa família começou com uma xamã da selva que conversava com árvores…'], ['flag', 'lyraLineage']], []]]);
insAfter(CHAPTERS[45].intro, c => c[0] === 'n' && /De volta ao ano 1000/.test(c[1]), [['if', 'party:borin', [
  ['s', 'borin', 'Essa runa no sino… é a marca do meu avô Durin! Ele refundiu o Sino de Brisaclara quando era jovem. O velho nunca me contou que era AQUI.'], ['flag', 'durin']], []]]);
CHAPTERS[34].outro.push(['flag', 'durin'], ['s', 'borin', 'Tem uma inscrição no cabo: "Para o sino que guarda o tempo." O vovô sabia de tudo, não sabia?']);
// ---------- personagens que voltam ----------
insAfter(CHAPTERS[46].intro, 'Do lado de fora, botas. Uma patrulha do Regente cerca o templo.', [
  ['if', 'flag:dravenSpared', [['s', 'dravenR', 'Pelo templo, rebeldes! Fui poupado uma vez. Hoje eu pago essa dívida.'], ['eff', 'removeEnemy']],
    [['if', 'flag:dravenJailed', [['s', 'dravenR', 'Lembram de mim? Sete anos de cela, e o Regente me deu um posto. Hoje vocês pagam.']], []]]]]);
insAfter(CHAPTERS[48].intro, c => c[0] === 'n' && /guardas do Regente invadem/.test(c[1]), [
  ['s', 'capita', 'Corvo-Negro a serviço da resistência! Pelo preço certo, claro. Piratas, recuar: estes são CLIENTES!'], ['eff', 'removeEnemy']]);
// ---------- pós-jogo: Néfira deixa de ser uma estranha ----------
insAfter(CHAPTERS[38].intro, '{N}. Os ecos voltaram. Pedaços das linhas do tempo que apagamos estão escorrendo para cá.', [
  ['s', 'eldrin', 'E preciso confessar o resto. A voz que me ditou a máquina tinha nome: Néfira. A oitava sábia. Fui a ferramenta dela por quatro mil vidas.'],
  ['if', 'flag:kaelRival', [['n', 'Entre os ecos, uniformes que ninguém mais lembra: os guardas do Regente, de sete anos que o recomeço apagou.']], []],
  ['s', 'grimbo', 'Hihi! O festival nunca acaba se você bagunçar o tempo direito! …Brincadeira. Socorro. Os ecos comeram meu carnaval.'],
  ['n', 'Do outro lado da praça, os ecos cercam a carruagem da Casa Morvana. A Duquesa grita por ajuda. Os guardas dela fugiram.'],
  ['choice', 'A mesma Duquesa que deixou Nina cair no espelho, numa linha do tempo que só vocês lembram.', [
    { t: 'Salvar a Duquesa Morvana', ok: [['flag', 'morvanaSaved'], ['s', 'morvana', 'Vocês… por que me ajudariam? Eu nem os conheço.'], ['s', 'hero', 'Você não lembra do que fez. Nós lembramos. E mesmo assim, ninguém merece ser comido por um eco.'], ['eff', 'removeEnemy']] },
    { t: 'Deixar que ela se vire sozinha', ok: [['flag', 'morvanaLeft'], ['n', 'A carruagem desaparece numa névoa prateada. Alguns gritos. Depois, silêncio.']] }]]]);
insAfter(CHAPTERS[39].intro, 'Alguém está apagando as páginas. Não o futuro… o passado.', [
  ['s', 'halvara', 'Visitas! Bem-vindos à Biblioteca Infinita. Eu construí os primeiros trezentos andares. O resto cresceu sozinho.'],
  ['if', 'done:25', [['s', 'halvara', 'Ahh, os do andar 299! Vou ajudar. Odeio quem apaga livros mais do que odeio gente inteligente.'], ['eff', 'removeEnemy']],
    [['s', 'halvara', 'Não sei quem são vocês, mas quem apaga livros é inimigo meu. Lutem. Eu observo. Cientificamente.']]],
  ['n', 'Numa estante esquecida, um livro chamado "A Oitava Cadeira". Todas as páginas estão em branco, menos a última: "Ela vai voltar quando o tempo recomeçar."']]);
insAfter(CHAPTERS[40].intro, 'Ampulhetas gigantes, enterradas pela metade, despejam areia para cima.', [
  ['s', 'capita', 'Precisando de carona pelo deserto do tempo, docinhos? O Corvo-Negro também navega em areia.'], ['eff', 'init']]);
insAfter(CHAPTERS[41].intro, c => c[0] === 'n' && /Ruas cheias de pessoas pálidas/.test(c[1]), [
  ['if', 'flag:kaelFled', [
    ['n', 'Na praça central, servindo à Tecelã: Kael. O olhar vazio de quem perdeu tudo duas vezes.'],
    ['s', 'kael', 'Ela me prometeu um tempo em que a Nina nunca caiu. Vocês vão tirar isso de mim também?'],
    ['s', 'nina', 'Eu estou AQUI, Kael. Viva. Ela está te oferecendo uma mentira.'],
    ['choice', 'Última chance para Kael.', [
      { t: 'Estender a mão (CAR)', stat: 'CAR', dc: 14, ok: [['s', 'kael', '…Uma vez você me disse que eu não era assim. Eu não acreditei. Agora acredito.'], ['flag', 'kaelRedeemed'], ['flag', 'kaelLate'], ['eff', 'kaelRejoin']],
        no: [['s', 'kael', 'Tarde demais, {N}.'], ['flag', 'kaelLost'], ['eff', 'kaelSpawn']] }]]],
    [['if', 'flag:kaelRedeemed', [['n', 'Entre os não-nascidos, um homem de coroa e olhos frios: o Regente Kael, aquele que Kael teria sido para sempre se tivesse fugido.'],
      ['if', 'party:kael', [['s', 'kael', 'Esse sou eu. A versão que não acreditou na Nina. Deixem ele comigo.']], []], ['eff', 'kaelEcho']], []]]]]);
insAfter(CHAPTERS[42].intro, 'Se o coração parar, o tempo para de vez. Néfira quer arrancá-lo.', [
  ['s', 'nina', 'O coração do relógio bate no mesmo ritmo do Sino de Brisaclara. Eu ouço os dois.'],
  ['if', 'flag:durin', [['if', 'party:borin', [['s', 'borin', 'O vovô Durin fez o sino. Então o neto dele faz o coração bater certo.'], ['n', 'Borin bate com o martelo no cristal, no ritmo do sino. O guardião estremece.'], ['eff', 'bossWeak']], []]], []]]);
insAfter(CHAPTERS[43].intro, 'O tempo é um tecido. Eu só estou tirando os fios que sobram. E vocês, queridos, são fios que sobram.', [
  ['s', 'nefira', 'Há mil anos, éramos oito. Eu queria um tempo sem guerras, sem perdas, sem erros. Tecido por uma única mão. A minha.'],
  ['s', 'nefira', 'Os outros sete me prenderam aqui. Então eu ensinei o mundo a me libertar: uma Ordem, um velho curioso, um rapaz com raiva, e uma fome chamada Devorador.'],
  ['if', 'party:alex', [['s', 'nefira', 'E você, sobrinho. A minha irmã, a Deusa do Tempo, mandou o próprio filho para me impedir?'], ['s', 'alex', 'Ela nunca falou de você, tia.'], ['s', 'nefira', 'Claro que não. Foi ela quem me trancou.']], []],
  ['n', 'Sete luzes se acendem no vazio: Iara, Ilsa, Zelhara, Kragg, Vera, o Rei Aldric e Nina. Os sábios vieram.'],
  ['s', 'nefira', 'Os sete. De novo. Vocês nunca me deixam tecer sozinha!'],
  ['s', 'hero', 'Porque ninguém deveria tecer o tempo sozinho. Nem você, nem Eldrin, nem Kael. Nem eu.'], ['eff', 'removeEnemy']]);
