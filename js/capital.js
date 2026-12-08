// Capital: o que cada partida oferece no trem, no treino e na avaliação. A memória sorteia o que
// a pessoa ainda não viu. Formato: [botão, dica, efeito, texto, teste?, efeito se falhar, texto se falhar].
// Efeitos: atributos, treino (atributo que sobe com o treino), pat, saber, saude, flag.
// "Baltazar" vira o nome do mentor da partida; "Tito" e "Opala" viram os favoritos da edição.
(function (raiz) {
  'use strict';

  // Trem: três grupos, uma opção de cada por partida.
  const TREM = {
    aprender: [
      ['Pedir a primeira lição sem rodeios', 'Onde achar água', { saber: 'agua' }, '"Água antes de arma." Baltazar ensina como achar uma nascente escondida.'],
      ['Pedir as fitas das edições antigas', 'Como os Diretores pensam', { saber: 'jogos' }, 'Você nota padrões: o céu muda antes de um desastre, e o que vem de graça costuma cobrar caro.'],
      ['Perguntar do que se morre sem lutar', 'Sede, frio, descuido', { saber: 'agua', sobrevivencia: 1 }, 'A lista é longa. Baltazar marca com o dedo as mortes que dava para evitar.'],
      ['Pedir que Baltazar conte a própria final', 'Truques de quem voltou', { saber: 'jogos', carisma: 1 }, 'A história sai aos pedaços. No meio dela há três avisos que não estão em fita nenhuma.'],
      ['Estudar com Baltazar o mapa de arenas passadas', 'Ler terreno', { saber: 'jogos', sobrevivencia: 1 }, 'Em toda arena há um lugar óbvio e um lugar bom. Nunca são o mesmo.'],
    ],
    mostrar: [
      ['Cravar uma faca na mesa, bem perto de Baltazar', 'Impressionar à força', { flag: 'mentorRespeita', pat: 10, forca: 1 }, 'Silêncio, depois um aceno. "Finalmente alguém." Baltazar vai brigar por patrocinadores para você.', ['forca', 4], { pat: -4 }, 'A faca quica e cai. Baltazar ri e muda de vagão.'],
      ['Pegar o copo de Baltazar sem que perceba', 'Mão leve', { flag: 'mentorRespeita', pat: 8, furtividade: 1 }, 'Só quando procura o copo Baltazar entende. "Isso salva vida."', ['furtividade', 4], { pat: -3 }, 'Um tapa na sua mão antes de chegar ao vidro. "Barulhento."'],
      ['Convencer Baltazar de que vale a pena apostar em você', 'Lábia', { flag: 'mentorRespeita', pat: 14 }, 'Você fala olho no olho até Baltazar anotar dois nomes de patrocinadores.', ['carisma', 4], { pat: -3 }, '"Decorou isso onde?" O discurso morre no meio.'],
      ['Aceitar o desafio de equilíbrio no corredor do trem', 'Provar agilidade', { flag: 'mentorRespeita', pat: 8, agilidade: 1 }, 'Três curvas sem encostar na parede. Baltazar bate palmas devagar.', ['agilidade', 4], { saude: -5 }, 'A curva joga você na quina de uma mesa.'],
      ['Identificar o que há no prato antes de provar', 'Faro de sobrevivente', { flag: 'mentorRespeita', saber: 'plantas', pat: 6 }, 'Você aponta a raiz que daria dor de barriga. Baltazar troca o prato e muda o tom.', ['sobrevivencia', 4], { saude: -5 }, 'Você jura que está bom. Não estava.'],
    ],
    cuidar: [
      ['Comer tudo o que couber', 'Chegar com reserva', { forca: 1, sobrevivencia: 1 }, 'Pela primeira vez na vida você repete três vezes. O corpo agradece.'],
      ['Combinar com {par} um plano para os dois', 'Gente de casa', { flag: 'parPerto', pat: 4, carisma: 1 }, 'Vocês combinam sinais até tarde. {par} dorme no banco ao lado.'],
      ['Dormir enquanto há cama macia', 'Guardar forças', { agilidade: 1 }, 'Você dorme dez horas. Há anos o corpo não sabia o que era isso.'],
      ['Treinar o sorriso diante do reflexo da janela', 'Pensar nas câmeras', { carisma: 2 }, 'Na décima tentativa o sorriso parece seu.'],
      ['Andar de ponta a ponta do trem sem ser notado', 'Treinar o passo', { furtividade: 1, agilidade: 1 }, 'O cozinheiro leva um susto quando você aparece atrás dele.'],
    ],
  };

  // Treino: três grupos de quinze. Cada dia oferece uma de cada grupo.
  const TREINO = {
    saber: [
      ['Mesa das bagas gêmeas', 'Plantas comestíveis', { saber: 'plantas', treino: 'sobrevivencia' }, 'Duas bagas quase iguais: uma alimenta, a outra para o coração.'],
      ['Canteiro de raízes', 'O que dá para cavar e comer', { saber: 'plantas', treino: 'sobrevivencia' }, 'Você cava, cheira e erra, até parar de errar.'],
      ['Aula dos cogumelos', 'Quase todos enganam', { saber: 'plantas', treino: 'sobrevivencia' }, 'A regra é simples: na dúvida, fome.'],
      ['Fogo sem fumaça', 'Aquecer escondido', { saber: 'fogo', treino: 'sobrevivencia' }, 'Gravetos secos, buraco raso, pedra em volta. Nenhum fio de fumaça.'],
      ['Faísca com pedra e metal', 'Acender no molhado', { saber: 'fogo', treino: 'sobrevivencia' }, 'Os dedos sangram antes da primeira chama, e depois vem fácil.'],
      ['Abrigo contra a geada', 'Fogo e teto', { saber: 'fogo', treino: 'sobrevivencia' }, 'Você monta um teto de folhas que segura o calor do corpo.'],
      ['Bancada dos torniquetes', 'Estancar sangue', { saber: 'medicina', treino: 'sobrevivencia' }, 'Apertar, anotar a hora, afrouxar. Repetir de olhos fechados.'],
      ['Manequim com febre', 'Reconhecer infecção', { saber: 'medicina', treino: 'sobrevivencia' }, 'Cor, cheiro e calor de uma ferida que vai piorar.'],
      ['Ferrões e picadas', 'Tirar veneno', { saber: 'medicina', treino: 'furtividade' }, 'Folha mastigada sobre a picada, e nunca espremer.'],
      ['Laço de tornozelo', 'Caçar sem lutar', { saber: 'armadilhas', treino: 'furtividade' }, 'Um galho vergado, um nó corrediço. O boneco voa pelo pé.'],
      ['Rede suspensa', 'Pegar o que passa', { saber: 'armadilhas', treino: 'forca' }, 'Pesada de içar, ótima quando cai no lugar.'],
      ['Gatilhos e fios', 'Ver a armadilha alheia', { saber: 'armadilhas', treino: 'furtividade' }, 'Depois de montar vinte, você passa a enxergar fios em toda parte.'],
      ['Ler o chão em busca de água', 'Achar nascente', { saber: 'agua', treino: 'sobrevivencia' }, 'Musgo, inseto baixo, terra escura: três pistas de água.'],
      ['Filtrar água suja', 'Beber sem adoecer', { saber: 'agua', treino: 'sobrevivencia' }, 'Pano, areia, carvão e paciência. Sai quase clara.'],
      ['Sala das fitas com o instrutor veterano', 'Truques dos Diretores', { saber: 'jogos', treino: 'carisma' }, 'Ele pausa antes de cada desastre e pergunta o que mudou no céu.'],
    ],
    corpo: [
      ['Duelo com bastões', 'Força', { treino: 'forca' }, 'Você apanha, aprende a segurar o golpe e devolve um.'],
      ['Machado e toras', 'Força', { treino: 'forca' }, 'Cada tora racha um pouco mais fácil que a anterior.'],
      ['Arremesso de lança', 'Força', { treino: 'forca' }, 'A vigésima lança acerta o peito do alvo.'],
      ['Tatame com o instrutor', 'Força', { treino: 'forca' }, 'Você aprende onde apoiar o joelho para derrubar alguém maior.'],
      ['Carregar sacos de areia', 'Força', { treino: 'forca' }, 'Os braços tremem, mas já não largam.'],
      ['Parede de escalada', 'Agilidade', { treino: 'agilidade' }, 'Três quedas no colchão e uma chegada ao topo.'],
      ['Vigas sobre o fosso', 'Agilidade', { treino: 'agilidade' }, 'Olhos no fim da viga, nunca nos pés.'],
      ['Corrida com mochila', 'Agilidade', { treino: 'agilidade' }, 'O peso para de bater nas costas quando você ajusta as alças.'],
      ['Esquiva de bolas de couro', 'Agilidade', { treino: 'agilidade' }, 'No fim, você sai do caminho antes de pensar.'],
      ['Saltos entre plataformas', 'Agilidade', { treino: 'agilidade' }, 'Dobrar o joelho na chegada poupa os dois.'],
      ['Piscina de ondas', 'Agilidade', { treino: 'agilidade' }, 'Você engole água e depois aprende a deixar a onda levar.'],
      ['Facas curtas', 'Força', { treino: 'forca' }, 'Perto do corpo, rápido, sem floreio.'],
      ['Cordas e roldanas', 'Força', { treino: 'forca', saber: 'armadilhas' }, 'Você iça o dobro do próprio peso usando duas voltas de corda.'],
      ['Rastejar sob arame', 'Agilidade', { treino: 'agilidade' }, 'Barriga no chão, cotovelos rápidos, nenhum arranhão na última volta.'],
      ['Clava contra escudo', 'Força', { treino: 'forca' }, 'O escudo racha. O instrutor troca sem comentar.'],
    ],
    astucia: [
      ['Pintura de camuflagem', 'Furtividade', { treino: 'furtividade' }, 'Barro e folhas. O instrutor passa duas vezes sem notar.'],
      ['Sala escura dos sinos', 'Furtividade', { treino: 'furtividade' }, 'Atravessar sem tocar nenhum. Na última, nenhum toca.'],
      ['Pisar em folha seca', 'Furtividade', { treino: 'furtividade' }, 'Calcanhar nunca primeiro.'],
      ['Seguir um instrutor sem ser visto', 'Furtividade', { treino: 'furtividade' }, 'Você chega perto o bastante para ler a etiqueta da camisa.'],
      ['Esconde-esconde com os cães de treino', 'Furtividade', { treino: 'furtividade' }, 'Esfregar folha amarga na pele engana o faro.'],
      ['Almoçar na mesa dos favoritos', 'Carisma, com risco', { treino: 'carisma', pat: 8 }, 'Você faz Opala rir. As câmeras do refeitório registram.', ['carisma', 4], { flag: 'marcado' }, 'A piada cai mal. Tito decora o seu rosto.'],
      ['Contar histórias na fila do bebedouro', 'Carisma', { treino: 'carisma' }, 'Três competidores param para ouvir o final.'],
      ['Oferecer ajuda a quem está apanhando de uma estação', 'Carisma', { treino: 'carisma', pat: 4 }, 'Um instrutor comenta o gesto com um patrocinador.'],
      ['Exibir-se para o camarote', 'Patrocínio, e vira alvo', { pat: 16, flag: 'marcado' }, 'Aplausos lá em cima. Aqui embaixo, olhares atravessados.'],
      ['Fingir que não acerta nada', 'Ninguém vai te temer', { furtividade: 1, flag: 'escondido' }, 'Você erra com talento. Os favoritos param de olhar.'],
      ['Observar os favoritos o dia inteiro', 'Aprender os hábitos', { saber: 'jogos' }, 'Eles dormem cedo, comem juntos e nunca vigiam direito.'],
      ['Jogo de memória do instrutor', 'Atenção ao terreno', { saber: 'terreno', treino: 'sobrevivencia' }, 'Você aprende a decorar um lugar em um minuto.'],
      ['Imitar cantos de pássaro', 'Sinais e disfarce', { treino: 'furtividade' }, 'Ao fim do dia, um pássaro mecânico responde.'],
      ['Ensaiar fugas com o instrutor de combate', 'Sair antes da briga', { treino: 'agilidade', saber: 'terreno' }, 'Regra de ouro: saber a saída antes de entrar.'],
      ['Negociar comida no refeitório', 'Carisma', { treino: 'carisma', saber: 'plantas' }, 'Em troca da sobremesa, alguém ensina quais folhas se come.'],
    ],
  };

  // Avaliação: um caminho seguro [botão, dica, atributo, texto], um ousado [botão, dica, atributo, texto se
  // acerta, texto se erra] e um discreto [botão, dica, texto] por partida.
  const AVALIACAO = {
    seguro: [
      ['Mostrar com calma a sua melhor habilidade', 'Sem risco', 'melhor', 'Você faz o que sabe, sem pressa. Um jurado chega a levantar os olhos.'],
      ['Montar uma sequência de alvos e acertar um a um', 'Vale a sua força', 'forca', 'Os golpes saem secos, um depois do outro.'],
      ['Atravessar o ginásio por cima, de corda em corda', 'Vale a sua agilidade', 'agilidade', 'Você não toca o chão até o último metro.'],
      ['Sumir dentro da sala e reaparecer atrás deles', 'Vale a sua furtividade', 'furtividade', 'Passam um minuto procurando. Você toca o ombro de um deles.'],
      ['Montar abrigo, fogo e armadilha no tempo dado', 'Vale a sua sobrevivência', 'sobrevivencia', 'Você monta o que consegue antes da campainha.'],
    ],
    ousado: [
      ['Arremessar uma lança nas uvas de Mordaunt', 'Tudo ou nada', 'forca', 'A lança prega o cacho na parede. Ninguém ri.', 'A lança passa longe e quebra uma taça. Mordaunt não esquece insultos.'],
      ['Pendurar um boneco com o nome do chefe dos Diretores', 'Afronta direta', 'agilidade', 'O boneco balança diante do camarote antes que alguém reaja.', 'A corda arrebenta e o boneco cai no ponche. Mordaunt anota.'],
      ['Roubar o jantar dos jurados debaixo do nariz deles', 'Ousadia', 'furtividade', 'Quando dão falta, você está no centro da sala comendo a coxa de frango.', 'Um garçom segura o seu pulso diante de todos.'],
      ['Encarar o camarote e dizer o que pensa dos Jogos', 'Perigoso demais', 'carisma', 'Há um silêncio comprido, e depois um jurado engole seco.', 'Desligam o microfone na segunda frase.'],
      ['Pôr fogo no alvo e atravessar a fumaça', 'Espetáculo', 'sobrevivencia', 'Você sai da fumaça sem um pigarro.', 'A fumaça enche o camarote. Eles saem tossindo e furiosos.'],
    ],
    discreto: [
      ['Esconder o jogo e fazer o básico', 'Ninguém vai te caçar primeiro', 'Você erra na medida certa.'],
      ['Gastar o tempo amarrando nós simples', 'Passar batido', 'Mordaunt boceja no terceiro nó.'],
      ['Pintar a própria mão e esperar a campainha', 'Não entregar nada', 'Ninguém entende, e ninguém pergunta.'],
      ['Fazer alongamento até o tempo acabar', 'Parecer inofensivo', 'Um jurado confere se você ainda está ali.'],
      ['Apresentar uma versão menor do que sabe', 'Guardar a surpresa', 'Eles anotam pouco. Você esconde muito.'],
    ],
  };

  const api = { TREM, TREINO, AVALIACAO };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Capital = api;
})(typeof window !== 'undefined' ? window : globalThis);
