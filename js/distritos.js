// A vida em cada distrito antes dos Jogos. Textos e nomes originais.
// Opção: [rótulo, detalhe, efeito, resultado, teste?, efeito se falhar?, resultado se falhar?]
// Efeito: { forca, agilidade, sobrevivencia, furtividade, carisma, pat, saude, saber, lembranca }
// Não presumir o sexo de quem joga em nenhum texto.
(function (raiz) {
  'use strict';

  const HISTORIAS = [
    null,

    // ───── 1 · artigos de luxo (carreiristas) ─────
    {
      praca: 'Tapetes claros cobrem a praça, e há mais flores que gente chorando. Aqui a Chamada é festa: quem treina disputa a vaga.',
      pares: {
        f: [['Safira', 'a filha do ourives'], ['Ariela', 'a campeã de arco da academia'], ['Bianca', 'a herdeira de uma casa de perfumes']],
        m: [['Enzo', 'o filho do joalheiro'], ['Lorenzo', 'o primeiro da turma de lanças'], ['Dante', 'o sobrinho de um antigo vitorioso']],
      },
      antes: [
        { t: 'A academia', x: 'Último treino antes da Chamada. A instrutora está de olho em quem merece a vaga, e quer ver do que você é capaz.', o: [
          ['Desafiar a primeira da turma no combate', 'Força', { forca: 1, pat: 5 }, 'Você derruba a favorita da instrutora. O salão inteiro anota o seu nome.', ['forca', 6], { saude: -8 }, 'Você vai ao chão duas vezes. A instrutora vira o rosto.'],
          ['Repetir a pista até decorar cada salto', 'Agilidade', { agilidade: 1 }, 'Na décima volta, o corpo faz sozinho o que a cabeça pedia.'],
          ['Convidar a instrutora para jantar em casa', 'Influência', { pat: 7 }, 'Entre taças e promessas, seu nome ganha padrinhos na Cidadela.'],
        ] },
        { t: 'A oficina da família', x: 'Chegou uma encomenda urgente da Cidadela: um broche para a esposa de um patrocinador. A oficina precisa de mãos.', o: [
          ['Entregar a joia pessoalmente', 'Fazer contato', { carisma: 1, pat: 6 }, 'A cliente pergunta seu nome e promete torcer. Gente assim cumpre promessas caras.'],
          ['Passar a noite lapidando', 'Mãos firmes', { furtividade: 1 }, 'Paciência e um pulso que não treme. Serve para outras coisas.'],
          ['Ficar com as lâminas de corte e treinar às escondidas', 'Arriscado', { agilidade: 1 }, 'Pequenas, afiadas e rápidas. Você aprende o peso de cada uma.', ['furtividade', 4], { saude: -6 }, 'A lâmina escorrega e abre a palma da sua mão.'],
        ] },
        { t: 'A festa da véspera', x: 'Os filhos das melhores famílias comemoram na cobertura. Todos querem saber quem vai se oferecer.', o: [
          ['Brincar de quem aguenta mais sem dormir', 'Orgulho', { sobrevivencia: 1 }, 'Você vê o sol nascer de pé, enquanto os outros roncam nos sofás.'],
          ['Anunciar que a vitória já é sua', 'Fama', { pat: 8, carisma: -1 }, 'A frase chega à Cidadela antes do café. Nem todo mundo gostou.'],
          ['Sair cedo e rever combates de edições passadas', 'Estudar', { saber: 'jogos' }, 'Você nota o padrão: o céu muda antes de um desastre, e o que é de graça costuma cobrar caro.'],
        ] },
      ],
      despedida: [
        ['Ouvir sua mãe repassar o que dizer às câmeras', 'Postura', { carisma: 1, pat: 3 }, '"Queixo alto, sorriso curto." Ela ajeita sua gola como quem embrulha uma encomenda.'],
        ['Aceitar o anel de um antigo vitorioso', 'Símbolo caro', { pat: 8, lembranca: 'o anel' }, 'O anel brilha nas câmeras. Quem já ganhou apostou em você.'],
      ],
      gesto: ['Caminhar até o palco acenando como quem já venceu', 'Espetáculo', { pat: 6, carisma: 1 }, 'A praça bate palmas no ritmo dos seus passos.'],
    },

    // ───── 2 · pedreiras e armamento (carreiristas) ─────
    {
      praca: 'A praça é de pedra cinza, com Guardiões nascidos aqui mesmo em cada esquina. Ninguém chora: servir à Cidadela é honra de família.',
      pares: {
        f: [['Petra', 'a filha do capataz da pedreira'], ['Valquíria', 'a melhor lançadora do quartel'], ['Brenda', 'a neta de um armeiro']],
        m: [['Breno', 'o filho do comandante'], ['Maciel', 'o rapaz que quebra blocos desde os dez anos'], ['Heitor', 'o aprendiz da fábrica de armas']],
      },
      antes: [
        { t: 'A pedreira', x: 'O capataz paga em dobro para quem descer ao paredão. É o melhor treino que existe, e já matou gente.', o: [
          ['Quebrar blocos até o fim do turno', 'Força', { forca: 1 }, 'Os braços pesam à noite, e amanhecem maiores.'],
          ['Escalar o paredão sem corda', 'Agilidade, com risco', { agilidade: 1, pat: 4 }, 'Lá em cima, os operários assobiam. A história corre o setor.', ['agilidade', 4], { saude: -8 }, 'Uma pedra solta, um tombo curto, costelas doloridas.'],
          ['Aprender a ler a rocha com um velho mineiro', 'Achar água na pedra', { saber: 'agua' }, '"Onde o musgo escurece, a pedra está chorando." Você não vai esquecer.'],
        ] },
        { t: 'O quartel', x: 'Seu tio Guardião deixa você assistir ao treino da tropa. E, se ninguém estiver olhando, participar.', o: [
          ['Entrar na luta corpo a corpo', 'Força', { forca: 1 }, 'Você apanha de um soldado e depois aprende o golpe dele.', ['forca', 5], { saude: -8 }, 'O soldado não teve pena.'],
          ['Pedir lições de como seguir um rastro', 'Caçar gente', { sobrevivencia: 1 }, 'Galho dobrado, barro fresco, silêncio de pássaro. Tudo conta uma história.'],
          ['Prometer ao tio honrar a farda', 'Apoio da Cidadela', { pat: 8 }, 'Ele manda um recado a conhecidos que apostam alto.'],
        ] },
        { t: 'A fábrica', x: 'Na linha de montagem, as armas que um dia podem parar numa Trompa passam pelas suas mãos.', o: [
          ['Testar o equilíbrio de cada lâmina', 'Conhecer a arma', { forca: 1 }, 'Você aprende a reconhecer uma boa arma só pelo peso.'],
          ['Desmontar uma armadilha apreendida', 'Entender mecanismos', { saber: 'armadilhas' }, 'Gatilho, mola, fio. Agora você enxerga onde os outros pisam.'],
          ['Discursar para os operários sobre os Jogos', 'Carisma', { carisma: 1, pat: 3 }, 'Eles batem as ferramentas na bancada em apoio.'],
        ] },
      ],
      despedida: [
        ['Receber o juramento da família', 'Disciplina', { forca: 1 }, '"Pedra não pede licença." Seu pai aperta seu ombro uma única vez.'],
        ['Levar um dente de pedra polida no cordão', 'Lembrança para as câmeras', { pat: 5, lembranca: 'a pedra do cordão' }, 'Cinza, pesado, simples. A Cidadela pergunta o que significa.'],
      ],
      gesto: ['Marchar até o palco em passo de tropa', 'Imagem dura', { pat: 5, forca: 1 }, 'Os Guardiões batem continência. As câmeras adoram.'],
    },

    // ───── 3 · tecnologia ─────
    {
      praca: 'Telões demais e árvores de menos. A fila da Chamada é organizada por leitores que apitam a cada dedo furado.',
      pares: {
        f: [['Íris', 'a filha da soldadora'], ['Priscila', 'a aprendiz que conserta rádios'], ['Ada', 'a menina que decora números']],
        m: [['Nilo', 'o filho do relojoeiro'], ['Lauro', 'o rapaz dos óculos remendados'], ['Samuel', 'o ajudante da fábrica de telas']],
      },
      antes: [
        { t: 'A linha de montagem', x: 'Um lote de sensores voltou com defeito. Quem achar o erro leva uma ração extra para casa.', o: [
          ['Rastrear o defeito peça por peça', 'Paciência', { sobrevivencia: 1 }, 'Era um fio do avesso. Você aprende que o erro sempre deixa pista.'],
          ['Guardar bobinas e arame no bolso', 'Material para laços', { saber: 'armadilhas' }, 'À noite, você monta um laço que fecha sozinho.', ['furtividade', 4], { pat: -3 }, 'O fiscal revista seus bolsos e anota o seu nome.'],
          ['Explicar o conserto diante do fiscal da Cidadela', 'Aparecer', { carisma: 1, pat: 5 }, 'Ele se impressiona. "Guarde esse nome", diz ao assistente.'],
        ] },
        { t: 'O telhado das antenas', x: 'A energia caiu no bairro. Alguém precisa subir na torre antes que o vizinho doente fique sem o aparelho.', o: [
          ['Subir a torre no escuro', 'Agilidade', { agilidade: 1, pat: 3 }, 'A luz volta. A rua inteira grita o seu nome.', ['agilidade', 4], { saude: -8 }, 'O pé escorrega num degrau enferrujado.'],
          ['Improvisar uma bateria', 'Engenho', { sobrevivencia: 1 }, 'Duas peças de sucata e funciona. Dá para fazer muito com pouco.'],
          ['Passar o fio por dentro das casas', 'Silêncio', { furtividade: 1 }, 'Você atravessa três salas sem acordar ninguém.'],
        ] },
        { t: 'Os arquivos', x: 'Num depósito proibido há gravações antigas dos Jogos, que a Cidadela mandou destruir.', o: [
          ['Assistir a todas, de madrugada', 'Estudar os Diretores', { saber: 'jogos' }, 'Cada arena tem um relógio escondido. Você começa a ouvir o tique.'],
          ['Anotar como os vitoriosos conseguiam água', 'O básico', { saber: 'agua' }, 'Quase ninguém que ganhou bebeu do lago grande no primeiro dia.'],
          ['Não se arriscar e dormir', 'Corpo inteiro', { forca: 1 }, 'Uma noite longa e um café reforçado. Raridade.'],
        ] },
      ],
      despedida: [
        ['Levar o parafuso da sorte do seu irmão', 'Lembrança', { pat: 5, lembranca: 'o parafuso' }, 'Ele tira do pescoço e fecha sua mão em volta. Está morno.'],
        ['Ouvir sua avó: "conte antes de agir"', 'Cabeça fria', { sobrevivencia: 1 }, 'Ela conta até dez com você. Depois, a porta abre.'],
      ],
      gesto: ['Olhar para a câmera certa, a que está ao vivo', 'Você conhece o aparelho', { pat: 5 }, 'No país inteiro, seus olhos encontram os de quem assiste.'],
    },

    // ───── 4 · pesca (carreiristas) ─────
    {
      praca: 'Cheiro de sal e redes penduradas até no palco. Os mais treinados se alongam na primeira fila, com o arpão tatuado no braço.',
      pares: {
        f: [['Marina', 'a filha do capitão'], ['Luana', 'a mergulhadora mais funda do cais'], ['Maresia', 'a trançadeira de redes']],
        m: [['Caio', 'o filho do peixeiro'], ['Netuno', 'o arpoador premiado'], ['Ícaro', 'o rapaz do farol']],
      },
      antes: [
        { t: 'O barco', x: 'O mar está virando. O capitão pergunta se você ainda quer ir.', o: [
          ['Sair e puxar a rede na tempestade', 'Força', { forca: 1, pat: 3 }, 'A rede sobe cheia e o cais aplaude a sua volta.', ['forca', 5], { saude: -8 }, 'A corda queima suas mãos e uma onda joga você contra o casco.'],
          ['Ficar no cais trançando redes', 'Nós e armadilhas', { saber: 'armadilhas' }, 'Cada nó tem um uso. Alguns não são para peixe.'],
          ['Ler o céu com o velho do farol', 'Prever o tempo', { sobrevivencia: 1 }, 'Nuvem baixa, ave voando rente: ele ensina o que vem antes do desastre.'],
        ] },
        { t: 'A prova de arpão', x: 'A vila aposta no torneio da véspera. Os olheiros sempre aparecem.', o: [
          ['Competir no alvo mais distante', 'Força e pontaria', { forca: 1, pat: 7 }, 'O arpão crava no centro. Alguém de fora pergunta quem você é.', ['forca', 6], { pat: -2 }, 'O arpão cai na água. Risadas no cais.'],
          ['Nadar até a boia e voltar', 'Fôlego', { agilidade: 1 }, 'Você chega com folga e nem parece sentir.'],
          ['Cuidar da barraca de apostas', 'Conversar', { carisma: 1, pat: 3 }, 'Você descobre como convencer alguém a apostar em você.'],
        ] },
        { t: 'A maré baixa', x: 'Poças, pedras e um dia inteiro pela frente. Sua mãe quer o jantar.', o: [
          ['Catar mariscos e algas comestíveis', 'Saber o que se come', { saber: 'plantas' }, 'Ela separa o que alimenta do que mata. Você repete até acertar tudo.'],
          ['Correr nas pedras escorregadias', 'Equilíbrio', { agilidade: 1 }, 'Nem uma queda até o sol baixar.'],
          ['Cavar poço de água doce na areia', 'Água onde parece não haver', { saber: 'agua' }, 'A um palmo do mar, a água sai quase doce.'],
        ] },
      ],
      despedida: [
        ['Receber o anzol de osso do seu avô', 'Lembrança', { pat: 5, lembranca: 'o anzol de osso' }, '"Para fisgar a volta." As câmeras fecham no anzol.'],
        ['Mergulhar na memória do que seu pai ensinou sobre fôlego', 'Calma', { sobrevivencia: 1 }, '"Quem se debate, afunda." Ele diz isso olhando para o chão.'],
      ],
      gesto: ['Erguer o braço com o nó do seu barco', 'Orgulho do cais', { pat: 4, carisma: 1 }, 'Os pescadores assobiam o chamado de volta ao porto.'],
    },

    // ───── 5 · energia ─────
    {
      praca: 'O zumbido das usinas não para nem para a Chamada. A praça fica à sombra de uma barragem enorme.',
      pares: {
        f: [['Clara', 'a filha do eletricista'], ['Estela', 'a vigia da barragem'], ['Joana', 'a aprendiz de turbinas']],
        m: [['Téo', 'o filho do operador'], ['Volpi', 'o rapaz magro dos cabos'], ['Gael', 'o filho da engenheira']],
      },
      antes: [
        { t: 'Os dutos', x: 'Um cabo rompeu num duto estreito. Só alguém magro e rápido passa.', o: [
          ['Rastejar até o fim do duto', 'Furtividade', { furtividade: 1, pat: 2 }, 'Você volta sem um arranhão, e sem fazer um som.', ['furtividade', 4], { saude: -6 }, 'Uma descarga curta arde no braço.'],
          ['Segurar a escada e passar as ferramentas', 'Força', { forca: 1 }, 'Horas com o peso nos ombros.'],
          ['Estudar o mapa dos dutos antes', 'Ler o terreno', { sobrevivencia: 1 }, 'Quem decora o caminho não se perde no escuro.'],
        ] },
        { t: 'A barragem', x: 'Do alto da barragem se vê o setor inteiro. Subir sem autorização é falta grave.', o: [
          ['Subir correndo antes da ronda', 'Agilidade', { agilidade: 1 }, 'Você chega ao topo e volta antes que a lanterna vire.', ['agilidade', 4], { saude: -6, pat: -2 }, 'O Guardião alcança você na descida, e o cassetete deixa marca.'],
          ['Observar como a água procura o caminho', 'Entender a água', { saber: 'agua' }, 'Água sempre desce, sempre se esconde na sombra. Ela deixa sinais.'],
          ['Contar histórias para a turma lá embaixo', 'Carisma', { carisma: 1, pat: 3 }, 'No fim, ninguém quer ir para casa.'],
        ] },
        { t: 'O apagão', x: 'A véspera cai no escuro. Na confusão, o depósito de rações fica sem guarda.', o: [
          ['Pegar duas rações no escuro', 'É crime', { forca: 1 }, 'Sua família janta como há muito não jantava.', ['furtividade', 5], { saude: -8, pat: -3 }, 'A luz volta com você no meio do depósito. A surra é pública.'],
          ['Acender velas e ficar com os vizinhos', 'Comunidade', { pat: 4, carisma: 1 }, 'A vizinha filma sua cantoria. A imagem vai parar na transmissão.'],
          ['Fazer fogo no quintal sem chamar atenção', 'Fogo sem fumaça', { saber: 'fogo' }, 'Brasa baixa, lata furada, nenhuma fumaça.'],
        ] },
      ],
      despedida: [
        ['Prometer à sua mãe que vai pensar antes de correr', 'Paciência', { furtividade: 1 }, '"Faísca apressada queima a casa." Ela repete até você concordar.'],
        ['Levar um fio de cobre trançado no pulso', 'Lembrança', { pat: 5, lembranca: 'o fio de cobre' }, 'Brilha em cada tomada de perto.'],
      ],
      gesto: ['Subir ao palco contando os próprios passos', 'Cabeça fria', { sobrevivencia: 1 }, 'Nem um tropeço, nem uma lágrima. Alguém na Cidadela nota.'],
    },

    // ───── 6 · transporte ─────
    {
      praca: 'Trilhos cortam a praça ao meio. Um trem espera de portas abertas, e todos sabem para quem.',
      pares: {
        f: [['Rosa', 'a filha do maquinista'], ['Tainá', 'a garota que conserta freios'], ['Elisa', 'a vendedora da estação']],
        m: [['Jonas', 'o filho do mecânico'], ['Rafael', 'o carregador de malas'], ['Dimas', 'o rapaz que pula entre vagões']],
      },
      antes: [
        { t: 'Os vagões', x: 'Um cargueiro cheio de mantimentos da Cidadela vai passar devagar na curva.', o: [
          ['Saltar no vagão em movimento', 'Agilidade, e é crime', { agilidade: 1 }, 'Você salta, enche a camisa e salta de volta.', ['agilidade', 5], { saude: -8 }, 'O salto de volta sai curto. O cascalho abre seu joelho.'],
          ['Esperar na estação e carregar malas', 'Força', { forca: 1 }, 'Pagam pouco, pesam muito.'],
          ['Conversar com o maquinista sobre as paisagens de fora', 'Conhecer o mundo', { sobrevivencia: 1 }, 'Ele descreve florestas, pântanos, desertos. E o que se come em cada um.'],
        ] },
        { t: 'A enfermaria', x: 'Muita gente no setor depende de remédio para dormir sem dor. Sua vizinha está passando mal.', o: [
          ['Ficar e cuidar dela a noite toda', 'Aprender a tratar', { saber: 'medicina' }, 'A enfermeira ensina a baixar febre e fechar corte com o que houver.'],
          ['Correr atrás de ajuda do outro lado dos trilhos', 'Fôlego', { agilidade: 1, pat: 3 }, 'Você volta a tempo. A história corre pela estação.'],
          ['Trocar sua ração por remédio para ela', 'Generosidade', { pat: 7, forca: -1 }, 'Sua barriga ronca. O setor não esquece.'],
        ] },
        { t: 'O pátio abandonado', x: 'Entre carcaças de locomotivas, as crianças brincam de caçar umas às outras.', o: [
          ['Jogar como presa e ninguém te achar', 'Furtividade', { furtividade: 1 }, 'A noite cai e ainda estão procurando.'],
          ['Jogar como caçador', 'Persistência', { sobrevivencia: 1 }, 'Você pega todo mundo, um por um, seguindo a graxa nas pegadas.'],
          ['Organizar os times', 'Liderança', { carisma: 1, pat: 2 }, 'Todos querem ficar do seu lado.'],
        ] },
      ],
      despedida: [
        ['Ficar com o apito do seu pai', 'Um som de casa', { pat: 4, carisma: 1, lembranca: 'o apito' }, '"Dois silvos: estou chegando." Você guarda o apito na meia.'],
        ['Ouvir sua mãe ensinar a dormir de olhos meio abertos', 'Vigia', { sobrevivencia: 1 }, 'É truque de quem faz turno dobrado.'],
      ],
      gesto: ['Olhar o trem em vez de olhar a multidão', 'Frieza', { furtividade: 1, pat: 2 }, 'Para quem assiste, você parece já saber para onde vai.'],
    },

    // ───── 7 · madeira ─────
    {
      praca: 'Serragem no chão, cheiro de resina e machados guardados por ordem da Cidadela. Os pinheiros fecham o horizonte.',
      pares: {
        f: [['Hera', 'a filha do lenhador'], ['Flora', 'a podadora das copas'], ['Brisa', 'a ajudante da serraria']],
        m: [['Cedro', 'o filho da serradora'], ['Anselmo', 'o machadeiro mais novo da turma'], ['Rui', 'o vigia do viveiro']],
      },
      antes: [
        { t: 'A derrubada', x: 'Falta um braço na equipe. Quem cortar a cota ganha lenha para o inverno.', o: [
          ['Pegar o machado grande', 'Força', { forca: 1 }, 'No fim do dia, o golpe sai limpo e no mesmo ponto.'],
          ['Subir para amarrar as copas', 'Agilidade', { agilidade: 1, pat: 2 }, 'Lá em cima, você passa de um tronco a outro sem descer.', ['agilidade', 4], { saude: -8 }, 'Um galho seco quebra sob o seu pé.'],
          ['Aprender com o mateiro o que dá para comer', 'Saber a floresta', { saber: 'plantas' }, 'Cogumelo, casca, baga. E os três que parecem iguais e matam.'],
        ] },
        { t: 'A floresta proibida', x: 'Depois da marca vermelha, ninguém corta nem caça. É onde a mata ainda tem bicho.', o: [
          ['Entrar para caçar', 'É crime', { sobrevivencia: 1 }, 'Um tatu na sacola e nenhuma testemunha.', ['furtividade', 4], { saude: -8, pat: -3 }, 'A ronda pega você na volta, e não pega leve.'],
          ['Treinar arremesso de machadinha na borda', 'Pontaria', { forca: 1 }, 'O tronco fica coberto de marcas, cada vez mais juntas.'],
          ['Dormir uma noite no alto de uma árvore', 'Costume', { sobrevivencia: 1 }, 'Você acorda com dor nas costas e sabendo como se amarrar.'],
        ] },
        { t: 'A fogueira da vila', x: 'Na véspera, os mais velhos juntam todos em volta do fogo.', o: [
          ['Aprender a fazer brasa sem fumaça', 'Fogo', { saber: 'fogo' }, 'Madeira certa, cova funda. A chama não se vê de longe.'],
          ['Cantar com eles', 'Carisma', { carisma: 1, pat: 3 }, 'Alguém grava. A Cidadela chama de "o canto da floresta".'],
          ['Disputar queda de braço', 'Força', { forca: 1 }, 'Você ganha de um adulto. Meio sem querer.', ['forca', 5], { pat: -1 }, 'Seu braço bate na mesa depressa.'],
        ] },
      ],
      despedida: [
        ['Levar um pião de madeira feito por seu irmão', 'Lembrança', { pat: 5, lembranca: 'o pião' }, 'Ele errou um lado e pede desculpa. Você diz que está perfeito.'],
        ['Receber de seu pai a lição do golpe único', 'Força', { forca: 1 }, '"Árvore não revida. Gente revida. Um golpe só."'],
      ],
      gesto: ['Ficar no palco com os pés firmes, como tronco', 'Imagem de força', { pat: 4 }, 'Cíntia tenta virar seu ombro para a câmera e não consegue.'],
    },

    // ───── 8 · tecidos ─────
    {
      praca: 'Chaminés das tecelagens e fardas de Guardião secando ao vento: é aqui que são costuradas. A multidão veste cinza.',
      pares: {
        f: [['Linda', 'a filha da costureira'], ['Marta', 'a operária do tear noturno'], ['Selene', 'a menina que tinge panos']],
        m: [['Josias', 'o filho do tintureiro'], ['Alan', 'o carregador de fardos'], ['Miro', 'o aprendiz de alfaiate']],
      },
      antes: [
        { t: 'O turno da noite', x: 'A fábrica precisa entregar mil uniformes. Quem ficar até o amanhecer leva o dobro.', o: [
          ['Costurar até o fim', 'Mãos firmes', { sobrevivencia: 1 }, 'Você aprende pontos que fecham qualquer rasgo, em pano ou pele.'],
          ['Carregar os fardos', 'Força', { forca: 1 }, 'Cinquenta fardos escada acima. As pernas reclamam e obedecem.'],
          ['Cochilar atrás dos rolos', 'Sumir de vista', { furtividade: 1 }, 'O capataz passa três vezes e não vê nada.', ['furtividade', 4], { pat: -2 }, 'O capataz acha você pelos pés e desconta o dia.'],
        ] },
        { t: 'Os tintureiros', x: 'Sua tia mistura as cores com raízes. Algumas tingem, outras queimam.', o: [
          ['Aprender cada raiz e cada folha', 'Plantas', { saber: 'plantas' }, '"A que mancha roxo se come. A que mancha amarelo, nem toque."'],
          ['Treinar camuflagem com as tintas', 'Furtividade', { furtividade: 1 }, 'Sua tia leva um susto: não tinha notado você ali, no muro.'],
          ['Fazer uma roupa bonita para a Chamada', 'Aparência', { pat: 6 }, 'As câmeras param no seu colarinho antes de achar o seu rosto.'],
        ] },
        { t: 'A greve cochichada', x: 'Os operários falam em parar as máquinas. Você ouve atrás da porta.', o: [
          ['Levar recados entre os galpões', 'Agilidade', { agilidade: 1 }, 'Você aprende as passagens que nenhum Guardião conhece.', ['agilidade', 4], { saude: -8 }, 'Um cassetete alcança suas costas na saída.'],
          ['Ficar longe disso', 'Prudência', { sobrevivencia: 1 }, 'Quem sabe calar, dura.'],
          ['Falar em voz alta o que todos pensam', 'Coragem perigosa', { carisma: 1, pat: -3 }, 'Os operários olham para você diferente. Alguém da Cidadela também.'],
        ] },
      ],
      despedida: [
        ['Deixar sua mãe costurar um bolso escondido na camisa', 'Truque', { furtividade: 1 }, '"Nunca se sabe." Os pontos são tão pequenos que nem você acha.'],
        ['Levar uma tira do tecido de casa', 'Lembrança', { pat: 5, lembranca: 'a tira de tecido' }, 'Você amarra no pulso. É a única cor na tela.'],
      ],
      gesto: ['Mostrar o punho manchado de tinta', 'Orgulho operário', { carisma: 1, pat: 2 }, 'Metade da praça levanta as mãos manchadas junto.'],
    },

    // ───── 9 · grãos ─────
    {
      praca: 'Silos altos como torres e um vento que traz palha. A colheita dos grãos para por uma hora para a Chamada.',
      pares: {
        f: [['Aurora', 'a filha do moleiro'], ['Vânia', 'a ceifadeira'], ['Dulce', 'a menina que espanta pássaros']],
        m: [['Bento', 'o filho do padeiro'], ['Ciro', 'o rapaz dos silos'], ['Amaro', 'o neto do semeador']],
      },
      antes: [
        { t: 'A ceifa', x: 'A foice está afiada e o campo não acaba. Quem fica para trás não come.', o: [
          ['Ceifar na frente da fila', 'Força', { forca: 1 }, 'O ritmo entra no corpo. Lâmina curva, golpe baixo.'],
          ['Colher o que sobra e esconder grãos', 'É crime', { furtividade: 1 }, 'Um punhado em cada barra da roupa.', ['furtividade', 4], { saude: -8 }, 'O fiscal sacode sua roupa e depois sacode você.'],
          ['Cuidar de quem desmaia de calor', 'Tratar', { saber: 'medicina' }, 'Sombra, água aos goles, pés para cima. A velha curandeira aprova.'],
        ] },
        { t: 'O silo', x: 'Um colega afundou nos grãos até o peito. Não há tempo de chamar ninguém.', o: [
          ['Descer pela corda e puxar', 'Força', { forca: 1, pat: 5 }, 'Vocês saem cobertos de pó. O nome de quem salvou chega ao rádio.', ['forca', 5], { saude: -8 }, 'A corda corta suas mãos, mas outros chegam para ajudar.'],
          ['Jogar tábuas para ele se apoiar', 'Pensar rápido', { sobrevivencia: 1 }, 'Ele para de afundar. Cabeça fria salva.'],
          ['Gritar até o campo inteiro vir', 'Voz', { carisma: 1 }, 'Vinte pessoas largam as foices na hora.'],
        ] },
        { t: 'A seca', x: 'O poço da vila baixou. Alguém precisa achar outra fonte antes do fim da semana.', o: [
          ['Caminhar o leito seco com a avó', 'Achar água', { saber: 'agua' }, 'Ela encosta o ouvido no chão. Você aprende a fazer o mesmo.'],
          ['Carregar baldes do poço distante', 'Resistência', { forca: 1 }, 'Doze viagens. Você nem conta a décima terceira.'],
          ['Negociar água com os vizinhos', 'Conversa', { carisma: 1, pat: 2 }, 'Você volta com dois barris e um convite para jantar.'],
        ] },
      ],
      despedida: [
        ['Guardar um saquinho de sementes', 'Lembrança', { pat: 5, lembranca: 'o saquinho de sementes' }, '"Plante quando voltar." Ninguém na sala diz "se".'],
        ['Ouvir sua avó sobre racionar', 'Aguentar', { sobrevivencia: 1 }, '"Metade hoje, metade da metade amanhã."'],
      ],
      gesto: ['Subir ao palco mastigando um talo de trigo', 'Calma de quem é do campo', { carisma: 1, pat: 3 }, 'A Cidadela acha curioso e repete a cena a tarde toda.'],
    },

    // ───── 10 · rebanhos ─────
    {
      praca: 'Cercas, poeira e o mugido que não para atrás da Prefeitura. As famílias chegam de botas.',
      pares: {
        f: [['Mimosa', 'a filha do vaqueiro'], ['Catarina', 'a ordenhadora'], ['Zuleica', 'a domadora de potros']],
        m: [['Tonho', 'o filho do açougueiro'], ['Leandro', 'o peão do curral'], ['Valdir', 'o pastor das ovelhas']],
      },
      antes: [
        { t: 'O curral', x: 'Um touro fugiu da baia e as crianças menores estão do lado de dentro.', o: [
          ['Segurar o touro pelos chifres', 'Força', { forca: 1, pat: 5 }, 'O animal para. O vídeo do curral roda a Cidadela.', ['forca', 6], { saude: -8 }, 'Você voa por cima da cerca. As crianças escapam.'],
          ['Tirar as crianças uma a uma', 'Agilidade', { agilidade: 1 }, 'Rápido e sem pânico.'],
          ['Acalmar o animal com a voz', 'Jeito', { carisma: 1 }, 'Você fala baixo até ele baixar a cabeça.'],
        ] },
        { t: 'O matadouro', x: 'Hoje falta gente na linha. É trabalho que embrulha o estômago e ensina onde cortar.', o: [
          ['Aceitar o turno', 'Saber usar a faca', { forca: 1 }, 'Corte curto e certeiro. Você não gosta de ter aprendido.'],
          ['Cuidar dos animais doentes em vez disso', 'Tratar', { saber: 'medicina' }, 'Febre, ferida, bicheira: o veterinário mostra como limpar.'],
          ['Recusar e perder o pagamento', 'Orgulho', { carisma: 1 }, 'Você volta para casa de mãos vazias e cabeça erguida.'],
        ] },
        { t: 'A noite no pasto', x: 'Cães do mato rondam o rebanho. Alguém precisa passar a noite lá.', o: [
          ['Montar laços em volta do cercado', 'Armadilhas', { saber: 'armadilhas' }, 'De manhã, um cão preso e todas as ovelhas inteiras.'],
          ['Fazer uma fogueira baixa e vigiar', 'Fogo', { saber: 'fogo' }, 'A chama certa afasta bicho sem chamar gente.'],
          ['Espantar os cães no grito e no cajado', 'Força', { forca: 1 }, 'Eles desistem antes de você.', ['forca', 4], { saude: -8 }, 'Uma mordida na canela antes que fujam.'],
        ] },
      ],
      despedida: [
        ['Levar o sininho do seu animal preferido', 'Lembrança', { pat: 5, lembranca: 'o sininho' }, 'Você enche o sino de pano para ele não tocar na hora errada.'],
        ['Ouvir seu avô: "bicho acuado olha para a saída"', 'Ler o outro', { sobrevivencia: 1 }, '"Gente também." Ele não explica mais nada.'],
      ],
      gesto: ['Assoviar o chamado do rebanho', 'Som de casa', { pat: 4, carisma: 1 }, 'Do outro lado da praça, alguém responde. A câmera procura quem foi.'],
    },

    // ───── 11 · lavouras e pomares ─────
    {
      praca: 'Pomares a perder de vista e torres de vigia com Guardiões armados. A fila da Chamada é a mais comprida do país.',
      pares: {
        f: [['Amora', 'a filha da colhedora'], ['Benedita', 'a menina que canta o fim do turno'], ['Iara', 'a podadora do pomar velho']],
        m: [['Cauã', 'o filho do pomareiro'], ['Josué', 'o carregador de caixas'], ['Elias', 'o rapaz que sobe mais alto']],
      },
      antes: [
        { t: 'As copas', x: 'Os frutos do alto só são alcançados por quem é leve. Cair dali já matou gente.', o: [
          ['Subir até a última galha', 'Agilidade', { agilidade: 1, pat: 2 }, 'Do alto, você vê o setor inteiro e passa de árvore em árvore.', ['agilidade', 4], { saude: -8 }, 'Um galho cede. Outros seguram a sua queda pela metade.'],
          ['Carregar as caixas lá embaixo', 'Força', { forca: 1 }, 'Caixa após caixa, até o sino.'],
          ['Imitar os pássaros para avisar os colegas', 'Sinais', { furtividade: 1 }, 'Duas notas: vigia chegando. Ninguém é pego.'],
        ] },
        { t: 'A fruta proibida', x: 'Comer do que se colhe é crime. Sua família não come fruta há meses.', o: [
          ['Esconder três frutas na roupa', 'É crime', { forca: 1 }, 'Em casa, o suco escorre no queixo de todos.', ['furtividade', 5], { saude: -8, pat: -2 }, 'A chibata na frente de todo o turno.'],
          ['Colher ervas na beira da cerca', 'Plantas e remédio', { saber: 'medicina' }, 'Folha para febre, raiz para corte. Sua mãe ensina cantando.'],
          ['Aguentar a fome', 'Resistência', { sobrevivencia: 1 }, 'O corpo aprende a pedir menos.'],
        ] },
        { t: 'O canto do fim do turno', x: 'Quem dá o aviso de parar é uma voz. Hoje pediram que fosse a sua.', o: [
          ['Cantar para o pomar inteiro', 'Carisma', { carisma: 1, pat: 5 }, 'Os pássaros repetem a melodia de árvore em árvore.'],
          ['Aproveitar e examinar as sementes venenosas', 'Saber o que mata', { sobrevivencia: 1 }, 'O velho mostra a semente pequena e preta. "Nunca."'],
          ['Correr entre as fileiras avisando um a um', 'Fôlego', { agilidade: 1 }, 'Você chega ao fim do pomar sem parar.'],
        ] },
      ],
      despedida: [
        ['Levar um colar de sementes trançado pela irmã', 'Lembrança', { pat: 5, lembranca: 'o colar de sementes' }, 'Ela conta as sementes com você. São vinte e quatro, e ela arranca vinte e três.'],
        ['Repetir com sua mãe o assobio de casa', 'Sinal', { furtividade: 1 }, 'Baixo, quase sem som. Ninguém mais conhece.'],
      ],
      gesto: ['Beijar a terra antes de subir', 'Gesto do setor', { pat: 4, carisma: 1 }, 'Os Guardiões se mexem. A praça faz silêncio por você.'],
    },

    // ───── 12 · carvão ─────
    {
      praca: 'Pó preto em tudo, até nas flores de papel do palco. A praça cabe a vila inteira, e hoje ela está inteira ali.',
      pares: {
        f: [['Dalva', 'a filha do ferreiro'], ['Nina', 'a menina que lava roupa dos mineiros'], ['Joice', 'a filha da parteira']],
        m: [['Ravi', 'o filho do ferreiro'], ['Pedro', 'o ajudante da mina'], ['Lucas', 'o filho do sapateiro']],
      },
      antes: [
        { t: 'A despensa vazia', x: 'Não há quase nada em casa. O Armazém da Cidadela troca uma ração por um bilhete a mais com o seu nome.', o: [
          ['Trocar bilhetes por ração', 'Barriga cheia, nome repetido na urna', { forca: 1 }, 'Sua família come bem pela primeira vez no mês.'],
          ['Caçar além da cerca', 'É crime', { sobrevivencia: 1, furtividade: 1 }, 'Duas aves e nenhum Guardião. Você aprende a andar sem quebrar um galho.', ['furtividade', 4], { saude: -8, pat: -3 }, 'Um Guardião pega você na volta. A caça fica com ele, as marcas ficam com você.'],
          ['Passar fome e não dever nada', 'Orgulho', { carisma: 1 }, 'Você divide um pão duro em quatro e conta uma história até sua irmã dormir.'],
        ] },
        { t: 'A boca da mina', x: 'Um desabamento pequeno. Pedem gente para tirar as pedras antes do próximo turno.', o: [
          ['Descer e carregar pedra', 'Força', { forca: 1, pat: 2 }, 'Você sai com pó até nos dentes e com a vila agradecida.', ['forca', 4], { saude: -8 }, 'Uma pedra rola sobre o seu pé.'],
          ['Ajudar a boticária com os feridos', 'Tratar', { saber: 'medicina' }, 'Ela mostra como estancar sangue com o que houver.'],
          ['Entrar pela fresta estreita', 'Furtividade', { furtividade: 1 }, 'Você se espreme onde ninguém passa e sai do outro lado.'],
        ] },
        { t: 'O mercado clandestino', x: 'No galpão velho se troca de tudo. Você leva o que tem.', o: [
          ['Trocar ervas por uma tarde de conversa com um caçador', 'Plantas', { saber: 'plantas' }, 'Ele desenha folhas no chão. "Essa alimenta. Essa mata."'],
          ['Vender peles no grito', 'Conversa', { carisma: 1, pat: 3 }, 'Até quem não queria comprar compra.'],
          ['Tirar um pão sem ninguém ver', 'Mão leve', { furtividade: 1 }, 'Ninguém nota. Sua irmã não pergunta de onde veio.', ['furtividade', 5], { pat: -4 }, 'A dona da banca grita seu nome para o galpão inteiro.'],
        ] },
      ],
      despedida: [
        ['Pedir a última lição de faca ao seu pai', 'Força', { forca: 1 }, 'Ele segura seu pulso e corrige o ângulo. "Perto, curto, sem aviso."'],
        ['Levar o amuleto da sua mãe', 'Um pássaro de madeira', { pat: 5, lembranca: 'o amuleto' }, 'Um pássaro de madeira num cordão. Pequeno, e muito fácil de filmar.'],
      ],
      gesto: ['Limpar o pó do rosto diante da câmera', 'Dignidade', { pat: 4, carisma: 1 }, 'O país vê o rosto que o carvão escondia.'],
    },
  ];

  if (typeof module !== 'undefined') module.exports = HISTORIAS;
  else raiz.Historias = HISTORIAS;
})(typeof window !== 'undefined' ? window : globalThis);
