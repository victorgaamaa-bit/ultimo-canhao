// Contagem anônima de partidas (GoatCounter, sem cookies). Nunca envie o nome digitado pelo jogador.
(function () {
  'use strict';
  const CODIGO = 'ultimocanhao';// código da conta (o "xxx" de xxx.goatcounter.com). Vazio = nada é enviado.
  const fila = [];
  const enviar = () => {
    const g = window.goatcounter;
    if (!g || !g.count) return;
    while (fila.length) g.count(fila.shift());
  };
  // no_session: conta cada partida, mesmo repetida pela mesma pessoa.
  window.contar = (nome, titulo) => {
    if (!CODIGO) return;
    fila.push({ path: nome, title: titulo || nome, event: true, no_session: true });
    try { enviar(); } catch { /* contagem nunca atrapalha o jogo */ }
  };
  if (!CODIGO) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = `https://${CODIGO}.goatcounter.com/count`;
  script.onload = enviar;
  document.head.append(script);
})();
