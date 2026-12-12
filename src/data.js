// ================= DADOS: raças, classes, habilidades, monstros =================
const STATS = ['FOR', 'DES', 'CON', 'INT', 'SAB', 'CAR'];
const STAT_NOME = { FOR: 'Força', DES: 'Destreza', CON: 'Constituição', INT: 'Inteligência', SAB: 'Sabedoria', CAR: 'Carisma' };
const RACES = {
  humano: { nome: 'Humano', bonus: { FOR: 1, DES: 1, CON: 1, INT: 1, SAB: 1, CAR: 1 }, move: 0, desc: 'Versáteis e ambiciosos. +1 em todos os atributos.' },
  elfo: { nome: 'Elfo', bonus: { DES: 2, INT: 1 }, move: 1, desc: 'Graciosos e ágeis. +2 DES, +1 INT, +1 de deslocamento.' },
  anao: { nome: 'Anão', bonus: { CON: 2, SAB: 1 }, move: -0, hp: 1, desc: 'Teimosos como rocha. +2 CON, +1 SAB, +1 PV por nível.' },
  draconato: { nome: 'Draconato', bonus: { FOR: 2, CAR: 1 }, move: 0, ab: 'sopro', desc: 'Sangue de dragão. +2 FOR, +1 CAR, ganha Sopro Dracônico.' },
  meioorc: { nome: 'Meio-Orc', bonus: { FOR: 2, CON: 1 }, move: 0, desc: 'Força bruta. +2 FOR, +1 CON. Resistência Implacável: 1x por batalha fica com 1 PV em vez de cair.' },
  tiefling: { nome: 'Tiefling', bonus: { CAR: 2, INT: 1 }, move: 0, ab: 'repreensao', desc: 'Herança infernal. +2 CAR, +1 INT, ganha Repreensão Infernal.' },
  aasimar: { nome: 'Aasimar', bonus: { CAR: 2, SAB: 1 }, move: 0, ab: 'celestial', desc: 'Toque celestial. +2 CAR, +1 SAB, ganha Mãos Celestiais e voa sobre o terreno.', fly: 1 },
  goblin: { lv: 1, nome: 'Goblin', bonus: { DES: 2, CON: 1 }, move: 1, ab: 'furiapq', desc: 'Pequeno e feroz. +2 DES, +1 CON, +1 deslocamento, ganha Fúria dos Pequenos.' },
};
const CLASSES = {
  guerreiro: { nome: 'Guerreiro', hd: 10, prio: ['FOR', 'CON', 'DES', 'SAB', 'CAR', 'INT'], atk: 'FOR', dmg: '1d8', range: 1, mp: 2, mpLv: 1, move: 4, jump: 2, weapon: 'weapon_knight_sword', ac: () => 16,
    abil: [['golpe', 1], ['folego', 1], ['giro', 3], ['surto', 6], ['devastador', 9]], desc: 'Mestre das armas. Muito PV, CA alta e golpes devastadores.' },
  mago: { nome: 'Mago', hd: 6, prio: ['INT', 'DES', 'CON', 'SAB', 'CAR', 'FOR'], atk: 'FOR', dmg: '1d6', range: 1, cast: 'INT', mp: 6, mpLv: 2, move: 4, jump: 2, weapon: 'weapon_red_magic_staff', ac: u => 11 + mod(u.st.DES),
    abil: [['raio', 1], ['misseis', 1], ['bola', 3], ['relampago', 6], ['meteoro', 9]], desc: 'Estudioso do arcano. Frágil, mas com magias de área poderosas.' },
  clerigo: { nome: 'Clérigo', hd: 8, prio: ['SAB', 'CON', 'FOR', 'CAR', 'DES', 'INT'], atk: 'FOR', dmg: '1d6', range: 1, cast: 'SAB', mp: 5, mpLv: 2, move: 4, jump: 2, weapon: 'weapon_mace', ac: () => 15,
    abil: [['chama', 1], ['curar', 1], ['palavra', 1], ['luz', 3], ['espiritos', 6], ['curamassa', 9]], desc: 'Canal dos deuses. Cura aliados e queima os mortos-vivos.' },
  ladino: { nome: 'Ladino', hd: 8, prio: ['DES', 'CON', 'CAR', 'SAB', 'INT', 'FOR'], atk: 'DES', dmg: '1d6', range: 5, mp: 3, mpLv: 1, move: 5, jump: 3, weapon: 'weapon_bow', ac: u => 12 + mod(u.st.DES),
    abil: [['furtivo', 1], ['chuva', 3], ['letal', 6], ['sombras', 9]], desc: 'Arqueiro furtivo. Ataque Furtivo +2d6 pelas costas ou com aliado ao lado.' },
  paladino: { nome: 'Paladino', hd: 10, prio: ['FOR', 'CAR', 'CON', 'SAB', 'DES', 'INT'], atk: 'FOR', dmg: '1d8', range: 1, cast: 'CAR', mp: 3, mpLv: 1, move: 4, jump: 2, weapon: 'weapon_golden_sword', ac: () => 17,
    abil: [['divino', 1], ['impor', 1], ['aura', 3], ['curasagrada', 6], ['celestial9', 9]], desc: 'Guerreiro sagrado. Armadura pesada, Golpe Divino e cura pelas mãos.' },
  bardo: { nome: 'Bardo', hd: 8, prio: ['CAR', 'DES', 'CON', 'SAB', 'INT', 'FOR'], atk: 'DES', dmg: '1d6', range: 1, cast: 'CAR', mp: 5, mpLv: 2, move: 4, jump: 2, weapon: 'weapon_duel_sword', ac: u => 12 + mod(u.st.DES),
    abil: [['zombaria', 1], ['inspirar', 1], ['palavra', 1], ['hipnotico', 3], ['cancao', 6], ['poder', 9]], desc: 'Magia pela música. Inspira aliados, enfraquece e hipnotiza inimigos.' },
  patrulheiro: { nome: 'Patrulheiro', hd: 10, prio: ['DES', 'SAB', 'CON', 'FOR', 'INT', 'CAR'], atk: 'DES', dmg: '1d8', range: 5, cast: 'SAB', mp: 3, mpLv: 1, move: 5, jump: 3, weapon: 'weapon_bow_2', ac: u => 13 + Math.min(2, mod(u.st.DES)),
    abil: [['duplo', 1], ['curar', 2], ['chuva', 3], ['saraivada', 6], ['tempestadef', 9]], desc: 'Caçador das terras selvagens. Arco longo, Tiro Duplo e magia da natureza.' },
  bruxo: { nome: 'Bruxo', hd: 8, prio: ['CAR', 'CON', 'DES', 'SAB', 'INT', 'FOR'], atk: 'FOR', dmg: '1d6', range: 1, cast: 'CAR', mp: 4, mpLv: 2, move: 4, jump: 2, weapon: 'weapon_red_gem_sword', ac: u => 12 + mod(u.st.DES),
    abil: [['rajada', 1], ['bracos', 1], ['fome', 3], ['vampirico', 6], ['dedo', 9]], desc: 'Pacto com um patrono sombrio. Rajada Mística à distância e magias de trevas.' },
  monge: { nome: 'Monge', hd: 8, prio: ['DES', 'SAB', 'CON', 'FOR', 'INT', 'CAR'], atk: 'DES', dmg: '1d6', range: 1, mp: 3, mpLv: 1, move: 6, jump: 3, weapon: null, ac: u => 10 + mod(u.st.DES) + mod(u.st.SAB),
    abil: [['rajadag', 1], ['atordoar', 3], ['ondaki', 6], ['palma', 9]], desc: 'Artista marcial. Muito rápido, Rajada de Golpes e Golpe Atordoante.' },
  druida: { nome: 'Druida', hd: 8, prio: ['SAB', 'CON', 'DES', 'INT', 'CAR', 'FOR'], atk: 'FOR', dmg: '1d6', range: 1, cast: 'SAB', mp: 5, mpLv: 2, move: 4, jump: 2, weapon: 'weapon_green_magic_staff', ac: u => 12 + Math.min(2, mod(u.st.DES)),
    abil: [['chamad', 1], ['curar', 1], ['onda', 1], ['lunar', 3], ['raios', 6], ['regenera', 9]], desc: 'Guardião da natureza. Cura, trovões e o Raio Lunar.' },
};
// tipos: attack (rolagem d20 vs CA), auto, save (resistência vs CD), heal, selfheal
const AB = {
  atacar: { nome: 'Atacar', type: 'attack', mp: 0, desc: 'Ataque com a arma.' },
  golpe: { nome: 'Golpe Poderoso', type: 'attack', mp: 1, range: 1, hitMod: -2, extra: '1d10', fx: 'slash', desc: '-2 no acerto, +1d10 de dano.' },
  folego: { nome: 'Retomar Fôlego', type: 'selfheal', mp: 0, once: 1, heal: '1d10+L', fx: 'heal', desc: 'Recupera 1d10 + nível PV. 1x por batalha.' },
  giro: { nome: 'Golpe Giratório', type: 'attack', mp: 2, range: 0, area: 1, fx: 'slash', desc: 'Atinge todos os adjacentes.' },
  raio: { nome: 'Raio de Fogo', type: 'attack', spell: 1, mp: 0, range: 4, dmg: '1d10', fx: 'fire', desc: 'Truque. 1d10 de fogo à distância.' },
  misseis: { nome: 'Mísseis Mágicos', type: 'auto', spell: 1, mp: 2, range: 5, dmg: '3d4+3', fx: 'missile', desc: 'Nunca erra. 3d4+3 de força.' },
  bola: { nome: 'Bola de Fogo', type: 'save', save: 'DES', spell: 1, mp: 4, range: 5, area: 1, dmg: '5d6', fx: 'fireball', desc: 'Área! 5d6 fogo (metade se resistir). Cuidado com aliados!' },
  chama: { nome: 'Chama Sagrada', type: 'save', save: 'DES', spell: 1, mp: 0, range: 4, dmg: '1d8', undead: '1d8', fx: 'holy', desc: 'Truque. 1d8 radiante (+1d8 contra mortos-vivos).' },
  curar: { nome: 'Curar Ferimentos', type: 'heal', spell: 1, mp: 2, range: 1, heal: '2d8+M', fx: 'heal', desc: 'Toque: cura 2d8 + SAB. Levanta aliados caídos.' },
  palavra: { nome: 'Palavra Curativa', type: 'heal', spell: 1, mp: 1, range: 4, heal: '1d4+M', fx: 'heal', desc: 'À distância: cura 1d4 + SAB.' },
  luz: { nome: 'Luz Revigorante', type: 'heal', spell: 1, mp: 3, range: 0, area: 2, heal: '2d4+M', fx: 'heal', desc: 'Cura todos os aliados em raio 2.' },
  furtivo: { nome: 'Disparo Preciso', type: 'attack', mp: 1, hitMod: 3, fx: 'arrow', desc: '+3 no acerto. Ótimo para garantir o Ataque Furtivo.' },
  chuva: { nome: 'Chuva de Flechas', type: 'attack', mp: 2, range: 5, area: 1, fx: 'arrow', desc: 'Ataca todos numa área de raio 1.' },
  sopro: { nome: 'Sopro Dracônico', type: 'save', save: 'DES', mp: 0, once: 1, range: 2, area: 1, dmg: '2d6', fx: 'fireball', desc: '1x/batalha. 2d6 fogo em área (CD baseada em CON).' },
  divino: { nome: 'Golpe Divino', type: 'attack', mp: 2, range: 1, extra: '2d8', undeadExtra: '1d8', fx: 'holy', desc: '+2d8 radiante no golpe (+1d8 contra mortos-vivos).' },
  impor: { nome: 'Imposição de Mãos', type: 'heal', mp: 1, range: 1, heal: '2d6+L', fx: 'heal', desc: 'Toque: cura 2d6 + nível. Levanta aliados caídos.' },
  aura: { nome: 'Aura de Proteção', type: 'buff', spell: 1, mp: 2, range: 0, area: 2, fx: 'holy', desc: 'Aliados em raio 2 ganham +2 de CA por 2 turnos.' },
  zombaria: { nome: 'Zombaria Viciosa', type: 'save', save: 'SAB', spell: 1, mp: 0, range: 4, dmg: '1d6', debuff: 3, fx: 'dark', desc: 'Truque. 1d6 psíquico e o alvo tem −3 no próximo ataque.' },
  inspirar: { nome: 'Inspiração de Bardo', type: 'buff', mp: 1, range: 4, fx: 'heal', desc: 'Um aliado ganha +1d6 no próximo ataque.' },
  hipnotico: { nome: 'Padrão Hipnótico', type: 'save', save: 'SAB', spell: 1, mp: 3, range: 5, area: 1, stop: 1, fx: 'missile', desc: 'Área: quem falhar perde o próximo turno.' },
  duplo: { nome: 'Tiro Duplo', type: 'attack', mp: 1, hits: 2, fx: 'arrow', desc: 'Dispara duas flechas no mesmo alvo.' },
  rajada: { nome: 'Rajada Mística', type: 'attack', spell: 1, mp: 0, range: 5, dmg: '1d10', fx: 'dark', desc: 'Truque. 1d10 de força (+CAR a partir do nível 2).' },
  bracos: { nome: 'Braços de Hadar', type: 'save', save: 'FOR', spell: 1, mp: 2, range: 0, area: 1, dmg: '2d6', fx: 'dark', desc: 'Tentáculos atingem todos ao seu redor: 2d6.' },
  fome: { nome: 'Fome de Hadar', type: 'save', save: 'DES', spell: 1, mp: 3, range: 5, area: 1, dmg: '3d6', fx: 'dark', desc: 'Área de trevas: 3d6 (metade se resistir).' },
  rajadag: { nome: 'Rajada de Golpes', type: 'attack', mp: 1, range: 1, hits: 2, fx: 'slash', desc: 'Dois golpes rápidos seguidos.' },
  atordoar: { nome: 'Golpe Atordoante', type: 'attack', mp: 2, range: 1, stun: 'CON', fx: 'slash', desc: 'Se acertar e o alvo falhar em CON, ele perde o próximo turno.' },
  chamad: { nome: 'Produzir Chama', type: 'attack', spell: 1, mp: 0, range: 4, dmg: '1d8', fx: 'fire', desc: 'Truque. 1d8 de fogo à distância.' },
  onda: { nome: 'Onda Trovejante', type: 'save', save: 'CON', spell: 1, mp: 2, range: 0, area: 1, dmg: '2d8', fx: 'missile', desc: 'Trovão ao seu redor: 2d8 em todos os adjacentes.' },
  lunar: { nome: 'Raio Lunar', type: 'save', save: 'CON', spell: 1, mp: 3, range: 5, area: 1, dmg: '2d10', fx: 'holy', desc: 'Coluna de luar: 2d10 radiante numa área.' },
  repreensao: { nome: 'Repreensão Infernal', type: 'save', save: 'DES', mp: 0, once: 1, range: 3, dmg: '3d10', fx: 'fire', desc: '1x/batalha. 3d10 de fogo infernal num alvo.' },
  celestial: { nome: 'Mãos Celestiais', type: 'heal', mp: 0, once: 1, range: 1, heal: '2d8+L', fx: 'heal', desc: '1x/batalha. Cura 2d8 + nível.' },
  furiapq: { nome: 'Fúria dos Pequenos', type: 'attack', mp: 0, once: 1, extra: '2d6', fx: 'slash', desc: '1x/batalha. Ataque com +2d6 de dano.' },
  surto: { nome: 'Surto de Ação', type: 'attack', mp: 2, range: 1, hits: 2, fx: 'slash', desc: 'Dois ataques completos em sequência.' },
  devastador: { nome: 'Golpe Devastador', type: 'attack', mp: 3, range: 1, extra: '4d10', fx: 'slash', desc: '+4d10 de dano num único golpe.' },
  relampago: { nome: 'Relâmpago', type: 'save', save: 'DES', spell: 1, mp: 5, range: 6, area: 1, dmg: '6d6', fx: 'missile', desc: 'Raio elétrico em área: 6d6.' },
  meteoro: { nome: 'Chuva de Meteoros', type: 'save', save: 'DES', spell: 1, mp: 7, range: 6, area: 2, dmg: '8d6', fx: 'fireball', desc: 'Área grande (raio 2): 8d6 de fogo. Cuidado com aliados!' },
  espiritos: { nome: 'Espíritos Guardiões', type: 'save', save: 'SAB', spell: 1, mp: 3, range: 0, area: 1, dmg: '3d8', fx: 'holy', desc: 'Espíritos ferem todos ao seu redor: 3d8.' },
  curamassa: { nome: 'Cura em Massa', type: 'heal', spell: 1, mp: 6, range: 0, area: 3, heal: '3d8+M', fx: 'heal', desc: 'Cura todos os aliados em raio 3.' },
  letal: { nome: 'Tiro Letal', type: 'attack', mp: 2, extra: '4d6', fx: 'arrow', desc: '+4d6 de dano num disparo preciso.' },
  sombras: { nome: 'Golpe das Sombras', type: 'attack', mp: 4, hits: 3, fx: 'arrow', desc: 'Três ataques seguidos no mesmo alvo.' },
  curasagrada: { nome: 'Cura Sagrada', type: 'heal', spell: 1, mp: 4, range: 0, area: 2, heal: '2d8+M', fx: 'heal', desc: 'Cura aliados em raio 2.' },
  celestial9: { nome: 'Juízo Celestial', type: 'attack', mp: 4, range: 1, extra: '5d8', undeadExtra: '2d8', fx: 'holy', desc: '+5d8 radiante (+2d8 contra mortos-vivos).' },
  cancao: { nome: 'Canção de Descanso', type: 'heal', spell: 1, mp: 3, range: 0, area: 3, heal: '2d6+M', fx: 'heal', desc: 'Cura todos os aliados em raio 3.' },
  poder: { nome: 'Palavra de Poder: Atordoar', type: 'save', save: 'CON', spell: 1, mp: 5, range: 5, stop: 1, fx: 'missile', desc: 'Um alvo: se falhar, perde o próximo turno.' },
  saraivada: { nome: 'Saraivada', type: 'attack', mp: 3, hits: 3, fx: 'arrow', desc: 'Três flechas no mesmo alvo.' },
  tempestadef: { nome: 'Tempestade de Flechas', type: 'attack', mp: 5, range: 6, area: 2, fx: 'arrow', desc: 'Ataca todos numa área de raio 2.' },
  vampirico: { nome: 'Toque Vampírico', type: 'attack', spell: 1, mp: 3, range: 1, dmg: '4d6', drain: 1, fx: 'dark', desc: '4d6 necrótico e você cura metade do dano.' },
  dedo: { nome: 'Dedo da Morte', type: 'save', save: 'CON', spell: 1, mp: 7, range: 5, dmg: '7d8+10', fx: 'dark', desc: 'Um alvo: 7d8+10 necrótico (metade se resistir).' },
  ondaki: { nome: 'Onda de Ki', type: 'save', save: 'DES', mp: 3, range: 0, area: 1, dmg: '4d6', fx: 'missile', desc: 'Explosão de ki ao seu redor: 4d6.' },
  palma: { nome: 'Palma Vibrante', type: 'attack', mp: 5, range: 1, extra: '6d6', stun: 'CON', fx: 'slash', desc: '+6d6 e pode atordoar o alvo.' },
  raios: { nome: 'Invocar Relâmpagos', type: 'save', save: 'DES', spell: 1, mp: 5, range: 6, area: 1, dmg: '5d8', fx: 'missile', desc: 'Tempestade em área: 5d8.' },
  regenera: { nome: 'Regeneração da Floresta', type: 'heal', spell: 1, mp: 6, range: 0, area: 3, heal: '3d8+M', fx: 'heal', desc: 'Cura todos os aliados em raio 3.' },
  dupla: { nome: 'Técnica Dupla', type: 'auto', mp: 2, range: 3, fx: 'dual', desc: 'Com aliado adjacente: combina o dano dos dois. Nunca erra.' },
};
const DUAL_NAMES = {
  'guerreiro+mago': 'Espada Flamejante', 'clerigo+guerreiro': 'Martelo Celestial', 'guerreiro+ladino': 'Investida Cruzada',
  'clerigo+mago': 'Aurora Arcana', 'mago+ladino': 'Flecha de Fogo', 'clerigo+ladino': 'Flecha Sagrada',
  'guerreiro+paladino': 'Juramento de Aço', 'clerigo+paladino': 'Julgamento Celeste', 'bardo+guerreiro': 'Balada da Lâmina', 'bardo+mago': 'Sinfonia Arcana',
  'druida+patrulheiro': 'Fúria da Floresta', 'bruxo+mago': 'Eclipse Proibido', 'ladino+monge': 'Passo Fantasma', 'guerreiro+monge': 'Punho e Espada',
  'bruxo+paladino': 'Crepúsculo', 'clerigo+druida': 'Bênção da Terra', 'bardo+ladino': 'Golpe do Palco', 'druida+mago': 'Tempestade Viva',
  'guerreiro+guerreiro': 'Fúria Gêmea', 'mago+mago': 'Tempestade Dupla', 'clerigo+clerigo': 'Prece Uníssona', 'ladino+ladino': 'Dança das Sombras',
};
// Monstros (estatísticas inspiradas no Manual dos Monstros)
const MON = {
  goblin: { nome: 'Goblin', spr: 'goblin', hp: 9, ac: 13, hit: 4, dmg: '1d6+2', move: 5, jump: 2, xp: 50, dex: 2, saves: 0 },
  imp: { lv: 1, nome: 'Diabrete', spr: 'imp', hp: 8, ac: 13, hit: 4, dmg: '1d6+1', range: 3, move: 4, jump: 9, fly: 1, xp: 50, dex: 3, fx: 'dark' },
  orc: { lv: 2, nome: 'Orc Guerreiro', spr: 'orc_warrior', hp: 16, ac: 13, hit: 5, dmg: '1d10+3', move: 4, jump: 2, xp: 100, dex: 1 },
  orcm: { lv: 2, nome: 'Orc Mascarado', spr: 'masked_orc', hp: 24, ac: 14, hit: 5, dmg: '1d12+3', move: 4, jump: 2, xp: 150, dex: 1 },
  xama: { lv: 2, nome: 'Xamã Orc', spr: 'orc_shaman', hp: 14, ac: 12, hit: 4, dmg: '2d6', range: 4, move: 4, jump: 2, xp: 120, dex: 1, fx: 'dark', healer: '1d8+2' },
  lodo: { lv: 2, nome: 'Lodo do Pântano', spr: 'swampy', hp: 20, ac: 9, hit: 4, dmg: '1d8+2', move: 3, jump: 1, xp: 80, dex: -1 },
  esq: { lv: 3, nome: 'Esqueleto', spr: 'skelet', hp: 13, ac: 13, hit: 4, dmg: '1d6+2', move: 4, jump: 2, xp: 60, dex: 2, undead: 1 },
  arq: { lv: 3, nome: 'Esqueleto Arqueiro', spr: 'skelet', hp: 11, ac: 12, hit: 4, dmg: '1d6+2', range: 4, move: 4, jump: 2, xp: 70, dex: 2, undead: 1, fx: 'arrow', tint: '#9fd' },
  zumbi: { lv: 3, nome: 'Zumbi', spr: 'zombie', hp: 22, ac: 8, hit: 3, dmg: '1d6+1', move: 3, jump: 1, xp: 60, dex: -2, undead: 1 },
  zgig: { lv: 3, nome: 'Zumbi Gigante', spr: 'big_zombie', hp: 48, ac: 10, hit: 5, dmg: '2d8+3', move: 3, jump: 1, xp: 300, dex: -1, undead: 1, big: 1 },
  vorgath: { lv: 3, nome: 'Vorgath, o Necromante', spr: 'necromancer', hp: 44, ac: 12, hit: 5, dmg: '2d8', range: 4, move: 3, jump: 2, xp: 500, dex: 2, boss: 1, fx: 'dark', raise: 1, scale: 1.3 },
  chort: { lv: 4, nome: 'Minotauro Infernal', spr: 'chort', hp: 26, ac: 14, hit: 5, dmg: '2d6+3', move: 4, jump: 3, xp: 200, dex: 2 },
  wogol: { lv: 2, nome: 'Lobisomem', spr: 'wogol', hp: 20, ac: 13, hit: 5, dmg: '1d10+3', move: 5, jump: 2, xp: 150, dex: 2 },
  ignaroth: { lv: 4, nome: 'Ignaroth, Guardião', spr: 'big_demon', hp: 72, ac: 15, hit: 7, dmg: '2d10+4', move: 3, jump: 2, xp: 900, dex: 1, boss: 1, big: 1, breath: '4d6', dc: 14 },
  sentinela: { lv: 5, nome: 'Sentinela Temporal', spr: 'angel', hp: 30, ac: 15, hit: 6, dmg: '2d6+2', range: 4, move: 4, jump: 9, fly: 1, xp: 250, dex: 3, fx: 'holy' },
  malakar: { lv: 5, nome: 'Malakar, Senhor do Tempo', spr: 'doc', hp: 140, ac: 16, hit: 7, dmg: '2d8+5', range: 1, move: 3, jump: 3, xp: 2000, dex: 2, boss: 1, scale: 1.6, warp: '3d8', dc: 15, stop: 1, rewind: 1, aura: '#b07cff' },
  cult: { lv: 2, nome: 'Cultista da Ampulheta', spr: 'cult', hp: 18, ac: 12, hit: 4, dmg: '1d6+2', move: 4, jump: 2, xp: 70, dex: 1 },
  arauto: { lv: 2, nome: 'Arauto da Ampulheta', spr: 'cult', hp: 46, ac: 13, hit: 5, dmg: '2d6', range: 4, move: 3, jump: 2, xp: 450, dex: 1, boss: 1, fx: 'dark', warp: '2d8', dc: 13, aura: '#c080ff' },
  assass: { lv: 4, nome: 'Assassino', spr: 'assass', hp: 24, ac: 15, hit: 6, dmg: '1d8+4', move: 5, jump: 3, xp: 180, dex: 4 },
  guard: { lv: 4, nome: 'Guarda Corrompido', spr: 'guard', hp: 30, ac: 16, hit: 5, dmg: '1d10+3', move: 4, jump: 2, xp: 160, dex: 0 },
  draven: { lv: 4, nome: 'Capitão Draven', spr: 'guard', hp: 72, ac: 17, hit: 7, dmg: '2d8+4', move: 4, jump: 2, xp: 700, dex: 1, boss: 1, aura: '#ffb040' },
  vspawn: { lv: 5, nome: 'Cria Vampírica', spr: 'vspawn', hp: 34, ac: 14, hit: 6, dmg: '2d6+3', move: 5, jump: 3, xp: 250, dex: 3, undead: 1, drain: 1 },
  ghost: { lv: 5, nome: 'Espectro', spr: 'ghost', hp: 28, ac: 13, hit: 6, dmg: '3d6', range: 2, move: 4, jump: 9, fly: 1, xp: 260, dex: 3, undead: 1, fx: 'dark', ghost: 1 },
  valdrek: { lv: 6, nome: 'Conde Valdrek', spr: 'valdrek', hp: 150, ac: 16, hit: 8, dmg: '2d8+5', move: 5, jump: 9, fly: 1, xp: 1500, dex: 4, boss: 1, undead: 1, drain: 1, stop: 1, dc: 15, aura: '#c02040', raise: 'vspawn' },
  lizard: { lv: 6, nome: 'Homem-Lagarto', spr: 'lizard', hp: 36, ac: 15, hit: 6, dmg: '1d10+4', move: 4, jump: 2, xp: 300, dex: 1 },
  lizshaman: { lv: 6, nome: 'Xamã Lagarto', spr: 'lizshaman', hp: 30, ac: 13, hit: 6, dmg: '3d6', range: 4, move: 4, jump: 2, xp: 320, dex: 1, fx: 'dark', healer: '2d8+4' },
  goldguard: { lv: 7, nome: 'Guardião Dourado', spr: 'goldguard', hp: 55, ac: 18, hit: 7, dmg: '2d8+4', move: 3, jump: 2, xp: 450, dex: 0 },
  serpent: { lv: 7, nome: 'Sumo-Sacerdote Serpente', spr: 'serpent', hp: 190, ac: 16, hit: 8, dmg: '3d8', range: 4, move: 3, jump: 2, xp: 2500, dex: 2, boss: 1, fx: 'dark', warp: '4d8', dc: 15, raise: 'lizard', aura: '#60ff80' },
  pirate: { lv: 6, nome: 'Pirata', spr: 'pirate', hp: 38, ac: 14, hit: 7, dmg: '1d10+4', move: 5, jump: 3, xp: 320, dex: 3 },
  captain: { lv: 6, nome: 'Capitã Corvo-Negro', spr: 'captain', hp: 130, ac: 16, hit: 8, dmg: '2d10+5', move: 5, jump: 3, xp: 1500, dex: 3, boss: 1, aura: '#40a0ff' },
  skypirate: { lv: 8, nome: 'Pirata Celeste', spr: 'pirate', hp: 48, ac: 15, hit: 8, dmg: '1d12+5', move: 5, jump: 9, fly: 1, xp: 450, dex: 3 },
  rivalmage: { lv: 8, nome: 'Mago Rival', spr: 'rivalmage', hp: 42, ac: 13, hit: 8, dmg: '3d8', range: 5, move: 4, jump: 2, xp: 520, dex: 2, fx: 'fire', breath: '5d6', dc: 15 },
  fireelem: { lv: 9, nome: 'Elemental do Fogo', spr: 'fireelem', hp: 70, ac: 15, hit: 8, dmg: '2d8+5', move: 4, jump: 3, xp: 700, dex: 2, fx: 'fire', aura: '#ff7020' },
  fireboss: { lv: 9, nome: 'Ignis, Senhor das Chamas', spr: 'fireelem', hp: 220, ac: 17, hit: 9, dmg: '3d10+5', move: 4, jump: 3, xp: 3000, dex: 2, boss: 1, fx: 'fire', breath: '7d6', dc: 16, aura: '#ffb020' },
  frostgiant: { lv: 8, nome: 'Jarl Gelo-Eterno', spr: 'frostgiant', hp: 170, ac: 15, hit: 9, dmg: '3d10+6', move: 4, jump: 2, xp: 2200, dex: 0, boss: 1, breath: '6d6', dc: 15, aura: '#80d0ff' },
  viking: { lv: 8, nome: 'Guerreiro do Norte', spr: 'viking', hp: 50, ac: 14, hit: 7, dmg: '1d12+5', move: 4, jump: 2, xp: 450, dex: 1 },
  drow: { lv: 9, nome: 'Carcereiro Drow', spr: 'drow', hp: 45, ac: 15, hit: 8, dmg: '2d6+4', range: 5, move: 5, jump: 3, xp: 550, dex: 4, fx: 'arrow' },
  drowp: { lv: 9, nome: 'Matriarca Xyrel', spr: 'drowp', hp: 190, ac: 16, hit: 9, dmg: '4d8', range: 5, move: 4, jump: 3, xp: 3000, dex: 3, boss: 1, fx: 'dark', healer: '3d8+5', stop: 1, dc: 16, aura: '#b060ff' },
  devil: { lv: 10, nome: 'Diabo da Guerra Sangrenta', spr: 'devil', hp: 80, ac: 17, hit: 9, dmg: '2d10+6', move: 5, jump: 9, fly: 1, xp: 900, dex: 3, fx: 'fire' },
  golem: { lv: 11, nome: 'Autômato de Guerra', spr: 'golem', hp: 110, ac: 18, hit: 9, dmg: '3d8+5', move: 3, jump: 2, xp: 1000, dex: 0 },
  forjador: { lv: 11, nome: 'O Forjador', spr: 'golem', hp: 260, ac: 19, hit: 10, dmg: '3d10+6', range: 1, move: 3, jump: 2, xp: 4000, dex: 0, boss: 1, breath: '7d6', dc: 17, raise: 'golem', aura: '#60c0ff' },
  devourer: { lv: 12, nome: 'O Devorador de Eras', spr: 'devourer', hp: 520, ac: 18, hit: 11, dmg: '4d10+6', move: 3, jump: 9, xp: 0, dex: 2, boss: 1, warp: '6d8', breath: '8d6', dc: 17, stop: 1, rewind: 1, aura: '#9040ff', scale: 2 },
  jester: { lv: 1, nome: 'Goblin Bufão', spr: 'jester', hp: 14, ac: 13, hit: 5, dmg: '1d6+3', move: 6, jump: 3, xp: 60, dex: 3 },
  rei_goblin: { lv: 2, nome: 'Grande Mestre Bufão', spr: 'jester', hp: 60, ac: 14, hit: 6, dmg: '2d6+3', move: 5, jump: 3, xp: 500, dex: 3, boss: 1, aura: '#ff60c0', raise: 'jester' },
  halvara: { lv: 10, nome: 'Halvara, a Maga Louca', spr: 'rivalmage', hp: 240, ac: 16, hit: 10, dmg: '4d8', range: 5, move: 4, jump: 3, xp: 4000, dex: 3, boss: 1, fx: 'fire', warp: '5d8', dc: 17, raise: 'golem', aura: '#ff4080' },
};
const XP_LV = [0, 0, 150, 450, 1000, 1800, 2800, 4000, 5500, 7500, 10000, 13000, 16500, 20500, 25000, 30000, 36000, 43000, 51000, 60000, 70000];
const MAXLV = 99;
// do nível 21 ao 99: cada nível pede um pouco mais que o anterior
for (let l = 21; l <= MAXLV; l++) XP_LV[l] = XP_LV[l - 1] + 10000 + (l - 20) * 1500;
XP_LV[MAXLV + 1] = 1e12;
// limite de atributo: 20 até o nível 20, depois +1 a cada 5 níveis
const statCap = m => m.godly ? 9999 : 20 + Math.max(0, Math.floor((m.level - 20) / 5));
const COMPANIONS = {
  borin: { name: 'Borin', race: 'anao', cls: 'clerigo', gender: 'm', st: { FOR: 14, DES: 10, CON: 16, INT: 9, SAB: 16, CAR: 12 } },
  lyra: { name: 'Lyra', race: 'elfo', cls: 'ladino', gender: 'f', st: { FOR: 10, DES: 17, CON: 13, INT: 12, SAB: 13, CAR: 11 } },
  mirela: { name: 'Mirela', race: 'humano', cls: 'mago', gender: 'f', st: { FOR: 8, DES: 14, CON: 13, INT: 17, SAB: 12, CAR: 11 } },
};
const CASTERS = ['mago', 'bruxo', 'druida', 'bardo'];
function heroSprite(race, cls, g) {
  if (race === 'elfo') return 'elf_' + g; if (race === 'anao') return 'dwarf_' + g; if (race === 'draconato') return 'lizard_' + g;
  if (race === 'meioorc') return CASTERS.includes(cls) ? 'orc_shaman' : cls === 'paladino' ? 'masked_orc' : 'orc_warrior';
  if (race === 'tiefling') return 'chort'; if (race === 'aasimar') return 'angel'; if (race === 'goblin') return 'goblin';
  return (CASTERS.includes(cls) ? 'wizzard_' : 'knight_') + g;
}
const NAMES = ['Aren', 'Kaela', 'Thorin', 'Ysolde', 'Rurik', 'Selene', 'Bram', 'Nyx', 'Oren', 'Talia', 'Grimbo', 'Zephyr', 'Iara', 'Dante', 'Mirta', 'Valen', 'Kira', 'Torvald', 'Lumi', 'Caio'];
const SHOP = [
  { id: 'pocao', nome: 'Poção de Cura', preco: 25, desc: 'Cura 2d4+4 PV', icon: 'flask_big_red' },
  { id: 'eter', nome: 'Éter Arcano', preco: 40, desc: 'Recupera 4 PM', icon: 'flask_big_blue' },
  { id: 'fenix', nome: 'Pena da Fênix', preco: 120, desc: 'A ÚNICA forma de levantar um caído (volta com metade dos PV)', icon: 'flask_big_yellow' },
  { id: 'elixir', nome: 'Elixir Maior', preco: 150, desc: 'Cura 6d8+10 PV', icon: 'flask_big_green' },
];
