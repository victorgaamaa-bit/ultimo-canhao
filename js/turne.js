// Turnê da Vitória: a continuação de quem vence. Cinco situações para cada parada.
// Em todas as paradas as opções vêm na mesma ordem: obedecer, desafiar, meio-termo.
// Cada situação: { t, x, o: [[botão, texto], [botão, texto], [botão, texto se colar, texto se não colar]] }
// {nome} você · {a} quem fez aliança com você · {d} número do seu distrito.
(function (raiz) {
  'use strict';
  const S = (t, x, obedecer, desafiar, meio) => ({ t, x, o: [obedecer, desafiar, meio] });

  const CASA = [
    S('A casa nova', 'A chave de uma casa na Colina dos Campeões pesa na mão. A casa é enorme, e a rua de onde você veio continua igual.',
      ['Mudar com a família e fechar o portão', 'A primeira noite tem lençóis limpos e nenhum vizinho.'],
      ['Abrir a despensa para a rua antiga', 'A fila dobra a esquina. Um guarda anota cada rosto, e o seu primeiro.'],
      ['Levar comida à noite, sem alarde', 'Ninguém comenta, e muita gente come.', 'Um pacote é apreendido na porta de um vizinho, ainda com o seu selo.']),
    S('A plataforma do Setor {d}', 'O trem para. O setor foi obrigado a aplaudir, e algumas pessoas aplaudem de verdade.',
      ['Acenar como no ensaio', 'A banda toca, as câmeras gravam, e tudo termina no horário.'],
      ['Descer e abraçar quem está atrás das cordas', 'As cordas caem. A transmissão corta para um céu vazio.'],
      ['Apertar mãos sem sair do roteiro', 'Cada aperto dura um segundo a mais, e as pessoas entendem.', 'Um aperto vira empurra-empurra, e há gente levada pelos guardas.']),
    S('O jantar da família', 'A mesa está posta com comida que ninguém sabe nomear. Perguntam como foi lá dentro.',
      ['Contar só o que passou na TV', 'Todos respiram. A pergunta não volta.'],
      ['Contar o que as câmeras cortaram', 'Ninguém come mais. Na rua, um carro parado desliga o motor para ouvir.'],
      ['Contar baixo, com o rádio alto', 'Quem precisava saber soube, e só.', 'Um microfone no armário não se confunde com rádio.']),
    S('Quem bate à porta', 'A mãe de um competidor de anos atrás, que não voltou, quer saber por que você teve sorte.',
      ['Dizer que a Cidadela foi generosa', 'A porta se fecha devagar. Foi a resposta que não dá prisão.'],
      ['"Não houve sorte. Houve um massacre."', 'Ela segura a sua mão. A frase atravessa o setor antes do almoço.'],
      ['Convidar a entrar e escutar', 'Você quase não fala, e é o que ela precisava.', 'Alguém vê a visita e leva ao posto da guarda como reunião.']),
    S('A escola', 'Pedem que você fale às crianças que, no ano que vem, podem ter o nome sorteado.',
      ['Ler a cartilha sobre a honra dos Jogos', 'As crianças bocejam. A diretora agradece, aliviada.'],
      ['Ensinar a achar água e se esconder', 'Cada criança anota. Ensinar a sobreviver soa, lá em cima, como preparar revolta.'],
      ['Ler a cartilha com uma pausa em cada mentira', 'As crianças percebem. Os adultos fingem que não.', 'A diretora percebe antes das crianças e faz o relatório.']),
  ];

  const PRESIDENTE = [
    S('O carro oficial', 'Um carro preto te espera. No banco de trás, o Presidente. "Quem vence vira exemplo", diz, ajeitando as luvas. "De quê?"',
      ['"De gratidão, senhor."', '"Excelente. Continue grato, e os seus continuam bem."'],
      ['"Do que o senhor não controla."', 'As luvas param. "Todo mundo tem alguém", ele diz, e o carro passa devagar pela sua porta.'],
      ['"Do que a Cidadela quiser mostrar."', 'Ele avalia a frase e decide que é obediência.', 'Ele ouve a ironia. Ouve tudo.']),
    S('O relógio parado', 'Sobre o seu travesseiro há um relógio sem ponteiros e um bilhete: "Espero sorrisos na viagem."',
      ['Usar o relógio no pulso diante das câmeras', 'A resposta chega ao destinatário. Não vem outro bilhete.'],
      ['Esmagar o relógio na soleira, à vista da rua', 'O estalo ecoa. Do outro lado da rua, alguém abaixa um binóculo.'],
      ['Guardar o relógio sem comentar', 'O silêncio passa por respeito.', 'Interpretam o silêncio como pouco caso.']),
    S('A lista', 'Um emissário abre uma pasta com os nomes de quem mora na sua rua. "Só para constar."',
      ['Assinar o termo de bom comportamento', 'A pasta se fecha. Sua assinatura agora mora na Cidadela.'],
      ['Rasgar o termo', 'O emissário recolhe os pedaços um a um, sem pressa, e sorri.'],
      ['Pedir um dia para ler com calma', 'O emissário concede, e o prazo acaba esquecido.', 'O emissário concede, e leva um vizinho para esperar com ele.']),
    S('O telefonema', 'O telefone novo toca de madrugada. Uma voz calma pergunta se você está dormindo bem.',
      ['"Muito bem. Agradeço o cuidado."', '"Que continue assim." A linha morre.'],
      ['"Melhor que vocês, espero."', 'Uma risada curta. No dia seguinte, sua casa fica sem luz, e a rua também.'],
      ['Desligar sem dizer nada', 'Foi um engano de linha, concluem.', 'O telefone toca na casa de cada pessoa que você conhece.']),
    S('O presente', 'Chega um caixote do Presidente: um espelho de moldura dourada, com lente escondida atrás.',
      ['Pendurar na sala', 'Você aprende a sorrir ao passar.'],
      ['Quebrar o espelho', 'Os cacos somem no lixo, e dois guardas aparecem para perguntar pelo presente.'],
      ['Pendurar de frente para um canto sem nada', 'Passa por descuido de decorador.', 'Mandam um técnico acertar, e ele não vai embora de mãos vazias.']),
  ];

  const DISTRITO = [
    S('O palco dos retratos', 'Em frente ao palco há um retrato grande e uma família de pé sobre um tablado.',
      ['Ler o cartão e não olhar o retrato', 'Vocês passam por ali como quem passa por uma vitrine.'],
      ['Descer do palco até a família', 'Alguém começa a bater no peito, devagar. A praça acompanha, e a guarda avança.'],
      ['Baixar a cabeça por um instante longo', 'A família entende, e a transmissão não tem o que cortar.', 'Cortam o som, e quem aplaudiu é separado da multidão.']),
    S('A cesta de pão', 'Uma criança entrega um pão da região, em nome de quem não voltou.',
      ['Entregar o pão a Cíntia', 'Cíntia agradece e passa adiante. A criança acompanha o pão com os olhos.'],
      ['Partir o pão e repartir na praça', 'Mãos se estendem de toda parte. Isso nunca foi ensaiado.'],
      ['Guardar o pão junto ao peito', 'Um gesto pequeno, que a praça guarda.', 'Pedem para revistar o pão, e a criança chora na frente de todos.']),
    S('Pela porta dos fundos', 'Numa porta dos fundos, alguém da família pergunta como foram as últimas horas.',
      ['Dizer que não se lembra', 'A pessoa assente e some. Ninguém ouviu nada.'],
      ['Contar a verdade inteira', 'Ela escuta sem piscar. À noite, aparecem palavras pintadas no muro.'],
      ['Contar só a parte que consola', 'Há um abraço, e depois silêncio.', 'A conversa é gravada e vira peça de propaganda ao contrário do que você disse.']),
    S('O salão do prefeito', 'No almoço oficial, brindam "aos que honraram o setor". Os pais deles servem as mesas.',
      ['Erguer a taça', 'O vinho desce mal e ninguém repara.'],
      ['Levantar e servir os pais', 'O prefeito empalidece. A cozinha inteira para para ver.'],
      ['Agradecer a quem cozinhou, pelo nome', 'Um segundo de surpresa, e as palmas vêm da cozinha.', 'Um dos nomes ditos perde o emprego na mesma tarde.']),
    S('O muro', 'No caminho há um muro recém-pintado de branco. Debaixo da tinta ainda se lê o número de um setor.',
      ['Olhar para o outro lado', 'O carro passa. A tinta seca.'],
      ['Pedir que parem e tocar o muro', 'Sua mão sai branca, e a foto da mão corre o país.'],
      ['Fazer o carro andar devagar', 'Quem está na calçada vê você olhando.', 'O motorista é também informante.']),
  ];

  const DISCURSO = [
    S('O cartão', 'Cíntia entrega o discurso aprovado. "Sem improviso, pelo nosso bem."',
      ['Ler tudo', 'Palmas mecânicas. Cíntia respira.'],
      ['Guardar o cartão e falar de quem morreu', 'A praça inteira tira o chapéu. A transmissão cai.'],
      ['Ler o cartão com voz de verdade', 'As mesmas palavras soam como outra coisa.', 'A voz falha no pior trecho, e parece deboche.']),
    S('O microfone aberto', 'O discurso acabou, mas ninguém desligou o microfone.',
      ['Agradecer outra vez à Cidadela', 'Um técnico corre e puxa o fio, tranquilo.'],
      ['"Eu não queria ter vencido assim."', 'O país ouve cada sílaba antes de o fio sair.'],
      ['Cantarolar uma música de casa', 'É só uma música. Metade da praça sabe a letra.', 'A música está proibida, e agora você sabe.']),
    S('A pergunta da multidão', 'Alguém grita lá de trás: "Valeu a pena?"',
      ['Seguir para o próximo parágrafo', 'A pergunta morre no barulho da banda.'],
      ['"Não. Para nenhum de nós."', 'Quem gritou não é encontrado. A frase, sim.'],
      ['"Pergunte a quem fez as regras."', 'Alguns riem, outros guardam. A guarda não sabe se prende.', 'A guarda decide que prende, e começa por quem perguntou.']),
    S('Em rede nacional', 'Hoje o discurso passa ao vivo em todos os setores de uma vez.',
      ['Pedir que todos apoiem os próximos Jogos', 'A Cidadela repete o trecho por uma semana. No Setor {d}, desligam a TV.'],
      ['Dizer o nome do seu setor e o dos outros onze', 'Doze nomes juntos é mais do que a Cidadela permite.'],
      ['Falar da fome sem falar de culpados', 'Passa pela censura e chega a quem tem fome.', 'Os censores encontram um culpado nas entrelinhas.']),
    S('O silêncio', 'No meio da frase, a voz some. A praça espera.',
      ['Retomar de onde parou, sorrindo', 'Um tropeço simpático. Ninguém se machuca.'],
      ['Ficar em silêncio até o fim do tempo', 'O silêncio é imitado praça afora, e não há como prender silêncio.'],
      ['Dizer que a emoção é grande', 'A desculpa serve, e a pausa fica na memória.', 'Ninguém acredita, e o Presidente menos ainda.']),
  ];

  const FESTA = [
    S('Mil lustres', 'Na mansão, convidados querem tocar em você como em um troféu.',
      ['Posar com cada um', 'Seu sorriso rende fotos até o amanhecer.'],
      ['Recusar a mão de um ministro', 'O salão finge não ver. O ministro não finge.'],
      ['Ficar perto da porta e escolher a quem sorrir', 'Parece charme. A noite passa sem te engolir.', 'Parece desprezo, e comentam nos ouvidos certos.']),
    S('A fonte de doces', 'Pratos mal tocados vão direto para o lixo, e outros chegam. Oferecem a você o primeiro doce banhado em ouro.',
      ['Comer e rir junto', 'Aprovado. Você agora é um deles, por uma noite.'],
      ['Perguntar quantos setores caberiam naquela mesa', 'A música continua, mas a conversa não.'],
      ['Sumir com o doce sem que vejam', 'O vaso ao lado não reclama.', 'Veem, e trazem outro doce, com plateia.']),
    S('O pedido do patrocinador', 'Quem pagou os seus presentes na arena cobra: "Diga que foi o melhor ano da sua vida."',
      ['Dizer, olhando nos olhos', 'O patrocinador se comove com a própria bondade.'],
      ['"Foi o ano em que vocês pagaram para ver."', 'A taça cai. A frase, não: alguém gravou.'],
      ['"Foi o ano em que não me esqueceram."', 'Soa como o que queriam ouvir.', 'Esperavam a frase exata, e não perdoam troca.']),
    S('A pista de dança', 'Exigem que você abra o baile com a filha de um ministro.',
      ['Dançar sem errar um passo', 'A foto sai em todas as telas.'],
      ['Dizer que seus pés não dançam para eles', 'A moça é levada. O ministro fica olhando você.'],
      ['Dançar contando histórias do Setor {d}', 'A moça ri e pede mais. Ninguém ouve o conteúdo.', 'Uma das histórias é repetida no jantar do ministro.']),
    S('A varanda', 'Um estranho, sem convite, pergunta baixo se você "ainda se lembra de quem ficou".',
      ['Chamar a segurança', 'O estranho é levado. Você ganha um voto de confiança.'],
      ['"Lembro. E quero saber o que dá para fazer."', 'Um papel dobrado entra no seu bolso. Agora há o que perder.'],
      ['Responder apenas "todos os dias"', 'A frase basta para quem entende.', 'Era um teste, e quem testava trabalha para o Presidente.']),
  ];

  // Antes de cada fecho: o chamado para orientar os próximos. [botão, resposta], [botão, resposta]
  const CHAMADO = [
    { x: 'Baltazar bate à porta com dois envelopes. "A próxima Chamada tem data. Agora é a sua vez de ensinar."', o: [['Pegar o envelope', '"Boas-vindas ao pior emprego do país."'], ['Pegar, e perguntar como não perder ninguém', '"Não se aprende. Tenta-se."']] },
    { x: 'O trem apita antes da hora. Baltazar diz da plataforma: "Dois nomes vão sair daquela urna, e vão olhar para você."', o: [['Subir no vagão', 'Baltazar abre espaço no banco.'], ['Subir levando uma lembrança da arena', '"Isso. Eles precisam saber que dá para voltar."']] },
    { x: 'Na sua mesa, um contrato com o selo da Cidadela: orientar os competidores do setor, todos os anos.', o: [['Assinar', 'A tinta seca depressa demais.'], ['Assinar com o nome inteiro, devagar', 'Quem vê entende que você leu cada linha.']] },
    { x: 'Baltazar deixa um caderno velho no seu colo: nomes e datas, ano após ano. As últimas folhas estão em branco.', o: [['Virar a página em branco', '"Escreva com cuidado."'], ['Ler todos os nomes antes', 'Leva a noite inteira, e Baltazar fica ao lado.']] },
    { x: 'Uma criança do setor para no seu portão e pergunta se, caso saia o nome dela, você ajuda.', o: [['"Ajudo."', 'Ela acredita. Agora você precisa merecer.'], ['"Vou ensinar antes que saia."', 'Ela volta no dia seguinte, com mais três.']] },
  ];

  // O que aconteceu com quem fez aliança com você, na parada do distrito.
  const ALIANCA = {
    traiu: 'É o setor de {a}, e todos viram o que você fez.',
    salvou: 'É o setor de {a}, que recebeu o golpe no seu lugar.',
    separou: 'É o setor de {a}, de quem você se afastou antes do fim.',
    partiu: 'É o setor de {a}, que preferiu seguir sem você.',
    abandonou: 'É o setor de {a}, que chamou por você sem resposta.',
    morreu: 'É o setor de {a}, que caminhou ao seu lado até onde deu.',
    atacou: 'É o setor de {a}, que levantou a lâmina contra você.',
    dupla: 'É o setor de {a}, que saiu vivo da arena junto com você. A outra metade da dupla daqui não voltou.',
    nenhum: 'Você não fez aliança, mas aqui também alguém não voltou.',
  };

  // Quando a aliança era com a dupla do próprio distrito.
  const DE_CASA = {
    traiu: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. Todos viram o que você fez.',
    salvou: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor, de quem recebeu o golpe no seu lugar.',
    separou: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. Perguntam por que vocês se separaram.',
    partiu: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. Contam que preferiu seguir sem você.',
    abandonou: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. O chamado sem resposta passou na TV.',
    atacou: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. A lâmina contra você também passou na TV.',
    morreu: 'Antes de seguir viagem, há um retrato de {a} na praça do seu próprio setor. Vocês caminharam lado a lado.',
    dupla: 'Antes de seguir viagem, {a} acena para você na praça do seu próprio setor. É a primeira vez que dois voltam juntos.',
  };

  // Frases que dão a pista de que a Capital está perdendo a paciência.
  const ALERTA = [
    'Um homem de casaco cinza passa a morar na esquina.',
    'Cíntia cochicha: "Lá em cima estão fazendo contas sobre você."',
    'Dois relógios sem ponteiros aparecem onde ninguém deveria ter entrado.',
    'Baltazar avisa, sem mover os lábios: "Mais uma, e alguém paga."',
    'As rações do setor atrasam, e o aviso é para você.',
  ];

  const FECHOS = {
    chama: 'A faísca pegou: em vários setores repetem os seus gestos. A Cidadela não pode te apagar à vista de todos, então cobra de quem está perto. Na sua rua há uma casa queimada.',
    preco: 'A conta chegou. Alguém da sua família é levado para "esclarecimentos" e volta sem falar do assunto. Você entendeu o recado.',
    brasa: 'Nada explodiu. Mas pelos setores há quem guarde o que você fez, como brasa debaixo da cinza. Sua família segue inteira, e vigiada.',
    vitrine: 'Sua vitória virou vitrine: casa quente, família a salvo, convites todo mês. O setor te cumprimenta com educação e pouca coisa além.',
  };

  const api = { CASA, PRESIDENTE, DISTRITO, DISCURSO, FESTA, CHAMADO, ALIANCA, DE_CASA, ALERTA, FECHOS };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Turne = api;
})(typeof window !== 'undefined' ? window : globalThis);
