// Interface: desenha o estado do motor. Todo texto entra por textContent (o nome é digitado pelo jogador).
(function () {
  'use strict';
  const conteudo = window.ConteudoTributo;
  const motor = window.Motor.criarMotor(conteudo);
  const tela = document.getElementById('tela');
  const CHAVE = 'ultimocanhao.partida';
  const CHAVE_PLACAR = 'ultimocanhao.placar';
  // O que já apareceu para esta pessoa, neste navegador.
  const CHAVE_VISTOS = 'ultimocanhao.vistos';
  let s = null;
  const T = window.Idioma.traduzir;

  const ler = (chave) => { try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; } };
  const gravar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* sem armazenamento: joga sem salvar */ } };
  const apagar = () => { try { localStorage.removeItem(CHAVE); } catch { /* idem */ } };

  // O que está salvo no navegador pode estar velho, incompleto ou mexido: só vale o que tem o formato certo.
  const objeto = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const lerPlacar = () => { const p = ler(CHAVE_PLACAR); return objeto(p) && Number.isFinite(p.partidas) && Number.isFinite(p.vitorias) ? p : null; };
  const lerVistos = () => { const v = ler(CHAVE_VISTOS); return objeto(v) ? v : {}; };
  function lerPartida() {
    const p = ler(CHAVE);
    const inteira = objeto(p) && p.versao === 7 && typeof p.nome === 'string'
      && [p.attrs, p.flags, p.vistos, p.vk].every(objeto)
      && [p.fila, p.itens, p.saberes, p.diario, p.avisos].every(Array.isArray)
      && !!conteudo.DISTRITOS[p.distrito]
      && (objeto(p.fim) || !!conteudo.cenas[p.cena]);
    return inteira ? p : null;
  }

  function el(tag, attrs = {}, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    if (n.hasAttribute('placeholder')) n.setAttribute('placeholder', T(n.getAttribute('placeholder')));
    n.append(...filhos.filter((f) => f != null && f !== false).map((f) => (typeof f === 'string' ? T(f) : f)));
    return n;
  }

  function mostrar(...nos) {
    tela.replaceChildren(seletor(), ...nos);
    window.scrollTo(0, 0);
  }

  // A troca de idioma recarrega a página; a partida está salva e continua de onde parou.
  function seletor() {
    const caixa = el('div', { class: 'idiomas' });
    for (const [codigo, rotulo] of Object.entries(window.Idioma.disponiveis)) {
      caixa.append(el('button', { type: 'button', 'aria-pressed': String(codigo === window.Idioma.atual), onclick: () => window.Idioma.escolher(codigo) }, rotulo));
    }
    return caixa;
  }

  function inicio() {
    const salva = lerPartida();
    const placar = lerPlacar();
    mostrar(el('section', { class: 'cartao' },
      el('div', { class: 'rotulo' }, '61ª edição'),
      el('h1', {}, 'Último', el('span', {}, 'Canhão')),
      el('p', {}, 'Vinte e quatro entram na arena. Um sai. Cada escolha antes do gongo muda a sua chance, e uma só escolha errada lá dentro pode encerrar tudo.'),
      el('div', { class: 'papeis' },
        el('button', { type: 'button', class: 'principal', onclick: () => (placar ? criacao() : apresentacao()) },
          el('strong', {}, 'Entrar na Chamada'), el('small', {}, 'Sobreviva à arena'))),
      el('div', { class: 'linha' }, el('button', { type: 'button', onclick: apresentacao }, 'Como funciona')),
      salva && el('div', { class: 'linha' },
        el('button', { type: 'button', onclick: () => { s = salva; jogo(); } }, salva.fim ? `Ver o desfecho de ${salva.nome}` : `Continuar com ${salva.nome}`)),
      placar && el('p', { class: 'rotulo' }, `${placar.partidas} partidas · ${placar.vitorias} vitórias`)));
  }

  const APRESENTACAO = [
    ['A Chamada', 'Todo ano a Cidadela sorteia um menino e uma menina em cada um dos doze setores. Quem sai no sorteio, ou se oferece no lugar de alguém, vira competidor.'],
    ['A arena', 'Os 24 competidores são soltos num lugar vigiado por câmeras, e só um sai vivo. Cada tiro de canhão é uma morte.'],
    ['Antes dela', 'Há treino, avaliação e entrevista. Quem já venceu os Jogos orienta você. O que você aprende ali vale lá dentro.'],
    ['Patrocinadores', 'Gente rica que assiste. Se gostar de você, manda remédio, água e comida na arena. Escolha um jeito de se mostrar e mantenha: quem muda a cada hora perde apoio.'],
    ['Apostas', 'Em "1 em 12", quanto menor o segundo número, melhor a sua chance.'],
    ['As escolhas', 'A frase sob cada opção diz o que se pretende, não o que é seguro. Na arena, um erro pode matar.'],
    ['Quem é quem', 'Os Diretores comandam a arena. Os Guardiões vigiam os setores. Os favoritos são os rivais mais fortes, quase sempre treinados desde cedo.'],
  ];

  function apresentacao() {
    mostrar(el('section', { class: 'cartao' },
      el('h2', {}, 'Como funciona'),
      ...APRESENTACAO.map(([titulo, texto]) => el('p', {}, el('strong', {}, `${T(titulo)}. `), texto)),
      el('div', { class: 'linha' },
        el('button', { type: 'button', class: 'principal', onclick: criacao }, 'Criar competidor'),
        el('button', { type: 'button', onclick: inicio }, 'Voltar'))));
  }

  function criacao() {
    const nome = el('input', { required: true, maxlength: 24, placeholder: 'Nome do competidor', oninput: (e) => e.target.setCustomValidity('') });
    const distrito = el('select', {}, el('option', { value: 0 }, 'Sortear o setor'),
      ...conteudo.DISTRITOS.slice(1).map((d, i) => el('option', { value: i + 1 }, `Setor ${i + 1} · ${d.oficio}`)));
    const sexo = el('select', { required: true }, el('option', { value: '', disabled: true, selected: true }, 'Escolha o sexo'), el('option', { value: 'f' }, 'Feminino'), el('option', { value: 'm' }, 'Masculino'));
    // O par é sempre do outro sexo; o rótulo acompanha a escolha.
    const rotuloPar = () => T(sexo.value === 'f' ? 'Nome do seu par de setor, um menino (opcional)'
      : sexo.value === 'm' ? 'Nome do seu par de setor, uma menina (opcional)' : 'Nome do seu par de setor (opcional)');
    const textoPar = document.createTextNode(rotuloPar());
    const nomePar = el('input', { maxlength: 24, placeholder: 'Em branco, o jogo sorteia' });
    sexo.addEventListener('change', () => { textoPar.data = rotuloPar(); });
    const porte = el('select', {}, el('option', { value: '' }, 'Sortear o porte'), ...Object.entries(conteudo.PORTES).map(([k, p]) => el('option', { value: k }, p.rotulo)));
    const idade = el('select', {}, el('option', { value: 0 }, 'Sortear a idade'), ...[12, 13, 14, 15, 16, 17, 18].map((n) => el('option', { value: n }, `${n} anos`)));
    const form = el('form', {
      onsubmit: (e) => {
        e.preventDefault();
        if (!nome.value.trim()) {
          nome.setCustomValidity(T('Escreva um nome.'));
          nome.reportValidity();
          return;
        }
        // O que ficou em "Sortear" é decidido aqui.
        const [seed, a, c, d] = crypto.getRandomValues(new Uint32Array(4));
        s = motor.novo({
          nome: nome.value.trim(),
          distrito: Number(distrito.value) || 1 + (a % 12),
          sexo: sexo.value,
          idade: Number(idade.value) || 12 + (c % 7),
          porte: porte.value || Object.keys(conteudo.PORTES)[d % 3],
          // Sem os sinais que o jogo usa para preencher frases.
          nomePar: nomePar.value.replace(/[‹›{}]/g, '').trim(),
          seed,
          vistos: lerVistos(),
        });
        gravar(CHAVE_VISTOS, s.vistos);
        const p = lerPlacar() || { partidas: 0, vitorias: 0 };
        p.partidas++;
        gravar(CHAVE_PLACAR, p);
        s.relogio = { ultimo: Date.now(), ativo: 0 };
        gravar(CHAVE, s);
        contar('comecou');
        contar(`setor-${s.distrito}`);
        contar(`idade-${s.idade}`);
        jogo();
      },
    },
    el('label', {}, 'Nome', nome),
    el('label', {}, 'Setor (muda suas habilidades e a atenção dos patrocinadores)', distrito),
    el('label', {}, 'Sexo', sexo),
    el('label', {}, 'Idade', idade),
    el('label', {}, 'Porte', porte),
    el('label', {}, textoPar, nomePar),
    el('div', { class: 'linha' },
      el('button', { type: 'submit', class: 'principal' }, 'Ir para a Chamada'),
      el('button', { type: 'button', onclick: inicio }, 'Voltar')));
    mostrar(el('section', { class: 'cartao' }, el('h2', {}, 'Quem é você?'), form));
    nome.focus();
  }

  function barra(rotulo, valor, max = 100, alerta = true) {
    return el('div', { class: 'barra' + (alerta && valor / max <= 0.35 ? ' baixo' : '') },
      el('div', {}, el('span', {}, rotulo), el('span', {}, String(valor))),
      el('div', { class: 'trilho' }, el('i', { style: `width:${(valor / max) * 100}%` })));
  }

  const maiuscula = (x) => x[0].toUpperCase() + x.slice(1);

  function painel() {
    const c = motor.cotacao(s);
    const linha = (k, v) => el('p', {}, `${T(k)}: `, el('span', {}, v));
    const attrs = [['forca', 'Força'], ['agilidade', 'Agilidade'], ['sobrevivencia', 'Sobrevivência'], ['furtividade', 'Furtividade'], ['carisma', 'Carisma']];
    return el('aside', { class: 'cartao painel' },
      el('h3', {}, s.nome),
      el('p', {}, [`Setor ${s.distrito}`, `${s.idade} anos`, s.sexo === 'f' ? 'feminino' : 'masculino', `porte ${{ pequeno: 'pequeno', medio: 'médio', grande: 'grande' }[s.porte]}`].map(T).join(' · ')),
      el('p', { class: 'distrito' }, `${maiuscula(T(conteudo.DISTRITOS[s.distrito].oficio))}. ${T(conteudo.DISTRITOS[s.distrito].vida)}`),
      linha('Ponto forte', conteudo.DISTRITOS[s.distrito].forte),
      s.cena && !s.cena.startsWith('pre_') && !['colheita', 'despedida'].includes(s.cena) && linha('Mentoria', conteudo.mentor(s).nome),
      s.naArena && linha('Arena', conteudo.arena(s).nome),
      s.flags.tour && linha('A Cidadela', s.flags.tour.vigia >= 4 ? 'perdeu a paciência' : s.flags.tour.vigia >= 2 ? 'está de olho' : s.flags.desafiou ? 'ainda não esqueceu' : 'está satisfeita'),
      s.flags.tour && linha('Os setores', s.flags.tour.faisca >= 5 ? 'repetem os seus gestos' : s.flags.tour.faisca >= 3 ? 'começam a prestar atenção' : 'só assistem'),
      s.flags.voluntario && el('p', {}, el('span', {}, 'Voluntariado na Chamada')),
      !s.flags.tour && el('div', { class: 'cotacao' }, 'Chance nas apostas', el('b', {}, c === 0 ? 'nenhuma' : c >= 0.5 ? (s.sexo === 'f' ? 'favorita' : 'favorito') : `1 em ${Math.max(2, Math.round(1 / c))}`), `${s.vivos} competidores vivos`),
      !s.flags.tour && barra('Saúde', s.saude),
      !s.flags.tour && s.dia > 0 && barra('Água', s.agua),
      !s.flags.tour && s.dia > 0 && barra('Comida', s.comida),
      barra('Patrocínio', s.patrocinio, 100, false),
      ...attrs.map(([k, r]) => barra(r, s.attrs[k], 10, false)),
      s.nota && linha('Nota', String(s.nota)),
      s.aliado && linha('Aliança', `${conteudo.ALIADOS[s.aliado.id].nome(s)}, ${T(conteudo.confianca(s))}${s.flags.aliadoFerido ? T(' (com ferimento)') : ''}`),
      s.aliado && linha('Em dupla', { agua: 'acha água todo dia', cura: 'trata os seus ferimentos', luta: 'ajuda muito no combate', vigia: 'garante o seu descanso' }[conteudo.especialidade(s)]),
      s.itens.length > 0 && linha('Itens', s.itens.map(T).join(', ')),
      s.saberes.length > 0 && linha('Você sabe', s.saberes.map((x) => ({ agua: 'achar água', jogos: 'truques dos Diretores', terreno: 'o terreno', rival: `o ponto fraco de ${conteudo.rivalA(s).nome} (${conteudo.rivalA(s).ponto})` }[x] || x)).map(T).join(', ')));
  }

  // Contagem anônima; sem o arquivo de contagem (ou bloqueado), o jogo segue igual.
  const contar = (nome, titulo) => window.contar?.(nome, titulo);
  // Até onde a pessoa chegou, uma vez por partida: mostra onde se desiste.
  function marcar(marco) {
    if (s.flags[`marco_${marco}`]) return;
    s.flags[`marco_${marco}`] = true;
    contar(`chegou-${marco}`);
  }

  // Tempo de jogo de verdade: pausas longas (sair e voltar) contam no máximo 2 minutos cada.
  function tempoDePartida() {
    const agora = Date.now();
    const r = s.relogio || (s.relogio = { ultimo: agora, ativo: 0 });
    r.ativo += Math.min(Math.max(0, agora - r.ultimo), 120000);
    r.ultimo = agora;
    return r.ativo / 60000;
  }
  // Só a faixa vai para a contagem, nunca o valor exato.
  const faixaDeTempo = (min) => (min < 2 ? '0a2' : min < 5 ? '2a5' : min < 10 ? '5a10' : min < 15 ? '10a15' : min < 20 ? '15a20' : min < 30 ? '20a30' : '30+');

  function agir(fn) {
    const jaAcabou = !!s.fim;
    const minutos = tempoDePartida();
    fn();
    if (!jaAcabou && s.fim) contar(`tempo-${s.fim.venceu ? 'venceu' : 'morreu'}-${faixaDeTempo(minutos)}`);
    // A tela em que a partida acabou em morte.
    if (!jaAcabou && s.fim && !s.fim.venceu) {
      const onde = s.cena ? s.cena.split('~')[0] : 'entre-cenas';
      contar('morreu');
      contar(`morreu-em-${onde}`, (s.cena && s.vista?.titulo) || onde);
    }
    const base = s.cena?.split('~')[0];
    if (base === 'trem') marcar('cidadela');
    if (s.naArena) marcar('arena');
    if (s.dia >= 3) marcar('dia-3');
    if (s.flags.venceu) contarVitoria();
    gravar(CHAVE_VISTOS, s.vistos);
    gravar(CHAVE, s);
    jogo();
  }

  function contarVitoria() {
    if (s.flags.contada) return;
    s.flags.contada = true;
    contar('venceu');
    // Para comparar com setor-N e idade-N e saber quanto cada um vence de verdade.
    contar(`venceu-setor-${s.distrito}`);
    contar(`venceu-idade-${s.idade}`);
    if (s.flags.dupla) contar('venceu-em-dupla');
    const p = lerPlacar() || { partidas: 1, vitorias: 0 };
    p.vitorias++;
    gravar(CHAVE_PLACAR, p);
  }

  function resumo() {
    const tour = s.flags.tour;
    if (tour) return `A Cidadela ${tour.vigia >= 4 ? 'perdeu a paciência' : tour.vigia >= 2 ? 'está de olho' : s.flags.desafiou ? 'ainda não esqueceu' : 'está satisfeita'}`;
    const partes = [`Saúde ${s.saude}`, `Patrocínio ${s.patrocinio}`, s.dia > 0 && `Água ${s.agua}`, s.dia > 0 && `Comida ${s.comida}`, `${s.vivos} vivos`].filter(Boolean).map(T);
    if (s.aliado) partes.push(`${conteudo.ALIADOS[s.aliado.id].nome(s)} ${T(conteudo.confianca(s))}${s.flags.aliadoFerido ? T(' (com ferimento)') : ''}`);
    return partes.join(' · ');
  }

  // O que a pessoa faz no banquete (todas as versões da cena têm a mesma ordem de opções).
  function contarBanquete(i) {
    if (s.cena?.split('~')[0] === 'banquete') contar(`banquete-${['escondido', 'frente', 'nao-foi'][i]}`);
  }

  function jogo() {
    if (!s.cena) return desfecho();
    const decidido = s.resultado !== null;
    const v = decidido ? s.vista : motor.cenaAtual(s);
    const cartao = el('section', { class: 'cartao' },
      !decidido && s.avisos.length > 0 && el('div', { class: 'aviso' }, ...s.avisos.map((a) => el('div', {}, a))),
      el('div', { class: 'resumo' }, resumo()),
      el('div', { class: 'rotulo' }, v.fase),
      el('h2', {}, v.titulo),
      el('p', {}, v.texto));
    if (decidido) {
      const seguir = el('button', { type: 'button', class: 'principal', onclick: () => agir(() => motor.continuar(s)) }, s.fim ? 'Ver o desfecho' : 'Continuar');
      cartao.append(el('div', { class: 'resultado', role: 'status' }, el('p', {}, s.resultado)), el('div', { class: 'linha' }, seguir));
    } else {
      cartao.append(el('div', { class: 'opcoes' }, ...v.opcoes.map((o, n) => el('button', { type: 'button', onclick: () => { contarBanquete(o.i); agir(() => motor.escolher(s, o.i)); } },
        el('kbd', {}, String(n + 1)), el('span', {}, o.rotulo, el('small', {}, o.detalhe))))));
    }
    mostrar(el('div', { class: 'jogo' }, painel(), cartao));
    if (decidido) cartao.querySelector('button').focus();
  }

  const rotuloFinal = () => (s.fim.venceu ? (s.flags.dupla ? 'Vitória em dupla' : s.sexo === 'f' ? 'Vitoriosa' : 'Vitorioso') : `Fim de jogo · ${s.dia ? `dia ${s.dia}` : 'antes do primeiro dia'}`);
  const tituloFinal = () => (s.fim.venceu ? (s.flags.dupla ? `${s.nome} e ${s.flags.dupla} venceram a 61ª edição` : `${s.nome} venceu a 61ª edição`) : `O canhão soou para ${s.nome}`);
  const quemFinal = () => [`Setor ${s.distrito}`, `${s.idade} anos`].map(T).join(' · ');
  const marcaDoJogo = () => `${T('Último')} ${T('Canhão')}`;

  // A imagem do resultado, para quem quer mostrar a tela e não só um texto.
  function imagemFinal(pergunta) {
    const itens = new Map();
    for (const d of s.diario) {
      const item = itens.get(d.texto) || itens.set(d.texto, { texto: T(d.texto), bom: d.bom, vezes: 0 }).get(d.texto);
      item.vezes++;
    }
    const tela = window.desenharCartao({
      jogo: marcaDoJogo(), endereco: 'ultimocanhao.com.br', rotulo: T(rotuloFinal()), titulo: T(tituloFinal()), quem: quemFinal(),
      causa: T(s.fim.causa), pesou: T('O que pesou'), diario: [...itens.values()], pergunta: T(pergunta),
    });
    // Conversão na hora: o celular só abre o menu de compartilhar logo depois do toque.
    const url = tela.toDataURL('image/png');
    const bytes = Uint8Array.from(atob(url.split(',')[1]), (x) => x.charCodeAt(0));
    return { url, arquivo: new File([bytes], 'ultimocanhao.png', { type: 'image/png' }) };
  }

  // Resultado pronto para postar. O texto vai sem o nome do personagem.
  function compartilhar() {
    const ganhou = !!s.flags.venceu;
    const dupla = ganhou && s.flags.dupla;
    const feito = dupla ? `Venci a 61ª edição em dupla pelo Setor ${s.distrito}, com ${s.idade} anos.`
      : ganhou ? `Venci a 61ª edição pelo Setor ${s.distrito}, com ${s.idade} anos.`
      : s.dia ? `Entrei pelo Setor ${s.distrito}, com ${s.idade} anos, e o canhão soou para mim no dia ${s.dia}.`
        : `Entrei pelo Setor ${s.distrito}, com ${s.idade} anos, e nem cheguei ao primeiro dia.`;
    const pergunta = dupla ? 'Você consegue trazer mais alguém?' : ganhou ? 'Você consegue sair vivo?' : 'Você dura mais que eu?';
    const texto = `${T(feito)} ${T(pergunta)}`;
    const idioma = window.Idioma.atual;
    const endereco = `https://ultimocanhao.com.br/${idioma === 'pt' ? '' : `${idioma}/`}`;
    const tudo = `${texto} ${endereco}`;
    // No celular abre a lista do aparelho. No computador ela quase não tem redes sociais: mostramos as nossas.
    const rede = (nome, href) => el('a', { class: 'botao', href, target: '_blank', rel: 'noopener', onclick: () => contar(`enviou-${nome}`) }, nome);
    const copiar = el('button', {
      type: 'button',
      onclick: async () => {
        contar('enviou-copia');
        try {
          await navigator.clipboard.writeText(tudo);
          copiar.textContent = T('Copiado');
        } catch { window.prompt(T('Copiar texto'), tudo); }
      },
    }, 'Copiar texto');
    const baixar = el('button', {
      type: 'button',
      onclick: () => {
        contar('enviou-imagem');
        const link = el('a', { href: imagemFinal(pergunta).url, download: 'ultimocanhao.png' });
        document.body.append(link);
        link.click();
        link.remove();
      },
    }, 'Baixar imagem');
    const redes = el('div', { class: 'linha', hidden: true },
      baixar,
      rede('X', `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(endereco)}`),
      rede('WhatsApp', `https://wa.me/?text=${encodeURIComponent(tudo)}`),
      copiar);
    const botao = el('button', {
      type: 'button', 'aria-expanded': 'false',
      onclick: async () => {
        contar('compartilhou');
        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
          let envio = { text: tudo };
          try {
            const files = [imagemFinal(pergunta).arquivo];
            if (navigator.canShare?.({ files })) envio = { files, text: tudo };
          } catch { /* sem imagem, vai só o texto */ }
          try {
            await navigator.share(envio);
            contar(envio.files ? 'enviou-imagem-menu' : 'enviou-texto-menu');
            return;
          } catch (e) { if (e.name === 'AbortError') return; }
        }
        redes.hidden = !redes.hidden;
        botao.setAttribute('aria-expanded', String(!redes.hidden));
      },
    }, 'Compartilhar');
    return el('div', { class: 'compartilhar' }, el('div', { class: 'linha' }, botao), redes);
  }

  function desfecho() {
    const venceu = s.fim.venceu;
    if (!s.fim.contado) {
      s.fim.contado = true;
      if (venceu) contarVitoria();
      apagar();
    }
    mostrar(el('section', { class: 'cartao' },
      s.avisos.length > 0 && el('div', { class: 'aviso' }, ...s.avisos.map((a) => el('div', {}, a))),
      // Quem só dá print leva junto o nome do jogo e o endereço.
      el('div', { class: 'assinatura' }, el('strong', {}, marcaDoJogo()), el('span', {}, 'ultimocanhao.com.br'), el('small', {}, quemFinal())),
      el('div', { class: 'rotulo' }, rotuloFinal()),
      el('h2', {}, tituloFinal()),
      el('p', {}, s.fim.causa),
      s.flags.objetivo && el('p', {}, `Você entrou querendo ${{ voltar: 'voltar para casa a qualquer custo', proteger: 'não deixar ninguém morrer só', recado: 'que a Cidadela lembrasse do seu rosto' }[s.flags.objetivo]}.`),
      !venceu && s.vivos > 1 && el('p', {}, `Restavam ${s.vivos} competidores. Patrocínio: ${s.patrocinio}.`),
      compartilhar(),
      el('div', { class: 'rotulo' }, 'O que pesou'),
      el('ul', { class: 'diario' }, ...s.diario.map((d) => el('li', { class: d.bom ? 'bom' : '' }, d.texto))),
      el('div', { class: 'linha' },
        el('button', { type: 'button', class: 'principal', onclick: criacao }, 'Novo competidor'),
        el('button', { type: 'button', onclick: inicio }, 'Início'))));
  }

  // O segundo toque de um clique duplo não pode escolher nem pular um texto sem a pessoa ler.
  tela.addEventListener('click', (e) => { if (e.detail > 1) e.stopPropagation(); }, true);

  // Teclas 1 a 5 escolhem a opção correspondente.
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select') || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const botoes = tela.querySelectorAll('.opcoes button');
    botoes[Number(e.key) - 1]?.click();
  });

  inicio();
})();
