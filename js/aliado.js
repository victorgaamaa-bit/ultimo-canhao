// A vida em dupla na arena: um momento por dia, agir junto no perigo e a especialidade de cada aliado.
// {a} é o nome de quem está com você (trocado na hora de mostrar). Textos neutros: o aliado pode ser de
// qualquer sexo. Cada texto já traz as suas versões aqui mesmo, para não repetir entre partidas.
(function (raiz) {
  'use strict';

  const linhas = [];
  const fixo = (...versoes) => { linhas.push([0, ...versoes]); return versoes[0]; };
  // Pode aparecer várias vezes na mesma partida: muda a cada aparição.
  const volta = (...versoes) => { linhas.push([1, ...versoes]); return versoes[0]; };

  // ───────── Especialidades ─────────
  // Índice igual ao de ELENCO.ALIADOS.
  const DE_CADA = ['vigia', 'luta', 'cura', 'agua', 'luta', 'vigia', 'cura', 'luta', 'vigia', 'vigia', 'cura', 'luta',
    'agua', 'agua', 'luta', 'vigia', 'vigia', 'cura', 'agua', 'vigia', 'agua', 'agua', 'cura', 'luta'];
  // Quem vem do mesmo distrito aprendeu o que o distrito ensina.
  const DO_DISTRITO = [null, 'luta', 'luta', 'vigia', 'luta', 'vigia', 'vigia', 'luta', 'cura', 'agua', 'agua', 'cura', 'cura'];
  const especialidade = (s) => (s.aliado.id === 'par' ? DO_DISTRITO[s.distrito] : DE_CADA[Number(s.aliado.id.slice(1))]);

  const ROTULO = {
    agua: fixo('Especialidade: achar água', 'Bom faro para água', 'Sabe onde há água', 'Traz água todo dia', 'Mata a sede da dupla'),
    cura: fixo('Especialidade: tratar ferimentos', 'Mão boa para curativo', 'Sabe cuidar de ferida', 'Remenda a dupla', 'Cuida do seu corpo'),
    luta: fixo('Especialidade: lutar', 'Vale muito numa briga', 'Boa companhia no combate', 'Reforço quando há luta', 'Sabe bater'),
    vigia: fixo('Especialidade: vigiar', 'Sono leve, olho aberto', 'Garante o seu descanso', 'Boa sentinela', 'Percebe o perigo antes'),
  };

  // ───────── Confiança ─────────
  const confianca = (s) => (s.aliado.lealdade <= 1 ? 'desconfia de você' : s.aliado.lealdade === 2 ? 'está com um pé atrás'
    : s.aliado.lealdade <= 4 ? 'confia em você' : 'morreria por você');

  const PARTIU = volta(
    'Mais tarde, você vê {a} juntando as próprias coisas. "Acabou." A aliança termina ali.',
    'Pouco depois, {a} se levanta, divide o que é de cada um e vai embora sem olhar para trás. Não há mais dupla.',
    'Depois de muito pensar, {a} diz "com você eu não fecho o olho" e some. A aliança acabou.',
    'Horas depois, em silêncio, {a} toma outro caminho. Você entende: a dupla se desfez.',
    'Por fim, {a} solta o ar. "Cada um por si." E é assim que fica.',
    'Não dura: a confiança acabou. {a} recua, de olho nas suas mãos, até sumir de vista.');

  // ───────── Momentos do dia ─────────
  // Dicas curtas compartilhadas.
  const D = {
    aproxima: fixo('Aproxima vocês', 'Gera confiança', 'Fortalece o laço', 'Conta a favor da dupla', 'Une mais'),
    custa: fixo('Custa a você, vale para a dupla', 'Sai do seu bolso', 'Um sacrifício', 'Paga-se agora', 'Você abre mão'),
    afasta: fixo('Bom para você, ruim para a dupla', 'Pensa primeiro em si', 'Pode magoar', 'Frio', 'A confiança paga'),
    arrisca: fixo('Há risco', 'Pode dar errado', 'Aposta', 'Sem garantia', 'Perigoso'),
    seguro: fixo('Sem risco', 'O caminho calmo', 'Nada se perde agora', 'Por cautela', 'Deixa como está'),
    esfria: fixo('Esfria a dupla', 'A confiança diminui', 'Cria distância', 'Pode pesar depois', 'O laço sofre'),
    camera: fixo('A Cidadela assiste', 'As lentes gostam', 'Rende imagem', 'Fala com os patrocinadores', 'O público repara'),
  };

  const MOMENTOS = [
    {
      id: 'agua',
      se: (s) => s.agua <= 70,
      t: fixo('O último gole', 'Cantil quase seco', 'Pouca água para dois', 'Sede em dupla', 'O fundo do cantil'),
      x: fixo('{a} sacode o próprio cantil. Sobra um gole, e a sede é de duas pessoas.',
        'No cantil de {a} resta um único gole. {a} olha para ele, depois para você.',
        'Os lábios de {a} racharam. No cantil de {a} há um último gole.',
        '{a} mede contra a luz a água que guardou: dá para uma boca só.',
        'Vocês param. {a} estende o próprio cantil, quase vazio, e espera.'),
      o: [
        { r: fixo('Deixar que {a} beba', 'Ceder o gole a {a}', 'Empurrar o cantil para {a}', 'Dar a água a {a}', 'Insistir que {a} beba'), d: D.custa,
          agua: -8, conf: 2, txt: fixo('{a} bebe devagar e guarda o seu rosto na memória.', 'Um gole, um olhar comprido. {a} não vai esquecer.', '{a} hesita, bebe e aperta o seu braço.', '"Fico devendo", murmura {a}, já bebendo.', '{a} bebe e passa um bom tempo sem tirar os olhos de você.') },
        { r: fixo('Dividir meio a meio', 'Metade para cada boca', 'Repartir o gole', 'Cada um molha os lábios', 'Rachar o que sobrou'), d: D.aproxima,
          conf: 1, txt: fixo('Mal molha a língua, mas é justo, e {a} sabe.', 'Meio gole cada. Ninguém reclama.', '{a} confere a marca no cantil e concorda com a cabeça.', 'É pouco para os dois, e é igual para os dois.', 'Vocês bebem em turnos, contando juntos até três.') },
        { r: fixo('Beber tudo, você precisa mais', 'Virar o cantil na sua boca', 'Ficar com o gole', 'Matar a própria sede', 'Beber antes que {a} peça'), d: D.afasta,
          agua: 12, conf: -2, txt: fixo('{a} vê o cantil vazio e não diz nada. É pior.', 'A água desce fresca. O olhar de {a}, não.', '"Bom saber", diz {a}, e vira de costas.', '{a} recolhe o cantil, agora seco, e se afasta um passo.', 'Você seca a boca. {a} anota essa na conta.') },
      ],
    },
    {
      id: 'casa',
      t: fixo('Conversa baixa', 'Falar de casa', 'Uma pausa à sombra', 'O que ficou para trás', 'Entre um passo e outro'),
      x: fixo('Num intervalo sem canhões, {a} pergunta quem espera você em casa.',
        '{a} fala sem olhar para você: "Quem vai chorar se não voltar?"',
        'Vocês descansam lado a lado, e {a} quer saber de onde vem a sua teimosia.',
        '{a} conta do cheiro da cozinha de casa e depois pergunta da sua.',
        'A arena fica quieta. {a} pede: "Fala de alguém que você ama."'),
      o: [
        { r: fixo('Contar a verdade', 'Abrir o coração', 'Responder sem esconder', 'Falar da sua família', 'Dizer o que dói'), d: D.aproxima,
          conf: 2, pat: 4, txt: fixo('{a} escuta até o fim. Em algum camarote, alguém também.', 'Você fala mais do que pretendia, e {a} chora sem barulho.', 'Quando termina, {a} só diz: "Então você precisa voltar."', '{a} guarda cada nome que você disse.', 'A conversa dura até a sombra mudar de lugar. Vocês saem mais perto.') },
        { r: fixo('Mudar de assunto', 'Desconversar', 'Falar só do caminho', 'Guardar para si', 'Fingir que não ouviu a pergunta'), d: D.esfria,
          conf: -1, txt: fixo('{a} percebe o muro e para de bater.', '"Tá", diz {a}, e fica por isso.', 'O assunto morre, e um pouco da conversa entre vocês também.', '{a} dá de ombros e volta a vigiar.', 'Silêncio. {a} entende que ainda não é hora.') },
        { r: fixo('Inventar uma história bonita para as câmeras', 'Encenar para quem assiste', 'Contar o que a Cidadela quer ouvir', 'Dramatizar de propósito', 'Fazer um número para as lentes'), d: D.camera,
          conf: -1, teste: ['carisma', 5], pat: 12, txt: fixo('A Cidadela se derrete. {a} nota que metade era teatro.', 'Os apoios sobem, e {a} ergue uma sobrancelha.', 'Funciona com o público. Com {a}, nem tanto.', 'Você capricha no final. {a} reconhece o truque e deixa passar, por pouco.', 'Em algum salão aplaudem. Ao seu lado, {a} fica em silêncio.'),
          falha: fixo('Soa falso até para {a}.', 'A mentira tropeça na metade, e {a} franze a testa.', 'Ninguém compra, muito menos {a}.', '{a} interrompe: "Para com isso."', 'A voz entrega o ensaio, e {a} desvia o rosto.') },
      ],
    },
    {
      id: 'rota',
      se: (s) => !s.flags.aliadoFerido,
      t: fixo('Dois caminhos', 'A discussão', 'Para que lado', 'Sem acordo', 'A encruzilhada'),
      x: fixo('{a} quer descer atrás de água. Você ia procurar abrigo no alto.',
        'A dupla trava: {a} aponta para baixo, seu plano aponta para cima.',
        '"Lá em cima a gente vira alvo", teima {a}, que prefere o terreno baixo.',
        'Vocês discutem aos sussurros: {a} vota por seguir pelo fundo, você pela subida.',
        '{a} já deu três passos para baixo quando percebe que você olha para o alto.'),
      o: [
        { r: fixo('Ceder e seguir {a}', 'Ir pelo caminho de {a}', 'Deixar {a} guiar', 'Aceitar o plano de {a}', 'Dar o braço a torcer'), d: D.aproxima,
          conf: 1, teste: ['sobrevivencia', 4], agua: 18, txt: fixo('{a} tinha razão: há um filete de água lá embaixo.', 'No fundo, terra úmida. {a} nem se gaba.', 'A descida rende água e um sorriso torto de {a}.', 'Vocês enchem o que podem. {a} parece gostar de ter tido voz.', 'Dá certo, e {a} anda com mais firmeza ao seu lado.'),
          falha: fixo('Nada além de pedra nua. O cansaço é grande, mas ninguém briga por isso.', 'O caminho não leva a lugar nenhum, e {a} pede desculpa.', 'Horas perdidas. {a} agradece a confiança assim mesmo.', 'Era miragem de {a}. Ninguém briga.', 'Sem água, só bolhas nos pés. A dupla segue.') },
        { r: fixo('Impor o seu caminho', 'Subir e mandar {a} vir', 'Bater o pé', 'Decidir pelos dois', 'Não abrir discussão'), d: D.arrisca,
          conf: -1, teste: ['sobrevivencia', 5], pat: 6, txt: fixo('Do alto se vê tudo, inclusive um acampamento a evitar. {a} engole o orgulho.', 'A vista salva os dois de um mau encontro. {a} reconhece a contragosto.', 'Lá de cima, o perigo aparece antes. {a} resmunga e concorda.', 'Seu plano funciona, mas {a} não gostou do tom.', 'Era a escolha certa. {a} segue atrás de você sem dizer nada.'),
          falha: fixo('A subida não dá em nada, e {a} faz questão de lembrar.', '"Falei", diz {a}, sem fôlego.', 'Pedras soltas e nenhuma vista. {a} fecha a cara.', 'O alto não tinha abrigo nenhum. A paciência de {a} encurta.', 'Você erra o caminho e {a} para de perguntar a sua opinião.') },
        { r: fixo('Separar por uma hora e se reencontrar', 'Cada um olha um lado', 'Dividir para explorar', 'Marcar um ponto de encontro', 'Explorar em separado'), d: D.arrisca,
          conf: -1, teste: ['furtividade', 5], agua: 12, comida: 10, txt: fixo('As duas buscas rendem alguma coisa, e {a} volta na hora marcada.', 'Vocês se reencontram com as mãos menos vazias.', '{a} aparece com água; você, com algo de comer.', 'O plano duplo funciona, apesar do susto da espera.', 'Uma hora depois, ali está {a}, com o que achou.'),
          falha: fixo('{a} demora, e cada minuto parece uma traição.', 'O reencontro atrasa tanto que vem a suspeita de fuga.', 'Voltam sem nada e com a dúvida entre vocês.', 'Nenhum dos lados presta. {a} chega desconfiando do que você fez sem plateia.', 'Quase não se acham de novo. O clima azeda.') },
      ],
    },
    {
      id: 'suspeita',
      se: (s) => s.itens.length > 0,
      t: fixo('Mãos nas suas coisas', 'O que {a} procurava', 'Um barulho nas coisas', 'Sono interrompido', 'Remexendo'),
      x: fixo('Você abre os olhos de um cochilo e vê {a} mexendo nas suas coisas.',
        'Um farfalhar acorda você: é {a}, com a mão entre os seus pertences.',
        '{a} está de costas, revirando o que é seu, e não percebeu que você acordou.',
        'Entre as pálpebras, você vê {a} conferir, peça por peça, o que você carrega.',
        'O cochilo acaba num susto: {a} segura algo seu.'),
      o: [
        { r: fixo('Perguntar com calma', 'Querer saber o que houve', 'Pedir uma explicação', 'Chamar pelo nome, sem gritar', 'Dar chance de explicar'), d: D.aproxima,
          conf: 1, txt: fixo('{a} só contava a comida, para dividir. Mostra a conta.', 'Era um rasgo: {a} estava remendando.', '"Queria saber quanto temos", diz {a}, sem fugir do seu olhar.', '{a} procurava pano para um curativo e pede desculpa por não avisar.', 'Havia um inseto venenoso ali dentro, e {a} o tirava.') },
        { r: fixo('Agarrar o pulso e ameaçar', 'Reagir na força', 'Partir para cima', 'Dar um aviso duro', 'Mostrar quem manda'), d: D.afasta,
          conf: -2, pat: 4, txt: fixo('{a} se solta com raiva do que você pensou. A Cidadela adora a tensão.', '{a} esfrega o pulso e não explica nada.', 'O susto vira briga curta. A marca dos seus dedos fica em {a}.', '"Nunca mais encosta em mim", diz {a}, baixo.', 'Você vence o puxão e perde um bocado da confiança de {a}.') },
        { r: fixo('Fingir que dorme e observar', 'Só observar', 'Não se mexer', 'Espiar até o fim', 'Esperar para ver o que some'), d: D.seguro,
          conf: 0, txt: fixo('{a} fecha tudo do jeito que estava. Nada sumiu, que você saiba.', '{a} guarda as coisas e volta a vigiar. A pergunta não sai da sua cabeça.', 'Pouco depois, {a} se afasta. Você conta tudo: está completo.', 'Não dá para saber o que {a} queria. A dúvida fica com você.', '{a} suspira, ajeita o que mexeu e senta de costas.') },
      ],
    },
    {
      id: 'comida',
      t: fixo('O achado', 'Comida para um', 'Pouco na mão', 'Sorte pequena', 'O que sobrou'),
      x: fixo('{a} acha dois ovos pequenos e um terceiro rachado. Três ovos, duas bocas.',
        'Num buraco, {a} encontra um punhado de frutos secos, ímpar.',
        '{a} volta com um bicho magro. Dá uma refeição e meia.',
        'Uma lata amassada de outro competidor: {a} abre, e há pouco para dois.',
        '{a} mostra o que catou. Não enche nem um estômago inteiro.'),
      o: [
        { r: fixo('Dar a parte maior a {a}', 'Servir {a} primeiro', 'Ficar com a porção menor', 'Deixar o melhor para {a}', 'Ceder o pedaço extra'), d: D.custa,
          comida: 8, conf: 2, txt: fixo('{a} protesta, come e fica sem graça.', 'Há surpresa no rosto de {a}. Na arena ninguém faz isso.', '{a} mastiga devagar, olhando para você.', '"Ou isso é bondade ou é loucura", diz {a}.', '{a} aceita e promete a próxima para você.') },
        { r: fixo('Partir tudo em partes iguais', 'Medir duas porções idênticas', 'Metade certa para cada um', 'Repartir com cuidado', 'Fazer a conta justa'), d: D.aproxima,
          comida: 15, conf: 1, txt: fixo('Até a última migalha é partida. {a} aprova.', '{a} escolhe a metade e não discute.', 'Come-se pouco e em paz.', 'A divisão é exata, e {a} relaxa os ombros.', 'Vocês comem lado a lado, no mesmo ritmo.') },
        { r: fixo('Pegar a maior parte', 'Garantir o seu estômago', 'Servir-se primeiro', 'Ficar com o extra', 'Comer o que sobra'), d: D.afasta,
          comida: 28, conf: -2, txt: fixo('{a} olha para a própria mão, quase vazia.', 'Você mastiga. {a} faz as contas.', '"Fui eu que achei", diz {a}. Já era tarde.', '{a} engole a porção pequena e a raiva junto.', 'A barriga agradece. {a} passa a guardar o que acha.') },
      ],
    },
    {
      id: 'plano',
      t: fixo('E se sobrar só a gente', 'A pergunta', 'O fim da conta', 'Um dia vai chegar', 'O que ninguém quer dizer'),
      x: fixo('Depois de contar os mortos, {a} pergunta: "E quando só restar a nossa dupla?"',
        '{a} demora a falar: "Se chegar ao fim, o que você faz comigo?"',
        'O céu está quieto. {a} quer um combinado para o último dia.',
        '"Uma hora a dupla acaba", diz {a}, esperando a sua resposta.',
        '{a} risca no chão os vivos que sobram e para nos dois últimos riscos.'),
      o: [
        { r: fixo('Jurar que nunca vai atacar primeiro', 'Prometer não trair', 'Dar a sua palavra', 'Garantir que não levanta a mão', 'Fazer um juramento'), d: D.aproxima,
          conf: 2, pat: 6, flag: 'jurou', txt: fixo('{a} aperta a sua mão e não solta tão cedo.', 'A promessa vai ao ar para o país inteiro, e {a} acredita.', '{a} repete o juramento, palavra por palavra.', '"Então eu também", diz {a}.', 'Algo se acomoda no rosto de {a}.') },
        { r: fixo('Propor se separar antes disso', 'Combinar cada um para um lado, na hora certa', 'Marcar o fim da dupla com honra', 'Prometer um adeus sem luta', 'Sugerir uma saída limpa'), d: D.seguro,
          conf: 0, txt: fixo('{a} concorda. É honesto, e dói um pouco.', '"Justo", responde {a}.', 'Fica combinado: quando for a hora, um adeus e mais nada.', '{a} pensa muito e aceita.', 'Um aceno. Nenhum dos dois sorri.') },
        { r: fixo('Responder que só um volta', 'Ser cru', 'Dizer que não há promessa', 'Lembrar as regras', 'Não adoçar nada'), d: D.afasta,
          conf: -2, pat: 3, txt: fixo('{a} assente devagar e passa a manter a arma ao alcance.', 'A franqueza gela o ar.', '"Pelo menos agora eu sei", diz {a}.', '{a} se afasta o bastante para ver as suas mãos.', 'Nada mais é dito até o sol mudar.') },
      ],
    },
    {
      id: 'ferida',
      se: (s) => !!s.flags.aliadoFerido,
      t: fixo('O ferimento de {a}', 'Curativo urgente', 'Sangue no pano', '{a} não aguenta o passo', 'A ferida abriu'),
      x: fixo('O corte de {a} inchou e cheira mal. Andar assim vai custar caro.',
        '{a} tenta esconder, mas a perna falha: o ferimento piorou.',
        'O pano no corpo de {a} está empapado. É preciso fazer alguma coisa.',
        '{a} treme de febre, a mão sobre o machucado.',
        'Cada passo de {a} deixa uma gota no chão, uma trilha para quem caça.'),
      o: [
        { r: fixo('Tratar com o que souber e tiver', 'Fazer o curativo direito', 'Limpar e amarrar a ferida', 'Cuidar de {a}', 'Parar e tratar'), d: D.aproxima,
          trata: true, txt: fixo('A febre cede. {a} volta a andar por conta própria.', 'O curativo segura. {a} respira melhor e olha para você de outro jeito.', 'Dá certo: o inchaço baixa, e {a} agradece com os olhos.', '{a} se levanta, testa o peso e consegue.', 'Limpo e apertado. {a} volta a ser metade útil da dupla.'),
          falha: fixo('Você faz o que pode, mas a ferida não fecha. Pelo menos {a} viu que você tentou.', 'Sem remédio e sem jeito, o curativo não resolve. {a} agradece a intenção.', 'O pano suja de novo. {a} diz que já ajudou ficar.', 'A febre continua, e {a} segura a sua mão mesmo assim.', 'Não adianta muito. {a} não esquece que você parou.') },
        { r: fixo('Seguir e mandar {a} aguentar', 'Não perder tempo', 'Pedir que ande assim mesmo', 'Apertar o passo', 'Deixar a ferida para depois'), d: D.afasta,
          conf: -2, txt: fixo('{a} anda mordendo o lábio e guarda o recado.', 'O passo continua. A ferida e a mágoa também.', '"Se fosse em você...", começa {a}, e não termina.', '{a} manca atrás, cada vez mais longe.', 'Você ganha distância, e perde um pouco da dupla.') },
      ],
    },
    {
      id: 'faroagua', esp: 'agua',
      se: (s) => !s.flags.aliadoFerido,
      t: fixo('O faro de {a}', 'Sinal de água', 'Terra escura', '{a} sente algo', 'Um fio escondido'),
      x: fixo('{a} para, cheira o ar e jura que há água por perto, num terreno aberto.',
        '{a} se ajoelha e encosta o ouvido no chão, bem à vista de quem passar: "Corre água aqui."',
        'Insetos voam para um descampado, e {a} sabe o que isso quer dizer.',
        '{a} acha uma mancha escura no chão, longe de qualquer cobertura.',
        '"Tem água ali", diz {a}, apontando um lugar exposto.'),
      o: [
        { r: fixo('Vigiar enquanto {a} cava', 'Cobrir {a} na busca', 'Montar guarda para {a}', 'Ficar de olho e deixar {a} trabalhar', 'Proteger quem procura'), d: D.aproxima,
          conf: 1, agua: 35, txt: fixo('{a} volta com a boca molhada e água de sobra.', 'A água sobe barrenta, e é a melhor do mundo.', '{a} cava até o fundo ficar úmido. Há bastante para os dois.', 'Ninguém aparece, e vocês bebem até a barriga reclamar.', 'O faro não falhou. {a} sorri pela primeira vez no dia.') },
        { r: fixo('Achar arriscado e seguir', 'Não se expor', 'Recusar o lugar aberto', 'Puxar {a} de volta', 'Continuar sem beber'), d: D.esfria,
          conf: -1, txt: fixo('{a} olha para trás várias vezes, com sede.', '"Eu não erro isso", resmunga {a}.', 'Vocês seguem com sede e sem um arranhão.', '{a} obedece de má vontade.', 'A água fica lá, para outro.') },
      ],
    },
    {
      id: 'remendo', esp: 'cura',
      se: (s) => s.saude < 85,
      t: fixo('Os cuidados de {a}', 'Hora do curativo', 'Mãos que cuidam', '{a} examina você', 'Remédio improvisado'),
      x: fixo('{a} repara no seu jeito de andar e quer ver os machucados.',
        '"Mostra", ordena {a}, já com um pano na mão.',
        '{a} juntou o que serve para curativo e olha os seus cortes.',
        'Sem que você peça, {a} separa um pano limpo e espera.',
        '{a} diz que um arranhão ignorado também mata.'),
      o: [
        { r: fixo('Deixar {a} tratar', 'Estender o braço', 'Aceitar o cuidado', 'Sentar e obedecer', 'Confiar nas mãos de {a}'), d: D.aproxima,
          conf: 1, cura: 22, txt: fixo('Arde, depois alivia. {a} sabe o que faz.', 'Os cortes ficam limpos e firmes.', '{a} termina com um tapinha: "Pronto."', 'A dor recua, e você anda direito outra vez.', '{a} trabalha em silêncio, com um cuidado que não se via desde casa.') },
        { r: fixo('Não deixar encostar', 'Recusar a ajuda', 'Afastar o braço', 'Dizer que está bem', 'Guardar distância'), d: D.esfria,
          conf: -1, txt: fixo('{a} guarda o pano sem comentar.', '"Como quiser", diz {a}, sem calor.', 'A recusa soa como acusação.', '{a} recolhe a mão devagar.', 'Os cortes seguem latejando, e {a} não oferece de novo.') },
      ],
    },
    {
      id: 'treino', esp: 'luta',
      se: (s) => !s.flags.aliadoFerido,
      t: fixo('A lição de {a}', 'Golpe ensaiado', 'Aula na arena', '{a} quer treinar', 'Corpo contra corpo'),
      x: fixo('{a} acha que a sua guarda está aberta e quer corrigir antes que alguém aproveite.',
        '"Com essa guarda você morre", avisa {a}, e se oferece para ensinar.',
        '{a} propõe ensaiar um golpe em dupla enquanto há luz.',
        '{a} risca um alvo no chão e chama você.',
        'Num canto escondido, {a} se põe em posição e pede que você ataque.'),
      o: [
        { r: fixo('Treinar com {a}', 'Aprender o golpe', 'Aceitar a aula', 'Repetir até acertar', 'Entrar no exercício'), d: D.aproxima,
          conf: 1, forca: 1, comida: -8, txt: fixo('Suor, tombo, acerto. O corpo guarda o movimento.', '{a} corrige o seu pé e o golpe sai inteiro.', 'Depois de muitas quedas, {a} diz que agora presta.', 'Você sai com fome e com o braço mais esperto.', 'O ensaio rende. {a} bate no seu ombro.') },
        { r: fixo('Poupar as forças', 'Recusar o treino', 'Preferir descansar', 'Dizer que não é hora', 'Sentar e esperar'), d: D.esfria,
          conf: -1, cura: 6, txt: fixo('Você descansa. {a} treina de cara fechada.', '{a} dá de ombros: "A vida é sua."', 'O corpo agradece, e {a} nem tanto.', '{a} golpeia o ar sem parceria.', 'Fica para depois, se houver depois.') },
      ],
    },
    {
      id: 'sentinela', esp: 'vigia',
      t: fixo('{a} ouviu algo', 'O aviso', 'Dedo nos lábios', 'Sentinela', 'Alguém por perto'),
      x: fixo('{a} faz sinal de silêncio: ouviu um acampamento antes de você ouvir qualquer coisa.',
        '"Silêncio", sopra {a}. Há um acampamento mais adiante.',
        '{a} aponta o reflexo de metal de um acampamento que passou despercebido.',
        'Antes que você note, {a} já está no chão, olhando para um acampamento entre as sombras.',
        '{a} percebe um acampamento de gente que ainda não viu vocês.'),
      o: [
        { r: fixo('Recuar sem barulho', 'Sair sem ruído', 'Seguir {a} para longe', 'Contornar o perigo', 'Dar meia-volta'), d: D.aproxima,
          conf: 1, cura: 6, txt: fixo('Vocês somem antes de existir para o outro.', 'O desvio é longo, e ninguém sangra.', '{a} conduz você por onde nada estala.', 'O perigo passa sem saber.', 'O ouvido de {a} salvou a dupla.') },
        { r: fixo('Esperar e levar o que largarem', 'Ficar na espreita pelos restos', 'Aproveitar o descuido alheio', 'Vigiar o acampamento até esvaziar', 'Pegar as sobras'), d: D.arrisca,
          teste: ['furtividade', 5], comida: 28, agua: 12, pat: 6, txt: fixo('O outro sai, e vocês limpam o que ficou.', 'Paciência paga: comida e água esquecidas.', '{a} dá o sinal na hora exata, e a coleta é limpa.', 'Voltam com as mãos cheias e sem um arranhão.', 'A Cidadela aplaude a dupla de olho vivo.'),
          fere: 25, falha: fixo('Alguém vê a dupla, e a fuga sob pedradas machuca você.', 'Um estalo estraga tudo, e a fuga deixa marcas.', 'O dono volta cedo demais e acerta você.', 'A espera dura demais, alguém nota a dupla, e você apanha.', 'Dá errado: correria, um corte, nada nas mãos.') },
      ],
    },
  ];

  // ───────── Agir em dupla no perigo ─────────
  const DUPLA = {
    r: fixo('Resolver em dupla com {a}', 'Chamar {a} para agir junto', 'Enfrentar isso ao lado de {a}', 'Combinar um sinal e agir com {a}', 'Contar com {a}'),
    d: fixo('Depende da confiança', 'Vale o laço de vocês', 'Se {a} não falhar', 'Duas pessoas, um risco', 'Quanto mais confiança, melhor'),
    certo: volta('Um chama a atenção, o outro age. Funciona: ninguém se machuca, e a Cidadela repara na dupla.',
      'Sem precisar falar, {a} cobre o seu lado. O perigo passa.',
      '{a} entra na hora certa. Juntos, vocês viram o jogo e escapam.',
      'Costas com costas, até a ameaça desistir.',
      'O sinal combinado funciona. Quando acaba, a dupla ainda respira.',
      '{a} faz exatamente o que prometeu, e isso basta.'),
    ferido: volta('A manobra falha. {a} leva o pior golpe no seu lugar, e você também se machuca.',
      'Dá errado. {a} se põe na frente e agora sangra; você não escapa sem marcas.',
      'O tempo sai errado: {a} fica com um corte fundo, e você com outro, menor.',
      'A dupla foge, mas {a} manca, e o seu corpo também cobra.',
      '{a} segura o ataque tempo bastante para a dupla fugir, ao preço de ferimentos nos dois corpos.',
      'A dupla se atrapalha. Há sangue de {a} e sangue seu.'),
    morreu: volta('Já com o corpo ferido, {a} não consegue acompanhar. O canhão soa enquanto você ainda corre.',
      '{a} tropeça no machucado antigo. Você olha para trás tarde demais, e vem o canhão.',
      'A ferida de {a} não deixa levantar a guarda. É o último erro. O canhão soa.',
      '{a} manda você fugir e fica. Pouco depois, o canhão.',
      'Fraco demais para outra luta, o corpo de {a} cede. O canhão é para quem estava ao seu lado.',
      'Você puxa {a} pelo braço, mas o braço pesa. O canhão confirma.'),
    fugiu: volta('Na hora de agir, {a} simplesmente corre. Você fica diante do perigo e paga por isso.',
      '{a} olha para o perigo, olha para você e escolhe a própria pele, e o golpe sobra para você.',
      'O sinal é dado, e ninguém vem. {a} já está longe quando o golpe acerta você.',
      'Você avança confiando. {a} não avança. A aliança acaba ali, com o seu sangue.',
      '{a} deixa você de isca, e você sangra por isso.',
      'Quando você procura ajuda, só vê as costas de {a} se afastando enquanto o golpe chega.'),
  };

  const CAUSA = fixo('O perigo era grande demais.', 'Não houve saída.', 'A manobra custou a sua vida.', 'Contar com ajuda foi o último ato.', 'O ataque veio antes que qualquer sinal bastasse.');

  const api = { linhas, ROTULO, MOMENTOS, DUPLA, PARTIU, CAUSA, especialidade, confianca };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Dupla = api;
})(typeof window !== 'undefined' ? window : globalThis);
