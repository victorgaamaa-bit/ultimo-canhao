// Modo Tributo: personagens, cenas e regras da 61ª edição. Todos os nomes e textos são originais.
(function (raiz) {
  'use strict';

  const DISTRITOS = [
    null,
    { oficio: 'artigos de luxo', vida: 'Oficinas de joias e ateliês que abastecem a Cidadela. Há comida na mesa e academia de combate para as crianças.', forte: 'Carisma e força', bonus: { carisma: 2, forca: 1 }, pat: 14 },
    { oficio: 'pedreiras e armamento', vida: 'Pedreiras, fundições e a fábrica de armas. Voluntariar-se é honra de família.', forte: 'Força', bonus: { forca: 3 }, pat: 12 },
    { oficio: 'tecnologia', vida: 'Linhas de montagem acesas dia e noite. Muita gente de óculos e pouca de músculo.', forte: 'Armadilhas, sobrevivência e furtividade', bonus: { sobrevivencia: 1, furtividade: 1 }, pat: 4, saber: 'armadilhas' },
    { oficio: 'pesca', vida: 'Cais, redes e barcos. Aprende-se a nadar antes de ler, e há treino para os Jogos.', forte: 'Agilidade e força', bonus: { agilidade: 2, forca: 1 }, pat: 9 },
    { oficio: 'energia', vida: 'Usinas, cabos e apagões. Quem cresce ali anda no escuro sem tropeçar.', forte: 'Furtividade e agilidade', bonus: { furtividade: 2, agilidade: 1 }, pat: 3 },
    { oficio: 'transporte', vida: 'Trilhos, oficinas e comboios. A vida corre, e quem para perde o trem.', forte: 'Agilidade e sobrevivência', bonus: { agilidade: 2, sobrevivencia: 1 }, pat: 2 },
    { oficio: 'madeira', vida: 'Serrarias e florestas sem fim. Criança segura machado cedo.', forte: 'Força e agilidade', bonus: { forca: 2, agilidade: 1 }, pat: 3 },
    { oficio: 'tecidos', vida: 'Tecelagens abafadas, turnos longos e vigilância em cada porta.', forte: 'Furtividade e carisma', bonus: { carisma: 1, furtividade: 2 }, pat: 2 },
    { oficio: 'grãos', vida: 'Campos até o horizonte e silos trancados. Planta-se muito e come-se pouco.', forte: 'Sobrevivência e força', bonus: { sobrevivencia: 2, forca: 1 }, pat: 1 },
    { oficio: 'rebanhos', vida: 'Currais, matadouros e madrugadas frias no pasto.', forte: 'Sobrevivência e força', bonus: { sobrevivencia: 2, forca: 1 }, pat: 1 },
    { oficio: 'lavouras e pomares', vida: 'Pomares vigiados do alto de torres. Aprende-se a subir em árvore e a conhecer plantas.', forte: 'Agilidade, sobrevivência e plantas', bonus: { agilidade: 2, sobrevivencia: 1 }, pat: 1, saber: 'plantas' },
    { oficio: 'carvão', vida: 'Minas, poeira e fome. É o setor em que a Cidadela menos aposta.', forte: 'Sobrevivência e furtividade', bonus: { sobrevivencia: 2, furtividade: 1 }, pat: 0 },
  ];

  // Se o jogador for do mesmo distrito de um rival ou aliado, o personagem muda de distrito.
  const dist = (s, padrao, reserva) => (s.distrito === padrao ? reserva : padrao);

  // Um setor diferente a cada partida (nunca o seu), para o mesmo encontro não ter sempre o mesmo rosto.
  const outro = (s, k) => { const n = 1 + ((s.semente >>> k) % 11); return n >= s.distrito ? n + 1 : n; };

  const noNode = typeof module !== 'undefined';
  const HISTORIAS = noNode ? require('./distritos.js') : raiz.Historias;
  if (noNode) require('./distritos-mais-1.js');
  const VARIACOES = noNode ? require('./variacoes.js') : raiz.Variacoes;
  const COMUNS = noNode ? require('./distritos-mais-2.js') : raiz.Comuns;
  const ELENCO = noNode ? require('./elenco.js') : raiz.Elenco;
  const CAPITAL = noNode ? require('./capital.js') : raiz.Capital;
  const ARENAS = noNode ? require('./arenas.js') : raiz.Arenas;
  if (noNode) require('./deserto.js');
  const DUPLA = noNode ? require('./aliado.js') : raiz.Dupla;
  const VAR = noNode ? require('./variantes.js') : raiz.Variantes;
  const TURNE = noNode ? require('./turne.js') : raiz.Turne;

  // Memória entre partidas: sorteia o que ainda não foi visto; esgotado, volta o mais antigo.
  function memorizar(s, grupo, id) {
    const vistos = (s.vistos[grupo] || []).filter((v) => v !== id);
    s.vistos[grupo] = [...vistos, id];
  }
  function menosVistos(s, grupo, ids) {
    const vistos = s.vistos[grupo] || [];
    const novos = ids.filter((id) => !vistos.includes(id));
    if (novos.length) return novos;
    return [ids.reduce((a, b) => (vistos.indexOf(a) <= vistos.indexOf(b) ? a : b))];
  }
  function sortearInedito(f, grupo, total) {
    const id = f.um(menosVistos(f.s, grupo, [...Array(total).keys()]));
    memorizar(f.s, grupo, id);
    return id;
  }

  // Frases que fecham a colheita, uma de cada por partida.
  const FIM_VOLUNTARIO = [
    'Cíntia lê o papel assim mesmo: era uma criança que você conhece desde o berço, e que agora fica. Há anos ninguém se oferecia aqui.',
    'O nome no papel era o de outra pessoa, que desaba de alívio nos braços da mãe. Ninguém lembrava do último voluntário.',
    'Quem teria sido sorteado procura você com os olhos e não sabe como agradecer. A Cidadela já pede a reprise.',
    'Cíntia perde a fala por um segundo inteiro. Alguém se oferecer aqui é notícia no país.',
    'Os mais velhos tiram o chapéu em silêncio. Isso quase nunca acontece neste setor.',
  ];
  const SEM_VOLUNTARIO = [
    'Ninguém se oferece no seu lugar, e os comentaristas notam a falta de entusiasmo.',
    'Na academia, alguém vira o rosto: era a sua hora de gritar, e você não gritou.',
    'A transmissão comenta que foi preciso o papel para você aparecer.',
    'Os patrocinadores mais velhos torcem o nariz para quem esperou o sorteio.',
    'Um antigo vitorioso dá de ombros na bancada. Esperava mais vontade.',
  ];
  // Anúncio do nome para quem escolhe o gesto do distrito: não pode narrar outra ação.
  const ANUNCIO = [
    (eu) => `O papel se abre no microfone: ${eu}.`,
    (eu) => `Cíntia faz suspense e solta o nome: ${eu}.`,
    (eu) => `A voz de Cíntia corta a praça: ${eu}.`,
    (eu) => `Um chiado nas caixas de som, e depois: ${eu}.`,
    (eu) => `O nome sai cantado, sílaba por sílaba: ${eu}.`,
  ];
  const AO_LADO = [
    (p) => `Você sobe ao lado de ${p}.`,
    (p) => `No alto da escada, ${p} abre espaço para você.`,
    (p) => `Cíntia junta a sua mão à de ${p} e ergue as duas.`,
    (p) => `${p} não diz nada quando você chega, só ajeita a postura.`,
    (p) => `Lado a lado com ${p}, você escuta o hino sem ouvir.`,
  ];


  // Cada distrito manda uma menina e um menino: a outra metade da dupla é sempre do outro sexo.
  const par = (s) => ({
    nome: s.par.nome, quem: s.par.quem,
    ...(s.sexo === 'f' ? { bom: 'bom', corado: 'vermelho', urna: 'das meninas' } : { bom: 'boa', corado: 'vermelha', urna: 'dos meninos' }),
  });

  const ATRIBUTOS = ['forca', 'agilidade', 'sobrevivencia', 'furtividade', 'carisma'];
  function aplicar(f, efeito) {
    if (efeito.promessa) f.s.flags.promessa = true;
    for (const a of ATRIBUTOS) if (efeito[a]) f.attr(a, efeito[a]);
    if (efeito.pat) f.pat(efeito.pat);
    if (efeito.saude) f.ferir(-efeito.saude, 'Não resistiu aos ferimentos.');
    if (efeito.saber) f.aprender(efeito.saber);
    if (efeito.lembranca) f.s.flags.lembranca = efeito.lembranca;
    if (efeito.treino) ganho(f, efeito.treino, 2);
    if (efeito.flag) f.s.flags[efeito.flag] = true;
    if (efeito.agua) f.agua(efeito.agua);
    if (efeito.comida) f.comida(efeito.comida);
    if (efeito.item) f.item(efeito.item);
    if (efeito.morrer) f.morrer(efeito.morrer);
    if (efeito.baixa) f.baixa(efeito.baixa);
  }

  // Transforma a opção escrita em distritos.js numa opção de cena.
  function opcao([r, d, efeito, texto, teste, falha, textoFalha], se) {
    // {par} é o nome de quem vem do mesmo distrito.
    const com = (s, t) => t.replace(/\{par\}/g, s.par.nome);
    return { r: (s) => com(s, r), d, se, f: (f) => {
      const [attr, dif, saber] = teste || [];
      // Saber ajuda; arma na mão ajuda nos testes de força; o deserto compensa a falta de cobertura.
      const bonus = (saber && f.sabe(saber) ? 0.25 : 0) + (attr === 'forca' && f.s.naArena ? (f.tem('lança') ? 0.2 : f.tem('faca') ? 0.1 : 0) : 0)
        + (f.s.naArena ? arena(f.s).alivio || 0 : 0);
      if (teste && !f.teste(attr, dif, bonus)) { aplicar(f, falha); return com(f.s, textoFalha); }
      aplicar(f, efeito);
      return com(f.s, texto);
    } };
  }

  const ALIADOS = { par: { nome: (s) => par(s).nome } };
  ELENCO.ALIADOS.forEach(([nome], i) => { ALIADOS['a' + i] = { nome: () => nome }; });

  const rivalA = (s) => ELENCO.RIVAIS_A[s.flags.elenco.a];
  const rivalB = (s) => ELENCO.RIVAIS_B[s.flags.elenco.b];
  const mentor = (s) => ELENCO.MENTORES[s.distrito];
  const arena = (s) => ARENAS[s.flags.elenco.arena];
  const golpe = (s) => (arena(s).sede && rivalA(s).golpeSeco) || rivalA(s).golpe;

  // Nos textos, "Baltazar" é o mentor, "Tito" e "Opala" são os favoritos: aqui entram os desta partida.
  function nomear(s, texto) {
    if (!texto || !s.flags.elenco) return texto;
    const trocar = (t) => {
      const m = mentor(s);
      const nomeA = s.flags.nomeAliado || aliado(s);
      if (nomeA) t = t.replace(/\{a\}/g, () => nomeA);
      t = t.replace(/\bBaltazar\b/g, m.nome).replace(/\bTito\b/g, rivalA(s).nome).replace(/\bOpala\b/g, rivalB(s).nome);
      if (m.g === 'f') {
        t = t.replace(/\bo mentor\b/g, 'a mentora').replace(/\bO mentor\b/g, 'A mentora').replace(/\bao mentor\b/g, 'à mentora')
          .replace(/\bdo mentor\b/g, 'da mentora').replace(/\bseu mentor\b/g, 'sua mentora').replace(/\bSeu mentor\b/g, 'Sua mentora');
      }
      return t;
    };
    // O nome digitado pelo jogador nunca é trocado.
    // (Um nome que é pedaço de outro, como "Ti", não precisa dessa proteção.)
    const pedaco = ['Baltazar', 'Tito', 'Opala'].some((t) => t !== s.nome && t.includes(s.nome));
    return s.nome && !pedaco ? texto.split(s.nome).map(trocar).join(s.nome) : trocar(texto);
  }

  // Idade e porte: quem é menor se esconde melhor e come menos; quem é maior bate mais forte.
  const IDADES = {
    12: { attrs: { forca: -2, agilidade: -1, furtividade: 1 }, pat: 4, corpo: -0.07 },
    13: { attrs: { forca: -2, furtividade: 1 }, pat: 3, corpo: -0.06 },
    14: { attrs: { forca: -1 }, pat: 1, corpo: -0.05 },
    15: { attrs: {}, pat: 0, corpo: -0.02 },
    16: { attrs: {}, pat: 0, corpo: 0 },
    17: { attrs: { forca: 1 }, pat: 0, corpo: 0.03 },
    18: { attrs: { forca: 2, sobrevivencia: 1 }, pat: 0, corpo: 0.05 },
  };
  const PORTES = {
    pequeno: { rotulo: 'Pequeno: se esconde melhor, come menos, bate menos', attrs: { forca: -1, furtividade: 1 }, gasto: 0.8 },
    medio: { rotulo: 'Médio: sem vantagem nem desvantagem', attrs: {}, gasto: 1 },
    grande: { rotulo: 'Grande: bate mais forte, se esconde pior, sente mais fome e sede', attrs: { forca: 2, furtividade: -2, agilidade: -1 }, gasto: 1.3 },
  };
  // Distritos 1, 2 e 4 treinam as crianças para os Jogos.
  const carreirista = (s) => [1, 2, 4].includes(s.distrito);
  const crianca = (s) => s.idade <= 13;
  // Aos 12 e 13 o corpo aprende menos em três dias de treino.
  const ganho = (f, attr, n) => f.attr(attr, crianca(f.s) ? Math.max(0, n - 1) : n);

  const aliado = (s) => (s.aliado ? ALIADOS[s.aliado.id].nome(s) : '');
  const rivalFinal = (s) => (s.flags.titoMorto ? 'Opala' : 'Tito');

  function perderAliado(f) {
    f.s.aliado = null;
    f.s.flags.fimAliado = 'morreu';
    delete f.s.flags.aliadoFerido;
    f.baixa();
  }

  // Aliança desfeita com o outro ainda vivo: o canhão dele é anunciado depois.
  function desfazer(f) {
    f.s.flags.exAliado = aliado(f.s);
    f.s.flags.fimAliado = 'partiu';
    f.s.aliado = null;
    delete f.s.flags.aliadoFerido;
  }

  const PERSONAS = { simpatico: 'encantador', letal: 'perigoso', misterioso: 'misterioso', romantico: 'apaixonado' };
  // Antes dos 16 não há romance: o mesmo estilo vira lealdade, com outras palavras.
  const jovem = (s) => s.idade < 16;
  const estiloDeAfeto = (s) => (jovem(s) ? 'Leal' : 'Apaixonado');
  const nomeDoEstilo = (s, estilo) => (estilo === 'romantico' && jovem(s) ? 'leal' : PERSONAS[estilo]);

  function responder(f, estilo, texto) {
    const s = f.s;
    // Carisma decide quanto a plateia compra a resposta.
    const colou = f.teste('carisma', 4, 0.1);
    f.pat(colou ? 10 : 2);
    s.flags.respostas = [...(s.flags.respostas || []), estilo];
    return texto + (colou
      ? ' A plateia reage de pé. Nos camarotes, patrocinadores anotam o seu nome.'
      : ' Mas o momento passa depressa, e o interesse esfria.');
  }

  const TREINOS = Object.values(CAPITAL.TREINO).flat();
  const PRIMEIRO_DIA = [
    'Três dias. Estações demais. O que você ignorar pode ser o que vai te matar.',
    'O ginásio abre cedo. Vinte e quatro pessoas fingem não se medir, e o relógio já corre.',
    'A treinadora-chefe avisa: metade morre de faca, a outra metade de descuido.',
    'Cheiro de borracha e metal. Você tem três dias para virar outra pessoa.',
    'Um sino marca o começo. Cada hora gasta numa mesa é uma hora que falta em outra.',
  ];
  const treino = (n) => ({
    fase: 'Cidadela · Centro de Treinamento',
    titulo: `Treino, dia ${n} de 3`,
    texto: (s) => (n === 1 ? PRIMEIRO_DIA[s.flags.elenco.dia1] : n === 2 ? rivalA(s).treino : rivalB(s).treino),
    opcoes: TREINOS.map((o, i) => opcao(o, (s) => s.flags.elenco.treino[n - 1].includes(i))),
  });

  const cenas = {
    objetivo: {
      fase: 'Trem para a Cidadela',
      titulo: 'Além de viver',
      texto: 'Já de madrugada, Baltazar faz uma pergunta que ninguém esperava: "Além de continuar respirando, o que você quer dessa arena?"',
      opcoes: [
        { r: '"Voltar para casa, custe o que custar."', d: 'Instinto', f: (f) => { f.s.flags.objetivo = 'voltar'; f.attr('agilidade', 1); return '"Bom. Quem hesita perguntando se é certo, morre perguntando."'; } },
        { r: '"Não deixar quem estiver comigo morrer só."', d: 'Lealdade', f: (f) => { f.s.flags.objetivo = 'proteger'; f.attr('carisma', 1); return '"Isso vai te custar caro." Mesmo assim, não vem pedido para desistir.'; } },
        { r: '"Que a Cidadela se lembre do meu rosto."', d: 'Desafio', f: (f) => { f.s.flags.objetivo = 'recado'; f.pat(5); return 'Baltazar olha para o teto, onde pode haver uma escuta, e baixa o volume da voz. "Cuidado com o que deseja."'; } },
      ],
    },
    colheita: {
      fase: 'Chamada',
      titulo: 'A praça',
      texto: (s) => {
        const sorteio = COMUNS.sorteio[s.flags.var.sorteio]
          .replace('{nome}', par(s).nome).replace('{quem}', par(s).quem).replace('{urna}', par(s).urna);
        return `Setor ${s.distrito}, ${DISTRITOS[s.distrito].oficio}. ${HISTORIAS[s.distrito].pracas[s.flags.var.praca]} ${sorteio}`;
      },
      opcoes: [
        { r: (s) => (carreirista(s) ? COMUNS.disputar : COMUNS.voluntariar)[s.flags.var.vol],
          d: (s) => (carreirista(s) ? 'Tradição aqui. Mais patrocínio e dádivas, e os rivais reparam' : 'Raríssimo aqui. Muito mais patrocínio e dádivas, e você vira assunto entre os rivais'),
          f: (f) => {
            const k = f.s.flags.var.vol;
            f.s.flags.voluntario = true;
            f.marcar('Você se voluntariou na Chamada', true);
            if (!carreirista(f.s)) {
              f.pat(18); f.attr('carisma', 1);
              return `${COMUNS.voluntario[k]} ${FIM_VOLUNTARIO[k]}`;
            }
            const primeiro = f.teste('agilidade', 5);
            f.pat(primeiro ? 12 : 5);
            return (primeiro ? COMUNS.voluntarioCarreira : COMUNS.disputa)[k];
          } },
        { r: (s) => COMUNS.parado[s.flags.var.parado][0], d: (s) => (carreirista(s) ? 'Aqui, não se oferecer pega mal' : 'Não chamar atenção'), f: (f) => {
          const k = f.s.flags.var.parado;
          const chegou = `${COMUNS.parado[k][1].replace('{eu}', () => f.s.nome)} ${AO_LADO[k](par(f.s).nome)}`;
          f.attr('furtividade', 1);
          if (!carreirista(f.s)) return chegou;
          f.pat(-6);
          return `${chegou} ${SEM_VOLUNTARIO[k]}`;
        } },
        { r: (s) => HISTORIAS[s.distrito].gestos[s.flags.var.gesto][0], d: (s) => HISTORIAS[s.distrito].gestos[s.flags.var.gesto][1], f: (f) => {
          const g = HISTORIAS[f.s.distrito].gestos[f.s.flags.var.gesto];
          const k = f.s.flags.var.parado;
          aplicar(f, g[2]);
          const texto = `${ANUNCIO[k](f.s.nome)} ${g[3]} ${AO_LADO[(k + 1) % 5](par(f.s).nome)}`;
          if (!carreirista(f.s)) return texto;
          f.pat(-6);
          return `${texto} ${SEM_VOLUNTARIO[(k + 1) % 5]}`;
        } },
      ],
    },
    despedida: {
      fase: 'Chamada',
      titulo: 'Três minutos',
      texto: (s) => COMUNS.despedidaTexto[s.flags.var.despedidaTexto],
      // Uma opção comum e duas do distrito, todas escolhidas na criação do personagem.
      opcoes: [
        ...COMUNS.despedida.map((o, i) => opcao(o, (s) => s.flags.var.comum === i)),
        ...HISTORIAS.flatMap((h, d) => (h ? h.despedida.map((o, k) => opcao(o, (s) => s.distrito === d && s.flags.var.despedida.includes(k))) : [])),
      ],
    },
    trem: {
      fase: 'Trem para a Cidadela',
      titulo: (s) => [mentor(s).g === 'f' ? 'A mentora' : 'O mentor', 'Primeira lição', 'Vagão de jantar', 'Quem já voltou', 'À mesa do trem'][s.flags.elenco.intro],
      texto: (s) => mentor(s).intro[s.flags.elenco.intro].replace(/\{par\}/g, s.par.nome),
      opcoes: Object.entries(CAPITAL.TREM).flatMap(([grupo, lista]) => lista.map((o, i) => opcao(o, (s) => s.flags.elenco.trem[grupo] === i))),
    },
    desfile: {
      fase: 'Cidadela · Desfile',
      titulo: 'A carruagem',
      texto: 'Cem mil pessoas gritam. É a primeira vez que a Cidadela vê você. Que rosto você mostra?',
      opcoes: [
        { r: 'Sorrir e mandar beijos', d: 'Encantador', f: (f) => { f.s.flags.persona = 'simpatico'; f.pat(10); return 'Uma flor cai no seu colo. A multidão decora seu nome.'; } },
        { r: 'Olhar fixo para a frente, sem um sorriso', d: 'Perigoso', f: (f) => { f.s.flags.persona = 'letal'; f.pat(7); return 'Os comentaristas falam em "olhos de caçador". Tito também reparou.'; } },
        { r: (s) => `Segurar a mão de ${par(s).nome} no alto`, d: estiloDeAfeto, f: (f) => { f.s.flags.persona = 'romantico'; f.s.flags.parPerto = true; f.pat(12); return `${par(f.s).nome} leva um susto e depois aperta sua mão. A Cidadela acaba de ganhar uma história.`; } },
        { r: 'Manter o rosto meio coberto pelo capuz', d: 'Misterioso', f: (f) => { f.s.flags.persona = 'misterioso'; f.pat(5); f.attr('furtividade', 1); return 'Pouco aplauso, muita curiosidade. Ninguém sabe o que esperar de você.'; } },
      ],
    },
    treino1: treino(1),
    treino2: treino(2),
    treino3: treino(3),
    alianca: {
      fase: 'Cidadela · Centro de Treinamento',
      titulo: 'Confiar em quem?',
      texto: (s) => {
        const [a, b] = s.flags.elenco.aliados.map((i) => { const x = ELENCO.ALIADOS[i]; return `${x[2]} (Setor ${x[1]})`; });
        return ELENCO.ALIANCA_TEXTO[s.flags.elenco.convite].replace('{a}', a).replace('{b}', b).replace(/\{par\}/g, par(s).nome);
      },
      opcoes: [
        ...ELENCO.ALIADOS.map(([nome, , , dica, lealdade, efeito, fala], i) => ({
          r: `Aliança com ${nome}`, d: dica, extra: () => DUPLA.ROTULO[DUPLA.especialidade({ aliado: { id: 'a' + i } })], se: (s) => s.flags.elenco.aliados.includes(i),
          f: (f) => { f.s.aliado = { id: 'a' + i, lealdade }; aplicar(f, efeito); return fala; },
        })),
        { r: (s) => `Aliança com ${par(s).nome}`, d: 'Alguém de casa', extra: (s) => DUPLA.ROTULO[DUPLA.especialidade({ distrito: s.distrito, aliado: { id: 'par' } })], f: (f) => { f.s.aliado = { id: 'par', lealdade: f.s.flags.parPerto ? 3 : 2 }; f.pat(f.s.flags.persona === 'romantico' ? 8 : 2); return `"Eu não sou ${par(f.s).bom} nisso", admite ${par(f.s).nome}. "Mas não vou te largar."`; } },
        { r: 'Não confiar em ninguém', d: 'Furtividade', f: (f) => { f.attr('furtividade', 1); f.attr('sobrevivencia', 1); return 'Sem ninguém para proteger. E ninguém para te acordar quando vierem.'; } },
      ],
    },
    avaliacao: {
      fase: 'Cidadela · Avaliação',
      titulo: 'Sessão com os Diretores',
      texto: 'Você tem dez minutos. O Diretor-chefe Mordaunt come uvas e não olha na sua direção. A nota de 1 a 12 vai para a TV hoje à noite.',
      opcoes: [
        ...CAPITAL.AVALIACAO.seguro.map(([r, d, attr, texto], i) => ({ r, d, se: (s) => s.flags.elenco.seguro === i, f: (f) => {
          const a = f.s.attrs;
          const base = attr === 'melhor' ? Math.max(a.forca, a.agilidade, a.furtividade, a.sobrevivencia) : (a[attr] + Math.max(a.forca, a.agilidade, a.furtividade, a.sobrevivencia)) / 2;
          return `${texto} ${darNota(f, 2 + Math.floor((base + f.r() * 4) * 0.7))}`;
        } })),
        ...CAPITAL.AVALIACAO.ousado.map(([r, d, attr, acerto, erro], i) => ({ r, d, se: (s) => s.flags.elenco.ousado === i, f: (f) => {
          f.s.flags.afronta = true;
          f.s.flags.marcado = true;
          return f.teste(attr, 8) ? `${acerto} ${darNota(f, 11)}` : `${erro} ${darNota(f, 3)}`;
        } })),
        ...CAPITAL.AVALIACAO.discreto.map(([r, d, texto], i) => ({ r, d, se: (s) => s.flags.elenco.discreto === i, f: (f) => {
          f.s.flags.escondido = true;
          return `${texto} ${darNota(f, 4 + Math.floor(f.r() * 2))}`;
        } })),
      ],
    },
    entrevista1: {
      fase: 'Cidadela · Entrevista',
      titulo: 'Ao vivo com Valentim Lume',
      texto: (s) => `Terno que muda de cor, dentes impecáveis. "${s.nome}! Nota ${s.nota}! Conte: o que passou pela sua cabeça quando chamaram o seu nome?" Lembre: os patrocinadores comparam suas respostas com o que já viram.`,
      opcoes: [
        { r: '"Não chamaram. Eu me ofereci."', d: 'Você se ofereceu: combina com a imagem que já mostrou', se: (s) => s.flags.voluntario, f: (f) => { f.pat(6); return responder(f, f.s.flags.persona, 'O auditório se levanta antes de você terminar.'); } },
        { r: '"Que eu finalmente ia conhecer vocês!"', d: 'Encantador', f: (f) => responder(f, 'simpatico', 'Valentim leva a mão ao peito.') },
        { r: '"Que vinte e três pessoas tinham um problema."', d: 'Perigoso', f: (f) => responder(f, 'letal', 'Um "uuuh" atravessa o auditório.') },
        { r: '"Pensei em muita coisa." E não completar.', d: 'Misterioso', f: (f) => responder(f, 'misterioso', 'Valentim se inclina, esperando um resto que não vem.') },
        { r: '"Pensei em alguém que eu não queria deixar."', d: estiloDeAfeto, f: (f) => responder(f, 'romantico', 'Suspiros nas primeiras fileiras.') },
      ],
    },
    entrevista2: {
      fase: 'Cidadela · Entrevista',
      titulo: '"Quem te espera em casa?"',
      texto: 'A música baixa. É a pergunta que vende ou enterra um competidor.',
      opcoes: [
        { r: 'Contar da sua irmã, com um detalhe engraçado', d: 'Encantador', f: (f) => responder(f, 'simpatico', 'O auditório ri e depois fica com os olhos úmidos.') },
        { r: '"Gente que sabe que eu volto."', d: 'Perigoso', f: (f) => responder(f, 'letal', 'Você diz sem piscar.') },
        { r: (s) => `Mostrar ${s.flags.lembranca} e não explicar`, d: 'Misterioso', se: (s) => s.flags.lembranca, f: (f) => { f.pat(5); return responder(f, 'misterioso', 'A câmera fecha de perto, e o país inteiro quer saber a história.'); } },
        { r: 'Desviar: "Prefiro não dizer."', d: 'Misterioso', se: (s) => !s.flags.lembranca, f: (f) => responder(f, 'misterioso', 'Valentim arqueia a sobrancelha.') },
        { r: (s) => (jovem(s) ? '"Quem veio de casa comigo é quem me preocupa."' : '"A pessoa que eu amo está aqui na Cidadela."'), d: estiloDeAfeto, f: (f) => { f.s.flags.parPerto = true; if (f.s.aliado?.id === 'par') f.s.aliado.lealdade++; return responder(f, 'romantico', `As câmeras procuram ${par(f.s).nome}, que fica ${par(f.s).corado}.`); } },
      ],
    },
    entrevista3: {
      fase: 'Cidadela · Entrevista',
      titulo: 'A última palavra',
      texto: '"E na arena, o que a Cidadela pode esperar de você?"',
      opcoes: [
        { r: '"Um show do qual vão sentir saudade."', d: 'Encantador', f: (f) => fecharEntrevista(f, 'simpatico') },
        { r: '"Não pisquem."', d: 'Perigoso', f: (f) => fecharEntrevista(f, 'letal') },
        { r: '"Vocês não vão me ver chegando."', d: 'Misterioso', f: (f) => fecharEntrevista(f, 'misterioso') },
        { r: '"Vou proteger quem eu amo até o fim."', d: estiloDeAfeto, f: (f) => fecharEntrevista(f, 'romantico') },
      ],
    },
    vespera: {
      fase: 'Cidadela · Última noite',
      titulo: 'A véspera',
      texto: 'Amanhã, a arena. O que fazer com as últimas horas?',
      opcoes: [
        { r: 'Dormir', d: 'Corpo descansado', f: (f) => { f.s.flags.descansado = true; f.attr('agilidade', 1); return 'Sono sem sonhos. Você acorda com o corpo inteiro no lugar.'; } },
        { r: 'Espiar o treino noturno dos favoritos', d: 'Informação, com risco', f: (f) => { if (f.teste('furtividade', 5)) { f.aprender('rival'); return rivalA(f.s).espiar; } f.s.flags.marcado = true; f.pat(-3); return 'Um balde cai. Tito olha direto para você e passa o dedo no pescoço.'; } },
        { r: (s) => (s.aliado ? 'Ficar no terraço conversando' : 'Ficar no terraço olhando a cidade'), d: (s) => (s.aliado ? 'Fortalece a aliança' : 'As câmeras podem notar'), f: (f) => { if (f.s.aliado) { f.s.aliado.lealdade++; return `${aliado(f.s)} fala da própria casa até o céu clarear. Agora é mais difícil trair, para os dois.`; } f.pat(3); return 'As câmeras pegam você, só, no terraço, olhando na direção de casa.'; } },
      ],
    },
    plataforma: {
      fase: 'Arena · Os 60 segundos',
      titulo: 'A plataforma',
      texto: (s) => arena(s).plataforma,
      opcoes: [
        { r: (s) => arena(s).olhar[0], d: 'Cabeça fria', f: (f) => { f.s.naArena = true; f.aprender('terreno'); return arena(f.s).olhar[1]; } },
        { r: 'Se posicionar para disparar no gongo', d: 'Vantagem na corrida', f: (f) => { f.s.naArena = true; f.s.flags.arrancada = true; return 'Peso na ponta dos pés. Quando o gongo soar, ninguém sai antes de você.'; } },
        { r: 'Saltar um segundo antes para ganhar distância', d: 'Ninguém vai perceber', f: (f) => { f.morrer('Você pisou fora da plataforma antes do gongo. As minas não negociam.'); return 'Um clique sob o seu calcanhar.'; } },
      ],
    },
    cornucopia: {
      fase: 'Arena · Banho de sangue',
      titulo: 'O gongo',
      texto: (s) => `Vinte e quatro corpos disparam. ${arena(s).gongo}`,
      opcoes: [
        { r: (s) => arena(s).centro[0], d: 'O maior prêmio e o maior perigo', f: (f) => {
          const bonus = f.s.flags.arrancada ? 0.15 : -0.1;
          banhoDeSangue(f);
          if (f.teste(arena(f.s).corrida, 6, bonus)) { f.item('faca'); f.item('mochila'); f.item('lança'); f.pat(12); f.marcar('Tomou armas na Trompa', true); return `${arena(f.s).centro[1]} A Cidadela delira.`; }
          if (f.teste('forca', 6)) { f.item('faca'); f.ferir(35, 'Sangrou até o fim na boca da Trompa.'); f.pat(8); return 'Um corpo te derruba. Você escapa com uma faca e um corte fundo nas costelas.'; }
          f.marcar('Correu para o centro da Trompa sem estar pronto', false);
          f.morrer('Opala te alcançou na boca da Trompa.');
          return 'Você se abaixa para pegar a mochila. A sombra chega antes.';
        } },
        { r: (s) => arena(s).meio[0], d: 'Meio-termo', f: (f) => {
          banhoDeSangue(f);
          if (f.teste('agilidade', 4, f.s.flags.arrancada ? 0.15 : 0)) { f.item('mochila'); f.item('faca'); return arena(f.s).meio[1]; }
          f.item('mochila'); f.ferir(25, 'Não resistiu ao ferimento.'); return 'Você puxa a mochila, mas uma faca de arremesso rasga seu ombro na fuga.';
        } },
        { r: (s) => arena(s).fuga[0], d: 'Salvar a pele, de mãos vazias', f: (f) => { banhoDeSangue(f); f.pat(-6); return `${arena(f.s).fuga[1]} Nos camarotes, alguém muda a aposta para outro competidor.`; } },
      ],
    },

    // ───────── Necessidades ─────────
    sede: {
      fase: faseArena,
      titulo: 'A boca seca',
      texto: 'A língua gruda. Você precisa de água hoje.',
      opcoes: [
        { r: 'Ir ao lago grande', d: 'Água certa, e todos sabem', f: (f) => { f.agua(100); if (f.teste('furtividade', 6)) return 'Você bebe de bruços na lama e volta sem ninguém notar.'; f.ferir(30, 'Os favoritos esperavam por quem tivesse sede.'); return 'Uma lança zune da outra margem e rasga sua coxa. Eles vigiavam o lago.'; } },
        { r: 'Procurar uma fonte escondida', d: 'Exige saber o que procurar', f: (f) => { const b = (f.sabe('agua') ? 0.25 : 0) + (f.sabe('terreno') ? 0.2 : 0); if (f.teste('sobrevivencia', 6, b)) { f.agua(90); return 'Insetos voando baixo, terra escura. Você cava e a água aparece.'; } f.agua(-10); f.ferir(10, 'A sede venceu.'); return 'Horas sob o sol, nada além de pó. Sua cabeça lateja.'; } },
        { r: 'Seguir o voo dos pássaros ao entardecer', d: 'Paciência', f: (f) => { if (f.teste('sobrevivencia', 5, f.sabe('terreno') ? 0.15 : 0)) { f.agua(70); return 'Eles descem todos no mesmo vão de pedra. Há água ali.'; } f.agua(-5); return 'Os pássaros somem no horizonte, longe demais.'; } },
        { r: 'Beber da poça parada ao lado', d: 'Rápido', f: (f) => { f.agua(55); if (f.chance(0.7)) { f.ferir(35, 'A água podre fez o que os competidores não fizeram.'); return 'Antes do anoitecer vêm as cólicas e a febre.'; } return 'Gosto de ferrugem. Por sorte, só gosto.'; } },
      ],
    },
    fome: {
      fase: faseArena,
      titulo: 'O estômago',
      texto: 'Suas mãos tremem de fome.',
      opcoes: [
        { r: 'Armar laços e esperar', d: 'Melhor para quem treinou', f: (f) => { if (f.sabe('armadilhas') || f.teste('sobrevivencia', 7)) { f.comida(70); return 'De manhã, um coelho no laço.'; } f.comida(-5); return 'Os laços amanhecem vazios.'; } },
        { r: 'Colher as bagas escuras do arbusto', d: 'Você sabe o que são?', f: (f) => { if (f.sabe('plantas')) { f.comida(60); return 'Você lembra a aula: estas têm a folha serrilhada. Essas pode comer. As do lado, nunca.'; } if (f.chance(0.6)) { f.marcar('Comeu bagas que não conhecia', false); f.morrer('Eram bagas-da-noite. O coração parou em menos de um minuto.'); return 'São doces. Muito doces.'; } f.comida(50); return 'Você come sem saber o que são. Teve sorte.'; } },
        { r: 'Caçar com o que tiver', d: 'Força e silêncio', f: (f) => { if (f.teste('furtividade', f.tem('faca') || f.tem('lança') ? 4 : 7)) { f.comida(75); return 'Um golpe limpo. Há carne para dois dias.'; } f.comida(5); return 'A presa foge e você gasta o pouco de força que tinha.'; } },
      ],
    },

    // ───────── Eventos do dia ─────────
    incendio: {
      fase: faseArena,
      titulo: 'O fogo',
      texto: 'O céu fica laranja de um lado só. Não é incêndio natural: são os Diretores empurrando os competidores.',
      opcoes: [
        { r: 'Correr na direção da água', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 5, f.sabe('terreno') ? 0.15 : 0)) { f.agua(20); return 'Você chega à água com o cabelo chamuscado e mais nada.'; } f.ferir(35, 'O fogo foi mais rápido.'); return 'Uma bola de fogo explode ao seu lado. A queimadura na perna é feia.'; } },
        { r: 'Cavar uma vala e se cobrir de terra', d: 'Quem treinou fogo sabe', f: (f) => { if (f.sabe('fogo')) { f.pat(8); return 'O fogo passa por cima. Você se levanta das cinzas e a Cidadela aplaude.'; } f.ferir(55, 'A vala era rasa demais.'); return 'Rasa demais. O calor cozinha suas costas.'; } },
        { r: 'Subir no ponto mais alto', d: 'Fugir para cima', f: (f) => { f.morrer('O fogo subiu até onde você estava.'); f.marcar('Fugiu para o alto durante um incêndio', false); return 'A fumaça sobe antes das chamas.'; } },
      ],
    },
    vespas: {
      fase: faseArena,
      titulo: 'O ninho',
      texto: 'Acima de você, um ninho de vespas-delírio, criadas em laboratório. Logo abaixo, três favoritos dormem sem vigia.',
      opcoes: [
        { r: 'Serrar o galho em cima deles', d: 'Atacar', se: (s) => s.itens.includes('faca'), f: (f) => { if (f.teste('furtividade', 5)) { f.baixa(2); f.pat(18); f.item('lança'); const era = f.s.flags.titoMorto ? 'Um dos favoritos' : 'Opala'; if (!f.s.flags.titoMorto) f.s.flags.opalaMorta = true; f.marcar('Derrubou o ninho sobre os favoritos', true); return `O ninho explode no acampamento. ${era} não se levanta. Você recupera uma lança do chão.`; } f.ferir(45, 'As vespas voltaram-se contra você.'); return 'O galho range cedo demais. O enxame pega você primeiro.'; } },
        { r: 'Descer devagar e ir embora', d: 'Não provocar', f: (f) => { if (f.teste('furtividade', 4)) return 'Você desliza para o chão sem acordar ninguém, nem as vespas.'; f.ferir(25, 'Ferroadas demais.'); return 'Um galho estala. Duas ferroadas, visões, horas perdidas.'; } },
        { r: 'Descer e atacar quem dorme', d: 'Três contra um', f: (f) => { f.morrer('Os favoritos acordaram ao primeiro passo. Eram três contra um.'); f.marcar('Atacou três favoritos sem ajuda', false); return 'Você chega muito perto.'; } },
      ],
    },
    ferido: {
      fase: faseArena,
      titulo: 'Alguém no chão',
      texto: (s) => `Um garoto do Setor ${dist(s, 9, 10)} está caído, a perna aberta. Ele te vê e levanta as mãos vazias. A mochila dele está cheia.`,
      opcoes: [
        { r: 'Matar e levar a mochila', d: 'Os Jogos são isso', f: (f) => { f.baixa(); f.item('mochila'); f.comida(50); f.agua(30); f.pat(f.s.flags.persona === 'letal' ? 12 : -8); f.s.flags.matou = true; return f.s.flags.persona === 'letal' ? 'Rápido. A Cidadela reconhece o perigo que você prometeu ser.' : 'O canhão soa. Os patrocinadores não esperavam isso de você.'; } },
        { r: 'Fazer um curativo nele e seguir', d: 'Gastar tempo com um inimigo', f: (f) => { if (f.sabe('medicina')) { f.pat(14); f.s.flags.divida = true; return `"Eu não esqueço", ele murmura. Em casa, o Setor ${dist(f.s, 9, 10)} inteiro viu.`; } f.pat(4); f.comida(-10); return 'Você não sabe bem o que fazer, mas tenta.'; } },
        { r: 'Chegar perto para pegar a mochila e deixá-lo viver', d: 'Pegar sem matar', f: (f) => { if (f.teste('agilidade', 5)) { f.comida(40); f.item('mochila'); return 'Você puxa a alça e pula para trás antes que a mão dele alcance a faca escondida.'; } f.ferir(35, 'Ele não estava tão ferido assim.'); return 'Havia uma faca debaixo dele.'; } },
      ],
    },
    suprimentos: {
      fase: faseArena,
      titulo: 'A pilha dos favoritos',
      texto: 'Os favoritos empilharam toda a comida perto da Trompa. Um único guarda boceja. A terra em volta foi remexida.',
      opcoes: [
        { r: 'Detonar a pilha de longe, acertando as minas', d: 'Exige entender a armadilha', f: (f) => { if (f.sabe('armadilhas') || f.sabe('jogos')) { f.pat(18); f.baixa(); f.marcar('Explodiu os suprimentos dos favoritos', true); f.s.flags.favoritosFracos = true; return 'Você percebe as minas desenterradas e replantadas. Uma pedra pesada, um clarão, e os favoritos passam fome.'; } f.pat(-2); return 'Você joga pedras sem entender o padrão. Nada acontece, e o guarda se levanta. Você recua.'; } },
        { r: 'Correr até a pilha e encher os braços', d: 'Comida agora', f: (f) => { f.morrer('A terra remexida eram minas replantadas.'); f.marcar('Pisou em terra remexida', false); return 'No terceiro passo, o chão clica.'; } },
        { r: 'Ignorar e seguir viagem', d: 'Nada a ganhar, nada a perder', f: () => 'Você marca o lugar e vai embora.' },
      ],
    },
    nevoa: {
      fase: faseArena,
      titulo: 'A névoa branca',
      texto: 'Uma parede de névoa avança sem vento. Onde ela toca, as folhas enrugam.',
      opcoes: [
        { r: 'Correr em linha reta para longe', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 5)) return 'Você corre até os pulmões queimarem. A névoa para, como se obedecesse.'; f.ferir(40, 'A névoa te alcançou.'); return 'Ela lambe suas costas. Bolhas, tremores.'; } },
        { r: 'Subir a encosta, contra o declive', d: 'Quem estudou edições antigas lembra', f: (f) => { if (f.sabe('jogos') || f.teste('sobrevivencia', 6)) { f.pat(6); return 'Névoa pesada desce, não sobe. Do alto, você a vê passar.'; } f.ferir(30, 'A névoa te alcançou na subida.'); return 'Você escolhe a encosta errada e atravessa a borda da névoa.'; } },
        { r: 'Prender a respiração e atravessar', d: 'Cortar caminho', f: (f) => { f.morrer('A névoa não entra só pela respiração.'); return 'A pele começa a arder no primeiro passo.'; } },
      ],
    },
    feras: {
      fase: faseArena,
      titulo: 'Olhos no mato',
      texto: 'Cães grandes demais, com olhos quase humanos. Os Diretores querem sangue no horário nobre.',
      opcoes: [
        { r: 'Correr para a Trompa e subir no alto dela', d: 'Fôlego e agilidade', f: (f) => { if (f.teste('agilidade', 5)) return 'Você se iça no alto do chifre enquanto os dentes estalam no seu calcanhar.'; f.ferir(45, 'As feras te alcançaram antes do chifre.'); return 'Uma mordida na panturrilha antes de conseguir subir.'; } },
        { r: 'Enfrentar de costas para uma rocha', d: 'Força, com lança ajuda', f: (f) => { if (f.teste('forca', f.tem('lança') ? 5 : 8)) { f.pat(15); return 'A primeira cai, as outras hesitam e recuam. É a cena da noite.'; } f.ferir(70, 'Eram muitas.'); return 'Elas atacam em turnos.'; } },
        { r: 'Se cobrir de lama e ficar imóvel', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6)) return 'Um focinho passa a um palmo do seu rosto. E segue.'; f.ferir(60, 'A lama não escondeu o cheiro do medo.'); return 'Elas farejam e encontram.'; } },
      ],
    },
    armadilha: {
      fase: faseArena,
      titulo: 'Um presente no caminho',
      texto: 'Um cantil cheio, pendurado num galho baixo, no meio de uma clareira limpa.',
      opcoes: [
        { r: 'Pegar o cantil', d: 'Água de graça', f: (f) => { if (f.sabe('armadilhas')) { f.agua(80); return 'Você vê o fio, desarma o laço e fica com o cantil e a corda.'; } f.ferir(45, 'De cabeça para baixo no laço, não durou até o amanhecer.'); f.marcar('Caiu numa armadilha óbvia', false); return 'O chão some. Quando consegue se soltar, a queda quebra algo.'; } },
        { r: 'Observar escondido para ver quem armou', d: 'Paciência', f: (f) => { if (f.teste('furtividade', 5)) { f.agua(50); f.comida(30); return `Lia, do Setor ${dist(f.s, 5, 6)}, vem conferir a armadilha. Quando ela se afasta, você leva parte do estoque dela.`; } f.agua(-10); return 'Horas de espera, ninguém aparece.'; } },
        { r: 'Dar a volta na clareira', d: 'Não arriscar', f: () => 'Na arena, o que é de graça costuma ser caro.' },
      ],
    },
    chamado: {
      fase: faseArena,
      titulo: 'O assobio',
      exige: (s) => !!s.aliado,
      texto: (s) => `Três notas, longe e aflitas. É o pedido de socorro que ${aliado(s)} combinou com você.`,
      opcoes: [
        { r: 'Correr direto até o som', d: 'Não há tempo', f: (f) => { if (f.teste('agilidade', 6)) { f.s.aliado.lealdade += 2; f.pat(14); return `Você corta a rede e arrasta ${aliado(f.s)} para o mato antes de ${rivalFinal(f.s)} chegar.`; } const n = aliado(f.s); perderAliado(f); f.ferir(35, 'Era uma emboscada e você entrou nela.'); return `Emboscada. Você escapa sangrando. O canhão de ${n} soa antes do fim da fuga.`; } },
        { r: 'Dar a volta e chegar pelo alto', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 5)) { f.s.aliado.lealdade++; f.pat(10); return `Do alto você distrai o agressor com uma pedrada. ${aliado(f.s)} escapa.`; } const n = aliado(f.s); perderAliado(f); return `Você chega tarde. O canhão soa e ${n} não responde mais.`; } },
        { r: 'Fingir que não ouviu', d: 'Menos um adversário', f: (f) => { const n = aliado(f.s); perderAliado(f); f.s.flags.fimAliado = 'abandonou'; f.pat(-20); f.s.flags.abandonou = true; if (f.s.flags.objetivo === 'proteger') { f.attr('carisma', -2); f.marcar('Quebrou o que prometeu a si mesmo', false); } f.marcar(`Abandonou ${n}`, false); return `O canhão vem pouco depois. A Cidadela viu você ouvir. Patrocinadores retiram o apoio.`; } },
      ],
    },
    banquete: {
      fase: faseArena,
      titulo: 'O banquete',
      texto: 'Valentim anuncia pelos alto-falantes: ao amanhecer, na Trompa, uma bolsa com aquilo de que cada competidor mais precisa.',
      opcoes: [
        { r: 'Chegar de madrugada e esperar nas sombras', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6, discricao(f.s))) { receberBolsa(f); return 'Você agarra a bolsa no instante em que a mesa sobe e desaparece antes que alguém se mova.'; } f.ferir(45, 'Outra pessoa teve a mesma ideia, e chegou antes.'); if (!f.s.fim) receberBolsa(f); return 'Alguém também dormiu ali. Você foge com a bolsa e um corte fundo.'; } },
        { r: 'Entrar de frente, lutando', d: 'Força', f: (f) => { if (f.teste('forca', f.tem('lança') ? 6 : 8)) { receberBolsa(f); f.baixa(); f.pat(15); return 'Você derruba quem tenta impedir e sai andando com a bolsa.'; } return falharDeFrente(f, 'O banquete era a armadilha, e você entrou pela porta da frente.', `${rivalFinal(f.s)} esperava exatamente isso.`); } },
        { r: 'Não ir', d: 'Os outros ficam mais fortes', f: (f) => { f.baixa(2); f.s.flags.rivalForte = true; f.pat(-8); return 'Dois canhões. Quem sobreviveu voltou mais bem equipado do que você.'; } },
      ],
    },

    // ───────── Noites ─────────
    noiteAbrigo: {
      fase: faseNoite,
      titulo: 'Onde dormir',
      texto: 'A temperatura cai depressa.',
      opcoes: [
        { r: 'No alto, com o corpo preso pelo cinto', d: 'Longe do chão', f: (f) => { if (f.teste('agilidade', 3)) { f.curar(10); return 'Desconfortável, frio e seguro.'; } f.ferir(15, 'A queda foi o golpe final.'); return 'Você cochila e despenca.'; } },
        { r: 'Acender uma fogueira', d: 'Calor', f: (f) => { if (f.sabe('fogo')) { f.curar(18); return 'Fogo baixo, sem fumaça. A melhor noite até aqui.'; } if (f.teste('sobrevivencia', 8)) { f.curar(12); return 'Por sorte ninguém viu.'; } f.ferir(35, 'A fumaça chamou os favoritos.'); f.marcar('Acendeu fogo sem saber esconder', false); return 'A fumaça sobe como um convite. Você acorda com passos e uma lâmina.'; } },
        { r: 'Se enterrar e se camuflar no chão', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 4)) { f.curar(8); return 'Passos perto, depois longe.'; } f.ferir(20, 'O frio e um ferimento não esperaram a manhã.'); return 'Alguém tropeça em você no escuro. Há luta e um corte antes da fuga.'; } },
      ],
    },
    noiteVigia: {
      fase: faseNoite,
      titulo: 'Quem fica de guarda?',
      exige: (s) => !!s.aliado,
      senao: (s) => { const noites = gruposDa(s).noites.filter((n) => n !== 'noiteVigia' && n !== 'noiteFebre');
        const id = noites.find((n) => !s.usados.includes(n)) || noites[0]; s.usados.push(id); return id; },
      texto: (s) => `${aliado(s)} boceja. Alguém precisa vigiar.`,
      opcoes: [
        { r: 'Vigiar a noite toda', d: 'Seguro, mas cansa', f: (f) => { f.s.aliado.lealdade++; f.ferir(8, 'O cansaço cobrou.'); return 'Seus olhos ardem. A confiança entre vocês cresce.'; } },
        { r: 'Dormir primeiro e confiar', d: 'Depende de quem está ao lado', f: (f) => { if (f.s.aliado.lealdade < 2 && f.s.vivos <= 12) { const n = aliado(f.s); desfazer(f); f.s.flags.fimAliado = 'atacou'; if (f.teste('agilidade', 6)) { f.ferir(30, 'A traição veio no escuro.'); return `Você abre os olhos com a lâmina de ${n} descendo. Rola, sangra e foge.`; } f.morrer(`${n} esperou você fechar os olhos.`); f.marcar('Dormiu ao lado de quem não era leal', false); return 'Você não chega a acordar de verdade.'; } f.curar(18); f.s.aliado.lealdade++; return `Você acorda com ${aliado(f.s)} ainda de vigia.`; } },
        { r: 'Ir embora enquanto dorme', d: 'Desfazer a aliança', f: (f) => { const n = aliado(f.s); desfazer(f); f.s.flags.fimAliado = 'separou'; f.pat(-10); return `Você some sem olhar para ${n}. A Cidadela chama isso de frieza.`; } },
      ],
    },
    noiteHino: {
      fase: faseNoite,
      titulo: 'O hino',
      texto: 'Os rostos dos mortos aparecem no céu. As câmeras procuram a reação de quem sobrou.',
      opcoes: [
        { r: 'Falar para a câmera, como se falasse com casa', d: 'Patrocínio', f: (f) => { if (f.teste('carisma', 5, f.s.flags.promessa ? 0.2 : 0)) { f.pat(14); return f.s.flags.promessa ? '"Eu prometi." Em casa, sua irmã levanta do chão. Na Cidadela, as carteiras abrem.' : 'Sua voz baixa comove. Os apoios sobem.'; } f.pat(-3); return 'Soa como encenação. Alguém na Cidadela troca de canal.'; } },
        { r: (s) => (jovem(s) ? `Passar o braço em volta de ${par(s).nome}` : `Beijar ${par(s).nome}`), d: 'A história que a Cidadela quer', se: (s) => s.aliado?.id === 'par', f: (f) => { f.pat(f.s.flags.persona === 'romantico' ? 22 : 10); f.s.aliado.lealdade++; return 'A audiência dispara. Verdade ou encenação, vale remédio.'; } },
        { r: 'Aproveitar o barulho para se mover', d: 'Posição', f: (f) => { if (f.teste('furtividade', 4)) { f.agua(15); return 'Quando o hino acaba, você está num lugar bem melhor, perto de um fio d’água.'; } f.ferir(18, 'Um corte no escuro.'); return 'No escuro, você cai num barranco.'; } },
      ],
    },
    noiteRuido: {
      fase: faseNoite,
      titulo: 'Passos',
      texto: 'Um galho quebra a poucos metros. Alguém procura no escuro.',
      opcoes: [
        { r: 'Não respirar', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 5, discricao(f.s) + 0.55)) return `Os passos se afastam. Era ${rivalFinal(f.s)}.`; f.ferir(40, `${rivalFinal(f.s)} te encontrou no escuro.`); return 'A bota para ao lado da sua mão. Você escapa, mas não inteiro.'; } },
        { r: 'Atacar primeiro', d: 'Força e surpresa', f: (f) => { if (f.teste('forca', f.tem('faca') ? 5 : 8)) { f.baixa(); f.pat(8); f.comida(30); f.s.flags.matou = true; return `Um canhão. Não era ${rivalFinal(f.s)}, mas tinha comida.`; } f.ferir(55, 'Quem você atacou no escuro era mais forte.'); return 'Seu golpe pega no vazio.'; } },
        { r: 'Perguntar quem está aí', d: 'Talvez seja alguém conhecido', f: (f) => { if (f.s.flags.divida) { f.s.flags.divida = false; f.curar(25); f.comida(40); f.marcar('O curativo no garoto ferido voltou como ajuda', true); return `"Eu disse que não esquecia." O garoto do Setor ${dist(f.s, 9, 10)} deixa pão e ervas e vai embora.`; } f.ferir(45, 'Na arena, quem pergunta no escuro recebe uma lâmina como resposta.'); return 'A resposta é uma lâmina.'; } },
      ],
    },

    // ───────── Consequências atrasadas ─────────
    revide: {
      fase: faseArena,
      titulo: 'Isto é pessoal',
      texto: 'Um bando de aves de bico afiado ignora o resto da arena e mergulha só em você. Mordaunt não esqueceu a afronta.',
      opcoes: [
        { r: 'Mergulhar no mato fechado', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 6)) { f.pat(8); return 'Os espinhos rasgam as aves antes de rasgarem você. A Cidadela vê alguém difícil de punir.'; } f.ferir(40, 'A vingança dos Diretores se completou.'); return 'Os bicos acham o seu pescoço e os seus braços.'; } },
        { r: 'Fazer fumaça para cegá-las', d: 'Quem treinou fogo sabe', f: (f) => { if (f.sabe('fogo')) return 'Folhas verdes sobre as brasas. O bando se desfaz na fumaça.'; f.ferir(50, 'O fogo não pegou a tempo.'); return 'A faísca não vem. Elas vêm.'; } },
        { r: 'Ficar de pé e encarar a câmera', d: 'Desafio', f: (f) => { f.ferir(35, 'Morreu de pé, diante de todo o país.'); if (!f.s.fim) { f.pat(f.s.flags.objetivo === 'recado' ? 30 : 15); f.marcar('Encarou a retaliação dos Diretores', true); } return 'Você não se encolhe. A transmissão corta, tarde demais: o país já viu.'; } },
      ],
    },
    pomar: {
      fase: faseArena,
      titulo: 'O pomar perfeito',
      texto: 'Frutas douradas, água cristalina, flores. Nada aqui tem marca de bicho, e nenhum pássaro canta.',
      opcoes: [
        { r: 'Comer e beber à vontade', d: 'Fartura', f: (f) => { f.morrer('Naquele pomar, tudo o que era bonito era veneno.'); f.marcar('Confiou no que era bonito demais', false); return 'A fruta é a melhor que você já provou.'; } },
        { r: 'Testar um pedaço na pele e esperar', d: 'Quem estudou plantas sabe', f: (f) => { if (f.sabe('plantas')) { f.pat(8); f.comida(25); return 'A pele empola. Você não toca em mais nada, e colhe só as raízes da borda, que conhece da aula.'; } f.ferir(20, 'O veneno entrou pela pele.'); return 'A mão incha e arde. Pelo menos não foi a boca.'; } },
        { r: 'Seguir em frente sem tocar em nada', d: 'Desconfiança', f: (f) => { f.comida(-8); return 'Com o estômago roncando, você atravessa. Um silêncio daqueles não é natural.'; } },
      ],
    },
    // ───────── Outras formas de passar sede e fome ─────────
    sede2: {
      fase: faseArena,
      titulo: 'O leito seco',
      texto: 'A água de ontem virou barro rachado. Em volta crescem plantas de talo grosso; algumas, quando riscadas, soltam um leite branco.',
      opcoes: [
        { r: 'Recolher o orvalho das folhas antes do sol', d: 'Pouco, mas limpo', f: (f) => { if (f.sabe('agua')) { f.agua(65); return 'Um pano arrastado nas folhas e espremido na boca, vinte vezes. Funciona.'; } f.agua(30); return 'Você lambe folha por folha. Ajuda, não resolve.'; } },
        { r: 'Cavar no leito, onde o barro é mais escuro', d: 'Força', f: (f) => { if (f.teste('forca', 5, f.sabe('agua') ? 0.2 : 0)) { f.agua(75); return 'A um braço de fundura, a água mina devagar.'; } f.agua(10); f.ferir(10, 'O esforço sem água foi demais.'); return 'Você cava até as unhas sangrarem e acha só lama.'; } },
        { r: 'Cortar um talo e beber dele', d: 'Quem estudou plantas escolhe a certa', f: (f) => { if (f.sabe('plantas')) { f.agua(70); return 'O de seiva clara. O de leite branco você deixa em paz.'; } f.agua(35); if (f.chance(0.6)) { f.ferir(38, 'A seiva era veneno.'); return 'A garganta fecha. Você vomita por horas.'; } return 'Por sorte, a seiva era clara.'; } },
      ],
    },
    sede3: {
      fase: faseArena,
      titulo: 'O cantil dos outros',
      texto: (s) => `Uma garota do Setor ${dist(s, 7, 3)} cochila encostada numa pedra, abraçada a um cantil cheio. Ao longe, nuvens pesadas se juntam depressa demais.`,
      opcoes: [
        { r: 'Tirar o cantil sem acordar a dona', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6)) { f.agua(80); return 'Dedo por dedo, o cantil passa para a sua mão.'; } f.agua(-5); f.ferir(30, 'Ela dormia com a faca na mão.'); return 'Os olhos dela abrem antes do cantil soltar.'; } },
        { r: 'Acordar e propor dividir', d: 'Carisma', f: (f) => { if (f.teste('carisma', 6)) { f.agua(45); f.pat(8); return 'Ela hesita, bebe um gole e te passa o resto. A Cidadela acha lindo.'; } f.ferir(25, 'A conversa acabou em facada.'); return 'A resposta vem em forma de pedra afiada.'; } },
        { r: 'Esperar a chuva que as nuvens prometem', d: 'Quem conhece os Diretores lê o céu', f: (f) => { if (f.sabe('jogos')) { f.agua(85); return 'Nuvem que se forma sem vento é programada. Você já espera com folhas largas viradas em concha.'; } if (f.chance(0.4)) { f.agua(70); return 'A chuva cai. Você bebe de boca aberta.'; } f.agua(-15); return 'As nuvens somem como chegaram.'; } },
      ],
    },
    fome2: {
      fase: faseArena,
      titulo: 'O rio',
      texto: 'Peixes escuros passam rente à margem. No alto, há ninhos.',
      opcoes: [
        { r: 'Trançar uma armadilha para peixes', d: 'Quem treinou nós sabe', f: (f) => { if (f.sabe('armadilhas')) { f.comida(75); return 'Em uma hora, três peixes presos no trançado.'; } const pegou = f.teste('sobrevivencia', 7); f.comida(pegou ? 45 : -5); return pegou ? 'Na terceira tentativa, um peixe.' : 'A trama se desfaz na correnteza.'; } },
        { r: 'Subir atrás dos ovos', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 5)) { f.comida(55); return 'Quatro ovos mornos. Você desce sem um arranhão.'; } f.ferir(25, 'A queda foi feia demais.'); return 'O apoio cede e você cai de costas.'; } },
        { r: 'Pescar com as mãos, na parte funda', d: 'Força e paciência', f: (f) => { if (f.teste('forca', 6)) { f.comida(65); f.agua(30); return 'Um tapa certeiro joga o peixe na margem.'; } f.agua(30); f.ferir(15, 'A correnteza cobrou caro.'); return 'A correnteza te arrasta contra as pedras.'; } },
      ],
    },
    fome3: {
      fase: faseArena,
      titulo: 'Cheiro de carne',
      texto: 'Um espeto sobre brasas ainda acesas. Ninguém por perto, pelo menos à vista.',
      opcoes: [
        { r: 'Agarrar o espeto e correr', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 6)) { f.comida(70); return 'Quando o dono grita, você já está longe, mastigando.'; } f.ferir(32, 'O dono do jantar estava perto.'); return 'Uma pedra de funda acerta sua cabeça.'; } },
        { r: 'Esperar para ver quem volta', d: 'Sobrevivência', f: (f) => { if (f.teste('sobrevivencia', 6)) { f.comida(45); return 'O dono volta, come metade e dorme. A outra metade é sua.'; } f.comida(-8); return 'O dono come tudo, até o último osso.'; } },
        { r: 'Procurar raízes que você conhece', d: 'Sem risco para quem estudou plantas', f: (f) => { if (f.sabe('plantas')) { f.comida(45); return 'Raízes amargas, mas seguras.'; } f.comida(15); f.ferir(14, 'A raiz errada acabou com o resto das forças.'); return 'Parecia a raiz certa. O estômago discorda.'; } },
      ],
    },

    // ───────── Ação: lutar, fugir ou escapar ─────────
    confronto: {
      fase: faseArena,
      titulo: 'Cara a cara',
      texto: (s) => `Numa curva da trilha, um garoto do Setor ${outro(s, 3)} com um facão. Ele leva um susto tão grande quanto o seu, e ergue a lâmina.`,
      opcoes: [
        { r: 'Lutar', d: 'Força. Uma faca ajuda', f: (f) => { if (f.teste('forca', 7, f.tem('lança') ? 0.25 : f.tem('faca') ? 0.1 : -0.1)) { f.baixa(); f.item('mochila'); f.comida(25); f.pat(10); f.s.flags.matou = true; return 'É curto e feio. O canhão soa, e não é o seu.'; } f.ferir(45, 'O facão foi mais rápido.'); return 'O facão abre o seu braço antes que você consiga recuar.'; } },
        { r: 'Fugir pelo caminho mais fechado', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 5)) return 'Você some na primeira curva. Ele nem tenta seguir.'; f.ferir(28, 'O golpe pegou pelas costas.'); return 'A lâmina alcança suas costas na primeira passada.'; } },
        { r: 'Propor trégua: cada um para um lado', d: 'Carisma', f: (f) => { if (f.teste('carisma', 6)) { f.pat(6); return 'Vocês recuam sem tirar os olhos um do outro.'; } f.ferir(35, 'Não havia trégua.'); return 'Ele finge concordar e ataca quando você abaixa a guarda.'; } },
      ],
    },
    perseguicao: {
      fase: faseArena,
      titulo: 'Atrás de você',
      texto: 'Risadas e passos pesados. Dois competidores bem alimentados acharam o seu rastro.',
      opcoes: [
        { r: 'Disparar pela trilha', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 6, discricao(f.s))) return 'Você corre até as vozes sumirem.'; f.ferir(42, 'Eles eram mais rápidos.'); return 'Uma lâmina de arremesso entra na sua perna.'; } },
        { r: 'Afundar no brejo e esperar', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6, discricao(f.s))) return 'Só o nariz fora da lama. Eles passam discutindo.'; f.ferir(45, 'O brejo virou armadilha.'); return 'Uma bolha de ar te entrega. A lança desce na lama e acha carne.'; } },
        { r: 'Puxar os dois para o desfiladeiro', d: 'Só quem estudou o terreno', se: (s) => s.saberes.includes('terreno'), f: (f) => { if (f.teste('agilidade', 5)) { f.baixa(); f.pat(16); f.marcar('Usou o terreno contra os perseguidores', true); return 'Você salta a fenda que decorou no primeiro minuto. Um deles não sabia que ela existia.'; } f.ferir(35, 'A fenda cobrou de quem a escolheu.'); return 'Você escorrega na borda e se arrasta para fora, em pedaços.'; } },
        { r: 'Virar e enfrentar os dois', d: 'Dois contra um', f: (f) => { if (f.teste('forca', f.tem('lança') ? 8 : 10)) { f.baixa(); f.pat(20); f.item('faca'); return 'Um cai, o outro foge. A Cidadela fica de pé.'; } f.ferir(65, 'Dois contra um.'); return 'Enquanto você olha para um, o outro dá a volta.'; } },
      ],
    },
    emboscada: {
      fase: faseArena,
      titulo: 'Alguém vem pela trilha',
      texto: 'Do alto de um barranco, você vê um competidor mancando, distraído, com a mochila cheia. Ainda não viu você.',
      opcoes: [
        { r: 'Saltar em cima', d: 'Força e surpresa', f: (f) => { if (f.teste('forca', 6, f.tem('faca') || f.tem('lança') ? 0.1 : -0.15)) { f.baixa(); f.item('mochila'); f.comida(35); f.agua(25); f.s.flags.matou = true; f.pat(f.s.flags.persona === 'letal' ? 14 : -4); return 'A surpresa decide. O canhão soa.'; } f.ferir(40, 'A presa revidou.'); return 'Não mancava tanto assim.'; } },
        { r: 'Armar um laço no caminho', d: 'Quem treinou nós sabe', f: (f) => { if (f.sabe('armadilhas')) { f.item('mochila'); f.comida(40); f.pat(8); return 'O laço fecha no tornozelo. Você leva a mochila e vai embora antes que se solte.'; } return 'O laço não fica pronto a tempo. O competidor segue sem nem saber.'; } },
        { r: 'Deixar passar', d: 'Sem risco. A Cidadela boceja', f: (f) => { f.pat(-7); return 'Você prende a respiração até os passos sumirem. Em algum camarote, alguém reclama de tédio.'; } },
      ],
    },
    ladrao: {
      fase: faseArena,
      titulo: 'Mãos rápidas',
      texto: 'Você se abaixa para beber e, quando levanta, uma figura magra já corre com o seu mantimento.',
      opcoes: [
        { r: 'Correr atrás', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 6)) { return 'Você alcança, arranca a sacola da mão e deixa a figura ir.'; } f.comida(-30); f.ferir(18, 'A corrida terminou num barranco.'); return 'Raiz, tombo, joelho aberto. A comida se foi.'; } },
        { r: 'Arremessar a faca', d: 'Força. Se errar, perde a faca', se: (s) => s.itens.includes('faca'), f: (f) => { if (f.teste('forca', 6)) { f.baixa(); f.pat(6); f.s.flags.matou = true; return 'O arremesso é certeiro. O canhão soa por um punhado de pão.'; } f.gastar('faca'); f.comida(-30); return 'A faca some no mato, junto com a comida.'; } },
        { r: 'Deixar ir', d: 'Guardar as forças', f: (f) => { f.comida(-30); return 'Não vale um ferimento. O estômago discorda.'; } },
      ],
    },
    resgate: {
      fase: faseArena,
      titulo: 'Um grito',
      texto: (s) => `Uma criança do Setor ${dist(s, 10, 9)} está encurralada contra um paredão por um competidor com o dobro do tamanho.`,
      opcoes: [
        { r: 'Entrar na briga', d: 'Força', f: (f) => { if (f.teste('forca', 7, f.tem('lança') ? 0.2 : 0)) { f.pat(18); f.baixa(); f.marcar('Salvou uma criança diante das câmeras', true); return 'O grandão não esperava ninguém. A criança foge sem olhar para trás, e o canhão que soa é o dele.'; } f.ferir(42, 'Morreu defendendo um estranho.'); return 'Um soco te joga na rocha. A criança aproveita e foge.'; } },
        { r: 'Distrair o grandão de longe', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6)) { f.pat(10); return 'Uma pedra do outro lado, ele vira, a criança some.'; } f.ferir(25, 'A distração deu certo demais.'); return 'Ele descobre de onde veio a pedra.'; } },
        { r: 'Seguir andando', d: 'Não é problema seu', f: (f) => { f.baixa(); f.pat(-8); if (f.s.flags.objetivo === 'proteger') f.attr('carisma', -1); return 'O canhão soa às suas costas.'; } },
      ],
    },

    ponte: {
      fase: faseArena,
      titulo: 'Passagem estreita',
      texto: (s) => `Um tronco é o único jeito de atravessar o barranco. Do outro lado, uma competidora do Setor ${outro(s, 5)} espera com uma lança curta.`,
      opcoes: [
        { r: 'Avançar antes que ela firme os pés', d: 'Força', f: (f) => { if (f.teste('forca', 6, f.tem('lança') ? 0.2 : 0)) { f.baixa(); f.pat(12); f.s.flags.matou = true; return 'Ela perde o equilíbrio antes do golpe. O canhão soa lá no fundo.'; } f.ferir(32, 'A lança alcançou primeiro.'); return 'A ponta rasga o seu ombro, e você recua agarrando o tronco.'; } },
        { r: 'Descer o barranco e cruzar por baixo', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 6)) return 'Você escala o outro lado longe da vista dela.'; f.ferir(30, 'A queda foi alta demais.'); return 'A terra cede, e você rola até o fundo.'; } },
        { r: 'Oferecer comida pela passagem', d: 'Carisma', f: (f) => { if (f.teste('carisma', 6)) { f.comida(-15); f.pat(6); return 'Ela pega a comida, abre caminho e não tira os olhos de você.'; } f.comida(-15); f.ferir(30, 'O acordo era uma isca.'); return 'Ela pega a comida e ataca no meio da travessia.'; } },
      ],
    },
    rede: {
      fase: faseArena,
      titulo: 'Preso no alto',
      texto: (s) => `Uma rede balança entre duas árvores. Dentro dela, um competidor do Setor ${outro(s, 7)} se debate em silêncio, e a mochila dele ficou caída no chão.`,
      opcoes: [
        { r: 'Pegar a mochila e sumir', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 5)) { f.item('mochila'); f.comida(35); f.agua(20); f.pat(-3); return 'Você leva tudo antes que o dono da rede apareça.'; } f.ferir(35, 'O dono da rede voltou.'); return 'Um assobio atrás de você: quem armou a rede estava esperando.'; } },
        { r: 'Cortar as cordas e deixar ir', d: 'A Cidadela repara', f: (f) => { f.pat(14); if (f.chance(0.7)) return 'O competidor cai, olha para você por um longo momento e corre.'; f.ferir(30, 'A gentileza foi paga com um golpe.'); return 'Mal os pés tocam o chão, vem o golpe.'; } },
        { r: 'Dar a volta sem tocar em nada', d: 'Sobrevivência', f: (f) => { if (f.teste('sobrevivencia', 5)) return 'Você reconhece o segundo laço no chão e passa por fora.'; f.ferir(28, 'Havia mais de uma armadilha.'); return 'Um segundo laço arranca você do chão. Soltar-se custa caro.'; } },
      ],
    },
    gruta: {
      fase: faseArena,
      titulo: 'Abrigo ocupado',
      texto: (s) => `A única gruta à vista já tem dono: um rapaz do Setor ${outro(s, 9)} dorme na entrada, com um arco no colo.`,
      opcoes: [
        { r: 'Tirar o arco antes que acorde', d: 'Furtividade', f: (f) => { if (f.teste('furtividade', 6)) { f.pat(12); f.curar(10); return 'Ele acorda desarmado, entende e vai embora. A gruta é sua por uma tarde.'; } f.ferir(30, 'O arqueiro tinha sono leve.'); return 'Os olhos dele abrem, e a flecha sai quase à queima-roupa.'; } },
        { r: 'Acordar de longe e propor dividir', d: 'Carisma', f: (f) => { if (f.teste('carisma', 6)) { f.curar(15); f.pat(8); return 'Vocês dormem em turnos, cada um com um olho aberto.'; } f.ferir(30, 'Ele não quis companhia.'); return 'A resposta é uma flecha que passa rasgando o seu braço.'; } },
        { r: 'Procurar outro abrigo', d: 'Sobrevivência', f: (f) => { if (f.teste('sobrevivencia', 6)) { f.curar(5); return 'Um vão entre as raízes serve, e ninguém sabe dele.'; } f.ferir(18, 'Uma noite ao relento cobrou o preço.'); return 'Você não acha nada e passa horas no sereno.'; } },
      ],
    },

    // ───────── Mais noites ─────────
    noiteFrio: {
      fase: faseNoite,
      titulo: 'A geada',
      texto: 'Os Diretores derrubam a temperatura. Seu hálito congela no ar.',
      opcoes: [
        { r: 'Dividir o calor, costas com costas', d: 'Só com aliado', se: (s) => !!s.aliado, f: (f) => { if (f.chance(0.65)) { f.s.aliado.lealdade++; f.curar(8); return `${aliado(f.s)} treme junto. Ninguém fala, e ajuda.`; } f.ferir(16, 'Nem o calor de duas pessoas bastou.'); return `${aliado(f.s)} treme junto, e o frio vence os dois assim mesmo.`; } },
        { r: 'Forrar a roupa com folhas secas e cavar um buraco', d: 'Sobrevivência', f: (f) => { if (f.teste('sobrevivencia', 6, f.sabe('fogo') ? 0.2 : 0)) { f.curar(8); return 'Feio e quente. Você amanhece com todos os dedos.'; } f.ferir(24, 'O frio levou.'); return 'O buraco junta umidade. Os dedos amanhecem roxos.'; } },
        { r: 'Andar a noite toda para não congelar', d: 'Força', f: (f) => { f.comida(-10); if (f.teste('forca', 5)) return 'Você vence a noite no passo.'; f.ferir(22, 'O corpo parou antes do amanhecer.'); return 'As pernas falham antes do sol nascer.'; } },
        { r: 'Fazer uma fogueira grande', d: 'Todos vão ver', f: (f) => { if (f.sabe('fogo') && f.teste('furtividade', 5)) { f.curar(12); return 'Num vão de pedra, a chama não aparece.'; } f.curar(5); f.ferir(34, 'A fogueira chamou quem não devia.'); return 'Quente por dez minutos. Depois, passos.'; } },
      ],
    },
    noiteVozes: {
      fase: faseNoite,
      titulo: 'A voz de casa',
      texto: 'Sua irmã grita o seu nome no meio do escuro. Sempre a mesma frase, no mesmo tom, sem parar para respirar.',
      opcoes: [
        { r: 'Tapar os ouvidos e não sair do lugar', d: 'Aguentar', f: (f) => { f.ferir(8, 'A noite sem dormir foi a última.'); return 'Você passa a noite com as mãos na cabeça. Não dorme, mas não vai.'; } },
        { r: 'Correr até a voz', d: 'Pode ser ela', f: (f) => { f.morrer('Não era ela. Eram aves de laboratório, e a rede esperava.'); f.marcar('Correu atrás de uma voz que não respirava', false); return 'Você corre chamando o nome dela.'; } },
        { r: 'Escutar com frieza e descobrir de onde vem', d: 'Sobrevivência, ou saber os truques', f: (f) => { if (f.sabe('jogos') || f.teste('sobrevivencia', 6)) { f.pat(8); f.curar(8); return 'Aves. Só aves. Você joga uma pedra, elas calam, e a Cidadela perde a cena de choro.'; } f.ferir(16, 'A mente não aguentou.'); return 'Quanto mais escuta, mais parece real. Você se machuca nos galhos, andando em círculos.'; } },
      ],
    },
    noiteFogueira: {
      fase: faseNoite,
      titulo: 'Uma fogueira no vale',
      texto: 'Alguém acendeu fogo e pegou no sono ao lado dele. A mochila está a um passo das brasas.',
      opcoes: [
        { r: 'Atacar quem dorme', d: 'Furtividade. A Cidadela julga', f: (f) => { if (f.teste('furtividade', 6)) { f.baixa(); f.item('mochila'); f.comida(35); f.s.flags.matou = true; f.pat(f.s.flags.persona === 'letal' ? 14 : -10); return 'Um canhão corta a noite.'; } f.ferir(38, 'Não estava dormindo.'); return 'Era isca de gente acordada.'; } },
        { r: 'Levar só a mochila', d: 'Mais difícil que parece', f: (f) => { if (f.teste('furtividade', 7)) { f.item('mochila'); f.comida(35); f.agua(25); f.pat(8); return 'Ninguém acorda. A Cidadela ri da cara que o dono vai fazer.'; } f.ferir(30, 'Acordou na hora errada.'); return 'A alça range. Você foge com um corte.'; } },
        { r: 'Passar longe e dormir no escuro', d: 'Prudência', f: (f) => { f.curar(6); return 'Fogo dos outros é problema dos outros.'; } },
      ],
    },
    noiteFebre: {
      fase: faseNoite,
      titulo: 'Febre',
      texto: 'A pele queima e o corpo treme. Cada arranhão parece latejar.',
      opcoes: [
        { r: 'Lavar e cobrir os machucados', d: 'Quem sabe, ou tem remédio, resolve', f: (f) => { if (f.sabe('medicina') || f.tem('remédio')) { f.curar(22); f.gastar('remédio'); return 'Dói muito e funciona. A febre cede antes do amanhecer.'; } f.ferir(8, 'A infecção venceu.'); return 'Você lava com o que tem. Não é o bastante.'; } },
        { r: 'Falar da febre para a câmera', d: 'Pedir socorro. Gasta apoio', f: (f) => { if (f.chance((f.s.patrocinio - 25) / 100)) { f.curar(28); f.pat(-14); return 'Um paraquedas desce no escuro: pomada.'; } f.ferir(12, 'Ninguém mandou ajuda.'); f.pat(-4); return 'Você pede. O céu continua vazio.'; } },
        { r: 'Aguentar e tentar dormir', d: 'O corpo decide', f: (f) => { if (f.teste('sobrevivencia', 7)) { f.curar(8); return 'Você sua a noite toda e acorda melhor.'; } f.ferir(20, 'A febre não baixou.'); return 'Delírios até o sol.'; } },
      ],
    },
    noiteChuva: {
      fase: faseNoite,
      titulo: 'Temporal',
      texto: 'Água grossa, trovão e nenhum palmo visível.',
      opcoes: [
        { r: 'Encher tudo o que puder de água', d: 'Beber agora, tremer depois', f: (f) => { f.agua(60); f.ferir(9, 'Frio demais para um corpo fraco.'); return 'Sede morta, ossos gelados.'; } },
        { r: 'Mudar de lugar enquanto a chuva apaga os rastros', d: 'Agilidade', f: (f) => { if (f.teste('agilidade', 5)) { f.curar(6); f.pat(6); return 'Quando a chuva para, ninguém sabe onde você está.'; } f.ferir(22, 'O barranco desceu junto.'); return 'O chão desliza e leva você.'; } },
        { r: 'Encolher sob uma pedra grande', d: 'Esperar passar', f: (f) => { if (f.chance(0.75)) { f.curar(8); return 'Dá para cochilar sem se molhar.'; } f.ferir(16, 'A enxurrada não poupou.'); return 'A enxurrada passa exatamente ali.'; } },
      ],
    },

    coroacao: {
      fase: 'Depois da arena',
      titulo: 'A última entrevista',
      texto: (s) => `Curativos escondidos sob a roupa nova. Valentim sorri: "${s.nome}, o que você quer dizer a quem assistiu?" Na primeira fila, o Presidente não pisca.`,
      opcoes: [
        { r: 'Agradecer à Cidadela, como mandaram', d: 'Proteger a família', f: (f) => epilogo(f, 'Você diz cada palavra do roteiro. Sua família ganha uma casa e um ano de fartura para o setor. Ninguém pergunta como você dorme.') },
        { r: 'Dizer os nomes de quem não saiu', d: 'Um recado', f: (f) => epilogo(f, f.s.patrocinio >= 60 ? 'O auditório silencia e depois repete os nomes. Você é popular demais para sumir, por enquanto. O Presidente anota.' : 'A transmissão é cortada. Um mês depois, há um incêndio na rua da sua família. Ninguém chama de recado.', true) },
        { r: 'Falar da promessa que cumpriu', d: 'Só você e sua irmã entendem', se: (s) => s.flags.promessa, f: (f) => epilogo(f, '"Eu disse que voltava." Sem uma palavra contra ninguém, você faz o país inteiro chorar. É a resposta mais segura e a mais perigosa.') },
      ],
    },

    // ───────── Final ─────────
    finalAliado: {
      fase: 'Arena · Final',
      titulo: 'Sobrou gente demais',
      texto: (s) => `Restam você, ${aliado(s)} e ${rivalFinal(s)}. Só um sai. ${aliado(s)} evita o seu olhar.`,
      opcoes: [
        { r: 'Atacar antes de levar o golpe', d: 'Trair', f: (f) => { const n = aliado(f.s); const fiel = f.s.aliado.lealdade >= 3; perderAliado(f); f.s.flags.fimAliado = 'traiu'; f.pat(fiel ? -25 : 5); if (f.s.flags.jurou) { f.pat(-10); f.marcar('Quebrou a palavra dada a {a}', false); } if (!f.teste('forca', 4)) f.ferir(30, 'O golpe foi revidado.'); f.marcar(`Traiu ${n} no fim`, false); return `Acaba rápido. ${fiel ? 'A Cidadela vaia. Era alguém que morreria por você.' : 'Ninguém na Cidadela se surpreende.'}`; } },
        { r: 'Propor enfrentar o último rival juntos', d: 'Vale se a lealdade for real', f: (f) => { if (f.s.aliado.lealdade >= 3) { f.s.flags.apoio = true; return `"Juntos", ${aliado(f.s)} responde sem hesitar.`; } const n = aliado(f.s); perderAliado(f); f.s.flags.fimAliado = 'atacou'; f.ferir(40, 'A aliança era só de boca. A faca, não.'); return `${n} concorda, e na primeira virada de costas tenta te matar.`; } },
        { r: 'Separar-se e deixar que o destino decida', d: 'Limpar as mãos', f: (f) => { const n = aliado(f.s); perderAliado(f); f.s.flags.fimAliado = 'separou'; return `Uma hora depois, o canhão de ${n}. Você não precisou olhar.`; } },
      ],
    },
    // Final raro: aliado leal ao lado e o país torcendo pelos dois.
    doisVivos: {
      fase: 'Arena · Final',
      titulo: 'O hino não toca',
      exige: (s) => !!s.aliado,
      texto: (s) => `Restam você e ${aliado(s)}. A regra manda sair um só. O país inteiro olha, e os Diretores esperam.`,
      opcoes: [
        { r: (s) => `Largar a arma e sentar ao lado de ${aliado(s)}`, d: 'Só funciona se o país não deixar passar', f: (f) => {
          const n = aliado(f.s);
          if (f.teste('carisma', 6, (f.s.patrocinio - PUBLICO_DUPLA) / 100)) return vencerEmDupla(f, 'Vocês se sentam de costas um para o outro e esperam. Nas praças, ninguém volta para casa. Quando o barulho chega à Cidadela, o hino toca com dois nomes.');
          return vencer(f, `O chão começa a arder e obriga vocês a levantar. ${n} te empurra para fora do fogo e fica. Só resta você.`);
        } },
        { r: (s) => `Atacar ${aliado(s)} antes que decidam por vocês`, d: 'Trair', f: (f) => {
          const n = aliado(f.s);
          f.s.flags.fimAliado = 'traiu'; f.pat(-25);
          if (f.s.flags.jurou) { f.pat(-10); f.marcar('Quebrou a palavra dada a {a}', false); }
          f.marcar(`Traiu ${n} no fim`, false);
          perderAliado(f);
          return vencer(f, 'Acaba rápido. Quem torcia por vocês dois não vai esquecer.');
        } },
        { r: (s) => `Deixar a vitória para ${aliado(s)}`, d: 'Você não volta', f: (f) => {
          const n = aliado(f.s);
          f.marcar(`Deu a vitória a ${n}`, true);
          f.s.vivos = 1;
          f.morrer(`Você entregou a vitória a ${n}.`);
          return `Você solta a arma e dá um passo para trás. ${n} grita que não. Já está decidido.`;
        } },
      ],
    },

    coroacaoDupla: {
      fase: 'Depois da arena',
      titulo: 'Duas coroas',
      texto: (s) => `Curativos escondidos sob a roupa nova. Valentim olha para você e para ${s.flags.dupla}, sem saber a quem se dirigir primeiro. "O que vocês têm a dizer a quem assistiu?" Na primeira fila, o Presidente não pisca.`,
      opcoes: [
        { r: 'Agradecer à Cidadela, como mandaram', d: 'Proteger a família', f: (f) => epilogo(f, 'Vocês dizem cada palavra do roteiro. As duas famílias ganham casa e fartura. Ninguém fala no que quase aconteceu.') },
        { r: 'Dar as mãos e não dizer nada', d: 'Um recado', f: (f) => epilogo(f, 'O silêncio dura mais do que a transmissão aguenta. Nos setores, desconhecidos começam a se dar as mãos. O Presidente anota.', true) },
      ],
    },

    finalCerco: {
      fase: 'Arena · Final',
      titulo: 'A arena encolhe',
      texto: (s) => `Os Diretores secam as fontes e erguem o vento. Tudo empurra você e ${rivalFinal(s)} para a Trompa.`,
      opcoes: [
        { r: 'Chegar antes e preparar o terreno', d: 'Armadilhas e paciência', f: (f) => { if (f.sabe('armadilhas') || f.teste('sobrevivencia', 7)) { f.s.flags.preparado = true; return 'Um cipó esticado à altura do tornozelo, sol nas costas. Agora é esperar.'; } return 'Você tenta improvisar algo, mas nada fica firme.'; } },
        { r: 'Tratar os ferimentos antes de ir', d: 'Precisa saber, ou ter remédio', f: (f) => { if (f.sabe('medicina') || f.tem('remédio')) { f.curar(30); f.gastar('remédio'); return 'Curativo apertado, febre baixando. Você consegue ficar de pé direito.'; } f.curar(5); return 'Sem saber o que fazer, você só lava os cortes.'; } },
        { r: 'Ir direto, antes que o rival descanse', d: 'Iniciativa', f: (f) => { f.s.flags.iniciativa = true; f.agua(-10); return 'Você atravessa o campo aberto sem parar.'; } },
      ],
    },
    finalLuta: {
      fase: 'Arena · Final',
      titulo: 'Os dois últimos',
      texto: (s) => `${rivalFinal(s)} gira a arma na mão${s.flags.favoritosFracos ? ', com o rosto fundo de fome' : ''}. ${s.flags.rivalForte ? 'Usa a armadura que ganhou na Trompa. ' : ''}O céu inteiro está assistindo.`,
      opcoes: [
        { r: (s) => golpe(s)[0], d: (s) => golpe(s)[1], se: (s) => s.saberes.includes('rival') && !s.flags.titoMorto, f: (f) => duelo(f, 'agilidade', 6, 0.1, golpe(f.s)[2], `${rivalFinal(f.s)} percebe o golpe um instante antes e responde primeiro.`) },
        { r: 'Lutar de frente', d: 'Força', f: (f) => duelo(f, 'forca', 9, -0.05, 'Golpe a golpe, até que só você continua de pé.', `Golpe a golpe, até que um dos seus sai atrasado. ${rivalFinal(f.s)} não perdoa.`) },
        { r: 'Levar a luta para a armadilha', d: 'Só se preparou o terreno', se: (s) => s.flags.preparado, f: (f) => duelo(f, 'agilidade', 6, 0.05, 'O tornozelo enrosca na corda. Você não desperdiça o segundo que ganha.', `${rivalFinal(f.s)} salta a corda que você esticou e cai sobre você antes que dê para recuar.`) },
        { r: 'Cansar o adversário e atacar na hora certa', d: 'Fôlego', f: (f) => duelo(f, 'agilidade', 9, -0.05, 'Cada golpe no vazio custa caro a quem ataca. Quando os braços caem, você avança.', `O fôlego que acaba primeiro é o seu. ${rivalFinal(f.s)} espera o seu braço baixar e avança.`) },
        { r: 'Jogar fora a arma e apelar à Cidadela', d: 'Só funciona com o público inteiro ao seu lado', f: (f) => { if (f.s.patrocinio >= 85 && f.teste('carisma', 7)) { return vencer(f, 'A multidão grita o seu nome tão alto que os Diretores escolhem por ela: um raio do céu encerra os Jogos a seu favor.'); } f.morrer(`${rivalFinal(f.s)} não se comoveu.`); return 'Silêncio. Depois, o golpe.'; } },
      ],
    },
  };

  // Quem escondeu o jogo é menos caçado; quem virou alvo é mais.
  function discricao(s) { return (s.flags.escondido ? 0.15 : 0) - (s.flags.marcado ? 0.15 : 0) - (s.flags.voluntario ? 0.05 : 0); }

  function darNota(f, n) {
    // Os Idealizadores esperam pouco de crianças.
    n -= crianca(f.s) ? 2 : f.s.idade === 14 ? 1 : 0;
    n = Math.max(1, Math.min(12, n));
    f.s.nota = n;
    f.pat((n - 6) * 5);
    if (n >= 10) f.s.flags.marcado = true;
    f.marcar(`Nota ${n} na avaliação`, n >= 8);
    return `Na TV, o seu rosto e um número: ${n}.` + (n >= 10 ? ' Patrocinadores se agitam. Os favoritos também: você virou alvo.' : n <= 4 ? ' Quase ninguém na Cidadela presta atenção.' : '');
  }

  function fecharEntrevista(f, estilo) {
    let texto = responder(f, estilo, 'A buzina encerra o seu tempo.');
    const todas = [f.s.flags.persona, ...f.s.flags.respostas];
    const contagem = todas.filter((e) => e === estilo).length;
    if (contagem >= 3) {
      f.pat(18);
      f.s.flags.persona = estilo;
      f.s.flags.coerente = 1;
      f.marcar(`Personagem coerente: ${nomeDoEstilo(f.s, estilo)}`, true);
      texto += ` Do desfile até aqui, você foi a mesma pessoa. A Cidadela já tem um apelido para o personagem ${nomeDoEstilo(f.s, estilo)}.`;
    } else if (new Set(todas).size >= 3) {
      f.pat(-15);
      f.s.flags.coerente = -1;
      f.marcar('Entrevista incoerente: os patrocinadores desconfiaram', false);
      texto += ' Nos camarotes, cochichos: cada hora você é uma pessoa. Dinheiro não gosta de dúvida.';
    }
    return texto;
  }

  // Quantos caem no gongo muda de uma edição para outra: de 7 a 12.
  const banhoDeSangue = (f) => f.baixa(f.um([7, 8, 9, 10, 11, 12]));

  // Falhar no ataque de frente ao banquete: quem é forte sai muito ferido (e morre se já chegou
  // machucado); quem é fraco morre na hora.
  const FORCA_PARA_ESCAPAR = 7;
  function falharDeFrente(f, causa, texto) {
    if (f.s.attrs.forca < FORCA_PARA_ESCAPAR) { f.morrer(causa); return texto; }
    f.ferir(60, causa);
    return `${texto} Você foge de mãos vazias, com um corte fundo.`;
  }
  function receberBolsa(f) {
    f.curar(35); f.agua(60); f.comida(60); f.item('remédio'); f.item('lança');
  }

  function vencer(f, texto) {
    f.s.vivos = 1;
    if (f.s.aliado) f.s.flags.fimAliado = 'morreu';
    f.s.aliado = null;
    f.s.flags.venceu = true;
    f.s.fila = [idV(f.s, 'coroacao')];
    f.marcar('Venceu a 61ª edição', true);
    return texto + ' O hino toca. A arena é sua.';
  }

  // Os dois saem vivos: a aliança não acaba na arena.
  function vencerEmDupla(f, texto) {
    const s = f.s;
    const n = aliado(s);
    s.vivos = 2;
    s.flags.dupla = n;
    s.flags.fimAliado = 'dupla';
    s.aliado = null;
    s.flags.venceu = true;
    // Coroação própria: as outras falam de um vencedor só.
    s.fila = ['coroacaoDupla'];
    f.marcar('Venceu a 61ª edição', true);
    f.marcar(`Saiu da arena junto com ${n}`, true);
    return texto + ' A arena é dos dois.';
  }

  // Patrocínio mínimo para o país segurar os dois.
  const PUBLICO_DUPLA = 85;

  function epilogo(f, texto, desafio) {
    const s = f.s;
    if (desafio) { f.marcar('Desafiou a Cidadela na coroação', false); s.flags.desafiou = true; }
    // A vitória não encerra a história: começa a turnê, com o corpo já tratado.
    s.flags.tour = !desafio ? { vigia: 0, faisca: 0 } : s.patrocinio >= 60 ? { vigia: 2, faisca: 2 } : { vigia: 3, faisca: 1 };
    s.naArena = false;
    s.saude = 100; s.agua = 100; s.comida = 100;
    s.fila = [...PARADAS.map(([parada, lista]) => `turne_${parada}_${sortearInedito(f, `turne_${parada}`, lista.length)}`),
      `turne_fim_${sortearInedito(f, 'turne_fim', TURNE.CHAMADO.length)}`];
    return texto;
  }

  function duelo(f, attr, dif, bonus, texto, perda) {
    const s = f.s;
    let b = bonus;
    if (s.flags.apoio) b += 0.2;
    if (s.flags.iniciativa) b += 0.08;
    if (s.flags.favoritosFracos) b += 0.1;
    if (s.flags.rivalForte) b -= 0.15;
    if (s.flags.marcado) b -= 0.05;
    if (s.flags.promessa) b += 0.05;
    if (f.tem('lança')) b += 0.12; else if (!f.tem('faca')) b -= 0.15;
    if (f.teste(attr, dif, b)) {
      // Só para quem entrou jurando proteger (ou jurou a quem está ao lado): é um final raro.
      if (s.aliado && s.flags.apoio && (s.flags.objetivo === 'proteger' || s.flags.jurou) && s.patrocinio >= PUBLICO_DUPLA) {
        s.vivos = 2;
        s.fila = ['doisVivos'];
        return texto + ' O rival cai. Vocês dois continuam de pé, e o hino não toca.';
      }
      if (s.aliado) {
        const n = aliado(s);
        s.aliado = null;
        s.flags.fimAliado = 'salvou';
        texto += ` O rival cai, mas ${n} também: recebeu o último golpe. Só resta você.`;
      }
      return vencer(f, texto);
    }
    const motivo = porQuePerdeu(f, attr, dif);
    f.marcar(motivo, false);
    f.morrer(`${rivalFinal(s)} venceu o último duelo.`);
    return perda;
  }

  // O que mais atrapalhou no duelo, do mais ao menos evidente.
  function porQuePerdeu(f, attr, dif) {
    const s = f.s;
    const q = attr === 'forca' ? 'força' : 'agilidade';
    if (!f.tem('lança') && !f.tem('faca')) return 'Lutar sem arma custou o duelo.';
    if (s.saude < 40) return 'Os ferimentos acumulados tiraram a sua velocidade.';
    if (s.agua < 30 || s.comida < 30) return 'Sede e fome pesaram nos seus braços.';
    if (s.flags.rivalForte) return 'A proteção ganha na convocação segurou o seu melhor golpe.';
    if (s.attrs[attr] <= dif - 4) return `O golpe escolhido pedia mais ${q} do que você tinha.`;
    return 'Foi por muito pouco: o duelo podia ter ido para qualquer lado.';
  }

  function faseArena(s) { return `Arena · Dia ${s.dia}`; }
  function faseNoite(s) { return `Arena · Noite ${s.dia}`; }

  const DIURNOS = ['incendio', 'vespas', 'ferido', 'suprimentos', 'nevoa', 'feras', 'armadilha', 'chamado', 'pomar'];

  const NOITES = ['noiteAbrigo', 'noiteRuido', 'noiteHino', 'noiteFrio', 'noiteVozes', 'noiteFogueira', 'noiteChuva', 'noiteFebre', 'noiteVigia'];
  const ACAO = ['confronto', 'perseguicao', 'emboscada', 'ladrao', 'resgate', 'ponte', 'rede', 'gruta'];
  const SEDE = ['sede', 'sede2', 'sede3'];
  const FOME = ['fome', 'fome2', 'fome3'];

  const doGrupo = (s, grupo) => arena(s)[grupo].map((e, k) => `arena_${arena(s).id}_${grupo}${k}`);
  const gruposDa = (s) => (arena(s).sede
    ? { sede: doGrupo(s, 'sede'), fome: doGrupo(s, 'fome'), acao: doGrupo(s, 'acao'), noites: [...doGrupo(s, 'noites'), 'noiteVigia', 'noiteFebre'] }
    : { sede: SEDE, fome: FOME, acao: ACAO, noites: NOITES });

  // Sorteia uma cena ainda não vista; quando o grupo acaba, evita só a última.
  function inedita(f, grupo) {
    const s = f.s;
    let livres = grupo.filter((id) => !s.usados.includes(id));
    if (!livres.length) livres = grupo.filter((id) => id !== s.usados.filter((u) => grupo.includes(u)).pop());
    const id = f.um(menosVistos(s, 'arena', livres));
    memorizar(s, 'arena', id);
    s.usados.push(id);
    return id;
  }

  // Chamado uma vez, na criação do personagem.
  function preparar(f) {
    const s = f.s;
    const d = DISTRITOS[s.distrito];
    for (const [nome, n] of Object.entries(d.bonus)) f.attr(nome, n);
    f.pat(d.pat);
    if (d.saber) f.aprender(d.saber);
    for (const efeito of [IDADES[s.idade], PORTES[s.porte]]) {
      for (const [nome, n] of Object.entries(efeito.attrs)) f.attr(nome, n);
    }
    f.pat(IDADES[s.idade].pat);
    if (carreirista(s)) f.attr('forca', 1);
    const d2 = s.distrito;
    // Quem já jogou viu as situações originais: as novas vêm primeiro.
    const veterano = !!s.vistos.edicao;
    const historia = HISTORIAS[d2];
    const outro = s.sexo === 'f' ? 'm' : 'f';
    const [nome, quem] = historia.pares[outro][sortearInedito(f, `par${d2}${outro}`, historia.pares[outro].length)];
    // Quem joga pode dar nome ao par; o resto da história dele continua sorteado.
    s.par = { nome: s.nomePar || nome, quem };
    s.flags.var = {
      sorteio: sortearInedito(f, 'sorteio', COMUNS.sorteio.length),
      praca: sortearInedito(f, `praca${d2}`, historia.pracas.length),
      vol: sortearInedito(f, 'voluntario', COMUNS.voluntariar.length),
      parado: sortearInedito(f, 'parado', COMUNS.parado.length),
      gesto: sortearInedito(f, `gesto${d2}`, historia.gestos.length),
      despedidaTexto: sortearInedito(f, 'despedidaTexto', COMUNS.despedidaTexto.length),
      comum: sortearInedito(f, 'comum', COMUNS.despedida.length),
      despedida: [0, 1].map(() => sortearInedito(f, `despedida${d2}`, historia.despedida.length)),
    };
    const sorteia = (grupo, total) => sortearInedito(f, grupo, total);
    // Os aliados nunca são do seu distrito, nem os dois do mesmo (cada distrito manda um por sexo).
    const esp = (i) => DUPLA.especialidade({ aliado: { id: 'a' + i } });
    const deCasa = DUPLA.especialidade({ distrito: s.distrito, aliado: { id: 'par' } });
    const convidar = () => {
      const livres = ELENCO.ALIADOS.map((x, i) => i).filter((i) => ELENCO.ALIADOS[i][1] !== s.distrito && !escolhidos.some((e) => ELENCO.ALIADOS[e][1] === ELENCO.ALIADOS[i][1]) && esp(i) !== deCasa && !escolhidos.some((e) => esp(e) === esp(i)));
      const i = f.um(menosVistos(s, 'aliado', livres));
      memorizar(s, 'aliado', i);
      return i;
    };
    const escolhidos = [];
    escolhidos.push(convidar());
    escolhidos.push(convidar());
    const dias = Object.keys(CAPITAL.TREINO);
    const inicioDoGrupo = (k) => dias.slice(0, k).reduce((n, g) => n + CAPITAL.TREINO[g].length, 0);
    s.flags.elenco = {
      intro: sorteia(`intro${d2}`, ELENCO.MENTORES[d2].intro.length),
      a: sorteia('rivalA', ELENCO.RIVAIS_A.length),
      b: sorteia('rivalB', ELENCO.RIVAIS_B.length),
      arena: sorteia('edicao', ARENAS.length),
      aliados: escolhidos,
      convite: sorteia('convite', ELENCO.ALIANCA_TEXTO.length),
      dia1: sorteia('dia1', PRIMEIRO_DIA.length),
      trem: Object.fromEntries(Object.entries(CAPITAL.TREM).map(([g, lista]) => [g, sorteia(`trem_${g}`, lista.length)])),
      treino: [0, 1, 2].map(() => dias.map((g, k) => inicioDoGrupo(k) + sorteia(`treino_${g}`, CAPITAL.TREINO[g].length))),
      seguro: sorteia('seguro', CAPITAL.AVALIACAO.seguro.length),
      ousado: sorteia('ousado', CAPITAL.AVALIACAO.ousado.length),
      discreto: sorteia('discreto', CAPITAL.AVALIACAO.discreto.length),
    };
    const situacao = (grupo, total) => {
      if (veterano && !s.vistos[`v_${grupo}`]) memorizar(s, `v_${grupo}`, 0);
      return sortearInedito(f, `v_${grupo}`, total);
    };
    s.flags.elenco.v = {};
    for (const [base, lista] of Object.entries({ objetivo: VAR.OBJETIVO, desfile: VAR.DESFILE, entrevista1: VAR.E1, entrevista2: VAR.E2, entrevista3: VAR.E3,
      vespera: VAR.VESPERA, banquete: VAR.BANQUETE, finalCerco: VAR.CERCO, finalAliado: VAR.FINAL_ALIADO, finalLuta: VAR.FINAL_LUTA, coroacao: VAR.COROACAO })) {
      s.flags.elenco.v[base] = situacao(base, lista.length + 1);
    }
    // A convocação não tem dia certo.
    s.flags.elenco.diaBanquete = 3 + situacao('diaBanquete', 3);
    const inicio = `pre_${d2}_${sortearInedito(f, `pre${d2}`, historia.antes.length)}`;
    s.fila = [inicio, 'colheita', 'despedida', 'trem', 'objetivo', 'desfile', 'treino1', 'treino2', 'treino3', 'alianca', 'avaliacao',
      'entrevista1', 'entrevista2', 'entrevista3', 'vespera', 'plataforma', 'cornucopia'].map((id) => idV(s, id));
  }

  function anunciarEx(f) {
    const nome = f.s.flags.exAliado;
    if (!nome) return;
    delete f.s.flags.exAliado;
    f.baixa();
    f.s.avisos.push(`O rosto de ${nome} apareceu no céu.`);
  }

  // Chamado quando a fila esvazia: monta o próximo dia na arena ou a final.
  function proximas(f) {
    const s = f.s;
    s.naArena = true;
    if (s.aliado) { s.flags.nomeAliado = aliado(s); s.flags.parAliado = s.aliado.id === 'par'; }
    if (s.vivos <= 3 || s.dia >= 7) {
      const sobram = s.aliado ? 3 : 2;
      s.avisos = [];
      anunciarEx(f);
      if (s.vivos > sobram) s.avisos.push(`Os Diretores fecham o cerco. Canhões em uma só noite: ${s.vivos - sobram}.`);
      s.vivos = sobram;
      s.fila = [...(s.aliado ? [idV(s, 'finalAliado')] : []), arena(s).cerco ? `arena_${arena(s).id}_cerco` : idV(s, 'finalCerco'), idV(s, 'finalLuta')];
      return;
    }
    s.dia++;
    s.avisos = [];
    anunciarEx(f);
    if (s.dia > 1) {
      f.agua(-Math.round(27 * PORTES[s.porte].gasto * (arena(s).gastoAgua || 1)));
      f.comida(-Math.round(18 * PORTES[s.porte].gasto));
      ajudaDiaria(f);
      if (s.agua === 0) { f.ferir(30, 'Morreu de sede.'); s.avisos.push('A desidratação está te matando.'); }
      if (s.comida === 0) { f.ferir(15, 'A fome venceu.'); s.avisos.push('Seu corpo está consumindo a si mesmo.'); }
      if (s.agua > 50 && s.comida > 50) f.curar(6);
      if (s.fim) return;
      const mortes = Math.min(s.vivos - (s.aliado ? 4 : 3), 1 + (f.chance(0.5) ? 1 : 0));
      if (mortes > 0) { f.baixa(mortes); s.avisos.push(mortes === 1 ? 'Um canhão soou durante a noite.' : `${mortes} canhões soaram desde ontem.`); }
      if (!s.flags.titoMorto && !s.flags.opalaMorta && s.dia >= 5 && f.chance(0.12)) { s.flags.titoMorto = true; s.avisos.push('O rosto de Tito apareceu no céu.'); }
    }
    presentear(f);

    const fila = [];
    const grupos = gruposDa(s);
    if (s.agua <= 55) fila.push(inedita(f, grupos.sede));
    else if (s.comida <= 55) fila.push(inedita(f, grupos.fome));
    // Um confronto na maioria dos dias; o dia 1 e o do banquete já têm o seu.
    const diaB = s.flags.elenco.diaBanquete || 4;
    if (s.dia > 1 && s.dia !== diaB) { fila.push(inedita(f, grupos.acao)); escolherManobra(f); }
    if (s.dia === diaB) fila.push(idV(s, 'banquete'));
    else if (s.dia === (diaB === 3 ? 4 : 3) && s.flags.afronta) fila.push(arena(s).revide ? `arena_${arena(s).id}_revide` : 'revide');
    // Dias 1, 2, 5 e 6 são da arena; os dias 3 e 7 trazem os acontecimentos comuns.
    else if (arena(s).sede || [1, 2, 5, 6].includes(s.dia)) fila.push(inedita(f, arena(s).eventos.map((e, k) => `arena_${arena(s).id}_${k}`)));
    else {
      const livres = DIURNOS.filter((id) => !s.usados.includes(id) && (id !== 'chamado' || s.aliado));
      if (livres.length) { const id = f.um(menosVistos(s, 'arena', livres)); memorizar(s, 'arena', id); s.usados.push(id); fila.push(id); }
    }
    const momento = !fila.includes('chamado') && momentoDoDia(f);
    if (momento) fila.push(momento);
    // Nenhuma noite se repete na mesma partida.
    const noites = grupos.noites.filter((id) => (id !== 'noiteVigia' || s.aliado) && (id !== 'noiteFebre' || s.saude < 70));
    fila.push(inedita(f, noites));
    s.fila = fila;
  }

  // A especialidade rende a cada dia, enquanto quem está com você não estiver ferido.
  function ajudaDiaria(f) {
    const s = f.s;
    if (!s.aliado) return;
    // Dois dias de repouso e o ferimento do aliado fecha sozinho.
    if (s.flags.aliadoFerido && s.dia - s.flags.aliadoFerido >= 2) delete s.flags.aliadoFerido;
    if (s.flags.aliadoFerido) return;
    const esp = DUPLA.especialidade(s);
    if (esp === 'agua') f.agua(10);
    if (esp === 'cura' && s.saude < 70) f.curar(8);
    if (esp === 'vigia') f.curar(4);
  }

  function momentoDoDia(f) {
    const s = f.s;
    if (!s.aliado) return null;
    const esp = DUPLA.especialidade(s);
    const livres = DUPLA.MOMENTOS.filter((m) => (!m.esp || m.esp === esp) && (!m.se || m.se(s)) && !s.usados.includes(`dupla_${m.id}`))
      .map((m) => `dupla_${m.id}`);
    if (!livres.length) return null;
    // Um ferimento não espera.
    const id = livres.includes('dupla_ferida') ? 'dupla_ferida' : f.um(menosVistos(s, 'momento', livres));
    memorizar(s, 'momento', id);
    s.usados.push(id);
    return id;
  }

  // Paraquedas de patrocinador: só desce se há necessidade, e cada presente gasta apoio.
  function presentear(f) {
    const s = f.s;
    let presente = null;
    if (s.saude <= 55) presente = 'remedio';
    else if (s.agua <= 35) presente = 'agua';
    else if (s.comida <= 35) presente = 'comida';
    if (!presente || s.patrocinio < 25) return;
    // Quanto mais tarde, mais caro o presente.
    const chance = (s.patrocinio - s.dia * 3 + (s.flags.mentorRespeita ? 15 : 0) + (s.flags.voluntario ? 12 : 0)) / 100;
    if (!f.chance(chance)) return;
    if (presente === 'remedio') { f.curar(35); s.avisos.push('Um paraquedas prateado: pomada da Cidadela. Seus patrocinadores não te esqueceram.'); }
    if (presente === 'agua') { f.agua(55); s.avisos.push('Um paraquedas prateado traz um cantil cheio.'); }
    if (presente === 'comida') { f.comida(55); s.avisos.push('Um paraquedas prateado traz pão ainda morno.'); }
    // Cada presente sai mais caro que o anterior (14, 22, 30...), como nas dádivas dos livros.
    f.pat(-14 - 8 * (s.flags.presentes || 0));
    s.flags.presentes = (s.flags.presentes || 0) + 1;
    f.marcar('Um patrocinador te socorreu', true);
  }

  // Peso de cada distrito nos testes da arena, medido em simulação: os que treinam para os Jogos (1, 2 e 4)
  // têm de sair na frente, como na história.
  const VANTAGEM = [0, 0.095, 0.03, -0.095, 0.012, -0.02, -0.085, -0.03, 0.015, 0.01, 0.005, -0.087, 0];
  const DESCONTO = 0.54;

  // Quanto o que foi feito antes do gongo ajuda (ou atrapalha) em cada teste na arena.
  function preparo(s) {
    const fl = s.flags;
    const p = (s.patrocinio - 50) * 0.004
      + (s.saberes.length - 2) * 0.07
      + ((s.nota || 6) - 7) * 0.02
      + (fl.coerente || 0) * 0.08
      + (s.aliado ? 0.04 : 0)
      + (fl.descansado ? 0.06 : 0)
      + (fl.mentorRespeita ? 0.05 : 0);
    // O desconto fixo mantém o jogo difícil mesmo para quem se preparou bem.
    return Math.max(-0.4, Math.min(0.2, p)) - DESCONTO + IDADES[s.idade].corpo + VANTAGEM[s.distrito];
  }

  const REFERENCIA = -1.076;

  // Cotação: parte de 1 em 24, como na história, e sobe ou desce com o preparo. Os pesos foram medidos
  // em partidas simuladas; indica se você melhorou ou piorou, não é a probabilidade exata.
  function cotacao(s) {
    if (s.fim) return s.fim.venceu ? 1 : 0;
    if (s.flags.venceu) return 1;
    const soma = Object.values(s.attrs).reduce((a, b) => a + b, 0);
    const delta = 2.98 * preparo(s) + 0.8 * (soma - 20) / 10 + 1.6 * s.saude / 100 + 1.58 * s.itens.length / 3 - (s.naArena ? 1.02 : 0) - REFERENCIA;
    const chance = 1 / (1 + (s.vivos - 1) * Math.exp(-delta));
    return Math.max(0.005, Math.min(0.85, chance));
  }

  HISTORIAS.forEach((h, d) => {
    if (!h) return;
    h.antes.forEach((c, k) => {
      cenas[`pre_${d}_${k}`] = {
        fase: `Setor ${d} · Antes da Chamada`,
        titulo: c.t,
        texto: c.x,
        opcoes: c.o.map((o) => opcao(o)),
      };
    });
  });

  const cenaDe = (e, fase) => ({
    fase,
    titulo: e.t,
    // "Tito ou Opala": quem sobrou entre os favoritos.
    texto: (s) => e.x.replace('Tito ou Opala', rivalFinal(s)),
    opcoes: e.o.map((o) => opcao(o)),
  });
  ARENAS.forEach((a) => {
    const nova = (chave, e, fase = faseArena) => { cenas[`arena_${a.id}_${chave}`] = cenaDe(e, fase); };
    a.eventos.forEach((e, k) => nova(k, e));
    for (const grupo of ['sede', 'fome', 'acao']) (a[grupo] || []).forEach((e, k) => nova(grupo + k, e));
    (a.noites || []).forEach((e, k) => nova('noites' + k, e, faseNoite));
    if (a.revide) nova('revide', a.revide);
    if (a.cerco) nova('cerco', a.cerco, 'Arena · Final');
  });

  // ───────── A vida em dupla ─────────
  // Muda a confiança; se acabar, a outra pessoa vai embora.
  function confiar(f, n) {
    const a = f.s.aliado;
    a.lealdade = Math.min(6, a.lealdade + n);
    if (a.lealdade > 0) return;
    f.marcar('{a} desfez a aliança', false);
    desfazer(f);
    f.s.avisos.push(DUPLA.PARTIU);
  }

  function noMomento(o) {
    return { r: o.r, d: o.d, f: (f) => {
      const s = f.s;
      if (o.trata) {
        const sabe = f.sabe('medicina') || DUPLA.especialidade(s) === 'cura';
        const ok = sabe || f.tem('remédio') || f.teste('sobrevivencia', 6);
        if (ok && !sabe) f.gastar('remédio');
        if (ok) delete s.flags.aliadoFerido;
        confiar(f, ok ? 2 : 1);
        return ok ? o.txt : o.falha;
      }
      const ok = !o.teste || f.teste(...o.teste);
      if (ok) {
        if (o.agua) f.agua(o.agua);
        if (o.comida) f.comida(o.comida);
        if (o.pat) f.pat(o.pat);
        if (o.cura) f.curar(o.cura);
        if (o.forca) f.attr('forca', o.forca);
        if (o.flag) s.flags[o.flag] = true;
      } else if (o.fere) f.ferir(o.fere, 'Não resistiu aos ferimentos.');
      if (o.conf) confiar(f, o.conf);
      return ok ? o.txt : o.falha;
    } };
  }

  DUPLA.MOMENTOS.forEach((m) => {
    cenas[`dupla_${m.id}`] = {
      fase: faseArena,
      titulo: m.t,
      texto: m.x,
      exige: (s) => !!s.aliado && (!m.se || m.se(s)),
      opcoes: m.o.map(noMomento),
    };
  });

  // Em todo confronto dá para agir em dupla: a confiança decide.
  const emDupla = {
    r: (s) => manobra(s).r, d: DUPLA.DUPLA.d, se: (s) => !!s.aliado,
    f: (f) => {
      const s = f.s;
      const ferido = !!s.flags.aliadoFerido;
      const p = 0.25 + 0.1 * s.aliado.lealdade + (DUPLA.especialidade(s) === 'luta' ? 0.15 : 0) - (ferido ? 0.15 : 0);
      const m = manobra(s);
      if (f.chance(Math.max(0.15, Math.min(0.8, p)))) { f.pat(4); confiar(f, 1); return m.certo; }
      if (s.aliado.lealdade <= 1) { f.marcar('{a} fugiu na hora do perigo', false); desfazer(f); f.ferir(30, DUPLA.CAUSA); return m.fugiu; }
      if (ferido) { f.marcar('Perdeu {a} lutando em dupla', false); perderAliado(f); return m.morreu; }
      s.flags.aliadoFerido = Math.max(1, s.dia);
      f.ferir(18, DUPLA.CAUSA);
      return m.ferido;
    },
  };
  // Nas cenas de oportunidade (saque, emboscada) não há do que se defender: ali a opção não aparece.
  const OPORTUNIDADE = ['ladrao', 'emboscada', 'rede', 'arena_deserto_acao2', 'arena_deserto_acao3'];
  [...ACAO, ...ARENAS.flatMap((a) => (a.acao || []).map((e, k) => `arena_${a.id}_acao${k}`))]
    .filter((id) => !OPORTUNIDADE.includes(id))
    .forEach((id) => cenas[id].opcoes.push(emDupla));

  // ───────── Situações alternativas ─────────
  // A cena original é a de número 0; as outras ganham "~número" no nome.
  const idV = (s, base) => { const k = s.flags.elenco.v?.[base]; return k ? `${base}~${k}` : base; };
  const preencher = (s, t) => t.replace(/\{par\}/g, s.par.nome).replace(/\{nome\}/g, () => s.nome).replace(/\{nota\}/g, s.nota)
    .replace(/\{d\}/g, s.distrito).replace(/\{r\}/g, rivalFinal(s)).replace(/\{a\}/g, () => aliado(s) || s.flags.nomeAliado || '');
  const SEM_ROMANCE = {
    '"O jeito que alguém aqui me olhou."': '"Saber que não vim só."',
    '"Não reparei. Meus olhos estavam em outra pessoa."': '"Não reparei. Eu estava cuidando de alguém."',
    '"Eu arranjava desculpa para cruzar com alguém."': '"Sempre acabava ajudando alguém da vizinhança."',
    '"Aqui está quem eu amo. Torçam pelos dois."': '"Veio alguém de casa comigo. Torçam pelos dois."',
    'Um coro de assobios.': 'Um "ah" comprido atravessa o auditório.',
    'Todo o auditório já escolheu quem é, e olha para {par}.': 'O auditório se derrete.',
  };
  const reagir = (s, t) => (jovem(s) && SEM_ROMANCE[t]) || t;
  const tx = (t) => (s) => preencher(s, (jovem(s) && SEM_ROMANCE[t]) || t);
  const variantes = (base, lista, montar) => lista.forEach((v, k) => {
    const original = cenas[base];
    cenas[`${base}~${k + 1}`] = {
      fase: original.fase,
      titulo: v.t || original.titulo,
      texto: tx(v.x),
      opcoes: montar(v, original.opcoes, k),
    };
  });
  // Opção que muda o estado e responde com um texto.
  const op = (r, d, f, se) => ({ r: tx(r), d, se, f: (jogo) => preencher(jogo.s, f(jogo)) });

  const OBJETIVOS = [['voltar', 'Instinto', (f) => f.attr('agilidade', 1)], ['proteger', 'Lealdade', (f) => f.attr('carisma', 1)], ['recado', 'Desafio', (f) => f.pat(5)]];
  variantes('objetivo', VAR.OBJETIVO, (v) => v.o.map(([r, texto], i) => {
    const [objetivo, d, efeito] = OBJETIVOS[i];
    return op(r, d, (f) => { f.s.flags.objetivo = objetivo; efeito(f); return texto; });
  }));

  const CARRUAGEM = [['simpatico', 'Encantador', 10], ['letal', 'Perigoso', 7], ['romantico', estiloDeAfeto, 12], ['misterioso', 'Misterioso', 5]];
  variantes('desfile', VAR.DESFILE, (v) => v.o.map(([r, texto], i) => {
    const [persona, d, pat] = CARRUAGEM[i];
    return op(r, d, (f) => {
      f.s.flags.persona = persona; f.pat(pat);
      if (persona === 'romantico') f.s.flags.parPerto = true;
      if (persona === 'misterioso') f.attr('furtividade', 1);
      return texto;
    });
  }));

  const ESTILOS = [['simpatico', 'Encantador'], ['letal', 'Perigoso'], ['misterioso', 'Misterioso'], ['romantico', estiloDeAfeto]];
  const CONTEXTO = {
    nota: (s) => s.nota >= 9, carreira: carreirista, saber: (s) => s.saberes.includes('plantas'),
    mentor: (s) => !!s.flags.mentorRespeita, marcado: (s) => !!s.flags.marcado,
  };
  const VOLUNTARIO = ['"Subi naquele palco porque quis."', '"Eu escolhi estar aqui."', '"Ninguém me empurrou escada acima."', '"Meu nome nem estava no papel."', '"Levantei a mão, lembra?"'];
  const LEMBRANCA = ['Tirar do bolso {l} e mostrar à lente', 'Apertar {l} na mão, sem contar a história', 'Beijar {l} e guardar de novo', 'Erguer {l} por um instante', 'Olhar para {l} e não dizer nada'];
  variantes('entrevista1', VAR.E1, (v, base, k) => {
    const [r, d, quando, reacao] = v.c;
    return [
      op(r, d, (f) => { f.pat(6); return responder(f, f.s.flags.persona || 'simpatico', reacao); }, CONTEXTO[quando]),
      ...v.o.map(([resposta, reage], i) => op(resposta, ESTILOS[i][1], (f) => responder(f, ESTILOS[i][0], reagir(f.s, reage)))),
      op(VOLUNTARIO[k], 'Você se ofereceu: combina com a imagem que já mostrou', (f) => { f.pat(6); return responder(f, f.s.flags.persona || 'simpatico', 'O auditório reconhece a coragem.'); }, (s) => !!s.flags.voluntario),
    ];
  });
  variantes('entrevista2', VAR.E2, (v, base, k) => [
    ...v.o.map(([r, reacao], i) => op(r, ESTILOS[i][1], (f) => {
      if (ESTILOS[i][0] === 'romantico') { f.s.flags.parPerto = true; if (f.s.aliado?.id === 'par') f.s.aliado.lealdade++; }
      return responder(f, ESTILOS[i][0], reagir(f.s, reacao));
    })),
    // A lembrança trazida de casa continua valendo em qualquer pergunta.
    { r: (s) => LEMBRANCA[k].replace('{l}', s.flags.lembranca), d: 'Misterioso', se: (s) => !!s.flags.lembranca,
      f: (f) => { f.pat(5); return responder(f, 'misterioso', 'A câmera fecha no que está na sua mão.'); } },
  ]);
  variantes('entrevista3', VAR.E3, (v) => v.o.map((r, i) => op(r, ESTILOS[i][1], (f) => fecharEntrevista(f, ESTILOS[i][0]))));

  variantes('vespera', VAR.VESPERA, (v) => {
    const [descanso, dicaD, acorda] = v.rest;
    const [risco, dicaR, fresta, pego] = v.risk;
    const [junto, sozinho, perto, visto] = v.bond;
    return [
      op(descanso, dicaD, (f) => { f.s.flags.descansado = true; f.attr('agilidade', 1); return acorda; }),
      op(risco, dicaR, (f) => {
        if (f.teste('furtividade', 5)) { f.aprender('rival'); return `${fresta} ${rivalA(f.s).espiar}`; }
        f.s.flags.marcado = true; f.pat(-3); return pego;
      }),
      { r: (s) => preencher(s, s.aliado ? junto : sozinho), d: (s) => (s.aliado ? 'Fortalece a aliança' : 'As câmeras podem notar'),
        f: (f) => { if (f.s.aliado) { f.s.aliado.lealdade++; return preencher(f.s, perto); } f.pat(3); return visto; } },
    ];
  });

  variantes('banquete', VAR.BANQUETE, (v) => {
    const [r0, d0, attr, ok0, falha0, causa0] = v.o[0];
    const [r1, d1, ok1, causa1, falha1] = v.o[1];
    const [r2, d2, ficou] = v.o[2];
    return [
      op(r0, d0, (f) => {
        if (f.teste(attr, 6, discricao(f.s))) { receberBolsa(f); return ok0; }
        f.ferir(45, causa0); if (!f.s.fim) receberBolsa(f); return falha0;
      }),
      op(r1, d1, (f) => {
        if (f.teste('forca', f.tem('lança') ? 6 : 8)) { receberBolsa(f); f.baixa(); f.pat(15); return ok1; }
        return falharDeFrente(f, causa1, falha1);
      }),
      op(r2, d2, (f) => { f.baixa(2); f.s.flags.rivalForte = true; f.pat(-8); return ficou; }),
    ];
  });

  variantes('finalCerco', VAR.CERCO, (v, base) => {
    const [r0, ok0, nao0] = v.o[0];
    const [r1, ok1, nao1] = v.o[1];
    const [r2, direto] = v.o[2];
    return [
      op(r0, base[0].d, (f) => { if (f.sabe('armadilhas') || f.teste('sobrevivencia', 7)) { f.s.flags.preparado = true; return ok0; } return nao0; }),
      op(r1, base[1].d, (f) => { if (f.sabe('medicina') || f.tem('remédio')) { f.curar(30); f.gastar('remédio'); return ok1; } f.curar(5); return nao1; }),
      op(r2, base[2].d, (f) => { f.s.flags.iniciativa = true; f.agua(-10); return direto; }),
    ];
  });

  variantes('finalAliado', VAR.FINAL_ALIADO, (v) => {
    const [r0, d0, vaia, frio] = v.o[0];
    const [r1, d1, vamos, causa, golpeou] = v.o[1];
    const [r2, d2, longe] = v.o[2];
    // O nome é preenchido antes de a aliança acabar.
    const antes = (r, d, f) => ({ r: tx(r), d, f: (jogo) => f(jogo, aliado(jogo.s), (t) => preencher(jogo.s, t)) });
    return [
      antes(r0, d0, (f, n, p) => {
        const fiel = f.s.aliado.lealdade >= 3; const texto = p(fiel ? vaia : frio);
        perderAliado(f); f.s.flags.fimAliado = 'traiu'; f.pat(fiel ? -25 : 5);
        if (f.s.flags.jurou) { f.pat(-10); f.marcar('Quebrou a palavra dada a {a}', false); }
        if (!f.teste('forca', 4)) f.ferir(30, 'O golpe foi revidado.');
        f.marcar(`Traiu ${n} no fim`, false); return texto;
      }),
      antes(r1, d1, (f, n, p) => {
        if (f.s.aliado.lealdade >= 3) { f.s.flags.apoio = true; return p(vamos); }
        const texto = p(golpeou); perderAliado(f); f.s.flags.fimAliado = 'atacou'; f.ferir(40, causa); return texto;
      }),
      antes(r2, d2, (f, n, p) => { const texto = p(longe); perderAliado(f); f.s.flags.fimAliado = 'separou'; return texto; }),
    ];
  });

  VAR.FINAL_LUTA.forEach((v, k) => {
    const base = cenas.finalLuta.opcoes;
    const [win, causa, falha] = v.apelar.slice(2);
    cenas[`finalLuta~${k + 1}`] = {
      fase: cenas.finalLuta.fase,
      titulo: v.t,
      texto: (s) => preencher(s, v.x) + (s.flags.favoritosFracos ? ' A fome aparece no rosto do outro lado.' : '') + (s.flags.rivalForte ? ' O equipamento novo brilha no corpo de quem te enfrenta.' : ''),
      opcoes: [
        base[0],
        op(v.frente[0], v.frente[1], (f) => duelo(f, 'forca', 9, -0.05, preencher(f.s, v.frente[2]), preencher(f.s, v.frente[3]))),
        op(v.armadilha[0], 'Só se preparou o terreno', (f) => duelo(f, 'agilidade', 6, 0.05, preencher(f.s, v.armadilha[1]), preencher(f.s, v.armadilha[2])), (s) => s.flags.preparado),
        op(v.cansar[0], v.cansar[1], (f) => duelo(f, 'agilidade', 9, -0.05, preencher(f.s, v.cansar[2]), preencher(f.s, v.cansar[3]))),
        op(v.apelar[0], v.apelar[1], (f) => {
          if (f.s.patrocinio >= 85 && f.teste('carisma', 7)) return vencer(f, preencher(f.s, win));
          f.morrer(preencher(f.s, causa)); return falha;
        }),
      ],
    };
  });

  variantes('coroacao', VAR.COROACAO, (v) => {
    const [r0, d0, roteiro] = v.o[0];
    const [r1, d1, bom, ruim] = v.o[1];
    const [r2, d2, promessa] = v.o[2];
    return [
      op(r0, d0, (f) => epilogo(f, roteiro)),
      op(r1, d1, (f) => epilogo(f, f.s.patrocinio >= 60 ? bom : ruim, true)),
      op(r2, d2, (f) => epilogo(f, promessa), (s) => s.flags.promessa),
    ];
  });

  // Manobras em dupla: as da especialidade, as de qualquer um e a do terreno.
  const manobra = (s) => {
    const [grupo, k] = (s.flags.manobra || '').split(':');
    const m = k === undefined ? VAR.MANOBRAS[grupo] : VAR.MANOBRAS[grupo]?.[k];
    return m || DUPLA.DUPLA;
  };
  function escolherManobra(f) {
    const s = f.s;
    if (!s.aliado) return;
    const esp = DUPLA.especialidade(s);
    // No deserto não há água nem lama para quem entende de água.
    const proprias = arena(s).sede && esp === 'agua' ? [] : [`${esp}:0`, `${esp}:1`];
    const livres = [...proprias, 'geral:0', 'geral:1', arena(s).id];
    s.flags.manobra = f.um(menosVistos(s, 'manobra', livres));
    memorizar(s, 'manobra', s.flags.manobra);
  }

  // ───────── Turnê da Vitória ─────────
  const PARADAS = [['casa', TURNE.CASA], ['presidente', TURNE.PRESIDENTE], ['distrito', TURNE.DISTRITO], ['discurso', TURNE.DISCURSO], ['festa', TURNE.FESTA]];
  const faseTurne = (n) => `Volta da Vitória · ${n} de ${PARADAS.length + 1}`;
  // O que se diz antes de cada parada depende do que você fez.
  const ABERTURA = {
    presidente: (s) => (s.flags.desafiou ? 'Depois do que você disse na coroação, o Presidente não deixa passar.' : 'O Presidente faz questão de ser lembrado.'),
    distrito: (s) => {
      if (!s.flags.nomeAliado) return TURNE.ALIANCA.nenhum;
      const fim = s.flags.fimAliado || 'morreu';
      const deCasa = s.flags.parAliado || (!s.nomePar && s.flags.nomeAliado === s.par.nome);
      return (deCasa ? TURNE.DE_CASA : TURNE.ALIANCA)[fim];
    },
    festa: (s) => (PERSONAS[s.flags.persona] ? `A Cidadela espera o personagem ${nomeDoEstilo(s, s.flags.persona)}.` : 'A Cidadela espera um espetáculo.'),
  };
  const DICAS = ['Protege os seus', 'A Cidadela anota', 'Depende do seu carisma'];

  function viajar(f, i, n) {
    const t = f.s.flags.tour;
    const antes = t.vigia;
    let certo = true;
    if (i === 0) t.vigia = Math.max(0, t.vigia - 1);
    else if (i === 1) { t.vigia += 2; t.faisca += 2; f.pat(-4); }
    else { certo = f.teste('carisma', 5); if (certo) t.faisca += 1; else t.vigia += 1; }
    return { certo, alerta: antes < 2 && t.vigia >= 2 ? ` ${TURNE.ALERTA[n]}` : '' };
  }

  PARADAS.forEach(([parada, lista], n) => lista.forEach((c, k) => {
    cenas[`turne_${parada}_${k}`] = {
      fase: faseTurne(n + 1),
      titulo: (s) => preencher(s, c.t),
      texto: (s) => preencher(s, [ABERTURA[parada]?.(s), c.x, n === 0 && s.flags.desafiou && TURNE.ALERTA[k]].filter(Boolean).join(' ')),
      opcoes: c.o.map(([r, ok, nao], i) => ({ r: (s) => preencher(s, r), d: DICAS[i], f: (f) => {
        const { certo, alerta } = viajar(f, i, n);
        return preencher(f.s, certo ? ok : nao) + alerta;
      } })),
    };
  }));

  const fechoDe = ({ vigia, faisca }) => (faisca >= 5 && vigia >= 5 ? 'chama' : vigia >= 4 ? 'preco' : faisca >= 3 ? 'brasa' : 'vitrine');
  const DIARIO_TURNE = { chama: ['Acendeu uma faísca na Volta', true], preco: ['A família pagou pela Volta', false], brasa: ['Deixou uma brasa nos setores', true], vitrine: ['Voltou como vitrine da Cidadela', false] };
  TURNE.CHAMADO.forEach((c, k) => {
    cenas[`turne_fim_${k}`] = {
      fase: faseTurne(PARADAS.length + 1),
      titulo: 'O próximo ano',
      texto: (s) => `${TURNE.FECHOS[fechoDe(s.flags.tour)]} ${c.x}`,
      opcoes: c.o.map(([r, resposta]) => ({ r, d: 'Encerrar a Volta', f: (f) => {
        const fecho = fechoDe(f.s.flags.tour);
        f.marcar(...DIARIO_TURNE[fecho]);
        f.s.fim = { venceu: true, causa: TURNE.FECHOS[fecho] };
        return resposta;
      } })),
    };
  });

  const api = { especialidade: DUPLA.especialidade, confianca: DUPLA.confianca, nomear, arena, mentor, rivalA, cenas, preparar, proximas, cotacao, preparo, DISTRITOS, ALIADOS, PORTES };
  api.variacoes = [...VARIACOES, ...DUPLA.linhas, ...VAR.linhas];
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.ConteudoTributo = api;
})(typeof window !== 'undefined' ? window : globalThis);
