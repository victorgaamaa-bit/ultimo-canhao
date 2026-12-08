// Mais material dos distritos 1 a 6, para cinco partidas sem repetir. Mesmo formato de distritos.js.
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

  somar(1, {
    pracas: [
      'Chuva de papel prateado cai antes da hora, e ninguém limpa. Os que treinam usam o melhor casaco.',
      'Um coral ensaiado canta o hino, e as famílias disputam a primeira fila para aparecer na transmissão.',
      'O palco ganhou colunas de cristal este ano. Fala-se mais delas que dos nomes na urna.',
      'Há apostas abertas na própria praça sobre quem vai chegar primeiro ao palco.',
    ],
    f: [['Jade', 'a filha da vidreira'], ['Valentina', 'a esgrimista da academia']],
    m: [['Rodolfo', 'o filho do curtidor de peles finas'], ['Augusto', 'o recordista de arremesso']],
    antes: [
      { t: 'O olheiro', x: 'Um homem da Cidadela visita a academia para escolher em quem apostar cedo. Ele tem dez minutos.', o: [
        ['Mostrar um combate bruto', 'Força', { forca: 1, pat: 4 }, 'Ele para de olhar o relógio.', ['forca', 6], { pat: -2 }, 'Você escorrega no meio do golpe, e ele vai embora antes do fim.'],
        ['Servir uma bebida e conversar', 'Carisma', { carisma: 1, pat: 4 }, 'Ele ri duas vezes. Gente da Cidadela lembra de quem a faz rir.'],
        ['Seguir treinando sem olhar para ele', 'Disciplina', { agilidade: 1 }, '"Esse foco", ele cochicha ao instrutor.'],
      ] },
      { t: 'A vitrine', x: 'Um colar sumiu da vitrine da família na véspera. Quem levou ainda está na rua.', o: [
        ['Perseguir o ladrão pelos telhados', 'Agilidade', { agilidade: 1, pat: 3 }, 'Você recupera o colar sem amassar um elo.', ['agilidade', 5], { saude: -6 }, 'Uma telha solta abre o seu joelho.'],
        ['Seguir de longe até o esconderijo', 'Furtividade', { furtividade: 1 }, 'Ninguém percebe que foi seguido até a porta de casa.'],
        ['Interrogar os vizinhos', 'Persuasão', { carisma: 1 }, 'Em meia hora, três pessoas contam tudo.'],
      ] },
    ],
    gestos: [
      ['Atirar uma flor para as câmeras', 'Charme', { pat: 6, carisma: 1 }, 'A flor é reprisada em câmera lenta a noite inteira.'],
      ['Subir os degraus de dois em dois', 'Pressa de vencer', { agilidade: 1, pat: 3 }, 'A praça ri e aplaude a impaciência.'],
      ['Parar no meio do caminho e encarar os favoritos de outros anos', 'Provocar', { pat: 5, forca: 1 }, 'Na bancada dos vitoriosos, alguém ergue a taça para você.'],
      ['Cumprimentar Cíntia com uma reverência', 'Etiqueta', { carisma: 1, pat: 4 }, 'Cíntia quase chora de alegria e não larga o seu braço.'],
    ],
    despedida: [
      ['Receber da instrutora a última correção', 'Postura de luta', { forca: 1 }, '"Cotovelo para dentro." Foi tudo o que ela veio dizer, e bastou.'],
      ['Deixar o irmão pequeno escolher um grampo de prata para você', 'Lembrança', { pat: 5, lembranca: 'o grampo de prata' }, 'Ele escolhe o mais torto. Você prende na gola.'],
      ['Negociar com seu pai quem vai procurar patrocinadores', 'Contatos', { pat: 7 }, 'Ele sai da sala com uma lista de nomes e um sorriso de vendedor.'],
      ['Fazer sua mãe parar de chorar sem borrar a maquiagem', 'Calma', { carisma: 1 }, 'Um retoca o rosto, o outro segura o espelho. Lá fora, as câmeras esperam.'],
      ['Ouvir o avô falar do ano em que quase foi sorteado', 'Aprender com o medo', { sobrevivencia: 1 }, '"Quem se acha pronto dorme pesado." Ele aperta o seu pulso.'],
      ['Treinar um último giro de faca com a colher da sala', 'Reflexo', { agilidade: 1 }, 'O Guardião acha graça e quase esquece o relógio.'],
      ['Aceitar um frasco pequeno de perfume de casa', 'Lembrança', { pat: 5, lembranca: 'o frasco de perfume' }, 'Um cheiro que não se transmite pela tela, mas que você vai poder abrir lá dentro.'],
      ['Prometer devolver à academia o nome limpo', 'Orgulho', { forca: 1, pat: 2 }, 'Seu antigo colega bate no peito, como no começo de cada treino.'],
    ],
  });

  somar(2, {
    pracas: [
      'Os blocos recém-cortados servem de arquibancada. Os veteranos da pedreira ficam de pé, de braços cruzados.',
      'Bandeiras da Cidadela cobrem a face da montanha. O eco repete cada palavra de Cíntia.',
      'Uma parada de Guardiões abre a manhã. As crianças imitam o passo atrás das cordas.',
      'Neva pó de pedra sobre o palco, e os mais velhos dizem que é sinal de ano de vitória.',
    ],
    f: [['Tereza', 'a filha do dinamitador'], ['Ingrid', 'a campeã de luta do quartel']],
    m: [['Rômulo', 'o filho da ferreira de lanças'], ['Vitor Hugo', 'o cadete mais alto']],
    antes: [
      { t: 'A marcha', x: 'A tropa convida os candidatos para a marcha com mochila pesada até o alto do passo.', o: [
        ['Carregar a mochila mais pesada', 'Força', { forca: 1, pat: 3 }, 'Você chega entre os primeiros com o dobro do peso.', ['forca', 6], { saude: -8 }, 'Os joelhos cedem na última subida.'],
        ['Ir na frente, abrindo caminho', 'Orientação', { sobrevivencia: 1 }, 'Você aprende a escolher a trilha antes de pisar nela.'],
        ['Cantar o passo para a coluna', 'Liderança', { carisma: 1, pat: 3 }, 'No alto, o sargento pergunta o seu nome.'],
      ] },
      { t: 'A explosão', x: 'Uma carga não detonou no paredão leste. Alguém precisa ver o pavio.', o: [
        ['Ir com o dinamitador e observar', 'Entender armadilhas', { saber: 'armadilhas' }, 'Pavio, pressão, gatilho. Ele mostra tudo sem tocar em nada.'],
        ['Correr para avisar a vila', 'Agilidade', { agilidade: 1 }, 'Você esvazia três ruas antes do estouro.'],
        ['Rastejar e cortar o pavio', 'Sangue-frio', { furtividade: 1, pat: 5 }, 'Mãos firmes. A história chega a quem aposta.', ['furtividade', 5], { saude: -8 }, 'A carga estoura longe, mas os estilhaços acham você.'],
      ] },
    ],
    gestos: [
      ['Bater o punho no peito diante do palco', 'Lealdade', { pat: 5 }, 'Os Guardiões respondem com o mesmo gesto, e a Cidadela aprecia.'],
      ['Subir sem usar a escada', 'Exibir força', { forca: 1, pat: 4 }, 'Um salto, dois braços, e você já está no palco.'],
      ['Olhar um por um os que treinaram com você', 'Despedida de tropa', { carisma: 1 }, 'Cada olhar é respondido com um aceno curto.'],
      ['Segurar um punhado de brita e deixar cair devagar', 'Frieza', { pat: 6 }, 'A transmissão fecha na sua mão. Os comentaristas inventam significados.'],
    ],
    despedida: [
      ['Revisar com a sua mãe os pontos fracos de um corpo', 'Combate', { forca: 1 }, 'Ela fala como quem dita uma receita. Não olha nos seus olhos nem uma vez.'],
      ['Receber a pulseira de farda do seu tio', 'Lembrança', { pat: 5, lembranca: 'a pulseira de farda' }, '"Usei na minha primeira ronda." Fica larga em você.'],
      ['Ouvir o conselho do velho mineiro sobre água', 'Aguentar a sede', { sobrevivencia: 1 }, '"Boca fechada, sombra, e ande de noite."'],
      ['Mandar a família não chorar diante dos outros', 'Imagem', { pat: 6 }, 'Eles saem de queixo erguido. A Cidadela filma a família de pedra.'],
      ['Aceitar o lenço bordado de uma amizade antiga', 'Lembrança', { pat: 5, lembranca: 'o lenço bordado' }, 'Não houve promessa, só o lenço enfiado no seu bolso.'],
      ['Praticar a queda com seu irmão mais velho', 'Cair sem quebrar', { agilidade: 1 }, 'Ele joga você no chão da sala duas vezes. Na segunda, você rola certo.'],
      ['Sentar em silêncio ao lado do seu pai', 'Paciência', { furtividade: 1 }, 'Três minutos sem uma palavra. É a conversa mais longa que vocês tiveram.'],
      ['Jurar que não volta sem honra', 'Palavra dada', { carisma: 1, pat: 2 }, 'Seu avô assente. Sua mãe preferia que você jurasse só voltar.'],
    ],
  });

  somar(3, {
    pracas: [
      'Um telão com defeito repete o mesmo segundo do hino, e ninguém tem coragem de rir.',
      'Fios cruzam o céu sobre a praça. Os nomes da urna foram impressos por uma máquina que sua vizinha ajudou a montar.',
      'Há uma câmera nova, que voa sozinha. Metade da praça olha para ela em vez de olhar o palco.',
      'O calor das fábricas sobe do chão, e a fila anda ao som dos apitos de troca de turno.',
    ],
    f: [['Lívia', 'a filha do vidraceiro de lentes'], ['Berenice', 'a menina que desenha circuitos']],
    m: [['Ivo', 'o filho da telefonista'], ['Caetano', 'o rapaz que vende peças usadas']],
    antes: [
      { t: 'O robô de limpeza', x: 'Uma máquina enlouqueceu no galpão e está derrubando as prateleiras.', o: [
        ['Pular nas costas dela e desligar', 'Agilidade', { agilidade: 1, pat: 3 }, 'Um fio arrancado e silêncio. Os colegas aplaudem.', ['agilidade', 5], { saude: -6 }, 'Ela joga você contra a parede antes de parar.'],
        ['Armar um cabo para ela tropeçar', 'Armadilha', { saber: 'armadilhas' }, 'A máquina cai exatamente onde você disse que cairia.'],
        ['Segurar as prateleiras até chegar ajuda', 'Força', { forca: 1 }, 'Seus braços tremem, mas nada cai.'],
      ] },
      { t: 'A aula', x: 'A professora faz uma pergunta que não está no livro: como se sabe que alguém está mentindo?', o: [
        ['Responder com um exemplo da própria turma', 'Ler pessoas', { carisma: 1 }, 'A turma ri, o colega fica corado e a professora anota algo.'],
        ['Explicar os padrões que a televisão repete', 'Desconfiar', { saber: 'jogos' }, 'Ela fecha a porta antes de dizer que você está certo.'],
        ['Calar e observar quem responde', 'Discrição', { furtividade: 1 }, 'Você aprende mais com quem se enrola.'],
      ] },
    ],
    gestos: [
      ['Contar as câmeras enquanto sobe', 'Mapear', { sobrevivencia: 1, pat: 2 }, 'São onze. Você sorri para a que ninguém notou.'],
      ['Piscar um código para a sua turma', 'Segredo', { furtividade: 1, pat: 3 }, 'Dois colegas entendem. A Cidadela tenta decifrar a noite toda.'],
      ['Ajeitar o microfone que apita', 'Calma e jeito', { carisma: 1, pat: 4 }, 'Cíntia agradece ao vivo, aliviada.'],
      ['Subir devagar, medindo cada degrau', 'Cautela', { sobrevivencia: 1 }, 'Parece hesitação. É cálculo.'],
    ],
    despedida: [
      ['Pegar o relógio sem ponteiros do seu pai', 'Lembrança', { pat: 5, lembranca: 'o relógio sem ponteiros' }, '"Conserte quando voltar." Ele sabe que você consegue.'],
      ['Decorar com sua mãe a lista do que dá choque', 'Perigo escondido', { sobrevivencia: 1 }, 'Ela repete duas vezes a parte sobre água e fio.'],
      ['Explicar à sua irmã como a televisão corta as cenas', 'Falar com quem assiste', { carisma: 1 }, 'Agora ela sabe que o que não aparecer ainda pode estar acontecendo.'],
      ['Treinar com seu primo o nó de fio que não solta', 'Mãos', { furtividade: 1 }, 'Ele amarra o seu pulso. Você se solta em silêncio.'],
      ['Guardar uma lente quebrada no bolso', 'Lembrança', { pat: 5, lembranca: 'a lente quebrada' }, 'Pega luz do sol. Quem entende, entende.'],
      ['Pedir que o chefe da fábrica fale por você', 'Apoio', { pat: 7 }, 'Ele conhece um distribuidor que conhece um patrocinador.'],
      ['Correr a sala de ponta a ponta para soltar as pernas', 'Aquecer', { agilidade: 1 }, 'Seu irmão cronometra no dedo e ri.'],
      ['Comer o bolo que sua tia levou escondido', 'Força', { forca: 1 }, 'Açúcar de verdade. Ela não conta de onde veio.'],
    ],
  });

  somar(4, {
    pracas: [
      'A maré subiu até a borda da praça, e as famílias ficam com água nos tornozelos.',
      'Os barcos tocam a buzina juntos quando o hino começa. O som volta do mar.',
      'Um peixe enorme de papel enfeita o palco. O vento ameaça levar a peruca de Cíntia.',
      'Os veteranos do cais comentam quem nada melhor este ano, como quem fala do tempo.',
    ],
    f: [['Dora', 'a filha do dono do viveiro'], ['Serena', 'a remadora campeã']],
    m: [['Moacir', 'o filho da salgadeira'], ['Tiago', 'o melhor nadador do porto']],
    antes: [
      { t: 'O naufrágio', x: 'Um bote virou perto das pedras, e há alguém se debatendo.', o: [
        ['Mergulhar e buscar', 'Força', { forca: 1, pat: 5 }, 'Vocês chegam à areia juntos. A vila inteira conta a história.', ['forca', 5], { saude: -8 }, 'As pedras cortam suas costas, mas um barco alcança os dois.'],
        ['Jogar a corda com o laço certo', 'Pontaria', { sobrevivencia: 1 }, 'Na primeira tentativa, o laço cai nos ombros certos.'],
        ['Correr até o farol e dar o alarme', 'Fôlego', { agilidade: 1 }, 'Três barcos saem antes de a espuma baixar.'],
      ] },
      { t: 'O mercado de peixe', x: 'Um comprador da Cidadela quer o melhor pescado e gosta de conversar.', o: [
        ['Limpar um peixe diante dele num só golpe', 'Faca', { forca: 1 }, 'Ele bate palmas. Sua mão nem tremeu.'],
        ['Contar a história de um monstro marinho', 'Carisma', { carisma: 1, pat: 5 }, 'Ele compra tudo e promete torcer.'],
        ['Mostrar quais algas se comem cruas', 'Plantas do mar', { saber: 'plantas' }, 'Sua avó corrige um nome e você nunca mais erra.'],
      ] },
    ],
    gestos: [
      ['Jogar um punhado de água salgada para trás', 'Costume de sorte', { pat: 4, carisma: 1 }, 'Os pescadores repetem o gesto, um depois do outro.'],
      ['Caminhar descalço até o palco', 'Gente do mar', { agilidade: 1, pat: 3 }, 'As pegadas molhadas aparecem em todas as telas.'],
      ['Dar um nó numa fita enquanto Cíntia fala', 'Mãos de rede', { sobrevivencia: 1, pat: 2 }, 'Quando ela termina, o nó está perfeito.'],
      ['Soprar o apito do barco da família', 'Chamado', { pat: 6 }, 'Do cais, outro apito responde, e a Cidadela se emociona.'],
    ],
    despedida: [
      ['Ganhar a concha que sua irmã achou', 'Lembrança', { pat: 5, lembranca: 'a concha' }, '"Dá para ouvir casa." Ela encosta no seu ouvido.'],
      ['Repassar com seu pai como se acha água doce na costa', 'Sobreviver', { sobrevivencia: 1 }, 'Ele desenha a praia no chão com o dedo molhado.'],
      ['Prender o fôlego com seu irmão', 'Calma', { furtividade: 1 }, 'Ele desiste primeiro. Você continua imóvel.'],
      ['Receber de sua mãe a faca de escamar do avô', 'Pulso firme', { forca: 1 }, 'A faca fica, mas o jeito de segurar vai com você.'],
      ['Deixar que a vizinhança entre e abrace', 'Povo do porto', { pat: 7 }, 'O Guardião desiste de contar o tempo por um instante.'],
      ['Amarrar no pulso um pedaço de rede', 'Lembrança', { pat: 5, lembranca: 'o pedaço de rede' }, 'Três nós: um para cada pessoa da sala.'],
      ['Cantar com sua avó a cantiga do recolher das redes', 'Voz', { carisma: 1 }, 'Ela erra a letra de propósito para você corrigir e sorrir.'],
      ['Alongar pernas e ombros enquanto escuta', 'Corpo pronto', { agilidade: 1 }, '"Não perca o costume", diz o antigo treinador pela porta.'],
    ],
  });

  somar(5, {
    pracas: [
      'As luzes da praça piscam a cada vez que a usina muda de turno.',
      'Torres de transmissão cercam o povo como grades altas. O ar tem cheiro de metal quente.',
      'Cortaram a energia dos bairros para a festa não falhar. Muita gente saiu de casa no escuro.',
      'O vento da barragem leva os papéis do palco, e um Guardião corre atrás deles.',
    ],
    f: [['Yara', 'a filha do guarda da usina'], ['Mel', 'a menina que anota o nível da água']],
    m: [['Dagoberto', 'o filho da soldadora'], ['Raul', 'o rapaz das lâmpadas']],
    antes: [
      { t: 'A comporta', x: 'A manivela de uma comporta emperrou e a água está subindo na rua de baixo.', o: [
        ['Girar a manivela na força', 'Força', { forca: 1, pat: 4 }, 'Ela cede com um rangido, e a rua seca.', ['forca', 5], { saude: -6 }, 'A manivela volta de uma vez e acerta suas costelas.'],
        ['Atravessar a enxurrada para avisar', 'Agilidade', { agilidade: 1 }, 'Você chega de porta em porta antes da água.'],
        ['Procurar por onde a água entra', 'Observar', { saber: 'terreno' }, 'Você aprende a ler um chão antes de pisar nele.'],
      ] },
      { t: 'O inspetor', x: 'Um inspetor da Cidadela quer saber quem anda tirando energia da rede. Ele pergunta justo a você.', o: [
        ['Mentir com cara tranquila', 'Furtividade', { furtividade: 1 }, 'Ele agradece e segue para a casa errada.', ['carisma', 3], { pat: -4 }, 'Ele não acredita e anota o seu endereço.'],
        ['Falar bastante sem dizer nada', 'Lábia', { carisma: 1 }, 'Ele sai com dor de cabeça e sem nenhum nome.'],
        ['Levá-lo para um passeio longo pelos dutos', 'Conhecer o caminho', { sobrevivencia: 1 }, 'Ele desiste no terceiro corredor. Você nunca se perde.'],
      ] },
    ],
    gestos: [
      ['Esperar a luz piscar para dar o primeiro passo', 'Ritmo', { pat: 4, furtividade: 1 }, 'Parece que a usina inteira obedece a você.'],
      ['Apertar os olhos contra o refletor e não desviar', 'Firmeza', { pat: 6 }, 'A imagem vira capa da transmissão.'],
      ['Sorrir para sua mãe no meio da multidão', 'Ternura', { carisma: 1, pat: 3 }, 'A câmera segue o seu olhar e acha o dela.'],
      ['Subir ao palco pelo lado, onde ninguém esperava', 'Surpreender', { furtividade: 1 }, 'Cíntia leva um susto ao dar com você ali.'],
    ],
    despedida: [
      ['Receber uma lâmpada pequena queimada da sua irmã', 'Lembrança', { pat: 5, lembranca: 'a lâmpada queimada' }, '"Você acende quando voltar."'],
      ['Ouvir seu pai sobre nunca tocar em água perto de fio', 'Cautela', { sobrevivencia: 1 }, 'Ele diz que arena também tem fio escondido.'],
      ['Treinar passos sem barulho no assoalho que range', 'Silêncio', { furtividade: 1 }, 'Sua mãe marca as tábuas boas. Você decora.'],
      ['Pedir ao chefe do turno uma carta para um conhecido na Cidadela', 'Contato', { pat: 7 }, 'Uma carta curta. Às vezes basta.'],
      ['Saltar do banco ao parapeito com seu primo', 'Agilidade', { agilidade: 1 }, 'O Guardião manda parar. Vocês param no ar de propósito.'],
      ['Amarrar um fio vermelho no tornozelo', 'Lembrança', { pat: 5, lembranca: 'o fio vermelho' }, 'É do mesmo rolo que remenda a casa.'],
      ['Erguer sua avó no colo para ela rir', 'Força', { forca: 1 }, 'Ela bate no seu ombro e manda guardar o fôlego.'],
      ['Contar à família uma piada sobre o inspetor', 'Leveza', { carisma: 1 }, 'Os três minutos acabam no meio de uma gargalhada.'],
    ],
  });

  somar(6, {
    pracas: [
      'Um apito de partida soa antes do hino, por engano, e metade da praça se sobressalta.',
      'Vagões antigos fazem de arquibancada. Há quem tenha dormido neles para pegar lugar.',
      'O chão treme quando o trem da Cidadela manobra atrás do palco.',
      'Fumaça de óleo cobre a manhã. Cíntia tosse três vezes antes de conseguir falar.',
    ],
    f: [['Neide', 'a filha da bilheteira'], ['Pâmela', 'a mecânica de turno']],
    m: [['Agenor', 'o filho do sinaleiro'], ['Wesley', 'o entregador de bicicleta']],
    antes: [
      { t: 'O freio', x: 'Um vagão solto começa a descer a rampa na direção da feira.', o: [
        ['Correr e subir para puxar o freio', 'Agilidade', { agilidade: 1, pat: 5 }, 'O vagão para a um palmo das bancas.', ['agilidade', 5], { saude: -8 }, 'Você puxa o freio, mas cai na hora de descer.'],
        ['Jogar dormentes nos trilhos', 'Força', { forca: 1 }, 'Dois bastam. O vagão tomba antes da feira.'],
        ['Gritar para esvaziar as bancas', 'Voz', { carisma: 1, pat: 2 }, 'Ninguém se machuca, e todos sabem quem avisou.'],
      ] },
      { t: 'A carga misteriosa', x: 'Um caixote da Cidadela quebrou na descarga. Há remédios, comida e um mapa.', o: [
        ['Estudar o mapa antes que recolham', 'Terreno', { saber: 'terreno' }, 'Rios, encostas, cavernas. Você aprende a ler um mapa de verdade.'],
        ['Guardar um vidro de remédio e ler o rótulo', 'Tratar', { saber: 'medicina' }, 'Para febre e para corte. Você decora a dose.', ['furtividade', 4], { pat: -3 }, 'O fiscal tira o vidro da sua mão diante de todos.'],
        ['Chamar o fiscal e devolver tudo', 'Boa imagem', { pat: 6 }, 'Ele fala bem de você a gente que aposta alto.'],
      ] },
    ],
    gestos: [
      ['Acenar como quem se despede numa plataforma', 'Gesto de estação', { pat: 4, carisma: 1 }, 'A praça inteira acena de volta, como a cada trem.'],
      ['Ajudar uma criança perdida no caminho do palco', 'Cuidado', { pat: 6 }, 'Cíntia espera, sem graça. A Cidadela aplaude.'],
      ['Marcar o passo pelo ranger dos trilhos', 'Ritmo', { agilidade: 1 }, 'Cada passada cai no tempo certo.'],
      ['Não olhar para ninguém', 'Fechar-se', { furtividade: 1 }, 'Os comentaristas não conseguem tirar nada de você.'],
    ],
    despedida: [
      ['Ficar com o bilhete de trem que sua avó nunca usou', 'Lembrança', { pat: 5, lembranca: 'o bilhete amarelado' }, '"Era para eu ver o mar. Vá você."'],
      ['Aprender com seu tio onde se bate para quebrar um joelho', 'Defesa', { forca: 1 }, 'Ele fala baixo e olha para a porta.'],
      ['Ouvir sua irmã descrever o caminho de volta para casa', 'Orientação', { sobrevivencia: 1 }, 'Padaria, poste torto, portão verde. Você repete.'],
      ['Treinar rolamento no chão duro', 'Cair bem', { agilidade: 1 }, 'Seu irmão ensina como quem salta de vagão há anos.'],
      ['Levar uma arruela polida no dedo', 'Lembrança', { pat: 5, lembranca: 'a arruela' }, 'Virou anel. Aperta um pouco.'],
      ['Prometer escrever o nome da família na areia, se der', 'Recado', { pat: 4, carisma: 1 }, 'Sua mãe segura o choro com a mão na boca.'],
      ['Combinar com seu pai um gesto para dizer que está bem', 'Sinal secreto', { furtividade: 1 }, 'Dois dedos no queixo. Ninguém mais vai saber.'],
      ['Pedir que os ferroviários façam apostas pequenas', 'Muita gente, pouco cada', { pat: 7 }, 'Eles passam o chapéu no mesmo dia.'],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
