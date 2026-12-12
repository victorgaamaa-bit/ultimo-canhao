// Desenha o resultado numa imagem para compartilhar. Recebe os textos já no idioma da tela.
(function () {
  'use strict';
  const LARGURA = 1080, MARGEM = 90, UTIL = LARGURA - MARGEM * 2;
  const CORES = { fundo: '#171412', painel: '#221d1a', borda: '#433a33', brasa: '#e4571e', creme: '#f2e9dc', ouro: '#f2b33d', fraco: '#b3a596', ruim: '#e0322a' };
  const SEM = "'Segoe UI', system-ui, -apple-system, sans-serif";
  const COM = "Georgia, 'Times New Roman', serif";

  function quebrar(c, texto, largura) {
    const linhas = [''];
    for (const palavra of String(texto).split(/\s+/)) {
      const junto = linhas[linhas.length - 1] ? `${linhas[linhas.length - 1]} ${palavra}` : palavra;
      if (linhas[linhas.length - 1] && c.measureText(junto).width > largura) linhas.push(palavra);
      else linhas[linhas.length - 1] = junto;
    }
    return linhas;
  }

  // Devolve a altura usada: a primeira passada mede, a segunda desenha.
  function pintar(c, d) {
    let y = 120;
    const bloco = (texto, fonte, cor, altura, x = MARGEM) => {
      c.font = fonte;
      c.fillStyle = cor;
      for (const linha of quebrar(c, texto, LARGURA - MARGEM - x)) {
        c.fillText(linha, x, y, LARGURA - MARGEM - x);
        y += altura;
      }
    };
    bloco(d.jogo.toUpperCase(), `800 62px ${SEM}`, CORES.creme, 68);
    bloco(d.endereco, `600 32px ${SEM}`, CORES.brasa, 44);
    y += 20;
    c.fillStyle = CORES.borda;
    c.fillRect(MARGEM, y - 30, UTIL, 2);
    y += 40;
    bloco(d.rotulo.toUpperCase(), `700 28px ${SEM}`, CORES.ouro, 66);
    bloco(d.titulo, `700 58px ${SEM}`, CORES.creme, 70);
    bloco(d.quem, `400 30px ${SEM}`, CORES.fraco, 40);
    y += 30;
    bloco(d.causa, `400 36px ${COM}`, CORES.creme, 52);
    if (d.diario.length) {
      y += 40;
      bloco(d.pesou.toUpperCase(), `700 28px ${SEM}`, CORES.ouro, 56);
      for (const item of d.diario) {
        c.font = `700 34px ${SEM}`;
        c.fillStyle = item.bom ? CORES.ouro : CORES.ruim;
        c.fillText(item.bom ? '✓' : '✕', MARGEM, y);
        bloco(item.vezes > 1 ? `${item.texto} (×${item.vezes})` : item.texto, `400 34px ${COM}`, CORES.creme, 50, MARGEM + 52);
      }
    }
    y += 50;
    bloco(d.pergunta, `700 40px ${SEM}`, CORES.brasa, 52);
    return y + 40;
  }

  window.desenharCartao = function (dados) {
    const tela = document.createElement('canvas');
    tela.width = LARGURA;
    tela.height = 10;
    const altura = Math.max(1080, pintar(tela.getContext('2d'), dados));
    tela.height = altura;
    const c = tela.getContext('2d');
    c.fillStyle = CORES.fundo;
    c.fillRect(0, 0, LARGURA, altura);
    c.fillStyle = CORES.painel;
    c.fillRect(40, 40, LARGURA - 80, altura - 80);
    c.strokeStyle = CORES.borda;
    c.lineWidth = 2;
    c.strokeRect(40, 40, LARGURA - 80, altura - 80);
    pintar(c, dados);
    return tela;
  };
})();
