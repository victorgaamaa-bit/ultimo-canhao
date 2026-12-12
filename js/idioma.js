// Idioma da tela. O jogo continua todo em português por dentro; aqui o texto pronto é traduzido
// na hora de mostrar, usando as listas de traducoes*.js (‹› é o trecho que muda).
(function (raiz) {
  'use strict';

  const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Quando quem orienta é mulher, o jogo troca "o mentor" por "a mentora" na frase pronta.
  const FEMININO = [[/\bo mentor\b/g, 'a mentora'], [/\bO mentor\b/g, 'A mentora'], [/\bao mentor\b/g, 'à mentora'],
    [/\bdo mentor\b/g, 'da mentora'], [/\bseu mentor\b/g, 'sua mentora'], [/\bSeu mentor\b/g, 'Sua mentora']];
  const NO_ESPANHOL = [[/\b([Ee])l mentor\b/g, '$1a mentora'], [/\b([Aa])l mentor\b/g, '$1 la mentora'], [/\b([Dd])el mentor\b/g, '$1e la mentora'],
    [/\b([Tt]u) mentor\b/g, '$1 mentora']];
  const NO_FRANCES = [[/\b([Ll])e mentor\b/g, '$1a mentore'], [/\b([Tt])on mentor\b/g, '$1a mentore'], [/\b([Ss])on mentor\b/g, '$1a mentore'],
    [/\bdu mentor\b/g, 'de la mentore'], [/\bau mentor\b/g, 'à la mentore']];
  const trocar = (t, regras) => regras.reduce((x, [de, para]) => x.replace(de, para), t);

  function criarTradutor(linhas, coluna, mentora = coluna === 2 ? NO_ESPANHOL : null) {
    const exatas = new Map(), moldes = [];
    const juntar = (pt, tr) => {
      pt = pt.trim(); tr = tr.trim();
      if (exatas.has(pt)) return;
      const partes = pt.split(/‹\d?›/);
      if (partes.length === 1) { exatas.set(pt, tr); return; }
      const letras = partes.join('').replace(/\s/g, '').length;
      // Dois buracos colados quase sem texto engoliriam frases inteiras: essas se resolvem por pedaços.
      if (letras < 2 || (letras < 12 && pt.includes('‹› ‹›'))) return;
      exatas.set(pt, tr);
      // Frase fixa colada a um buraco: o casamento por pedaços resolve melhor.
      if (/[.!?]["”]? ‹›$/.test(pt) && partes.length === 2) return;
      moldes.push({ letras, tr, pista: [...partes].sort((a, b) => b.length - a.length)[0], re: new RegExp('^' + partes.map(escapar).join('([\\s\\S]*?)') + '$') });
    };
    for (const l of linhas) juntar(l[0], l[coluna]);
    // "Frase. ‹›" (ou "‹› Frase.") é uma frase colada a outra: a parte fixa também vale sozinha.
    for (const l of linhas) {
      const pt = l[0].trim(), tr = l[coluna].trim();
      const antes = pt.match(/^([^‹]*[.!?]["”]?) ‹›$/), depois = pt.match(/^‹› ([^‹]+)$/);
      if (antes && /‹›$/.test(tr)) juntar(antes[1], tr.slice(0, -2));
      if (depois && /^‹›/.test(tr)) juntar(depois[1], tr.slice(2));
    }
    for (const l of linhas) {
      const fem = trocar(l[0], FEMININO);
      if (fem !== l[0]) juntar(fem, mentora ? trocar(l[coluna], mentora) : l[coluna]);
    }
    moldes.sort((a, b) => b.letras - a.letras);

    const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    const minuscula = (t) => t.charAt(0).toLowerCase() + t.slice(1);
    const guardado = new Map();

    // A frase inteira, como está nas listas; null se não houver.
    function direto(t) {
      if (exatas.has(t)) return exatas.get(t);
      if (exatas.has(maiuscula(t))) return minuscula(exatas.get(maiuscula(t)));
      if (exatas.has(minuscula(t))) return maiuscula(exatas.get(minuscula(t)));
      for (const m of moldes) {
        if (!t.includes(m.pista)) continue;
        const achou = t.match(m.re);
        // Um buraco nunca engole o fim de uma frase.
        if (!achou || achou.slice(1).some((c) => /[.!?…]["”]?\s+\S/.test(c))) continue;
        let n = 1;
        return m.tr.replace(/‹(\d?)›/g, (_, k) => traduzir(achou[k ? Number(k) : n++] ?? ''));
      }
      return null;
    }

    // Várias frases juntadas: casa o maior grupo possível de cada vez.
    function porPedacos(t) {
      if (t.includes(' · ')) return t.split(' · ').map(traduzir).join(' · ');
      const frases = t.split(/(?<=[.!?…]["”]?)\s+/);
      if (frases.length === 1) return t;
      const saida = [];
      for (let i = 0; i < frases.length;) {
        let j = frases.length, achou = null;
        for (; j > i; j--) {
          if (j - i === frases.length) continue;
          achou = direto(frases.slice(i, j).join(' '));
          if (achou !== null) break;
        }
        saida.push(achou ?? frases[i]);
        i = achou === null ? i + 1 : j;
      }
      return saida.join(' ');
    }

    function traduzir(texto) {
      if (!texto) return texto;
      let r = guardado.get(texto);
      if (r !== undefined) return r;
      const miolo = texto.trim();
      if (!miolo) return texto;
      r = texto.replace(miolo, () => direto(miolo) ?? porPedacos(miolo));
      guardado.set(texto, r);
      return r;
    }
    return traduzir;
  }

  if (typeof module !== 'undefined') { module.exports = { criarTradutor, NO_FRANCES }; return; }

  const CHAVE = 'ultimocanhao.idioma';
  // Idiomas que aparecem no seletor (tradução conferida com testes/idiomas.js).
  const PRONTOS = ['pt', 'en', 'es', 'fr'];
  const NOMES = { pt: 'PT', en: 'EN', es: 'ES', fr: 'FR' };

  const pedido = new URLSearchParams(location.search).get('idioma');
  let atual = pedido;
  try { atual = pedido || localStorage.getItem(CHAVE); } catch { /* sem armazenamento */ }
  if (!PRONTOS.includes(atual)) atual = 'pt';

  const coluna = { en: 1, es: 2, fr: 1 }[atual];
  const traduzir = !coluna ? (t) => t
    : atual === 'fr' ? criarTradutor(raiz.TraducoesFr, coluna, NO_FRANCES)
      : criarTradutor(raiz.Traducoes, coluna);
  if (coluna) {
    document.documentElement.lang = atual;
    document.title = `${traduzir('Último')} ${traduzir('Canhão')}`;
  }

  raiz.Idioma = {
    atual,
    traduzir,
    disponiveis: PRONTOS.length > 1 ? Object.fromEntries(PRONTOS.map((c) => [c, NOMES[c]])) : {},
    escolher(codigo) {
      try { localStorage.setItem(CHAVE, codigo); } catch { /* vale só nesta visita */ }
      location.search = `?idioma=${codigo}`;
    },
  };
  const rodape = document.querySelector('footer');
  if (rodape) rodape.textContent = traduzir(rodape.textContent);
})(typeof window !== 'undefined' ? window : globalThis);
