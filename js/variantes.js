// Situações alternativas para as telas que apareciam em toda partida. A cena escrita em
// conteudo-tributo.js é a primeira de cada grupo; aqui ficam as outras cinco.
// A ordem das opções é sempre a mesma dentro de um grupo (a regra vem da posição).
// {par} dupla do distrito · {nome} você · {nota} · {d} seu distrito · {r} último rival · {a} aliança.
(function (raiz) {
  'use strict';

  // Trem. Opções: voltar para casa, proteger, deixar um recado.
  const OBJETIVO = [
    { t: 'O guardanapo', x: 'Baltazar empurra para você um guardanapo e um lápis. "Escreva por que vale a pena sair vivo. Se não souber, a arena percebe."', o: [
      ['Desenhar a porta da sua casa', '"Uma porta. Serve. Quando as pernas pararem, pense na maçaneta."'],
      ['Escrever o nome de quem não pode chorar sozinho', 'O guardanapo é lido, dobrado e guardado no bolso. "Quem carrega gente anda mais devagar. E dorme melhor."'],
      ['Riscar o selo da Cidadela impresso no pano', 'Baltazar amassa o guardanapo antes que o garçom volte. "Essa ideia vende. E mata."'],
    ] },
    { t: 'Fita antiga', x: 'No vagão escuro, Baltazar pausa a reprise de uma edição velha no rosto de quem venceu. "Olhe bem. Que tipo de pessoa você aceita ser lá dentro?"', o: [
      ['"A que chega em casa."', '"Honesto. Guarde a vergonha para depois, se sobrar."'],
      ['"A que não solta a mão de ninguém."', 'A fita volta a rodar sem som. "Esse tipo costuma morrer. Quando vence, o país não esquece."'],
      ['"A que faz eles se arrependerem de filmar."', 'Baltazar desliga a tela na hora. "Pense isso. Não diga isso."'],
    ] },
    { t: 'Última estação', x: 'O trem diminui numa plataforma vazia. "Se pudesse descer aqui e mandar um só recado para trás", diz Baltazar, "qual seria?"', o: [
      ['"Deixem a luz acesa."', '"Bom. Quem tem para onde voltar corre mais."'],
      ['"Ninguém vai morrer sozinho perto de mim."', '"Promessa cara", murmura Baltazar, e não pede que você retire.'],
      ['"Prestem atenção no que eles fazem com a gente."', 'A janela é fechada de um puxão. "Há ouvidos neste vagão. Mais baixo."'],
    ] },
    { t: 'A conta', x: 'Baltazar espalha moedas sobre a mesa. "Patrocinador compra um motivo. Qual é o seu?"', o: [
      ['"Gente em casa que depende de mim."', '"Motivo antigo. Ainda paga."'],
      ['"Quem estiver do meu lado sai ganhando."', 'Duas moedas são empurradas na sua direção. "Isso comove os velhos ricos. Cumpra."'],
      ['"Eu quero que decorem meu nome."', '"Vão decorar. Resta saber quem."'],
    ] },
    { t: 'Sem sono', x: 'No corredor, de pijama, Baltazar admite que nunca dorme neste trecho. "Eu fiz uma promessa a mim, naquele ano. Qual é a sua?"', o: [
      ['"Voltar, do jeito que der."', '"Foi a minha também. Cumpri. Não me pergunte o resto."'],
      ['"Não largar ninguém para trás."', 'Um silêncio comprido. "Essa eu quebrei. Tente fazer melhor."'],
      ['"Estragar a festa deles."', 'Baltazar quase sorri e logo olha para a câmera do teto. "Boa noite. Você não disse nada."'],
    ] },
  ];

  // Desfile. Opções: encantador, perigoso, apaixonado, misterioso.
  const DESFILE = [
    { t: 'A roda travada', x: 'Sua carruagem engasga bem diante das arquibancadas. As outras passam, e as câmeras param em você.', o: [
      ['Rir do azar e acenar para todos', 'A arquibancada ri junto. Por um minuto, ninguém olha para os favoritos.'],
      ['Descer e destravar a roda no chute', 'O eixo estala e solta. Os comentaristas repetem o lance três vezes.'],
      ['Dar a mão para {par} descer ao seu lado', 'Vocês seguem a pé, sem se soltar. A avenida inteira suspira.'],
      ['Esperar imóvel, sem mostrar nada', 'O silêncio em volta de você fica mais interessante que a música.'],
    ] },
    { t: 'Chuva de flores', x: 'Das sacadas cai uma tempestade de pétalas. Uma flor inteira para na sua mão.', o: [
      ['Prender a flor na roupa e agradecer', 'Quem jogou aparece no telão, em lágrimas. Já é sua torcida.'],
      ['Esmagar a flor devagar, olhando a câmera', 'Um arrepio percorre a avenida. Há quem goste de ter medo.'],
      ['Entregar a flor a {par}', '{par} não sabe onde pôr os olhos. A cena vai para todos os resumos.'],
      ['Guardar a flor sem olhar para ninguém', '"Para quem será?", pergunta a transmissão a noite inteira.'],
    ] },
    { t: 'O traje aceso', x: 'A roupa que a equipe preparou brilha mais do que o ensaiado. Todo telão da avenida agora é seu.', o: [
      ['Girar para mostrar o brilho', 'Gritos, assobios, apostas. Você parece ter nascido para a festa.'],
      ['Ficar de pé como uma estátua de guerra', 'A luz marca o seu rosto de baixo para cima. Ninguém quer ter você como inimigo.'],
      ['Puxar {par} para dentro da luz', 'Duas silhuetas acesas, juntas. Os estilistas rivais xingam baixinho.'],
      ['Cobrir o brilho com a capa e revelar aos poucos', 'Cada pedaço de luz arranca um "oh". Você controla o suspense.'],
    ] },
    { t: 'A criança na grade', x: 'Uma criança da Cidadela, com a cara pintada, estica o braço por cima da grade e chama o número do seu setor.', o: [
      ['Tocar a mão dela e piscar', 'A mãe da criança é gente de dinheiro, e anota o seu nome.'],
      ['Encarar até a criança baixar o braço', 'O telão mostra o recuo. Você virou o susto da noite.'],
      ['Mostrar {par} a ela, com orgulho', '"Quem é esse par?", perguntam os apresentadores, já inventando uma história.'],
      ['Levar um dedo aos lábios, como segredo', 'A criança repete o gesto. À noite, metade da Cidadela repete também.'],
    ] },
    { t: 'O Presidente na tribuna', x: 'A carruagem para sob a tribuna. Lá de cima, o Presidente olha cada rosto, um por um, e chega ao seu.', o: [
      ['Fazer uma reverência alegre', 'A plateia aplaude os bons modos. O Presidente passa adiante, satisfeito.'],
      ['Sustentar o olhar sem piscar', 'Três segundos longos demais. Os comentaristas mudam de assunto, nervosos.'],
      ['Abraçar {par} diante da tribuna', 'Nem a solenidade segura o "ah" das arquibancadas.'],
      ['Baixar o capuz até esconder os olhos', 'O telão procura o seu rosto e não acha. Isso dá o que falar.'],
    ] },
  ];

  // Entrevista, pergunta 1. c: resposta que depende do que aconteceu com você. Opções: os quatro estilos.
  const E1 = [
    { x: '"{nome}! Nota {nota}! Os Diretores não contam nada. Conte você: o que fez lá dentro?" Cada resposta é comparada com o rosto que você já mostrou.',
      c: ['"O bastante para aquele número."', 'A sua nota foi alta: use', 'nota', 'Valentim abana o papel com a nota como um leque.'],
      o: [['"Tentei fazer alguém lá em cima sorrir."', 'Valentim finge enxugar uma lágrima.'], ['"Mostrei o que vem pela frente."', 'As luzes baixam sozinhas, e o auditório prende o ar.'], ['"Pergunte às uvas do Diretor."', 'Valentim ri sem entender e quer entender.'], ['"Fiz pensando em quem estava assistindo."', 'A câmera passeia pelos competidores, procurando quem.']] },
    { x: '"{nome}! Primeira vez na Cidadela. O que mais deixou você de boca aberta?" Nos camarotes, conferem se é a mesma pessoa do desfile.',
      c: ['"Pouca coisa. Treinei a vida toda para chegar aqui."', 'Seu setor treina para os Jogos', 'carreira', 'A torcida dos favoritos bate os pés.'],
      o: [['"Água quente que não acaba!"', 'Valentim ri junto e conta que também adora.'], ['"Como vocês dormem tranquilos."', 'Um segundo de gelo, depois um aplauso nervoso.'], ['"Uma coisa que vi e não devia ter visto."', 'Valentim finge fechar uma porta imaginária.'], ['"O jeito que alguém aqui me olhou."', 'O auditório inteiro vira o pescoço.']] },
    { x: '"Setor {d}! Vamos lá: o que a sua gente sabe que nós, da Cidadela, não sabemos?" Quem paga repara quando um competidor muda de personagem.',
      c: ['"A reconhecer o que mata e o que alimenta."', 'Você sabe algo que os outros não sabem', 'saber', 'Valentim esconde o copo, e a plateia gargalha.'],
      o: [['"A fazer festa com quase nada."', 'Valentim promete aparecer na próxima.'], ['"A não desperdiçar golpe."', 'A frase vira manchete antes de você terminar.'], ['"Se eu contar, deixa de ser nosso."', 'Valentim morde o lábio, curioso.'], ['"A esperar por quem se ama."', 'Lenços surgem nas primeiras filas.']] },
    { x: '"Três dias com uma lenda como Baltazar! Qual foi o conselho?" Vale lembrar: patrocinador desconfia de quem troca de máscara.',
      c: ['"Que me respeita. Foi o que ouvi."', 'Você conquistou quem te orienta', 'mentor', 'A câmera acha Baltazar na plateia, que assente.'],
      o: [['"Sorria, e coma enquanto é de graça."', 'Gargalhada geral. Valentim aprova o método.'], ['"Não hesite. E eu aprendo rápido."', 'Nos camarotes, alguém se ajeita na cadeira.'], ['"Que o melhor conselho não se repete na TV."', 'Valentim faz sinal de segredo.'], ['"Que se luta melhor por alguém."', '"E por quem?", insiste Valentim, sem resposta.']] },
    { x: '"Dizem que há gente perigosa nesta edição. O que você achou de Tito?" O país já formou uma ideia de você; convém não desmentir.',
      c: ['"Tito anda me olhando. Pode continuar."', 'Você já virou alvo: encare', 'marcado', 'No telão, o sorriso de Tito some.'],
      o: [['"Um amor, tirando a parte das facas."', 'Valentim quase cai do banco de tanto rir.'], ['"Achei menor de perto."', 'O auditório urra pedindo a briga.'], ['"Eu achei o que precisava achar."', 'Valentim espera a explicação, que não vem.'], ['"Não reparei. Meus olhos estavam em outra pessoa."', 'Um coro de assobios.']] },
  ];

  // Entrevista, pergunta 2. Opções: os quatro estilos. O apaixonado aproxima a dupla do distrito.
  const E2 = [
    { t: '"Do que você sente falta?"', x: 'Valentim chega a cadeira mais perto. A plateia sabe que agora vem a parte de chorar.', o: [
      ['Imitar a bronca de casa na hora do almoço', 'O auditório gargalha e reconhece a própria família.'], ['"De nada. Falta é coisa de quem não volta."', 'Valentim engole a próxima pergunta.'], ['"De um cheiro que vocês não conhecem."', 'Ninguém sabe se é pão, chuva ou outra coisa.'], ['"De nada: o que importa veio no trem."', 'Os telões procuram {par}, que quase deixa o copo cair.']] },
    { t: '"Como era um dia seu?"', x: '"Antes de tudo isso", pede Valentim. "Da hora de acordar até apagar a luz."', o: [
      ['Contar o dia em que tudo deu errado de um jeito cômico', 'Risos soltos. Você parece morar na casa ao lado.'], ['"Treinando para um dia como este."', 'A resposta cai pesada, e os apostadores gostam.'], ['"Havia uma hora do dia que era só minha."', '"Fazendo o quê?" Você sorri e não diz.'], ['"Eu arranjava desculpa para cruzar com alguém."', 'Todo o auditório já escolheu quem é, e olha para {par}.']] },
    { t: '"Do que você tem medo?"', x: 'A música para de vez. Valentim quase sussurra no microfone.', o: [
      ['"Dessas escadas, com esses sapatos!"', 'A tensão estoura em riso, e Valentim agradece o alívio.'], ['"Pergunte aos outros do que eles têm."', 'Uma onda de arrepio e aplauso.'], ['"De uma coisa só, e ela não está na arena."', 'Valentim respeita a pausa, intrigado.'], ['"De ver {par} se machucar."', '{par} olha para o chão, e a câmera não perdoa.']] },
    { t: '"Um recado para casa"', x: '"Eles estão assistindo agora", diz Valentim, apontando a lente. "É toda sua."', o: [
      ['"Não mexam nas minhas coisas, eu volto!"', 'A plateia adora. Alguém grita que vai vigiar o quarto.'], ['"Podem preparar a festa."', 'Sem um tremor na voz. Os camarotes anotam.'], ['Fazer um sinal que só a sua família entende', 'O país passa a noite tentando decifrar.'], ['"Aqui está quem eu amo. Torçam pelos dois."', 'Há quem chore abertamente.']] },
    { t: '"Quem te ensinou a ser assim?"', x: '"Ninguém nasce pronto", diz Valentim. "Quem fez você?"', o: [
      ['"Uma avó que ganhava qualquer discussão."', 'Valentim pede o telefone da avó, e o auditório ri.'], ['"A fome. Ótima professora."', 'Um silêncio incômodo, seguido de palmas fortes.'], ['"Alguém cujo nome eu não vou gastar aqui."', 'A dúvida fica no ar, bem como você queria.'], ['"Quem me ensinou está aprendendo comigo agora."', 'As lentes correm até {par} e ficam.']] },
  ];

  // Entrevista, pergunta 3 (fecha o personagem). Opções: os quatro estilos.
  const E3 = [
    { t: 'Dez segundos', x: 'A contagem aparece no telão. "Uma frase para os outros vinte e três!"', o: ['"Boa sorte, e deixem um pouco para mim!"', '"Durmam enquanto podem."', '"Eu já sei onde vocês vão olhar. Não é lá."', '"Quem tocar em quem eu amo me conhece."'] },
    { t: 'Se você voltar', x: '"E se vencer", pergunta Valentim, "qual é a primeira coisa?"', o: ['"Dar uma festa e convidar este auditório!"', '"Dormir bem. Sem remorso."', '"Resolver um assunto que é só meu."', '"Voltar a olhar nos olhos de uma pessoa."'] },
    { t: 'A aposta', x: '"Há quem aposte contra você agora mesmo. O que diz a essa gente?"', o: ['"Ainda dá tempo de mudar de ideia, eu perdoo!"', '"Guardem o recibo do prejuízo."', '"Continuem. É melhor assim."', '"Apostem em duas pessoas, não em uma."'] },
    { t: 'O título', x: '"Escolha a manchete de amanhã", diz Valentim, já empunhando uma caneta imaginária.', o: ['"A visita mais simpática da Cidadela."', '"Ninguém avisou os outros."', '"Quem é {nome}?"', '"Uma história que não acabou."'] },
    { t: 'Aos camarotes', x: 'As luzes viram para os patrocinadores. "Convença-os", pede Valentim.', o: ['"Prometo ser a parte divertida do seu dinheiro."', '"Comigo, o investimento volta."', '"Não vou prometer nada. Vejam."', '"Ajudem quem tem por quem lutar."'] },
  ];

  // Véspera. Opções: descansar, arriscar por informação, aproximar.
  const VESPERA = [
    { t: 'O banquete da despedida', x: 'A equipe serve o último jantar. O relógio passa da meia-noite.',
      rest: ['Comer pouco e ir cedo para a cama', 'Corpo descansado', 'Barriga quieta, cabeça no travesseiro. Você acorda antes de chamarem.'],
      risk: ['Sair da mesa e descer ao porão de treino', 'Informação, com risco', 'Uma porta mal fechada deixa passar luz.', 'Um alarme apita no corredor. Amanhã todos sabem que você andou bisbilhotando.'],
      bond: ['Dividir a sobremesa com {a}', 'Ficar à mesa ouvindo a equipe', '{a} confessa o medo que não mostrou a ninguém. Isso prende as pessoas.', 'A equipe se comove e comenta com quem paga.'] },
    { t: 'Telas apagadas', x: 'O andar inteiro desliga as luzes. Ninguém do seu corredor parece dormir.',
      rest: ['Fechar a cortina e forçar o sono', 'Corpo descansado', 'Demora, mas vem. De manhã as pernas respondem.'],
      risk: ['Usar a escada de serviço até o andar dos favoritos', 'Informação, com risco', 'Você cola o olho na fechadura.', 'A porta se abre na sua cara. Agora há uma promessa de acerto de contas.'],
      bond: ['Bater à porta de {a}', 'Sentar à janela até o céu clarear', 'Vocês repetem o plano até decorar. {a} agradece sem jeito.', 'Uma lente do prédio em frente acha você. A imagem toca a manhã toda.'] },
    { t: 'A banheira', x: 'Há água quente, sabonetes demais e algumas horas sem ninguém mandando em você.',
      rest: ['Banho demorado e cama', 'Corpo descansado', 'A água leva o nervoso. Você dorme de uma vez.'],
      risk: ['Seguir o barulho de pesos no andar de baixo', 'Informação, com risco', 'O barulho vem de uma sala com a porta entreaberta.', 'O chão molhado denuncia seus passos. Alguém ri e diz que lembrará.'],
      bond: ['Chamar {a} para conversar no corredor', 'Escrever um bilhete para casa', 'No chão do corredor, vocês trocam histórias bobas. A confiança cresce.', 'O bilhete é lido no ar pela manhã. A Cidadela funga.'] },
    { t: 'A festa lá embaixo', x: 'A Cidadela comemora a véspera debaixo da sua janela. A música atravessa o vidro.',
      rest: ['Tapar os ouvidos e dormir', 'Corpo descansado', 'Com o travesseiro sobre a cabeça, você some até o amanhecer.'],
      risk: ['Aproveitar o barulho para espionar', 'Informação, com risco', 'Com a música, ninguém ouve a sua chegada à sala dos favoritos.', 'A música para bem na hora do seu tropeço. Você virou alvo.'],
      bond: ['Assistir à festa com {a}', 'Aparecer na sacada para o povo', 'Vocês riem dos chapéus lá embaixo. Por uma hora, parece vida normal.', 'Gritam o número do seu setor. As câmeras adoram.'] },
    { t: 'O pesadelo', x: 'Você acorda no meio da noite com o som de um canhão que ainda não tocou.',
      rest: ['Respirar fundo e voltar a dormir', 'Corpo descansado', 'Você conta as próprias respirações até apagar. O sono fica.'],
      risk: ['Já que acordou, rondar o centro de treino', 'Informação, com risco', 'Alguém mais perdeu o sono e deixou a porta aberta.', 'Um guarda grita o seu setor. Os favoritos ouvem tudo.'],
      bond: ['Procurar {a}, que também deve estar de pé', 'Ficar na sala revendo as imagens da sua praça', '{a} está mesmo de pé. Nenhum dos lados precisa explicar.', 'Filmam você revendo a própria subida ao palco. Há quem se compadeça e pague.'] },
  ];

  // Convocação no meio da arena. Opções: [esperteza], [de frente], [não ir].
  const BANQUETE = [
    { t: 'As mochilas penduradas', x: 'Ao meio-dia, o chifre ergue mastros com uma mochila por setor. Quem quiser a sua, que suba.', o: [
      ['Esperar a luz baixar e subir por trás', 'Furtividade', 'furtividade', 'Você sobe pela sombra, corta a alça e desce antes que alguém olhe para cima.', 'Alguém vigiava os mastros. Você cai com a mochila nos braços e a perna aberta.', 'Outro competidor vigiava os mastros.'],
      ['Subir à vista de todos e defender o mastro', 'Força', 'Quem tenta te puxar leva o seu pé. Você desce com a mochila nas costas.', 'No alto do mastro não há para onde fugir.', 'Uma lâmina assobia antes de você chegar ao topo.'],
      ['Deixar os mastros para os outros', 'Os outros ficam mais fortes', 'Dois canhões. As mochilas que sobraram mudam de dono, e os donos mudam de força.'],
    ] },
    { t: 'O mapa no céu', x: 'O céu projeta um mapa: cada bolsa está num ponto diferente, e todos veem onde estão todas.', o: [
      ['Fazer a volta longa por onde ninguém olharia', 'Sobrevivência', 'sobrevivencia', 'O caminho ruim é o caminho vazio. A bolsa está intacta.', 'A volta longa também passou pela cabeça de outra pessoa. Você sai com a bolsa e um ferimento.', 'A volta longa terminava numa tocaia.'],
      ['Correr em linha reta e brigar por ela', 'Força', 'Você chega junto com outro competidor e é você quem se levanta.', 'A linha reta era vigiada dos dois lados.', 'Dois já esperavam no seu ponto do mapa.'],
      ['Esquecer o mapa e ficar onde está', 'Os outros ficam mais fortes', 'Dois canhões ao longe. Quem voltou das bolsas voltou armado.'],
    ] },
    { t: 'O antídoto', x: 'Uma poeira cinza cobre a arena e arde na garganta. Valentim avisa: os frascos do alívio estão na Trompa.', o: [
      ['Cobrir o rosto e ir rastejando na poeira', 'Furtividade', 'furtividade', 'A própria nuvem te esconde. Você pega o frasco e a bolsa ao lado.', 'Uma tosse te entrega. Você foge com a bolsa e um rasgo nas costas.', 'A tosse atraiu a lâmina certa.'],
      ['Abrir caminho à força até a mesa', 'Força', 'Quem disputa o frasco com você desiste, ou cai.', 'Sem ar, ninguém luta direito.', 'Você chegou sem fôlego, e esperavam por isso.'],
      ['Aguentar a poeira longe dali', 'Os outros ficam mais fortes', 'A garganta arde por um dia. Dois canhões soam, e quem bebeu o frasco está inteiro.'],
    ] },
    { t: 'A mesa posta', x: 'Cheiro de assado. Junto ao chifre, uma mesa comprida, com toalha, e as bolsas embaixo. Ninguém acredita na trégua anunciada.', o: [
      ['Entrar por baixo da toalha', 'Furtividade', 'furtividade', 'Entre pés que não te veem, você junta a bolsa e escapa pelo outro lado.', 'Uma faca atravessa a toalha. Você rola para fora com a bolsa e o corte.', 'A toalha não segura lâmina.'],
      ['Sentar à cabeceira e encarar quem vier', 'Força', 'Você mastiga devagar. Quem se aproxima se arrepende. Depois, leva a bolsa.', 'Trégua era só uma palavra na boca de Valentim.', 'O assado ainda estava quente quando te alcançaram.'],
      ['Não cair no cheiro', 'Os outros ficam mais fortes', 'A mesa afunda no chão ao anoitecer, depois de dois canhões. Há gente bem alimentada atrás de você.'],
    ] },
    { t: 'A oferta de troca', x: 'Descem urnas ao redor do chifre. Quem enfiar a mão leva uma bolsa; o que mais há lá dentro, só tocando.', o: [
      ['Observar quem abre primeiro e copiar o jeito certo', 'Furtividade', 'furtividade', 'Você vê onde os outros se picam, evita o fundo falso e sai com a bolsa.', 'Enquanto você observava, observavam você. Sai com a bolsa e um golpe fundo.', 'Quem observa também é observado.'],
      ['Arrebentar a urna e quem estiver perto', 'Força', 'A urna parte no segundo golpe. A bolsa é sua, e ninguém reclama.', 'O barulho chamou gente demais.', 'A urna resistiu mais do que você.'],
      ['Ficar longe das urnas', 'Os outros ficam mais fortes', 'Dois canhões. Os que voltaram trazem coisas novas nas costas.'],
    ] },
  ];

  // Cerco final. Opções: preparar o terreno, tratar-se, ir direto.
  const CERCO = [
    { t: 'A água sobe', x: 'A terra começa a devolver água: ela brota do chão e só o monte da Trompa fica seco. Você e {r} vão para lá.', o: [
      ['Subir primeiro e armar um tropeço na rampa', 'Um cipó preso entre duas pedras, na única subida. Agora é esperar.', 'A lama não segura nada do que você tenta armar.'],
      ['Limpar e amarrar os cortes antes da subida', 'Pano apertado, febre cedendo. Dá para ficar de pé.', 'Você só consegue enxaguar o que dói.'],
      ['Nadar direto até lá', 'Você chega ofegante, mas já no embalo.'],
    ] },
    { t: 'Noite ao meio-dia', x: 'O sol apaga como uma lâmpada. Resta um facho sobre a Trompa, e {r} também o vê.', o: [
      ['Montar uma armadilha na borda da luz', 'No limite do claro, um laço que ninguém enxergaria. Agora é esperar.', 'No escuro, os nós se desfazem na sua mão.'],
      ['Cuidar dos ferimentos enquanto está escuro', 'Ninguém te vê, e você trata tudo com calma.', 'Às cegas, você só aperta um pano onde dói.'],
      ['Avançar pela escuridão antes do outro', 'Você tropeça duas vezes e chega primeiro à luz.'],
    ] },
    { t: 'A matilha', x: 'Uivos fecham um círculo que diminui a cada minuto. O único lugar sem bichos é o centro, onde está {r}, ou onde logo estará.', o: [
      ['Chegar antes e escorar uma lança de pau escondida', 'Uma estaca coberta de folhas, no caminho de quem vier. Agora é esperar.', 'Não há tempo nem madeira que preste.'],
      ['Estancar o sangue para os bichos não farejarem', 'O cheiro some e o corpo agradece.', 'Você esfrega terra por cima e torce.'],
      ['Correr para o centro sem olhar para trás', 'Dentes estalam no seu calcanhar. Você chega em posição de briga.'],
    ] },
    { t: 'O chão que racha', x: 'Fendas se abrem das bordas para o meio. Quem não for para a Trompa cai. {r} já está correndo.', o: [
      ['Atravessar uma corda baixa sobre a passagem', 'Na única ponte de terra, um fio à altura da canela. Agora é esperar.', 'O tremor derruba tudo o que você amarra.'],
      ['Prender o que dói antes de saltar fendas', 'Joelho firme, ferida fechada. O corpo responde.', 'Você aperta o pano e torce para aguentar.'],
      ['Saltar de placa em placa até o meio', 'Sem parar para pensar, você chega no embalo.'],
    ] },
    { t: 'O silêncio', x: 'Tudo para: vento, bichos, água. Valentim anuncia que nada mais será dado até restar um. {r} tem tanta pressa quanto você.', o: [
      ['Usar o silêncio para preparar o chão', 'Terra solta sobre um buraco do tamanho de um pé. Agora é esperar.', 'Suas mãos tremem demais para um serviço desses.'],
      ['Gastar a hora se tratando', 'Curativo bem feito, respiração no lugar.', 'Sem o que usar, você descansa de olhos abertos.'],
      ['Encerrar logo e ir atrás', 'Você não dá ao outro a hora de descanso.'],
    ] },
  ];

  // Quando ainda há aliança. Opções: trair, enfrentar o rival em dupla, separar.
  const FINAL_ALIADO = [
    { t: 'Uma só fogueira', x: 'Restam três: você, {a} e {r}. A fogueira queima baixa, e {a} não larga a faca nem para comer.', o: [
      ['Agir enquanto {a} olha o fogo', 'Trair', 'É rápido. A Cidadela não perdoa: ali havia alguém que daria a vida por você.', 'É rápido. Nos camarotes, ninguém levanta a sobrancelha.'],
      ['Mostrar as mãos vazias e pedir mais uma luta em dupla', 'Vale se a lealdade for real', '{a} baixa a própria lâmina. "Vamos terminar isso."', 'A guarda baixada durou um segundo a mais do que devia.', '{a} sorri, vê as suas mãos vazias e avança.'],
      ['Levantar e seguir cada um para um lado', 'Limpar as mãos', 'Antes do amanhecer, um canhão. Era {a}.'],
    ] },
    { t: 'O anúncio', x: '"Resta pouca gente", canta a voz de Valentim. {a} faz a conta com os dedos: você, {a} e {r}.', o: [
      ['Não esperar o fim da conta', 'Trair', '{a} nem se defende de verdade. A vaia da Cidadela dura muito.', 'Termina antes do eco da voz. A Cidadela só toma nota.'],
      ['"Primeiro {r}. Depois a gente vê."', 'Vale se a lealdade for real', '{a} estende a mão. "Depois a gente vê."', 'O depois chegou antes do combinado.', '{a} aperta sua mão e não solta, porque a outra já vem armada.'],
      ['Dizer adeus enquanto ainda dá', 'Limpar as mãos', '{a} assente e some. O canhão que vem depois é de {a}.'],
    ] },
    { t: 'O sono de um só', x: '{a} adormeceu no seu turno de vigia, com a cabeça no seu ombro. Só restam vocês e {r}.', o: [
      ['Resolver agora, sem acordar', 'Trair', 'Foi confiança demais. O país inteiro viu, e não esquece.', 'Foi um cochilo caro. A Cidadela dá de ombros.'],
      ['Acordar {a} e propor caçar o rival a dois', 'Vale se a lealdade for real', '"Você podia ter me matado", diz {a}. "Então vamos."', 'Quem acorda assustado ataca primeiro.', '{a} desperta, entende errado ou entende certo, e crava a lâmina.'],
      ['Escorregar para fora e partir sem ruído', 'Limpar as mãos', 'Você não vê o que acontece. Só ouve o canhão, e sabe que era {a}.'],
    ] },
    { t: 'A conversa', x: '{a} quebra o silêncio: "A gente sabe contar. Três de pé, e uma vaga." O terceiro é {r}.', o: [
      ['Responder com o primeiro golpe', 'Trair', '{a} só pergunta "por quê". A Cidadela faz a mesma pergunta, aos gritos.', '{a} já esperava, mas não a tempo.'],
      ['"Enquanto {r} respirar, somos um time."', 'Vale se a lealdade for real', '{a} solta o ar. "Era o que eu queria ouvir."', 'O time tinha prazo, e você não sabia qual.', '{a} concorda com a cabeça e ataca com a mão.'],
      ['"Então vai. Não quero ver."', 'Limpar as mãos', '{a} vai sem olhar para trás. O canhão não demora.'],
    ] },
    { t: 'O presente envenenado', x: 'Um paraquedas desce com uma só lâmina nova, bem entre você e {a}. {r} ainda está solto na arena.', o: [
      ['Chegar primeiro à lâmina e usá-la', 'Trair', 'Era o que os Diretores queriam, mas não o que o público queria: {a} confiava em você.', 'A Cidadela aplaude sem entusiasmo. Era previsível.'],
      ['Empurrar a lâmina para {a}', 'Vale se a lealdade for real', '{a} olha a lâmina, olha você, e a guarda para {r}.', 'Dar a lâmina era dar a escolha.', '{a} aceita o presente e o estreia em você.'],
      ['Largar tudo ali e ir embora', 'Limpar as mãos', 'Alguém fica com a lâmina. Pelo canhão, não foi {a}.'],
    ] },
  ];

  // Último confronto. frente, armadilha, cansar, apelar.
  const FINAL_LUTA = [
    { t: 'Em cima do chifre', x: 'O único chão firme é o telhado curvo da Trompa, e {r} sobe pelo outro lado.',
      frente: ['Disputar o topo no corpo a corpo', 'Força', 'Dois corpos no metal escorregadio. Só um não rola lá para baixo.', 'O seu pé escorrega primeiro no metal, e {r} só precisa empurrar.'],
      armadilha: ['Atrair o rival para o que você preparou', 'O pé encontra o que você deixou ali. É o segundo de que você precisava.', '{r} vê o que você preparou e passa por cima. Quem tropeça na pressa é você.'],
      cansar: ['Rodar o telhado até o outro perder o fôlego', 'Fôlego', 'Na terceira volta, as pernas do rival falham, e as suas não.', 'Na terceira volta, são as suas pernas que falham. {r} alcança você na beirada.'],
      apelar: ['Sentar no topo e se recusar a lutar', 'Só funciona com o público inteiro ao seu lado', 'O público não aceita ver você cair. Os Diretores viram o telhado, e só o outro lado desaba.', 'Os Diretores não se comoveram com a sua pausa.', 'Você espera um sinal do céu. Vem do lado.'] },
    { t: 'Três feras e dois competidores', x: 'Os portões do chão se abrem. {r} e você têm o mesmo problema, com dentes, e só um vai resolvê-lo.',
      frente: ['Empurrar o rival para o caminho das feras', 'Força', 'Um empurrão no momento exato. Você não olha o resto.', '{r} firma os pés e gira. Quem vai parar no caminho das feras é você.'],
      armadilha: ['Fazer feras e rival passarem pela armadilha', 'O que você armou pega quem vem na frente. Não é você.', 'As feras desviam do que você armou, e {r} vem junto. A armadilha fica para trás, vazia.'],
      cansar: ['Correr em círculos até as feras escolherem o outro', 'Fôlego', 'As feras seguem quem cansa primeiro. Não é você.', 'Quem cansa primeiro é você. As feras sabem disso, e {r} só assiste.'],
      apelar: ['Ficar de pé, de mãos vazias, olhando a câmera', 'Só funciona com o público inteiro ao seu lado', 'Os gritos do público seguram as feras. Os portões se fecham só do seu lado.', 'As feras não assistem televisão.', 'Você abre os braços. O público não chega a tempo.'] },
    { t: 'No escuro', x: 'Os Diretores apagam o céu. Você ouve a respiração de {r} em algum ponto, perto.',
      frente: ['Saltar na direção do som', 'Força', 'Você acerta o corpo antes que haja tempo de reagir. A luz volta sobre você.', 'Seu salto passa ao lado do som. {r} estava atrás, e é de lá que vem o golpe.'],
      armadilha: ['Fazer barulho do lado certo da armadilha', 'Um baque, um grito, e você já está em cima.', 'O barulho sai do lado errado. {r} contorna o que você armou e acha você no breu.'],
      cansar: ['Atirar pedras e deixar o outro golpear o nada', 'Fôlego', 'Golpe após golpe no vazio. Quando o braço pesa, você chega.', 'Uma pedra cai curta e entrega de onde veio. {r} para de golpear o nada e vem direto em você.'],
      apelar: ['Falar com o país no meio do breu', 'Só funciona com o público inteiro ao seu lado', 'Sua voz vai ao ar, e a multidão exige luz sobre você. Uma descarga cai onde está o rival.', 'Falar no escuro é entregar a posição.', 'Sua voz guia a lâmina até você.'] },
    { t: 'A proposta', x: '{r} baixa a arma. "Metade do caminho cada um, e a gente acaba com honra." Os olhos dizem outra coisa.',
      frente: ['Não negociar e partir para cima', 'Força', 'A conversa era para ganhar tempo, e você não deu tempo algum.', '{r} já esperava a investida. Um passo para o lado, e a arma baixada sobe.'],
      armadilha: ['Aceitar e recuar até a armadilha', '{r} avança na traição esperada e cai na sua.', '{r} não morde a isca: para antes do lugar marcado, atira a arma e acerta você.'],
      cansar: ['Fingir que aceita e esticar a conversa', 'Fôlego', 'O cansaço do outro cobra o preço de cada minuto. Você só precisa de um golpe.', 'A conversa se estica até a sua atenção falhar. É nesse instante que {r} ataca.'],
      apelar: ['Jogar a arma fora de verdade', 'Só funciona com o público inteiro ao seu lado', 'Quando o rival ataca, o país urra, e os Diretores derrubam uma rocha entre vocês. Do lado errado para um só.', 'A honra era isca.', 'Você acreditou. O golpe vem na hora do aperto de mão.'] },
    { t: 'O vendaval', x: 'Um vento de arrancar o chão varre o centro. Você e {r} mal conseguem ficar de pé.',
      frente: ['Agarrar o rival e rolar no chão', 'Força', 'Seus braços não largam. Quando você solta, soa o canhão.', 'Vocês rolam no chão, e quem fica por baixo é você.'],
      armadilha: ['Puxar a briga para o que você armou antes do vento', 'Debaixo da poeira, o que você preparou continua lá. O rival descobre tarde.', 'O vento desfez o que você preparou. Quando você percebe, {r} já está em cima.'],
      cansar: ['Ficar contra o vento e deixar o outro vir', 'Fôlego', 'Cada passo contra o vento custa dobrado a quem persegue. No fim, não sobra braço.', 'Uma rajada tira você do prumo. {r} vem com o vento nas costas e não erra.'],
      apelar: ['Abrir os braços e deixar o vento levar a arma', 'Só funciona com o público inteiro ao seu lado', 'O clamor é tanto que o vendaval muda de direção e arrasta apenas o seu adversário.', 'O vento não escolhe lados, mas {r} escolhe.', 'Sem arma, o vento é o menor problema.'] },
  ];

  // Coroação. Opções: obedecer, desafiar (precisa de apoio alto), promessa.
  const COROACAO = [
    { t: 'O brinde', x: 'Taça na mão, diante do Presidente. "Um brinde", pede Valentim, "de quem venceu a quem?"',
      o: [['Brindar à generosidade da Cidadela', 'Proteger a família', 'A taça sobe, o roteiro se cumpre. Sua casa ganha telhado novo. À noite, você não consegue engolir nada.'],
        ['Brindar aos vinte e três', 'Um recado', 'Taças param no ar. Alguns, depois muitos, bebem junto. Você é popular demais para um acidente, por ora.', 'Cortam o som. Semanas depois, quem era próximo de você perde o trabalho, a ração e a porta de casa.'],
        ['Brindar a quem esperou por você', 'Só você e sua família entendem', 'Você ergue a taça para a lente e não precisa de mais nada. O país entende a parte que pode.']] },
    { t: 'A reprise', x: 'No telão, os melhores momentos. As câmeras filmam o seu rosto enquanto você revê. "O que sente?"',
      o: [['"Gratidão por ter tido esta chance."', 'Proteger a família', 'Sorriso na hora certa, até o fim. Os seus ficam em paz. Você aprende a não ouvir o próprio nome.'],
        ['Virar de costas para o telão', 'Um recado', 'O auditório entende e se cala com você. Tirar você de cena agora faria barulho demais.', 'A imagem volta para o telão. No setor, as rações encolhem no mês seguinte, e todos sabem por quê.'],
        ['"Sinto que cumpri o que disse."', 'Só você e sua família entendem', 'Em casa, alguém para de chorar. Na Cidadela, ninguém consegue dizer o que há de errado na frase.']] },
    { t: 'A coroa', x: 'O Presidente em pessoa segura a coroa. Inclina-se e murmura, longe dos microfones: "Sorria para mim."',
      o: [['Sorrir como foi pedido', 'Proteger a família', 'A foto fica perfeita. Em casa, há comida. O perfume doce do Presidente te persegue por anos.'],
        ['Receber a coroa sem sorrir', 'Um recado', 'O país vê um rosto sério sob o ouro, e começa a imitar. Por enquanto, não podem tocar em você.', 'A foto é trocada por uma do ensaio. Um mês depois, há uma prisão na sua rua. É o troco do sorriso.'],
        ['Fechar os olhos e pensar na promessa', 'Só você e sua família entendem', 'A lágrima que cai não ofende ninguém e comove a todos. Você volta para casa como prometeu.']] },
    { t: 'A pergunta sem roteiro', x: 'Valentim se atrapalha nas fichas e improvisa: "Tem alguém que você queria que estivesse aqui?"',
      o: [['"Só o Presidente, e ele já está."', 'Proteger a família', 'Risos aliviados. A resposta compra tranquilidade para os seus, e custa um pedaço de você.'],
        ['Responder com um nome da arena', 'Um recado', 'Um segundo de silêncio, e o auditório repete o nome. A Cidadela engole, porque o país está olhando.', 'A transmissão pula para os fogos. Na volta ao setor, a casa da sua família foi revistada até o forro.'],
        ['"Está me esperando, não precisa vir."', 'Só você e sua família entendem', 'Ninguém corta uma frase assim. Você cumpriu a palavra e o país viu.']] },
    { t: 'O discurso escrito', x: 'Entregam um cartão com o seu discurso. A letra é miúda, e o Presidente conhece cada linha.',
      o: [['Ler palavra por palavra', 'Proteger a família', 'Você não erra uma vírgula. A recompensa chega em caixas. A vergonha, de noite.'],
        ['Dobrar o cartão e falar de quem ficou', 'Um recado', 'As lágrimas do auditório são o seu escudo. O Presidente guarda o cartão e espera.', 'O microfone morre na segunda frase. O preço chega depois, cobrado de quem você ama.'],
        ['Ler, e acrescentar uma frase de casa', 'Só você e sua família entendem', 'O roteiro inteiro, mais seis palavras. Só uma pessoa no país sabe o que significam.']] },
  ];

  // Manobras em dupla. [botão, certo, ferimento, morte, fuga]
  const claro = (t, re, fim) => (re.test(t) ? t : `${t} ${fim}`);
  const M = (r, certo, ferido, morreu, fugiu) => ({ r, certo, ferido,
    morreu: claro(morreu, /canhão/i, 'O canhão soa.'), fugiu: claro(fugiu, /apanh|golpe/i, 'O golpe que era para dois sobra para você.') });
  const MANOBRAS = {
    luta: [
      M('Deixar {a} puxar o ataque', '{a} avança primeiro, e você termina o serviço.', '{a} abre caminho e paga com um corte fundo. Você também não sai inteiro.', '{a}, já sem forças, vai na frente pela última vez. O canhão soa, e você escapa.', '{a} faz que avança e dispara para o outro lado. Você apanha só.'),
      M('Tentar um golpe duplo com {a}', 'Um alto, um baixo, no mesmo instante. Não há defesa para os dois lados.', 'O tempo sai errado: {a} se machuca, e sobra para você.', 'Com o corte aberto, {a} chega tarde ao golpe, e não se levanta mais.', 'Na hora do golpe, só existe o seu. {a} sumiu.'),
    ],
    vigia: [
      M('Seguir o sinal de {a} lá do alto', '{a} avisa cada movimento, e você sai ileso.', 'O aviso chega tarde. {a} desce para ajudar e se fere, e você também.', '{a} não consegue descer a tempo com o ferimento. Soa o canhão, e você corre.', 'O sinal não vem. {a} já está longe, e você descobre apanhando.'),
      M('Deixar {a} cobrir a retaguarda', 'Ninguém te pega pelas costas. A dupla sai inteira.', '{a} segura quem vinha por trás e leva o golpe. Você sai arranhado.', 'Sem forças, {a} segura a retaguarda até onde aguenta. Não aguenta muito.', 'Você olha para trás e não há retaguarda nenhuma.'),
    ],
    agua: [
      M('Fugir pelo caminho da água que {a} conhece', '{a} te leva por onde ninguém sabe passar.', 'Na passagem estreita, {a} se corta feio, e você também.', 'Com o ferimento, {a} escorrega na passagem e não volta. Você segue só.', '{a} entra na passagem primeiro e não te espera.'),
      M('Fazer o inimigo afundar na lama com {a}', '{a} escolhe o chão mole, e o perigo fica preso nele.', 'O chão mole engana vocês também: {a} se machuca, e você leva a sobra.', '{a} não tem força para sair da lama. O canhão confirma.', '{a} salta para o chão firme e deixa você no mole.'),
    ],
    cura: [
      M('Não desgrudar de {a} e recuar sem pânico', 'Passo a passo, sem se separar, vocês saem sem um arranhão.', '{a} te cobre na retirada e se fere. Você não escapa limpo.', '{a} mal anda, e a retirada é lenta demais. Só você chega.', 'No terceiro passo, você está recuando só.'),
      M('Distrair enquanto {a} acha a saída', '{a} acha a brecha e te puxa por ela.', 'A saída tinha espinhos. {a} se rasga, e você apanha enquanto espera.', '{a}, sem fôlego, não chega à saída.', '{a} acha a saída e usa sem avisar.'),
    ],
    geral: [
      M('Atacar cada um por um lado', 'Cercado, o perigo não sabe para onde olhar.', 'A pinça fecha torta. {a} se machuca e você também.', 'Do outro lado, {a} não aguenta o tranco. Soa o canhão.', 'Do outro lado não aparece ninguém.'),
      M('Fazer {a} de isca', 'A isca funciona, e você pega o perigo distraído.', 'A isca quase é engolida. {a} sai sangrando, e você paga o resgate.', 'A isca estava fraca demais para correr. {a} não volta.', '{a} ouve o plano, concorda e foge.'),
    ],
    floresta: M('Subir nos galhos e cair sobre o perigo com {a}', 'Dois pesos de cima, ao mesmo tempo. Acaba ali.', 'Um galho parte. {a} cai mal, e você também.', '{a}, com o ferimento, não consegue segurar o galho.', '{a} sobe e continua subindo, sem você.'),
    serra: M('Soltar a neve da encosta em dupla', 'O monte desce certinho e separa vocês do perigo.', 'A neve vem mais larga do que devia e arrasta {a}. Você se rala puxando.', '{a} não corre o bastante, e a neve cobre tudo.', 'Você empurra sem ajuda. {a} já desceu a encosta.'),
    mangue: M('Sumir com {a} entre as raízes e a névoa', 'A névoa engole vocês. O perigo passa reto.', '{a} prende a perna nas raízes, e o resgate custa sangue aos dois.', 'A maré sobe antes de {a} se soltar.', 'Na névoa, {a} aproveita para sumir de verdade.'),
    ilha: M('Empurrar com {a} as pedras soltas da encosta', 'A rocha quente rola, e o caminho fica de vocês.', 'Uma pedra volta. {a} se queima, e você também.', '{a}, sem força nas pernas, não sai da frente.', '{a} solta a pedra antes da hora e dá no pé.'),
    ruinas: M('Derrubar uma parede podre com {a}', 'O muro desaba na medida. Do outro lado, silêncio.', 'O muro cai de lado. {a} fica sob o entulho por um triz, e você se fere puxando.', '{a} não sai de baixo do entulho.', 'O muro não cai porque falta o outro ombro.'),
    canion: M('Usar o eco com {a} para confundir', 'Vozes vêm de toda parte. O perigo se perde no paredão errado.', 'O eco engana vocês primeiro. {a} leva a pior, e você, o resto.', '{a} grita, o perigo acha o grito certo, e não há como correr.', 'Só o seu grito ecoa. {a} calou e partiu.'),
    deserto: M('Cegar o perigo chutando areia dos dois lados com {a}', 'Uma nuvem de areia, e vocês já estão longe.', 'O vento devolve a areia. {a} se fere sem enxergar, e você também.', '{a} fica para trás dentro da nuvem.', '{a} usa a sua nuvem para ir embora.'),
  };

  // Os botões de qualquer dupla aparecem muito: cada vez, outra forma de dizer.
  const linhas = [
    [true,"{a} avança primeiro, e você termina o serviço.","{a} abre a briga, e o seu golpe fecha.","Com {a} na frente, resta pouco para você fazer, e você faz.","{a} chama o perigo para si, e você chega pelo lado.","A investida de {a} desmonta a defesa. O resto é seu.","Um avanço de {a}, um golpe seu, e silêncio."],
    [true,"Um alto, um baixo, no mesmo instante. Não há defesa para os dois lados.","Os dois golpes chegam juntos, e nada resiste.","Em cima e embaixo, no mesmo piscar de olhos.","O ataque combinado sai limpo.","Sem uma palavra, os dois braços descem no tempo certo.","Quem se defende de um esquece o outro."],
    [true,"{a} avisa cada movimento, e você sai ileso.","Cada sinal de {a} chega na hora, e você nem se arranha.","Lá do alto, {a} vê primeiro, e você escapa.","Um assobio para a esquerda, outro para parar: você sai ileso.","{a} guia os seus passos até o perigo ficar para trás.","Com olhos no alto, nada te surpreende."],
    [true,"Ninguém te pega pelas costas. A dupla sai inteira.","Com a retaguarda coberta, você olha só para a frente. Deu certo.","{a} segura as costas, e a dupla sai sem um arranhão.","Quem tentou chegar por trás encontrou {a} esperando.","Costas com costas, vocês abrem caminho.","{a} não deixa passar nada. Saem inteiros."],
    [true,"{a} te leva por onde ninguém sabe passar.","O caminho molhado de {a} despista o perigo.","Só {a} sabia daquela passagem, e ela salva a dupla.","{a} vai na frente pelo córrego, e o rastro some.","Pela água, sem pegadas, vocês somem.","{a} acha o vau certo, e o perigo fica na outra margem."],
    [true,"{a} escolhe o chão mole, e o perigo fica preso nele.","O chão engole os passos do perigo, não os seus.","{a} aponta onde pisar. Quem vem atrás não sabe, e atola.","A lama faz o serviço, com a ajuda de {a}.","Presa no atoleiro, a ameaça já não alcança ninguém.","{a} escolheu bem o terreno: só vocês saem andando."],
    [true,"Passo a passo, sem se separar, vocês saem sem um arranhão.","Sem soltar o passo de {a}, você atravessa o aperto ileso.","A calma de {a} contagia, e a retirada sai perfeita.","Devagar e sem dar as costas, vocês deixam o perigo.","{a} dita o ritmo da retirada. Ninguém se fere.","Juntos e sem correria, a dupla escapa."],
    [true,"{a} acha a brecha e te puxa por ela.","Enquanto você chama a atenção, {a} abre a porta de saída.","{a} encontra a passagem a tempo.","A brecha aparece, e {a} te arrasta por ela.","Você ganha segundos, e {a} os transforma em fuga.","{a} grita o caminho, e dá certo."],
    [true,"Cercado, o perigo não sabe para onde olhar.","De dois lados ao mesmo tempo, não há para onde virar.","A pinça fecha certinha.","O perigo escolhe um lado e leva do outro.","Entre você e {a}, não sobra saída para a ameaça.","O cerco a dois funciona."],
    [true,"A isca funciona, e você pega o perigo distraído.","Enquanto olham para {a}, você age.","O truque dá certo: ninguém te viu chegar.","{a} faz o barulho, você faz o resto.","A distração dura o bastante para o seu golpe.","O olhar vai para {a}, e é tarde quando volta."],
    [true, 'Atacar cada um por um lado', 'Fechar o cerco em pinça com {a}', 'Dividir a atenção do perigo com {a}', 'Avançar pelos dois flancos', 'Mandar {a} pela esquerda e ir pela direita', 'Abrir distância de {a} e atacar junto'],
    [true, 'Fazer {a} de isca', 'Pedir que {a} chame a atenção', 'Atrair o perigo com {a} à mostra', 'Deixar {a} aparecer primeiro', 'Usar {a} para puxar o olhar', 'Combinar que {a} faça barulho'],
  ];

  const api = { linhas, OBJETIVO, DESFILE, E1, E2, E3, VESPERA, BANQUETE, CERCO, FINAL_ALIADO, FINAL_LUTA, COROACAO, MANOBRAS };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Variantes = api;
})(typeof window !== 'undefined' ? window : globalThis);
