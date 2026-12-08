// Uma arena por edição, com Cornucópia, largada e cinco perigos próprios (cada partida usa até quatro). As arenas daqui têm lago e
// vegetação, porque os acontecimentos comuns falam deles; sem isso, ver deserto.js.
// Opções no formato de distritos.js: [botão, dica, efeito, texto, teste?, efeito se falhar, texto se falhar].
(function (raiz) {
  'use strict';

  const ARENAS = [
    { id: 'floresta', nome: 'Floresta do lago',
      plataforma: 'Floresta fechada, riachos de margem lamacenta, um lago ao longe e, no centro, a Trompa dourada em forma de chifre. O relógio conta 60. Sair antes do gongo aciona as minas.',
      olhar: ['Estudar o terreno e achar a água', 'O lago é a isca. Atrás das pedras a leste, o verde é verde demais: há outra fonte ali.'],
      gongo: 'Armas e mochilas brilham na boca do chifre de ouro. Tito e Opala já correm para lá.', corrida: 'agilidade',
      centro: ['Correr até o chifre e pegar uma arma', 'Você chega na frente, agarra lança, faca e mochila e some antes que fechem o cerco.'],
      meio: ['Pegar a mochila mais próxima e sumir', 'Na mochila vêm faca, corda e um cantil seco. Você já está entre as árvores quando os gritos começam.'],
      fuga: ['Dar as costas e correr para a floresta', 'Canhões atrás de você. Nenhum é seu.'],
      eventos: [
        { t: 'A árvore oca', x: 'Um tronco morto, largo como uma casa, tem uma fenda por onde cabe um corpo. De dentro vem um zumbido baixo.', o: [
          ['Entrar e fazer dele um esconderijo', 'Arriscar o que há dentro', { saude: 10, pat: 4 }, 'Era só o vento numa fresta. Você dorme duas horas em segurança.', ['sobrevivencia', 5], { saude: -30 }, 'Era um enxame. Você sai correndo coberto de picadas.'],
          ['Tapar a fenda e usar o tronco como degrau', 'Agilidade', { comida: 30 }, 'Do alto há ninhos com ovos.', ['agilidade', 5], { saude: -22 }, 'A casca solta e você cai.'],
          ['Contornar de longe', 'Não mexer', {}, 'O zumbido fica para trás.'],
        ] },
        { t: 'A ponte de raízes', x: 'Um barranco corta a mata. Só uma ponte de raízes trançadas leva ao outro lado, onde há frutos.', o: [
          ['Atravessar correndo', 'Agilidade', { comida: 45, pat: 6 }, 'As raízes estalam, mas você já está do outro lado.', ['agilidade', 6], { saude: -35 }, 'Uma raiz cede e você despenca no barro.'],
          ['Testar cada raiz antes de pisar', 'Cabeça e paciência', { comida: 35 }, 'Devagar, e sem um arranhão até o outro lado.', ['sobrevivencia', 5], { comida: -5 }, 'Você desiste no meio e volta com a barriga vazia.'],
          ['Pular por cima do barranco com impulso', 'Parece perto', { morrer: 'O barranco era mais largo do que parecia.' }, 'Os dedos tocam a outra borda e escorregam.'],
        ] },
        { t: "Chuva de pólen", x: "Uma nuvem amarela cai das copas. Onde pousa, a pele coça e os olhos fecham.", o: [
          ["Cobrir o rosto e atravessar de olhos baixos","Agilidade",{"pat":4},"Você sai do outro lado antes de a vista fechar.",["agilidade",5],{"saude":-25},"Meia hora sem enxergar, tropeçando em tudo."],
          ["Lambuzar o rosto com barro do riacho","Sobrevivência",{"agua":15},"O barro segura o pólen. Ainda sobra tempo para beber.",["sobrevivencia",5],{"saude":-20},"O barro seco racha e o pólen entra pelas frestas."],
          ["Esfregar os olhos e seguir","Não perder tempo",{"saude":-35},"Esfregar espalha o pó. Os olhos incham até quase fechar."],
        ] },
        { t: "A toca quente", x: "Sob uma raiz há uma toca forrada de pelos, ainda morna. O dono não está.", o: [
          ["Levar os ovos e a carne seca guardados ali","Furtividade",{"comida":45},"Você sai antes de o dono voltar.",["furtividade",5],{"saude":-30},"O dono voltou: um texugo de laboratório, do tamanho de um cão."],
          ["Armar um laço na entrada","Sobrevivência",{"comida":55,"pat":6},"O jantar vem sozinho para o laço.",["sobrevivencia",6],{"comida":-5},"O bicho rói o laço e some."],
          ["Dormir na toca","Calor de graça",{"morrer":"O dono da toca voltou durante o sono."},"É macio e quente. Você apaga."],
        ] },
        { t: "O coro dos galhos", x: "Os galhos estalam em sequência, cada vez mais perto, como se alguém batesse palmas pela mata.", o: [
          ["Ficar imóvel contra um tronco","Furtividade",{"pat":4},"O som passa. Eram contrapesos soltos pelos Diretores para assustar a caça.",["furtividade",4],{"saude":-22},"Um galho pesado cai exatamente onde você está."],
          ["Correr para a parte aberta","Agilidade",{},"Você escapa da queda dos galhos sem um arranhão.",["agilidade",5],{"saude":-28},"No descampado, uma flecha estava à espera."],
          ["Gritar para ver quem responde","Descobrir quem é",{"saude":-40,"pat":-4},"Quem responde é uma pedra de funda."],
        ] },
      ] },
    { id: 'serra', nome: 'Serra gelada',
      plataforma: 'Pinheiros, picos brancos, riachos que descem o degelo e um lago meio congelado. A Trompa é um chifre de aço azulado, coberto de geada. O relógio conta 60, e as minas esperam sob a neve.',
      olhar: ['Procurar abrigo e água entre os pinheiros', 'Há uma gruta na encosta norte e um filete que não congela.'],
      gongo: 'O chifre de aço solta vapor de frio. Dentro, peles, lâminas e mochilas. Tito e Opala já patinam para lá.', corrida: 'forca',
      centro: ['Abrir caminho na neve funda até o chifre', 'Você atravessa a neve aos trancos e volta com lança, faca e mochila.'],
      meio: ['Arrancar da neve a mochila mais próxima', 'Dentro há uma faca, corda e um cantil de metal. Você some entre os pinheiros.'],
      fuga: ['Subir a encosta sem olhar para trás', 'O frio morde, os canhões soam lá embaixo, e nenhum é seu.'],
      eventos: [
        { t: 'Gelo fino', x: 'No meio do lago congelado, presa num bloco, há uma mochila. O gelo em volta é escuro.', o: [
          ['Rastejar deitado até a mochila', 'Distribuir o peso', { item: 'mochila', comida: 30, pat: 8 }, 'O gelo geme sob a barriga e aguenta.', ['agilidade', 5], { saude: -38 }, 'O gelo abre. Você sai da água quase sem sentir as pernas.'],
          ['Puxar o bloco com um cipó', 'Sobrevivência', { item: 'mochila', comida: 20 }, 'Na quarta tentativa o laço pega.', ['sobrevivencia', 6], {}, 'O cipó escorrega até você cansar.'],
          ['Andar até lá a passos largos', 'Rápido', { morrer: 'O gelo escuro não segurou um passo inteiro.' }, 'Um estalo, e depois só água.'],
        ] },
        { t: 'A encosta estremece', x: 'Um estrondo no alto: a neve começa a descer inteira, como uma parede.', o: [
          ['Correr de lado, para fora do caminho', 'Agilidade', { pat: 6 }, 'A massa branca passa a três passos.', ['agilidade', 5], { saude: -40 }, 'A borda da avalanche arrasta você.'],
          ['Agarrar-se a um pinheiro grosso', 'Força', { pat: 8 }, 'A neve bate, o tronco aguenta, os braços também.', ['forca', 5], { saude: -40 }, 'Seus braços soltam no segundo golpe.'],
          ['Correr morro abaixo, na frente dela', 'Tentar vencer', { morrer: 'Ninguém corre mais que a neve.' }, 'Você olha para trás uma vez.'],
        ] },
        { t: "A nevasca", x: "O céu fecha em minutos. Não se vê a própria mão.", o: [
          ["Cavar uma toca na neve e esperar","Sobrevivência",{"pat":6},"Dentro da toca faz menos frio que fora. Você aguenta até passar.",["sobrevivencia",5],{"saude":-30},"A entrada entope e o frio vem junto."],
          ["Andar rente ao paredão","Força",{},"A rocha guia seus passos até um abrigo.",["forca",5],{"saude":-28},"O vento derruba você duas vezes."],
          ["Seguir em linha reta pelo branco","Não parar",{"morrer":"No branco total, o próximo passo era o precipício."},"O chão acaba sem aviso."],
        ] },
        { t: "O urso", x: "Um urso grande demais revira uma mochila abandonada, a poucos passos.", o: [
          ["Recuar sem virar as costas","Furtividade",{},"Ele nem levanta o focinho.",["furtividade",4],{"saude":-35},"Um estalo sob a bota. A pata alcança o seu ombro."],
          ["Jogar uma pedra longe e pegar a mochila","Agilidade",{"comida":50,"item":"mochila","pat":8},"Ele vai atrás do barulho. A mochila é sua.",["agilidade",6],{"saude":-40},"Ele volta mais rápido do que foi."],
          ["Enfrentar o animal","Mostrar coragem",{"morrer":"Ninguém vence aquele urso no braço."},"Ele se põe de pé, e é o dobro de você."],
        ] },
        { t: "Paraquedas no pico", x: "Um embrulho prateado, sem dono, balança num pinheiro no alto de uma crista exposta.", o: [
          ["Escalar a crista","Força",{"comida":40,"item":"remédio","pat":8},"No topo há comida e um frasco de remédio.",["forca",6],{"saude":-30},"A pedra solta e você escorrega metros."],
          ["Esperar o vento derrubar","Paciência",{"comida":30},"O vento faz o trabalho no fim da tarde.",["sobrevivencia",6],{"comida":-5},"O vento leva para o outro lado do vale."],
          ["Deixar lá","Alto demais para o risco",{},"Alguém vai se expor por aquilo. Não vai ser você."],
        ] },
      ] },
    { id: 'mangue', nome: 'Mangue de névoa',
      plataforma: 'Água parada, riachos de maré, raízes altas e um lago turvo. A Trompa é um chifre de madeira negra sobre estacas. O relógio conta 60, e há minas sob a lama.',
      olhar: ['Memorizar onde a água é limpa', 'Onde nadam peixinhos, a água presta. Você marca o canal do leste.'],
      gongo: 'Redes, arpões e mochilas pendem do chifre sobre estacas. Tito e Opala já chapinham para lá.', corrida: 'furtividade',
      centro: ['Mergulhar sob as estacas e subir pelo chifre', 'Ninguém vê você emergir. Lança, faca e mochila, e de volta à água.'],
      meio: ['Puxar uma mochila boiando e afundar', 'Dentro há uma faca, corda e um cantil. As raízes escondem o resto.'],
      fuga: ['Sumir por entre as raízes altas', 'A lama prende os pés, os canhões ficam para trás.'],
      eventos: [
        { t: 'A maré sobe', x: 'Em minutos a água dobra de altura. Os Diretores abriram alguma comporta.', o: [
          ['Escalar o emaranhado de raízes', 'Agilidade', { pat: 4 }, 'Do alto você vê a água engolir o seu rastro.', ['agilidade', 5], { saude: -30 }, 'Uma raiz podre quebra e a correnteza leva você contra outra.'],
          ['Amarrar um feixe de galhos e boiar', 'Sobrevivência', { comida: 20, agua: -10 }, 'Boiando, você ainda apanha um caranguejo.', ['sobrevivencia', 5], { saude: -28 }, 'O feixe se desfaz no meio do canal.'],
          ['Nadar contra a corrente até a margem', 'Parece perto', { morrer: 'A correnteza da comporta não deixa ninguém nadar contra.' }, 'Os braços param antes da margem.'],
        ] },
        { t: 'Luzes sobre a lama', x: 'À frente, pequenas luzes flutuam e formam um caminho seco no meio do brejo.', o: [
          ['Seguir tateando o chão com uma vara', 'Cautela', { agua: 30, pat: 4 }, 'Duas luzes levam a água boa; as outras, a atoleiros que você evita.', ['sobrevivencia', 5], { saude: -25 }, 'A vara engana e você afunda até a cintura.'],
          ['Dar a volta pelas raízes', 'Furtividade', {}, 'Mais lento e sem surpresa.', ['furtividade', 4], { saude: -15 }, 'Algo morde a sua perna na água escura.'],
          ['Seguir o caminho iluminado', 'Convidativo', { morrer: 'As luzes terminavam num atoleiro sem fundo.' }, 'O chão some sob os dois pés.'],
        ] },
        { t: "Troncos que piscam", x: "Na água rasa, dois troncos têm olhos.", o: [
          ["Passar pelas raízes altas","Agilidade",{"pat":4},"De raiz em raiz, os jacarés ficam lá embaixo.",["agilidade",5],{"saude":-35},"O pé escorrega e os dentes pegam a sua canela."],
          ["Esperar que se afastem","Paciência",{},"Uma hora depois, o caminho está livre.",["furtividade",5],{"saude":-25},"Um deles não tinha ido."],
          ["Atravessar andando na água","Caminho curto",{"morrer":"Na água rasa do mangue, quem manda são eles."},"Um dos troncos desaparece."],
        ] },
        { t: "Caranguejos de ferro", x: "Ao anoitecer, centenas de caranguejos metálicos sobem das tocas, estalando.", o: [
          ["Subir numa palafita velha","Agilidade",{},"A maré de pinças passa por baixo.",["agilidade",5],{"saude":-26},"A madeira cede e você cai entre eles."],
          ["Capturar os comuns no meio deles","Sobrevivência",{"comida":55,"pat":6},"Você separa os de carne dos de ferro. Jantar farto.",["sobrevivencia",6],{"saude":-24},"Uma pinça de metal quase leva um dedo."],
          ["Pisar e esmagar o que vier","Força",{"pat":4},"Você abre caminho a pontapés.",["forca",6],{"saude":-32},"São muitos, e sobem pelas pernas."],
        ] },
        { t: "A cabana sobre estacas", x: "Uma cabana com a porta aberta, rede armada e cheiro de peixe defumado.", o: [
          ["Espiar pela fresta antes de entrar","Furtividade",{"comida":45},"Vazia. Você leva o peixe e não deixa rastro.",["furtividade",5],{"saude":-28},"A tábua range e alguém lá dentro atira primeiro."],
          ["Revistar o que há por baixo","Sobrevivência",{"agua":40},"Um barril de água de chuva, limpo.",["sobrevivencia",5],{"agua":-5},"Só lama e madeira podre."],
          ["Entrar e deitar na rede","Descanso seco",{"morrer":"A rede era o gatilho."},"A malha fecha em volta de você."],
        ] },
      ] },
    { id: 'ilha', nome: 'Ilha vulcânica',
      plataforma: 'Selva densa, riachos barrentos, areia preta e um lago na cratera baixa. A Trompa é um chifre de pedra vermelha na praia. O relógio conta 60, e a areia esconde minas.',
      olhar: ['Reparar de onde vem a água doce', 'Um fio desce da cratera por trás das samambaias, longe da praia.'],
      gongo: 'Facões e mochilas se amontoam sob o chifre de pedra. Tito e Opala já levantam areia.', corrida: 'agilidade',
      centro: ['Disparar pela areia preta até o chifre', 'A areia queima os pés, mas você volta com lança, faca e mochila.'],
      meio: ['Apanhar uma mochila na beira e entrar na selva', 'Faca, rede fina e um cantil sem uma gota.'],
      fuga: ['Correr direto para a selva', 'As folhas fecham atrás de você. Os canhões não são seus.'],
      eventos: [
        { t: 'O chão ferve', x: 'Fendas se abrem soltando vapor com cheiro de ovo podre.', o: [
          ['Saltar de pedra em pedra', 'Agilidade', { pat: 6 }, 'Nenhum passo em falso.', ['agilidade', 5], { saude: -35 }, 'O vapor queima a sua canela.'],
          ['Cobrir o rosto com pano molhado e recuar', 'Sobrevivência', { agua: -10 }, 'O pano filtra o pior. Você sai tossindo.', ['sobrevivencia', 5], { saude: -28 }, 'O pano seca rápido demais.'],
          ['Descansar no calor de uma fenda', 'Parece confortável', { morrer: 'O gás das fendas dá sono antes de matar.' }, 'O calor é bom. Os olhos pesam.'],
        ] },
        { t: 'Cocos e vigias', x: 'Um coqueiral carregado. Macacos de laboratório, grandes demais, observam do alto.', o: [
          ['Derrubar cocos de longe com pedras', 'Força', { comida: 35, agua: 40 }, 'Três cocos caem longe dos bichos.', ['forca', 5], { agua: -5 }, 'As pedras não alcançam.'],
          ['Pegar os caídos sem fazer barulho', 'Furtividade', { comida: 30, agua: 30 }, 'Eles nem viram a cabeça.', ['furtividade', 5], { saude: -32 }, 'Um grito, e o bando desce com dentes.'],
          ['Subir no coqueiro mais cheio', 'Colher no alto', { morrer: 'O bando não deixa ninguém descer inteiro.' }, 'A meio caminho, você vê os dentes.'],
        ] },
        { t: "Chuva de cinzas", x: "A cratera tosse. Cinza quente começa a cobrir tudo.", o: [
          ["Abrigar-se sob folhas grandes","Sobrevivência",{"pat":4},"As folhas seguram a cinza. Você respira por um pano.",["sobrevivencia",5],{"saude":-28},"As folhas cedem sob o peso quente."],
          ["Correr para a praia","Agilidade",{"agua":10},"Você molha a boca num riacho do caminho, e na praia o vento do mar limpa o ar.",["agilidade",5],{"saude":-30},"Uma pedra incandescente acerta a sua perna."],
          ["Esperar a céu aberto","Vai passar",{"saude":-40},"A cinza queima a pele e entra no peito."],
        ] },
        { t: "Maré de pedras", x: "Na praia, a maré baixa deixou conchas, algas e uma caixa lacrada presa nas pedras.", o: [
          ["Soltar a caixa antes da maré voltar","Força",{"comida":40,"item":"remédio","pat":8},"Dentro, rações e um frasco de remédio.",["forca",6],{"saude":-28},"A onda volta e joga você contra as pedras."],
          ["Catar conchas e algas","Sobrevivência",{"comida":35},"Não é bonito, mas alimenta.",["sobrevivencia",4],{"saude":-15},"Uma das conchas não era comestível."],
          ["Beber a água das poças da praia","Está ali",{"agua":-25,"saude":-20},"Salgada. A sede dobra e o estômago revira."],
        ] },
        { t: "O rastro na selva", x: "Pegadas frescas levam a um acampamento com fruta cortada e ninguém à vista.", o: [
          ["Rodear e observar do mato","Furtividade",{"comida":40,"agua":30},"O dono saiu para longe. Você leva metade da fruta e da água que ele guardou.",["furtividade",5],{"saude":-30},"Ele também estava observando do mato."],
          ["Pegar o que der e correr","Agilidade",{"comida":35},"Em dez segundos você já sumiu.",["agilidade",6],{"saude":-32},"Uma lança pega de raspão e abre um corte fundo."],
          ["Sentar e comer ali mesmo","Fome grande",{"morrer":"O dono do acampamento voltou armado."},"A fruta é doce. O passo atrás de você, leve."],
        ] },
      ] },
    { id: 'ruinas', nome: 'Cidade em ruínas',
      plataforma: 'Prédios caídos tomados pelo mato, um canal lamacento e um lago onde antes havia uma praça. A Trompa é um chifre de vidro e ferro. O relógio conta 60, e o asfalto está minado.',
      olhar: ['Marcar as saídas entre os prédios', 'Há um subsolo com água de chuva atrás da torre partida.'],
      gongo: 'Armas e mochilas reluzem dentro do chifre de vidro. Tito e Opala já pisam os cacos.', corrida: 'forca',
      centro: ['Atravessar os escombros e invadir o chifre', 'Você tira um da frente com o ombro e sai com lança, faca e mochila.'],
      meio: ['Catar a mochila presa nos ferros e sumir', 'Dentro há uma faca, arame e um cantil amassado.'],
      fuga: ['Entrar no primeiro prédio e sair pelos fundos', 'Os canhões ecoam entre as paredes. Nenhum é seu.'],
      eventos: [
        { t: 'A despensa soterrada', x: 'Sob uma laje rachada há latas intactas. O teto range.', o: [
          ['Entrar e sair em poucos segundos', 'Agilidade', { comida: 60, pat: 6 }, 'A laje cai um instante depois que você sai.', ['agilidade', 5], { saude: -35 }, 'Um bloco pega o seu ombro.'],
          ['Escorar a laje antes de entrar', 'Força', { comida: 55 }, 'A viga segura tempo bastante.', ['forca', 5], { saude: -20 }, 'A escora escorrega e esmaga a sua mão.'],
          ['Encher os braços com calma', 'Aproveitar tudo', { morrer: 'A laje não esperou.' }, 'O range vira estrondo.'],
        ] },
        { t: 'Sirenes', x: 'Todas as sirenes mortas da cidade tocam juntas, e os outros competidores saem das tocas.', o: [
          ['Subir num andar alto e só observar', 'Furtividade', { pat: 4, saber: 'terreno' }, 'Você descobre quem se esconde onde.', ['furtividade', 5], { saude: -28 }, 'Alguém subiu pela outra escada.'],
          ['Usar o barulho para mudar de esconderijo', 'Agilidade', { agua: 25 }, 'Você acha um porão com água parada e limpa.', ['agilidade', 5], { saude: -28 }, 'Numa esquina, uma lâmina espera.'],
          ['Ir para a avenida ver o que está acontecendo', 'Curiosidade', { morrer: 'A avenida era onde os favoritos esperavam.' }, 'Você sai ao descoberto.'],
        ] },
        { t: "O elevador", x: "No poço de um prédio, um cabo desce até uma sala com a luz ainda acesa.", o: [
          ["Descer pelo cabo","Força",{"comida":45,"item":"remédio","pat":8},"Um depósito intacto. Você sobe com os bolsos cheios.",["forca",6],{"saude":-32},"As mãos queimam no aço e você cai o último andar."],
          ["Improvisar uma corda com fios soltos","Sobrevivência",{"comida":40},"A corda aguenta ida e volta.",["sobrevivencia",6],{"saude":-25},"Um nó abre na subida."],
          ["Apertar o botão e ver se o elevador funciona","Sem esforço",{"morrer":"O elevador caiu com o andar inteiro."},"Um zumbido, um tranco, e depois o vazio."],
        ] },
        { t: "Cães de rua", x: "Uma matilha magra cerca a rua e começa a fechar o círculo.", o: [
          ["Subir pela escada de incêndio","Agilidade",{"pat":4},"Do alto, os latidos viram ruído.",["agilidade",5],{"saude":-30},"O primeiro degrau solta e os dentes alcançam."],
          ["Fazer barulho com um ferro e avançar","Força",{"pat":10},"O líder recua e os outros vão atrás.",["forca",6],{"saude":-38},"O barulho só os deixa mais bravos."],
          ["Jogar comida longe","Pagar a saída",{"comida":-25},"Eles disputam o pedaço e você sai pela lateral."],
        ] },
        { t: "A fonte da praça velha", x: "Num pátio, uma fonte volta a jorrar. As janelas em volta estão todas abertas.", o: [
          ["Esperar o escuro para encher o que puder","Furtividade",{"agua":80},"Nenhuma janela se mexe. Água à vontade.",["furtividade",5],{"saude":-28,"agua":30},"Você mal começa a beber e uma pedra vem de uma das janelas."],
          ["Correr, beber e voltar","Agilidade",{"agua":55,"pat":4},"Três goles longos e você já sumiu na sombra.",["agilidade",5],{"saude":-32},"Alguém esperava exatamente isso."],
          ["Procurar o cano que alimenta a fonte","Sobrevivência",{"agua":70},"Um vazamento escondido, longe de olhos.",["sobrevivencia",6],{"agua":-10},"O cano some sob o entulho."],
        ] },
      ] },
    { id: 'canion', nome: 'Cânion das águas',
      plataforma: 'Paredões vermelhos, um riacho de margem lamacenta na mata do vale e um lago verde. A Trompa é um chifre de cobre numa laje alta. O relógio conta 60, e as minas cercam as plataformas.',
      olhar: ['Seguir com os olhos as manchas verdes no paredão', 'Onde brota samambaia na rocha, há uma nascente.'],
      gongo: 'Cordas, lâminas e mochilas cobrem a laje do chifre de cobre. Tito e Opala já escalam.', corrida: 'agilidade',
      centro: ['Escalar a laje antes dos outros', 'Você chega ao topo na frente e desce com lança, faca e mochila.'],
      meio: ['Puxar a mochila pendurada na beira', 'Dentro há uma faca, corda e um cantil vazio.'],
      fuga: ['Descer para a mata do fundo do vale', 'O eco repete os canhões. Nenhum é seu.'],
      eventos: [
        { t: 'A enxurrada seca', x: 'Um ronco desce o cânion antes da água. O paredão tem poucas saliências.', o: [
          ['Escalar até a primeira saliência', 'Agilidade', { pat: 6 }, 'A água barrenta passa sob os seus pés.', ['agilidade', 5], { saude: -38 }, 'Os pés ficam na água e a corrente puxa.'],
          ['Segurar-se numa raiz grossa e aguentar', 'Força', { agua: 40 }, 'Os braços aguentam, e ainda sobra água nas poças.', ['forca', 6], { saude: -35 }, 'A raiz arranca.'],
          ['Correr pelo leito, na frente da água', 'Ganhar distância', { morrer: 'A enxurrada é mais rápida que qualquer corrida.' }, 'O ronco encosta nas suas costas.'],
        ] },
        { t: 'Ninhos no paredão', x: 'Aves grandes chocam ovos em buracos na rocha. Há comida para dias lá em cima.', o: [
          ['Subir na hora em que saem para caçar', 'Paciência e braço', { comida: 55, pat: 4 }, 'Você desce com os bolsos cheios antes da volta delas.', ['sobrevivencia', 5], { saude: -28 }, 'Calculou mal: uma delas volta cedo e ataca.'],
          ['Derrubar um ninho baixo com uma pedra', 'Força', { comida: 30 }, 'Dois ovos sobrevivem à queda.', ['forca', 5], {}, 'A pedra volta e você desiste.'],
          ['Subir de uma vez, com as aves lá', 'Fome fala alto', { morrer: 'No paredão não há como se defender de um bando.' }, 'A primeira bicada vem nos dedos.'],
        ] },
        { t: "Pedras que rolam", x: "Seixos começam a pingar do alto. Logo são blocos.", o: [
          ["Colar-se sob uma saliência","Cabeça fria",{"pat":4},"A pedra passa por cima e levanta poeira.",["sobrevivencia",5],{"saude":-35},"A saliência escolhida racha."],
          ["Correr em zigue-zague","Agilidade",{"pat":6},"Você lê cada bloco antes de cair.",["agilidade",6],{"saude":-38},"Um bloco acerta o seu quadril."],
          ["Olhar para cima e esperar","Ver quem empurra",{"saude":-45},"A poeira cega. A pedra seguinte acha você."],
        ] },
        { t: "A ponte de corda", x: "Uma ponte velha cruza o vão. Do outro lado há um pé carregado de figos.", o: [
          ["Atravessar segurando firme os corrimãos","Força",{"comida":50},"A ponte balança, os braços aguentam.",["forca",5],{"saude":-30},"Uma tábua quebra e você fica por um fio, com as mãos quase soltando."],
          ["Passar correndo, de leve","Agilidade",{"comida":55,"pat":6},"Mal toca as tábuas.",["agilidade",6],{"saude":-35},"A corda estala no meio."],
          ["Cortar caminho pulando o vão no ponto estreito","Parece dar",{"morrer":"O vão era mais largo do que a sombra mostrava."},"Faltam dois palmos."],
        ] },
        { t: "Eco de vozes", x: "O paredão devolve a conversa de dois competidores planejando uma emboscada. O eco esconde de onde vem.", o: [
          ["Escutar até descobrir o lugar","Sobrevivência",{"pat":6,"saber":"terreno"},"Agora você sabe onde esperam, e por onde não passar.",["sobrevivencia",5],{"saude":-26},"Você anda direto para onde eles estão."],
          ["Sair dali sem fazer som","Furtividade",{},"Nem um seixo rola.",["furtividade",4],{"saude":-26},"Um seixo rola, e o eco avisa os dois."],
          ["Gritar uma pista falsa","Carisma",{"pat":12},"Eles correm para o lado errado, e a Cidadela ri.",["carisma",6],{"saude":-30},"Eles reconhecem a farsa pela voz."],
        ] },
      ] },
  ];

  if (typeof module !== 'undefined') module.exports = ARENAS;
  else raiz.Arenas = ARENAS;
})(typeof window !== 'undefined' ? window : globalThis);
