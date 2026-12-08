// Quem muda de partida para partida: mentor (um por distrito), aliados possíveis e favoritos rivais.
// Nomes originais. {par} vira o nome de quem vem do mesmo distrito; {d} vira o distrito.
(function (raiz) {
  'use strict';

  // Índice = distrito. g: gênero (o jogo ajusta "o mentor"/"a mentora"). Cinco apresentações cada.
  const MENTORES = [null,
    { nome: 'Verônica', g: 'f', intro: [
      'Verônica venceu aos dezessete e nunca mais saiu das revistas. Ela retoca o batom e examina você e {par} como duas peças de vitrine.',
      'No espelho do vagão, Verônica ensaia um sorriso. "Aqui se vence primeiro na foto", avisa a você e a {par}.',
      'Verônica espalha recortes sobre a mesa: todos os vitoriosos do setor. Aponta o próprio rosto e depois olha para você e {par}.',
      'Joias, perfume e uma memória de elefante. Verônica já sabe quanto você e {par} valem nas apostas.',
      '"Chorar borra a imagem", diz Verônica antes do bom-dia, e puxa duas cadeiras para você e {par}.'] },
    { nome: 'Ulisses', g: 'm', intro: [
      'Ulisses ensina na academia há quinze anos. Cicatriz no queixo, cronômetro na mão: ele manda você e {par} ficarem de pé.',
      'Ulisses venceu com um machado quebrado. Faz você e {par} apertarem a mão dele para medir a força.',
      'Sem cumprimento, Ulisses atira uma maçã para você e outra para {par}, e anota quem pegou.',
      '"Já enterrei bons alunos", diz Ulisses, seco, enquanto afia uma faca de mesa diante de você e {par}.',
      'Ulisses desenha uma arena no guardanapo e pergunta a você e a {par} por onde entrariam.'] },
    { nome: 'Dorotéia', g: 'f', intro: [
      'Dorotéia desmonta um relógio sem olhar. Venceu ligando uma cerca que ninguém sabia ligar. Quer saber o que você e {par} notam.',
      'Óculos grossos e dedos queimados de solda: Dorotéia pede silêncio a você e a {par} até terminar um cálculo.',
      'Dorotéia fala em probabilidades. Dá um número a você, outro a {par}, e diz que dá para melhorar os dois.',
      '"Toda arena é uma máquina", diz Dorotéia, e empurra para você e {par} um esquema rabiscado.',
      'Dorotéia faz três perguntas rápidas a você e a {par} antes de deixar alguém se sentar.'] },
    { nome: 'Amâncio Brás', g: 'm', intro: [
      'Amâncio Brás cheira a sal mesmo no trem. Remenda uma rede enquanto mede você e {par} com o canto do olho.',
      'Velho vitorioso do cais, Amâncio Brás conta a própria final como história de pescador, e para no pior momento para olhar você e {par}.',
      'Amâncio Brás dá um nó numa corda e entrega para você desfazer e para {par} cronometrar.',
      '"Maré não pergunta se você está com medo", diz Amâncio Brás a você e a {par}.',
      'Amâncio Brás serve caldo de peixe para três. Só começa a falar quando você e {par} limpam o prato.'] },
    { nome: 'Selma Fagulha', g: 'f', intro: [
      'Selma Fagulha tem a mão esquerda marcada de alta tensão. Apaga a luz do vagão e pergunta a você e a {par} o que ainda enxergam.',
      'Selma Fagulha venceu no escuro. Fala baixo, e você e {par} precisam chegar perto.',
      'Mastigando raiz de alcaçuz, Selma Fagulha conta quantas vezes você e {par} olharam para a porta.',
      '"Quem faz barulho vira lanterna", ensina Selma Fagulha, e espera você e {par} sentarem sem ranger.',
      'Selma Fagulha dorme com um olho aberto, e é com ele que recebe você e {par}.'] },
    { nome: 'Armando Trilho', g: 'm', intro: [
      'Armando Trilho já conduziu este mesmo trem. Conhece cada curva e segura os copos de você e de {par} antes do solavanco.',
      'Magro e inquieto, Armando Trilho não para sentado. Obriga você e {par} a conversar andando pelo corredor.',
      'Armando Trilho venceu fugindo por doze dias. "Não é bonito, mas estou aqui", diz a você e a {par}.',
      'Com um mapa velho aberto, Armando Trilho pergunta a você e a {par} onde fica a saída mais próxima.',
      'Armando Trilho chega atrasado, pede desculpa à poltrona e só então percebe você e {par}.'] },
    { nome: 'Jurema Machado', g: 'f', intro: [
      'Jurema Machado tem braços de lenhadora e voz de cantiga. Corta o pão com uma pancada e divide entre você e {par}.',
      'Jurema Machado talha um graveto enquanto escuta. A lasca cai entre você e {par} em forma de faca.',
      '"Árvore que balança muito não cai", diz Jurema Machado, e oferece colo e bronca a você e a {par}.',
      'Jurema Machado perdeu dois filhos para a Chamada. Olha para você e {par} um tempo comprido antes de falar.',
      'Jurema Machado arregaça as mangas e chama você e {par} para uma queda de braço.'] },
    { nome: 'Lázaro Linhares', g: 'm', intro: [
      'Lázaro Linhares costura o próprio casaco enquanto o trem balança. Venceu escondido dentro de um disfarce que ele mesmo fez.',
      'Lázaro Linhares ajeita a gola de {par}, depois a sua. "Eles julgam pelo pano."',
      'Tímido, Lázaro Linhares fala olhando para a agulha, e se corrige duas vezes ao dizer o nome de {par} e o seu.',
      'Lázaro Linhares mostra a você e a {par} um forro cheio de bolsos secretos.',
      '"Eu não sei lutar", confessa Lázaro Linhares a você e a {par}. "Sei não ser visto."'] },
    { nome: 'Cida do Moinho', g: 'f', intro: [
      'Cida do Moinho tem farinha nas dobras das mãos e venceu comendo o que ninguém comia. Enche o prato de você e de {par}.',
      'Cida do Moinho ri alto, arrota baixo e manda você e {par} guardarem pão no bolso.',
      '"Barriga vazia pensa mal", diz Cida do Moinho, e não fala de arena antes de você e {par} comerem.',
      'Cida do Moinho conta grãos sobre a mesa: vinte e quatro. Tira um a um e olha para você e {par}.',
      'Cida do Moinho aperta o seu braço e o de {par} como quem escolhe saca de trigo.'] },
    { nome: 'Tobias Ferrão', g: 'm', intro: [
      'Tobias Ferrão marcou gado a vida toda e fala pouco. Puxa o chapéu e observa como você e {par} andam.',
      'Tobias Ferrão venceu mancando. Bate a bengala no chão para chamar você e {par}.',
      'Com um assobio de vaqueiro, Tobias Ferrão faz você e {par} virarem a cabeça. "Bom. Ouvem."',
      '"Bicho acuado é o que morde", diz Tobias Ferrão, apontando você e {par}.',
      'Tobias Ferrão conserta uma sela no meio do vagão e pede que você e {par} segurem as pontas.'] },
    { nome: 'Dona Eulália', g: 'f', intro: [
      'Dona Eulália tem setenta anos e é a única vitoriosa viva do pomar. Pega a sua mão e a de {par} e lê as calosidades.',
      'Dona Eulália descasca uma fruta numa tira só e a divide entre você e {par}.',
      'Pequena e curvada, Dona Eulália canta baixinho até você e {par} pararem de tremer.',
      'Dona Eulália abre um lenço cheio de sementes e pergunta a você e a {par} quais matam.',
      '"Já subi muito galho fugindo", diz Dona Eulália, e bate no banco para você e {par}.'] },
    { nome: 'Baltazar', g: 'm', intro: [
      'Baltazar venceu os Jogos há vinte anos e bebe desde então. Ele olha para você e para {par} como quem já viu quarenta competidores morrerem.',
      'Garrafas rolam com o balanço do trem. Baltazar mede você e {par} como quem já sabe o fim.',
      'No vagão de jantar, Baltazar nem se levanta. Aponta duas cadeiras para você e {par}.',
      'Baltazar cheira a bebida de véspera, olha para {par}, depois para você, e suspira.',
      'Baltazar derrama o café, xinga o trem e só então encara você e {par}.'] },
  ];

  // Aliados possíveis. [nome, distrito, como se apresenta, dica, lealdade, efeito, fala ao aceitar]
  const ALIADOS = [
    ['Nara', 11, 'Nara é pequena e sobe em tudo', 'Vigia atenta, conhece plantas', 3, { saber: 'plantas' }, 'Nara ensina um assobio de três notas. "Se ouvir, é porque ainda respiro."'],
    ['Davi', 4, 'Davi é forte e sorri demais', 'Músculo, e um risco', 1, { forca: 1 }, 'Davi aperta a sua mão com força demais. "Até sobrar pouca gente."'],
    ['Mirela', 8, 'Mirela remenda qualquer coisa e fala quase nada', 'Discrição e paciência', 3, { furtividade: 1 }, 'Mirela amarra um fio vermelho no seu pulso e outro no dela.'],
    ['Juca', 10, 'Juca assobia para bichos e dorme em qualquer canto', 'Entende de mato', 2, { sobrevivencia: 1 }, 'Juca divide um pedaço de queijo roubado do jantar. Para ele, isso é contrato.'],
    ['Ximena', 1, 'Ximena treinou a vida toda e está de mal com os favoritos', 'Sabe lutar, e tem ambição', 1, { forca: 1, pat: 6 }, '"Preciso de alguém que não ronque", diz Ximena, sem sorrir.'],
    ['Teodoro', 3, 'Teodoro conta passos e desmonta o que encontra', 'Entende de armadilhas', 2, { saber: 'armadilhas' }, 'Teodoro mostra um gatilho feito com um garfo. "Isto vigia por nós."'],
    ['Bia', 9, 'Bia não para de falar e lembra de tudo o que ouve', 'Cativa as câmeras', 3, { carisma: 1, pat: 4 }, 'Bia abraça você antes de ouvir a resposta inteira.'],
    ['Rubens', 7, 'Rubens corta lenha desde os oito anos e desconfia de todos', 'Braço forte, pouca conversa', 2, { forca: 1 }, 'Rubens faz um aceno curto. "Você vigia, eu bato."'],
    ['Maíra', 5, 'Maíra enxerga no escuro melhor que qualquer um', 'Boa de noite', 3, { furtividade: 1 }, 'Maíra encosta o ombro no seu. "De noite, deixa comigo."'],
    ['Gaspar', 6, 'Gaspar conhece nós, rotas e atalhos', 'Rápido nas pernas', 2, { agilidade: 1 }, 'Gaspar desenha três rotas de fuga na poeira. Uma delas tem o seu nome.'],
    ['Dalila', 12, 'Dalila cuidava dos feridos da mina ao lado da mãe', 'Sabe tratar ferimentos', 3, { saber: 'medicina' }, 'Dalila confere um arranhão no seu braço antes de dizer "aceito".'],
    ['Quim', 2, 'Quim é enorme, gentil e péssimo mentiroso', 'Força, e coração mole', 2, { forca: 1 }, 'Quim fica vermelho. "Ninguém tinha me chamado."'],
    ['Zilá', 7, 'Zilá reconhece qualquer árvore pelo cheiro da casca', 'Mata é a casa dela', 3, { sobrevivencia: 1 }, 'Zilá entrega a você uma lasca de resina. "Para o fogo pegar."'],
    ['Benício', 9, 'Benício come devagar e guarda metade de tudo', 'Prudente com mantimento', 3, { sobrevivencia: 1 }, 'Benício reparte o pão em duas metades iguais e empurra uma para você.'],
    ['Olímpia', 1, 'Olímpia tem sorriso de capa de revista e canivete na bota', 'Atrai patrocínio', 1, { pat: 10 }, '"Lado a lado a gente aparece mais", diz Olímpia, já olhando para a câmera.'],
    ['Salim', 3, 'Salim fala com números e quase não pisca', 'Conhece os Jogos', 2, { saber: 'jogos' }, 'Salim anota alguma coisa na palma da mão. "Você aumenta as minhas chances. E eu as suas."'],
    ['Ceci', 11, 'Ceci canta baixo enquanto observa a sala inteira', 'Ouvido fino', 3, { furtividade: 1 }, 'Ceci ensina um verso. "Se eu cantar isto, esconda-se."'],
    ['Jurandir', 10, 'Jurandir já acalmou touro bravo com a voz', 'Calma que contagia', 3, { carisma: 1 }, 'Jurandir só põe a mão no seu ombro, e o coração desacelera.'],
    ['Marisol', 4, 'Marisol faz anzol de qualquer pedaço de metal', 'Pesca e nós', 2, { saber: 'armadilhas' }, 'Marisol dá a você um nó de presente. Não desata.'],
    ['Naldo', 5, 'Naldo ri de nervoso e corre mais que todos', 'Pernas rápidas', 2, { agilidade: 1 }, 'Naldo ri, tosse e aceita antes que você termine.'],
    ['Tuane', 6, 'Tuane cruzou três setores escondida num vagão', 'Sabe sumir', 2, { furtividade: 1 }, '"Quando eu sumir, não me procure. Eu volto", avisa Tuane.'],
    ['Heliodoro', 12, 'Heliodoro é magro, teimoso e acha água em pedra', 'Fareja água', 3, { saber: 'agua' }, 'Heliodoro cospe na mão e estende. É o jeito da mina.'],
    ['Edite', 8, 'Edite costurou o próprio sapato e vê o defeito de tudo', 'Atenção a armadilhas', 3, { saber: 'armadilhas' }, 'Edite aperta um ponto solto na sua manga. "Agora sim."'],
    ['Baru', 2, 'Baru quebra pedra desde cedo e quer se provar longe dos favoritos', 'Muita força', 1, { forca: 2 }, '"Até o fim", diz Baru, e desvia os olhos rápido demais.'],
  ];

  // Favorito rival (posição do "Tito" nos textos): sempre um rapaz de distrito carreirista.
  const RIVAIS_A = [
    { nome: 'Tito', treino: 'Tito, do outro lado do salão, parte um boneco ao meio e olha para ver quem assistiu.', ponto: 'o joelho esquerdo',
      espiar: 'Pela fresta, você vê Tito mancar e enfaixar o joelho esquerdo. Ninguém mais sabe.', golpe: ['Mirar o joelho esquerdo', 'Você viu o curativo', 'O joelho cede. Tito cai antes de entender como você sabia.'] },
    { nome: 'Murilo', treino: 'Murilo arremessa pesos contra a parede até o instrutor pedir que pare. Ele ri e arremessa mais um.', ponto: 'o ombro direito',
      espiar: 'Pela fresta, você vê Murilo gemer ao erguer o braço: o ombro direito sai do lugar.', golpe: ['Atacar o lado do ombro ruim', 'Ele não ergue o braço direito', 'Murilo tenta levantar a guarda e o ombro não obedece. É o fim dele.'] },
    { nome: 'Ramiro', treino: 'Ramiro corre pela parede de redes como se não pesasse nada, e pisca para a câmera lá de cima.', ponto: 'o medo de água',
      golpeSeco: ['Atirar água no rosto dele', 'Ele tem pavor de água', 'Um punhado da última água no rosto, e Ramiro perde a cabeça. Você não perde a sua.'],
      espiar: 'Pela fresta, você vê Ramiro recusar a piscina de treino, branco de pavor.', golpe: ['Puxar a luta para a água da margem', 'Ele tem pavor de água', 'Com água na cintura, Ramiro perde a cabeça. Você não perde a sua.'] },
    { nome: 'Valter', treino: 'Valter fica horas imóvel diante dos facões, escolhendo. Quando escolhe, o boneco já era.', ponto: 'a vista fraca à esquerda',
      espiar: 'Pela fresta, você vê Valter esbarrar duas vezes em coisas à esquerda dele.', golpe: ['Chegar pelo lado esquerdo', 'Ele não enxerga bem desse lado', 'Valter gira tarde demais: nunca soube de onde veio o golpe.'] },
    { nome: 'Horácio', treino: 'Horácio dá ordens aos outros favoritos e quebra uma lança só para mostrar que pode.', ponto: 'o fôlego curto',
      espiar: 'Pela fresta, você vê Horácio chiar depois de duas voltas, escondido atrás de uma toalha.', golpe: ['Fazer Horácio correr até faltar ar', 'Você ouviu o chiado', 'Na terceira volta, Horácio se curva sem ar. Você não espera ele se endireitar.'] },
    { nome: 'Saulo', treino: 'Saulo luta com dois bastões e agradece a uma plateia que ainda não existe.', ponto: 'a mão queimada',
      espiar: 'Pela fresta, você vê Saulo trocar a atadura de uma queimadura na palma direita.', golpe: ['Golpear a mão enfaixada', 'Você viu a queimadura', 'A arma salta da mão ferida de Saulo, e ele sabe que acabou.'] },
    {"nome":"Drago","treino":"Drago morde uma tira de couro e levanta o dobro do próprio peso, urrando para o camarote.","ponto":"as costas travadas","espiar":"Pela fresta, você vê Drago deitar no chão, sem conseguir endireitar as costas.","golpe":["Obrigar Drago a se curvar","As costas dele travam","Drago se dobra para golpear e não volta. Você não deixa passar."]},
    {"nome":"Narciso","treino":"Narciso luta olhando o próprio reflexo no vidro, e mesmo assim não erra.","ponto":"a vaidade","espiar":"Pela fresta, você vê Narciso ensaiar poses e perder a guarda sempre que se admira.","golpe":["Fazer Narciso olhar para a câmera","Ele não resiste a uma lente","Narciso vira o rosto para a câmera. É o último close dele."]},
    {"nome":"Bóris","treino":"Bóris não treina: senta, observa e quebra um cabo de machado com as mãos.","ponto":"o pé torcido","espiar":"Pela fresta, você vê Bóris enfaixar o tornozelo e testar o peso com cuidado.","golpe":["Forçar Bóris a girar no pé ruim","O tornozelo não aguenta","Bóris pisa torto, cai, e não tem tempo de levantar."]},
    {"nome":"Constantino","treino":"Constantino dá aula de esgrima a um instrutor, com toda a educação.","ponto":"a vista fraca sem as lentes","espiar":"Pela fresta, você vê Constantino tirar as lentes de contato, que esconde de todos, e tatear a mesa.","golpe":["Jogar areia nos olhos dele","Areia sob as lentes cega","Constantino leva as mãos ao rosto, e a luta termina ali."]},
    {"nome":"Faustino","treino":"Faustino atira machadinhas em pares e anuncia o alvo antes.","ponto":"a superstição","espiar":"Pela fresta, você vê Faustino beijar um dente num cordão e entrar em pânico quando ele cai.","golpe":["Arrancar o amuleto do pescoço","Sem o dente, ele desmorona","Faustino procura o cordão no chão em vez de olhar para você. Erro final."]},
    {"nome":"Otelo","treino":"Otelo sorri para todos, ajuda um menor a levantar e depois derruba três bonecos sem esforço.","ponto":"a palavra dada","espiar":"Pela fresta, você ouve Otelo repetir baixinho o que jurou à mãe: nunca atacar quem estiver caído.","golpe":["Fingir cair e atacar de baixo","Ele hesita diante de quem caiu","Otelo segura o golpe um instante. Você, não."]},
  ];
  // Favorita rival (posição da "Opala").
  const RIVAIS_B = [
    { nome: 'Opala', treino: 'Último dia. Opala atira facas sem olhar o alvo. Escolha bem a sua última lição.' },
    { nome: 'Vésper', treino: 'Último dia. Vésper fabrica um chicote de cabos e arranca a cabeça de um manequim. Escolha bem a sua última lição.' },
    { nome: 'Cassandra', treino: 'Último dia. Cassandra acerta três flechas no mesmo furo e boceja. Escolha bem a sua última lição.' },
    { nome: 'Marfim', treino: 'Último dia. Marfim afoga um boneco na piscina e cronometra o próprio recorde. Escolha bem a sua última lição.' },
    { nome: 'Dália', treino: 'Último dia. Dália mistura pós na mesa de venenos e sorri para o instrutor. Escolha bem a sua última lição.' },
    { nome: 'Ônix', treino: 'Último dia. Ônix derruba dois instrutores no tatame e pede um terceiro. Escolha bem a sua última lição.' },
    {"nome":"Medeia","treino":"Último dia. Medeia crava agulhas finas no pescoço de um manequim, uma a uma. Escolha bem a sua última lição."},
    {"nome":"Rubi","treino":"Último dia. Rubi corre com duas lâminas e deixa o boneco em tiras. Escolha bem a sua última lição."},
    {"nome":"Leona","treino":"Último dia. Leona arremessa uma rede, puxa e finaliza antes do apito. Escolha bem a sua última lição."},
    {"nome":"Brunilde","treino":"Último dia. Brunilde racha o escudo do instrutor com um martelo. Escolha bem a sua última lição."},
    {"nome":"Sibila","treino":"Último dia. Sibila fica parada no escuro da sala e ninguém a vê até a faca encostar. Escolha bem a sua última lição."},
    {"nome":"Granada","treino":"Último dia. Granada monta uma funda e estoura as lâmpadas do camarote, uma por uma. Escolha bem a sua última lição."},
  ];

  const ALIANCA_TEXTO = [
    'Na arena, só um sai. Mas ninguém dorme sem alguém de vigia. {a}. {b}. E há {par}, do seu setor.',
    'Duas pessoas rondam a sua mesa no almoço. {a}. {b}. {par} espera para ver o que você faz.',
    'Os pactos se formam pelos cantos do ginásio. {a}. {b}. Sem falar de {par}, que veio com você.',
    'O mentor avisa que a escolha é para hoje. {a}. {b}. A terceira porta é {par}.',
    'Na fila das cordas, chegam duas propostas. {a}. {b}. E {par} puxa a sua manga.',
  ];

  const api = { MENTORES, ALIADOS, RIVAIS_A, RIVAIS_B, ALIANCA_TEXTO };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Elenco = api;
})(typeof window !== 'undefined' ? window : globalThis);
