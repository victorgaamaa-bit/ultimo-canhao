// Motor do jogo: estado, sorte, testes e passagem de cenas. Não conhece a tela.
// O conteúdo (cenas) vem de conteudo-tributo.js; outros papéis entram como novos arquivos de conteúdo.
(function (raiz) {
  'use strict';

  const limitar = (v, min, max) => Math.max(min, Math.min(max, v));

  // Sorteio com semente guardada no estado: recarregar a página não "re-sorteia" o destino.
  function sortear(s) {
    s.rng = (s.rng + 0x6D2B79F5) | 0;
    let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Número entre 0 e 1 fixo para a partida, a cena e a opção (não gasta o sorteio principal).
  function marca(texto) {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  }

  // Textos fixos com várias versões (variacoes.js): cada partida usa a versão seguinte à última que
  // a pessoa viu (contagem em s.vistos.txt) e a mantém até o fim (s.vk). Os "repetíveis" (avisos,
  // reações) mudam a cada aparição.
  function criarVariador(linhas) {
    const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const exatas = new Map(), moldes = [], trechos = [];
    for (const [repetivel, original, ...outras] of linhas) {
      const pista = original.split('‹›').sort((a, b) => b.length - a.length)[0];
      const linha = { id: Math.floor(marca(original) * 1e9).toString(36), versoes: [original, ...outras], repetivel };
      const partes = original.split('‹›');
      const letras = partes.join('').length;
      if (partes.length === 1) {
        exatas.set(original, linha);
        if (letras >= 20) trechos.push({ linha, letras, pista, re: new RegExp(escapar(original), 'g') });
      } else if (letras >= 6) {
        moldes.push({ linha, letras, re: new RegExp('^' + partes.map(escapar).join('(.*?)') + '$') });
        if (letras >= 20 && partes[partes.length - 1]) {
          trechos.push({ linha, letras, pista, re: new RegExp(partes.map(escapar).join('([^.!?"]*?)'), 'g') });
        }
      }
    }
    moldes.sort((a, b) => b.letras - a.letras);
    trechos.sort((a, b) => b.letras - a.letras);

    // A busca é cara (centenas de padrões), então o resultado de cada texto fica guardado.
    const guardado = new Map();
    function achar(texto) {
      if (exatas.has(texto)) return [{ ini: 0, fim: texto.length, linha: exatas.get(texto), capturas: [] }];
      for (const m of moldes) {
        const achou = texto.match(m.re);
        if (achou) return [{ ini: 0, fim: texto.length, linha: m.linha, capturas: achou.slice(1) }];
      }
      // Frases juntadas: troca cada pedaço conhecido, sem mexer duas vezes no mesmo lugar.
      const cortes = [];
      for (const t of trechos) {
        if (!texto.includes(t.pista)) continue;
        for (const achou of texto.matchAll(t.re)) {
          const ini = achou.index, fim = ini + achou[0].length;
          if (!cortes.some((c) => ini < c.fim && fim > c.ini)) cortes.push({ ini, fim, linha: t.linha, capturas: achou.slice(1) });
        }
      }
      return cortes.sort((a, b) => a.ini - b.ini);
    }

    return function variar(s, texto, usados) {
      if (!texto) return texto;
      let cortes = guardado.get(texto);
      if (!cortes) guardado.set(texto, (cortes = achar(texto)));
      let saida = '', pos = 0;
      for (const c of cortes) {
        usados.set(c.linha.id, c.linha.repetivel);
        const versao = c.linha.versoes[(s.vk[c.linha.id] ?? s.vistos.txt?.[c.linha.id] ?? 0) % c.linha.versoes.length];
        let n = 0;
        // ‹› segue a ordem do original; ‹1›, ‹2› permitem trocar a ordem.
        saida += texto.slice(pos, c.ini)
          + versao.replace(/‹(\d?)›/g, (_, k) => variar(s, c.capturas[k ? k - 1 : n++], usados) ?? '');
        pos = c.fim;
      }
      return saida + texto.slice(pos);
    };
  }

  function criarMotor(conteudo) {
    const variar = criarVariador(conteudo.variacoes || []);
    const nomear = conteudo.nomear || ((s, t) => t);
    const anotar = (s, usados) => {
      const txt = (s.vistos.txt = s.vistos.txt || {});
      for (const [id, repetivel] of usados) {
        if (!repetivel && s.vk[id] !== undefined) continue;
        if (!repetivel) s.vk[id] = txt[id] || 0;
        txt[id] = (txt[id] || 0) + 1;
      }
    };
    // Troca textos que vão para a tela e já conta como vistos.
    const mostrar = (s, ...textos) => {
      const usados = new Map();
      const saida = textos.map((t) => nomear(s, variar(s, t, usados)));
      anotar(s, usados);
      return saida;
    };

    // Fome, sede e ferimentos derrubam o desempenho.
    function atributo(s, nome) {
      let v = s.attrs[nome];
      if (s.saude < 40) v -= 2;
      if (s.agua < 30) v -= 2;
      if (s.comida < 30) v -= 1;
      return Math.max(0, v);
    }

    // Ferramentas que as cenas usam para mexer no estado.
    function ferramentas(s) {
      const f = {
        s,
        r: () => sortear(s),
        chance: (p) => sortear(s) < p,
        um: (lista) => lista[Math.floor(sortear(s) * lista.length)],
        // Teste de habilidade: 50% quando o atributo empata com a dificuldade, 10 pontos por nível.
        // Na arena, o preparo feito antes do gongo soma ou tira em todos os testes.
        teste: (nome, dif, bonus = 0) => sortear(s) < limitar(0.5 + (atributo(s, nome) - dif) * 0.1 + bonus
          + (s.ajuste || 0) + (s.naArena ? conteudo.preparo(s) : 0), 0.05, 0.93),
        attr: (nome, n) => { s.attrs[nome] = limitar(s.attrs[nome] + n, 0, 10); },
        pat: (n) => { s.patrocinio = limitar(s.patrocinio + n, 0, 100); },
        agua: (n) => { s.agua = limitar(s.agua + n, 0, 100); },
        comida: (n) => { s.comida = limitar(s.comida + n, 0, 100); },
        curar: (n) => { s.saude = limitar(s.saude + n, 0, 100); },
        ferir: (n, causa) => {
          s.saude = limitar(s.saude - n, 0, 100);
          if (s.saude === 0 && !s.fim) { f.morrer(causa); s.fim.ferimento = true; }
        },
        morrer: (causa) => {
          s.saude = 0;
          if (!s.fim) s.fim = { venceu: false, causa };
        },
        item: (nome) => { if (!s.itens.includes(nome)) s.itens.push(nome); },
        tem: (nome) => s.itens.includes(nome),
        gastar: (nome) => { s.itens = s.itens.filter((i) => i !== nome); },
        aprender: (nome) => { if (!s.saberes.includes(nome)) s.saberes.push(nome); },
        sabe: (nome) => s.saberes.includes(nome),
        baixa: (n = 1) => { s.vivos = Math.max(s.aliado ? 3 : 2, s.vivos - n); },
        // Registro das escolhas que pesaram, mostrado no fim da partida.
        marcar: (texto, bom) => { s.diario.push({ dia: s.dia, texto: conteudo.nomear ? conteudo.nomear(s, texto) : texto, bom: !!bom }); },
      };
      return f;
    }

    function avancar(s) {
      s.resultado = null;
      if (s.fim) { s.cena = null; return; }
      if (!s.fila.length) {
        const antes = s.avisos;
        conteudo.proximas(ferramentas(s));
        if (s.avisos !== antes) s.avisos = mostrar(s, ...s.avisos);
        if (s.fim) s.fim.causa = mostrar(s, s.fim.causa)[0];
      }
      s.cena = s.fim ? null : s.fila.shift();
      // Se a cena deixou de fazer sentido (ex.: o aliado morreu), troca pela substituta.
      const c = conteudo.cenas[s.cena];
      // Sem substituta, a cena é só pulada.
      if (c?.exige && !c.exige(s)) {
        if (!c.senao) return avancar(s);
        s.cena = typeof c.senao === 'function' ? c.senao(s) : c.senao;
      }
    }

    function novo({ nome, distrito, idade, sexo = 'f', porte = 'medio', seed, vistos = {}, nomePar = '' }) {
      const s = {
        versao: 7, papel: 'tributo', rng: seed | 0, semente: seed | 0,
        // O que a pessoa já viu em outras partidas, para não repetir.
        vistos: JSON.parse(JSON.stringify(vistos)), vk: {},
        nome, distrito, idade, sexo, porte, nomePar,
        attrs: { forca: 3, agilidade: 3, sobrevivencia: 3, furtividade: 3, carisma: 3 },
        saude: 100, agua: 100, comida: 100, patrocinio: 10, nota: null,
        itens: [], saberes: [], flags: {}, diario: [], avisos: [], usados: [],
        aliado: null, vivos: 24, dia: 0, fila: [], cena: null, resultado: null, fim: null,
      };
      conteudo.preparar(ferramentas(s));
      avancar(s);
      return s;
    }

    function cenaAtual(s) {
      return s.cena ? montarCena(s, new Map()) : null;
    }

    function montarCena(s, usados) {
      const v = (t) => nomear(s, variar(s, t, usados));
      const c = conteudo.cenas[s.cena];
      return {
        id: s.cena,
        fase: typeof c.fase === 'function' ? c.fase(s) : c.fase,
        titulo: v(typeof c.titulo === 'function' ? c.titulo(s) : c.titulo),
        texto: v(typeof c.texto === 'function' ? c.texto(s) : c.texto),
        // Opções que dependem de item ou aliado só aparecem quando possíveis.
        opcoes: c.opcoes
          .map((o, i) => ({ i, o }))
          .filter(({ o }) => !o.se || o.se(s))
          // A ordem muda a cada partida, para decorar a posição do botão não funcionar.
          .sort((a, b) => marca(`${s.semente}/${s.cena}/${a.i}`) - marca(`${s.semente}/${s.cena}/${b.i}`))
          .map(({ i, o }) => ({ i, rotulo: v(typeof o.r === 'function' ? o.r(s) : o.r),
            detalhe: [v((typeof o.d === 'function' ? o.d(s) : o.d) || ''), o.extra && v(o.extra(s))].filter(Boolean).join(' · ') })),
      };
    }

    function escolher(s, i) {
      if (!s.cena || s.resultado !== null || s.fim) return;
      // A tela da cena precisa continuar igual depois da escolha, por isso é guardada.
      const usados = new Map();
      const vista = montarCena(s, usados);
      if (!vista.opcoes.some((o) => o.i === i)) return;
      anotar(s, usados);
      s.avisos = [];
      s.vista = vista;
      // O mesmo caminho é um pouco mais ou menos arriscado em cada partida.
      s.ajuste = (marca(`risco/${s.semente}/${s.cena}/${i}`) - 0.5) * 0.2;
      s.resultado = conteudo.cenas[s.cena].opcoes[i].f(ferramentas(s));
      s.ajuste = 0;
      const [resultado, ...avisos] = mostrar(s, s.resultado, ...s.avisos);
      s.resultado = resultado;
      s.avisos = avisos;
      if (s.fim?.causa) s.fim.causa = mostrar(s, s.fim.causa)[0];
      // O texto da cena pode falar em fuga; se o ferimento matou, isso precisa ficar claro.
      if (s.fim?.ferimento) s.resultado += ' ' + mostrar(s, 'Mas o ferimento é grave demais. O canhão soa para você.')[0];
    }

    function continuar(s) {
      if (s.resultado === null) return;
      s.vista = null;
      avancar(s);
    }

    return { novo, escolher, continuar, cenaAtual, atributo, cotacao: (s) => conteudo.cotacao(s) };
  }

  const api = { criarMotor, limitar };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Motor = api;
})(typeof window !== 'undefined' ? window : globalThis);
