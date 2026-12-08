// Mais material dos distritos 7 a 12, e as variações comuns a todos. Mesmo formato de distritos.js.
// Não presumir o sexo de quem joga.
(function (raiz) {
  'use strict';
  const H = typeof module !== 'undefined' ? require('./distritos.js') : raiz.Historias;

  function somar(d, m) {
    const h = H[d];
    h.pracas = [h.praca, ...m.pracas];
    h.gestos = [h.gesto, ...m.gestos];
    h.antes.push(...m.antes);
    h.despedida.push(...m.despedida);
    h.pares.f.push(...m.f);
    h.pares.m.push(...m.m);
  }

  somar(7, {
    pracas: [
      'Montaram o palco com toras ainda verdes, que soltam resina nos sapatos de Cíntia.',
      'A neblina desce da serra, e só se enxerga a praça até a terceira fileira.',
      'As serras pararam. O silêncio é tão grande que se ouvem os pássaros nos pinheiros.',
      'O vento espalha serragem como neve amarela sobre as urnas.',
    ],
    f: [['Olívia', 'a filha do carpinteiro'], ['Ramona', 'a mateira mais nova']],
    m: [['Inácio', 'o filho da resineira'], ['Bruno', 'o rapaz que rola toras no rio']],
    antes: [
      { t: 'O rio de toras', x: 'As toras engavetaram na curva do rio. Alguém precisa andar sobre elas e soltar a primeira.', o: [
        ['Correr por cima das toras', 'Equilíbrio', { agilidade: 1, pat: 3 }, 'Você solta a trava e chega à margem sem molhar os pés.', ['agilidade', 5], { saude: -8 }, 'Uma tora gira e prende sua perna por um instante.'],
        ['Puxar da margem com a corda', 'Força', { forca: 1 }, 'Com um tranco, o monte inteiro anda.'],
        ['Observar a correnteza antes de agir', 'Ler a água', { saber: 'agua' }, 'Você aprende onde a água corre limpa e onde ela para e apodrece.'],
      ] },
      { t: 'O incêndio no viveiro', x: 'Fumaça no viveiro de mudas, e o vento sopra para o lado das casas.', o: [
        ['Abrir um aceiro em volta', 'Fogo', { saber: 'fogo' }, 'Terra nua, e o fogo morre sem ter o que comer. O velho mateiro aprova.'],
        ['Salvar as mudas nos braços', 'Força', { forca: 1, pat: 3 }, 'Você sai com fuligem e vinte caixas.', ['forca', 4], { saude: -6 }, 'Uma brasa queima o seu antebraço.'],
        ['Acordar as casas uma a uma', 'Cuidado', { carisma: 1, pat: 2 }, 'Todos saem a tempo, ainda de cobertor.'],
      ] },
    ],
    gestos: [
      ['Raspar a bota no palco como quem limpa serragem', 'Naturalidade', { carisma: 1, pat: 3 }, 'A praça ri, e Cíntia olha para o chão sem entender.'],
      ['Olhar para a serra, não para a câmera', 'Distância', { furtividade: 1 }, 'Quem assiste se pergunta o que há lá.'],
      ['Bater duas vezes na madeira do palco', 'Superstição', { pat: 5 }, 'Os lenhadores respondem batendo os pés.'],
      ['Subir carregando a criança que chorava na fila para devolvê-la à mãe', 'Força gentil', { forca: 1, pat: 4 }, 'Um Guardião hesita e deixa passar.'],
    ],
    despedida: [
      ['Guardar uma pinha pequena que sua irmã escolheu', 'Lembrança', { pat: 5, lembranca: 'a pinha' }, '"Tem semente dentro." Ela fala como segredo.'],
      ['Ouvir sua mãe sobre que casca serve para febre', 'Remédio do mato', { sobrevivencia: 1 }, 'Ela repete até você acertar o nome da árvore.'],
      ['Subir na estante com seu irmão', 'Escalar', { agilidade: 1 }, 'O Guardião manda descer. Vocês descem pelo outro lado.'],
      ['Receber uma lasca do primeiro tronco que seu avô cortou', 'Lembrança', { pat: 5, lembranca: 'a lasca de madeira' }, 'Lisa de tanto ser manuseada.'],
      ['Treinar com seu pai o passo em folha seca', 'Silêncio', { furtividade: 1 }, 'Calcanhar por último. Ele testa de costas.'],
      ['Pedir à serraria que junte moedas', 'Apoio', { pat: 7 }, 'A capataz promete falar com um comprador da Cidadela.'],
      ['Fazer um cabo de guerra com a família e o lenço', 'Força', { forca: 1 }, 'Você puxa os três de uma vez, e eles riem chorando.'],
      ['Contar histórias das noites na mata', 'Voz', { carisma: 1 }, 'Sua irmã pede o final. Você diz que conta na volta.'],
    ],
  });

  somar(8, {
    pracas: [
      'Penduraram faixas costuradas pelas operárias. Uma delas tem um ponto torto de propósito.',
      'O apito da fábrica toca no meio do hino, e ninguém desliga.',
      'Fiapos de algodão flutuam sobre a multidão e grudam na maquiagem de Cíntia.',
      'Guardiões com fardas novas, feitas aqui, cercam a praça. Há quem reconheça a própria costura.',
    ],
    f: [['Goreti', 'a filha da bordadeira'], ['Raíssa', 'a cortadora de moldes']],
    m: [['Firmino', 'o filho do mecânico de teares'], ['Otávio', 'o entregador de linhas']],
    antes: [
      { t: 'O tear quebrado', x: 'Um tear prendeu a manga de uma colega e continua puxando.', o: [
        ['Segurar o braço da máquina', 'Força', { forca: 1, pat: 3 }, 'O tear geme e para. A colega solta o tecido.', ['forca', 5], { saude: -8 }, 'A correia queima a sua mão antes de parar.'],
        ['Cortar o tecido com precisão', 'Mão firme', { agilidade: 1 }, 'Um talho só, rente à pele, sem ferir.'],
        ['Cuidar do braço machucado depois', 'Tratar', { saber: 'medicina' }, 'A enfermeira da fábrica ensina a apertar no lugar certo.'],
      ] },
      { t: 'A encomenda secreta', x: 'Um embrulho precisa atravessar o setor sem ser aberto por ninguém. Pagam em comida.', o: [
        ['Levar costurado no forro do casaco', 'Disfarce', { furtividade: 1 }, 'Revistam seus bolsos e não pensam no forro.', ['furtividade', 4], { saude: -8, pat: -2 }, 'Um Guardião apalpa o forro, rasga tudo e bate em você ali mesmo.'],
        ['Ir pelos telhados das tecelagens', 'Agilidade', { agilidade: 1 }, 'Você chega sem passar por uma só ronda.'],
        ['Recusar com educação', 'Prudência', { carisma: 1 }, 'A mulher entende e oferece sopa assim mesmo.'],
      ] },
    ],
    gestos: [
      ['Alisar a própria gola diante da câmera', 'Orgulho do ofício', { pat: 5 }, 'Na Cidadela, perguntam quem costurou. Foi alguém da sua casa.'],
      ['Soltar um fiapo ao vento e vê-lo ir', 'Serenidade', { carisma: 1, pat: 2 }, 'A transmissão segue o fiapo e volta para os seus olhos.'],
      ['Passar rente aos Guardiões sem baixar a cabeça', 'Firmeza', { pat: 4, forca: 1 }, 'Um deles desvia o olhar primeiro.'],
      ['Subir sem fazer o palco de lata ranger', 'Leveza', { furtividade: 1 }, 'Cíntia só nota você quando já está ao lado dela.'],
    ],
    despedida: [
      ['Receber um dedal da sua avó', 'Lembrança', { pat: 5, lembranca: 'o dedal' }, '"Protege o dedo que empurra a agulha." Ela fecha sua mão.'],
      ['Aprender com sua tia um ponto que fecha ferida', 'Remendo', { sobrevivencia: 1 }, 'Ela demonstra na manga. Linha dupla, nó cego.'],
      ['Treinar com seu irmão se esconder atrás da cortina', 'Sumir', { furtividade: 1 }, 'Ele conta até dez e jura que você saiu da sala.'],
      ['Levar um botão do casaco do seu pai', 'Lembrança', { pat: 5, lembranca: 'o botão' }, 'Ele arranca na hora e fica com o casaco aberto.'],
      ['Pedir às colegas que cantem seu nome no turno', 'Povo', { pat: 7 }, 'A notícia de uma fábrica cantando chega longe.'],
      ['Carregar o fardo que sua mãe trouxe para ver se você aguenta', 'Força', { forca: 1 }, 'Você levanta. Ela finge que não esperava menos.'],
      ['Pular a corda de linha grossa com sua irmã', 'Ligeireza', { agilidade: 1 }, 'Três pulos, um tropeço de propósito, um riso.'],
      ['Falar de coisas pequenas: o gato, o jantar, a goteira', 'Calma', { carisma: 1 }, 'Por três minutos, é um dia comum.'],
    ],
  });

  somar(9, {
    pracas: [
      'O grão estocado esquenta o ar, e há quem desmaie antes do hino.',
      'Espantalhos vestidos com as cores da Cidadela enfeitam o palco. As crianças menores têm medo.',
      'Um bando de pardais disputa as migalhas entre os pés da multidão.',
      'Fizeram pão em forma de brasão para a festa. Ninguém tem permissão de comer.',
    ],
    f: [['Sônia', 'a filha do peneirador'], ['Lúcia', 'a menina que amassa o pão da vila']],
    m: [['Orlando', 'o filho da silagem'], ['Vicente', 'o condutor da carroça']],
    antes: [
      { t: 'O fogo no restolho', x: 'Alguém queimou o restolho e o vento virou para o lado do silo.', o: [
        ['Bater o fogo com sacos molhados', 'Força', { forca: 1, pat: 3 }, 'O silo fica de pé, e todos sabem por quem.', ['forca', 4], { saude: -6 }, 'A fumaça entra nos pulmões e tiram você de lá nos braços.'],
        ['Cavar a faixa de terra que barra as chamas', 'Fogo', { saber: 'fogo' }, 'O velho semeador mostra a largura certa.'],
        ['Soltar os animais antes', 'Rapidez', { agilidade: 1 }, 'Nem uma galinha se perde.'],
      ] },
      { t: 'O fiscal da balança', x: 'A balança do fiscal rouba um tanto de cada saco. Você percebe.', o: [
        ['Apontar a fraude em voz alta', 'Coragem', { carisma: 1, pat: 4 }, 'Os vizinhos cercam a balança, e ele recua.', ['carisma', 4], { saude: -6 }, 'Ninguém apoia, e o cassetete fala.'],
        ['Anotar tudo sem que ele veja', 'Observar', { furtividade: 1 }, 'Você aprende a olhar de lado.'],
        ['Carregar sacos extras para compensar', 'Resistência', { forca: 1 }, 'A família não passa o mês no aperto.'],
      ] },
    ],
    gestos: [
      ['Limpar a palha do ombro de quem está ao lado antes de subir', 'Gentileza', { pat: 4, carisma: 1 }, 'A câmera pega o gesto e repete.'],
      ['Subir com os punhos fechados', 'Gente da ceifa', { forca: 1, pat: 3 }, 'Os ceifadores reconhecem os calos.'],
      ['Olhar o céu como quem prevê chuva', 'Saber do campo', { sobrevivencia: 1 }, 'Chove à tarde, e a Cidadela fala nisso.'],
      ['Jogar um grão na urna ao passar', 'Ousadia pequena', { pat: 6 }, 'Cíntia finge não ver. Milhões viram.'],
    ],
    despedida: [
      ['Ganhar uma espiga seca trançada', 'Lembrança', { pat: 5, lembranca: 'a espiga trançada' }, 'Sua irmã trançou torto e diz que é assim mesmo.'],
      ['Ouvir seu pai sobre ler o vento no capim', 'Rastro', { sobrevivencia: 1 }, '"Capim deitado conta quem passou."'],
      ['Deitar no chão com seu irmão e sumir debaixo da mesa', 'Esconder-se', { furtividade: 1 }, 'Sua mãe procura, ri e chora no mesmo fôlego.'],
      ['Treinar com a mãe o golpe curto da foice', 'Lâmina', { forca: 1 }, 'A mão vazia desenha o arco três vezes.'],
      ['Levar um pano de pão bordado', 'Lembrança', { pat: 5, lembranca: 'o pano de pão' }, 'Ainda tem cheiro de forno.'],
      ['Pedir ao padeiro que fale de você a quem vem comprar', 'Apoio', { pat: 7 }, 'O pão dele vai até a mesa de gente importante.'],
      ['Pular o banco de um lado a outro', 'Pernas', { agilidade: 1 }, 'O Guardião olha o relógio e depois olha os seus pés.'],
      ['Fazer a família prometer jantar junta toda noite', 'Cuidado com os seus', { carisma: 1 }, 'Eles prometem, com um lugar vazio guardado.'],
    ],
  });

  somar(10, {
    pracas: [
      'Amarraram fitas nos chifres de um boi premiado ao lado do palco. Ele não gosta.',
      'A lama do último temporal obriga todos a ficar sobre tábuas.',
      'Um cavalo solto atravessa a praça antes do hino, e dois peões saem atrás.',
      'O cheiro de couro curtido chega com o vento, e Cíntia segura um lenço no nariz.',
    ],
    f: [['Jandira', 'a filha da queijeira'], ['Rita', 'a menina que cria cabras']],
    m: [['Sebastião', 'o filho do ferrador'], ['Guto', 'o tratador dos porcos']],
    antes: [
      { t: 'O parto difícil', x: 'Uma vaca está parindo de mau jeito e o veterinário não chega.', o: [
        ['Ajudar com as próprias mãos', 'Tratar', { saber: 'medicina' }, 'O bezerro respira. Você aprende a não tremer diante de sangue.'],
        ['Segurar o animal firme', 'Força', { forca: 1 }, 'Duas horas sem soltar.'],
        ['Correr até a vila atrás de ajuda', 'Fôlego', { agilidade: 1, pat: 2 }, 'Você volta com o veterinário na garupa.'],
      ] },
      { t: 'A tempestade', x: 'O rebanho se espalhou antes da noite, e a contagem é cobrada pela Cidadela.', o: [
        ['Seguir o rastro no barro', 'Rastrear', { sobrevivencia: 1 }, 'Você traz de volta até a ovelha que ninguém acharia.'],
        ['Laçar as reses no galope', 'Pontaria e força', { forca: 1, pat: 5 }, 'Três laços, três acertos. Há quem filme.', ['forca', 5], { saude: -8 }, 'A corda arrasta você pelo cascalho.'],
        ['Chamar pelo nome de cada uma', 'Voz', { carisma: 1 }, 'Elas vêm, uma a uma, no escuro.'],
      ] },
    ],
    gestos: [
      ['Tirar o chapéu para a praça', 'Respeito', { carisma: 1, pat: 3 }, 'Os homens do curral tiram os deles.'],
      ['Subir como quem monta, num salto só', 'Destreza', { agilidade: 1, pat: 3 }, 'A cena vira vinheta na transmissão.'],
      ['Acalmar o boi das fitas ao passar', 'Jeito com bicho', { pat: 6 }, 'O animal baixa a cabeça, e a Cidadela chama isso de dom.'],
      ['Cuspir na palma e apertar a mão de Cíntia', 'Costume do campo', { forca: 1 }, 'Ela quase desmaia. A praça gargalha.'],
    ],
    despedida: [
      ['Receber a fivela do cinto do seu avô', 'Lembrança', { pat: 5, lembranca: 'a fivela' }, 'Gasta de tanto uso. "Não perca."'],
      ['Ouvir sua mãe sobre qual água o bicho recusa', 'Água ruim', { sobrevivencia: 1 }, '"Se o animal não bebe, você também não."'],
      ['Praticar com seu pai a queda do cavalo', 'Rolar', { agilidade: 1 }, 'No chão da sala, três vezes.'],
      ['Levar uma trança de crina', 'Lembrança', { pat: 5, lembranca: 'a trança de crina' }, 'Sua irmã cortou escondido do dono do cavalo.'],
      ['Medir força com o tio no braço', 'Força', { forca: 1 }, 'Ele deixa você ganhar só no final.'],
      ['Ensinar ao irmão o seu lugar na ordenha', 'Calma', { carisma: 1 }, 'Falar do trabalho ajuda os dois a não falar do resto.'],
      ['Não mexer um músculo, como diante de bicho bravo', 'Imobilidade', { furtividade: 1 }, 'Sua mãe diz que parece uma estaca.'],
      ['Pedir aos fazendeiros que apostem', 'Dinheiro do campo', { pat: 7 }, 'Dois deles têm conta na Cidadela.'],
    ],
  });

  somar(11, {
    pracas: [
      'O sol cozinha a praça, e os Guardiões negam água a quem sai da fila.',
      'Cercas novas dividem as famílias por setor do pomar. Mães e filhos se procuram com os olhos.',
      'As maçãs do enfeite são de cera. Quem tem fome olha mesmo assim.',
      'Um canto baixo começa no fundo da multidão e morre quando os soldados se mexem.',
    ],
    f: [['Margarida', 'a filha da ensacadora'], ['Rosália', 'a menina que conta as caixas']],
    m: [['Ezequiel', 'o filho do enxertador'], ['Damião', 'o irmão mais velho de sete']],
    antes: [
      { t: 'A praga', x: 'Uma praga ataca o pomar do setor, e quem perder a safra é punido.', o: [
        ['Podar do alto os galhos doentes', 'Agilidade', { agilidade: 1 }, 'Você passa o dia sem descer.'],
        ['Preparar o remédio de ervas', 'Plantas', { saber: 'plantas' }, 'A velha ensina o que cura a árvore e o que mata gente.'],
        ['Carregar os baldes de calda', 'Força', { forca: 1 }, 'Os ombros ardem, mas a safra se salva.'],
      ] },
      { t: 'A vigia da torre', x: 'Um colega pequeno guardou uma fruta e a torre o viu. O vigia desce.', o: [
        ['Distrair o vigia com conversa', 'Carisma', { carisma: 1, pat: 4 }, 'Ele esquece o que viu.', ['carisma', 4], { saude: -8 }, 'A pergunta errada, e o cabo do fuzil responde.'],
        ['Sumir com a fruta antes que ele chegue', 'Mão leve', { furtividade: 1 }, 'Não acham nada. A criança não esquece.'],
        ['Assumir a culpa', 'Sacrifício', { pat: 7, saude: -6 }, 'Três chibatadas. O pomar inteiro vai lembrar o seu nome.'],
      ] },
    ],
    gestos: [
      ['Cantar duas notas do fim de turno', 'Aviso de casa', { pat: 5 }, 'A praça responde baixinho, e os soldados não sabem proibir.'],
      ['Subir de olhos nas copas ao fundo', 'Coragem quieta', { sobrevivencia: 1 }, 'Parece que você conta galhos para não tremer.'],
      ['Dar a mão à criança que chora na primeira fila', 'Cuidado', { carisma: 1, pat: 4 }, 'Um instante só, mas inteiro na tela.'],
      ['Passar rápido e leve, como entre as árvores', 'Ligeireza', { agilidade: 1 }, 'Antes de a câmera achar, você já chegou.'],
    ],
    despedida: [
      ['Ganhar uma flor seca do pomar', 'Lembrança', { pat: 5, lembranca: 'a flor seca' }, 'Sua avó guardava para uma ocasião. É esta.'],
      ['Repassar com seu pai o que as aves dizem', 'Sinais', { sobrevivencia: 1 }, '"Quando calam todas de uma vez, esconda-se."'],
      ['Treinar o salto de galho no encosto das cadeiras', 'Saltar', { agilidade: 1 }, 'Sua irmã segura a respiração a cada passo.'],
      ['Deixar a mãe esfregar folha no seu pescoço', 'Esconder o cheiro', { furtividade: 1 }, 'Cheiro de mato. "Bicho não acha o que é do mato."'],
      ['Levar um anel de casca trançada', 'Lembrança', { pat: 5, lembranca: 'o anel de casca' }, 'Feito agora, às pressas, e perfeito.'],
      ['Pedir aos do seu setor que juntem para um presente', 'Povo', { pat: 7 }, 'Quem não tem quase nada dá um pouco.'],
      ['Erguer os irmãos menores um em cada braço', 'Força', { forca: 1 }, 'Eles pedem de novo. O tempo não deixa.'],
      ['Contar uma história com final feliz', 'Voz', { carisma: 1 }, 'Você inventa na hora e acredita um pouco.'],
    ],
  });

  somar(12, {
    pracas: [
      'A sirene da mina toca uma vez, como em dia de desabamento, e todos se calam.',
      'Chuva fina transforma o pó em tinta preta que escorre pelas bandeiras.',
      'Faz um calor fora de época, e os mineiros do turno da noite mal se aguentam de pé.',
      'As lojas fecharam as portas, e os vendedores seguram o que sobrou nos braços.',
    ],
    f: [['Antônia', 'a filha do padeiro'], ['Lorena', 'a menina que cata carvão nos trilhos']],
    m: [['Zeca', 'o filho da carvoeira'], ['Matias', 'o aprendiz do relojoeiro']],
    antes: [
      { t: 'A febre da vizinha', x: 'A criança da casa ao lado arde em febre, e não há dinheiro para remédio.', o: [
        ['Ir atrás de casca de árvore perto da cerca', 'Plantas', { saber: 'plantas' }, 'Sua mãe confirma: é a casca certa. A febre baixa.'],
        ['Passar a noite com compressas', 'Cuidar', { sobrevivencia: 1, pat: 2 }, 'Ao amanhecer, a menina pede água.'],
        ['Pedir fiado em cada porta', 'Carisma', { carisma: 1, pat: 3 }, 'Você volta com meio frasco e a dívida no seu nome.'],
      ] },
      { t: 'A cerca eletrificada', x: 'Dizem que hoje a cerca está sem força. Do outro lado há comida.', o: [
        ['Passar por baixo e catar morangos', 'Furtividade', { furtividade: 1 }, 'Você volta com a boca vermelha e as mãos cheias.', ['furtividade', 4], { saude: -8, pat: -2 }, 'A força volta quando você está passando.'],
        ['Treinar arco com um galho entortado', 'Pontaria', { forca: 1 }, 'Depois de muitas flechas tortas, uma certa.'],
        ['Não ir e vender carvão catado', 'Prudência', { sobrevivencia: 1 }, 'Pouco, mas inteiro.'],
      ] },
    ],
    gestos: [
      ['Subir com a mão no peito, como quem desce à mina', 'Costume dos mineiros', { pat: 4, carisma: 1 }, 'Os homens do turno repetem o gesto sem combinar.'],
      ['Olhar os Guardiões até um desviar', 'Teimosia', { forca: 1, pat: 3 }, 'O capitão anota alguma coisa.'],
      ['Assoviar como se chama o elevador da mina', 'Som de casa', { pat: 5 }, 'Lá atrás, alguém responde: pode subir.'],
      ['Tropeçar e levantar sem ajuda', 'Teimosia de pé', { sobrevivencia: 1 }, 'Os comentaristas riem, depois param.'],
    ],
    despedida: [
      ['Guardar um caco de carvão lustroso', 'Lembrança', { pat: 5, lembranca: 'o caco de carvão' }, 'Sua irmã diz que um dia vira pedra preciosa.'],
      ['Ouvir sua mãe sobre as ervas que estancam', 'Remédio', { sobrevivencia: 1 }, 'Ela desenha a folha na poeira da janela.'],
      ['Passar sem ruído pelas tábuas com seu irmão', 'Caçador', { furtividade: 1 }, 'O Guardião se assusta ao ver você do outro lado.'],
      ['Treinar com seu tio o soco curto de mineiro', 'Força', { forca: 1 }, 'Ele manda mirar a garganta e se envergonha do que disse.'],
      ['Levar a fita do cabelo da sua irmã', 'Lembrança', { pat: 5, lembranca: 'a fita da sua irmã' }, 'Desbotada, amarrada no seu pulso.'],
      ['Pedir ao dono da venda que fale por você', 'Apoio', { pat: 7 }, 'Ele conhece o maquinista, que conhece gente na Cidadela.'],
      ['Correr a sala para esquentar as pernas', 'Pernas', { agilidade: 1 }, 'Sua mãe abre caminho entre as cadeiras.'],
      ['Cantar baixinho a canção de ninar da casa', 'Voz', { carisma: 1 }, 'Sua irmã canta junto, desafinada.'],
    ],
  });

  // ───── Variações comuns: uma por partida, sem repetir em cinco ─────
  const COMUNS = {
    // {nome} = a outra metade da dupla, {quem} = quem é, {urna} = de qual urna sai o seu nome
    sorteio: [
      'Cíntia Veludo, de peruca lilás, já tirou o primeiro nome da 61ª edição: {nome}, {quem}. Agora ela mergulha a mão na urna {urna}, onde o seu nome está.',
      'No palco já está {nome}, {quem}: foi o primeiro papel. Cíntia Veludo ajeita os cílios dourados e caminha até a urna {urna}.',
      'O primeiro papel saiu: {nome}, {quem}. A multidão ainda cochicha quando Cíntia Veludo remexe a urna {urna} com a ponta das unhas.',
      '"Que momento!", canta Cíntia Veludo, segurando {nome}, {quem}, pelo braço. Falta um nome, e ele sai da urna {urna}.',
      '{nome}, {quem}, sobe os degraus sem olhar para os lados. Cíntia Veludo sopra o confete do vestido e abre a urna {urna}.',
    ],
    voluntario: [
      'Sua voz falha, mas chega ao palco.',
      'Seu braço sobe antes que o medo consiga segurar.',
      '"Eu vou!" O grito sai maior do que você.',
      'Você dá um passo para fora da fila, e a corda dos Guardiões se abre.',
      'Ninguém entende de primeira. Você repete, e a praça gela.',
    ],
    voluntarioCarreira: [
      'Sua mão sobe antes de todas. A academia grita o seu nome.',
      'Você já está no corredor quando os outros ainda tomam fôlego.',
      'Seu "eu!" cobre o dos demais, e o instrutor sorri.',
      'Você salta a corda em vez de contorná-la, e a vaga é sua.',
      'O combinado era outro nome. Você chega primeiro assim mesmo.',
    ],
    disputa: [
      'Três mãos sobem juntas. Você vence a vaga no empurrão, sem muita elegância.',
      'Outra voz grita antes da sua. É preciso discutir no corredor, e as câmeras filmam tudo.',
      'Você tropeça na saída da fila e só chega à frente puxando um rival pela camisa.',
      'Cíntia não sabe quem falou primeiro. Você insiste mais alto até ela desistir de pensar.',
      'O favorito da turma também se oferece. Ele recua quando você não recua.',
    ],
    parado: [
      ['Ficar imóvel e esperar o nome', 'Cíntia abre o papel e lê: {eu}. É o seu nome.'],
      ['Prender a respiração e não se mexer', 'O papel faz um estalo no microfone, e vem o nome: {eu}.'],
      ['Olhar para o chão e esperar', 'Você vê só os próprios sapatos quando ouve: {eu}.'],
      ['Apertar a mão de quem está ao lado na fila', 'A mão ao lado solta a sua quando Cíntia anuncia: {eu}.'],
      ['Contar os batimentos em silêncio', 'No décimo segundo batimento, o microfone diz: {eu}.'],
    ],
    voluntariar: ['Chamar por Cíntia e se oferecer', 'Levantar o braço antes de o papel abrir', 'Gritar "eu vou no lugar"', 'Dar um passo à frente e se oferecer', 'Pedir a vaga no meio do silêncio'],
    disputar: ['Disputar a vaga e se voluntariar', 'Correr para o palco antes dos outros', 'Gritar mais alto que a turma', 'Saltar a corda para pegar a vaga', 'Furar a fila combinada da academia'],
    despedidaTexto: [
      'Uma sala fechada na Prefeitura. Sua família entra. Um Guardião marca o tempo.',
      'A porta bate e trava. Há um sofá de veludo gasto, três minutos e o rosto de quem você ama.',
      'Cheiro de mofo e cera. Sua família chega empurrada pelo corredor, e o relógio na parede começa a andar.',
      'A janela da sala dá para a praça vazia. Eles entram falando todos ao mesmo tempo.',
      'O Guardião vira de costas, o máximo de gentileza que pode. Sua família corre até você.',
    ],
    // Uma destas aparece em cada despedida, ao lado de duas opções do distrito.
    despedida: [
      ['Prometer à sua irmã que vai voltar', 'Uma promessa pesa', { carisma: 1, promessa: true }, 'Ela não chora. Só repete: "você prometeu". Você vai ouvir essa frase de novo.'],
      ['Pedir que cuidem uns dos outros', 'Pensar em casa', { sobrevivencia: 1, pat: 3 }, 'Você diz quem faz o quê e quem cuida da sua irmã. A família anota de cabeça.'],
      ['Abraçar sem dizer nada', 'Guardar as forças', { furtividade: 1 }, 'Três minutos de silêncio. Você sai com o rosto seco, e ninguém sabe o que está pensando.'],
      ['Pedir que não assistam', 'Poupar quem fica', { carisma: 1 }, 'Sua mãe diz que sim. Ninguém acredita: ela vai assistir a cada segundo.'],
      ['Dizer o que fazer se você não voltar', 'Encarar de frente', { sobrevivencia: 1, pat: 2 }, 'Seu pai tenta interromper três vezes. Você termina a lista.'],
    ],
  };

  if (typeof module !== 'undefined') module.exports = COMUNS;
  else raiz.Comuns = COMUNS;
})(typeof window !== 'undefined' ? window : globalThis);
