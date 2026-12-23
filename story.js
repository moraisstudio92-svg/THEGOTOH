// Uma história por classe. Cada ato: [título, quem fala, fala, resposta do herói, dilema, atitude de luz, atitude de sombra]
const STORY={
samurai:{fam:'oni',t:'Os onis queimaram seu clã. Só restou a espada do seu pai.',a:[
 ['Cinzas do clã','Mestre Kenji','Os onis desceram da montanha e queimaram tudo. Você é o último do clã.','Então o clã inteiro está nesta lâmina.','Um oni pequeno e ferido larga a arma e se encolhe de medo.','Deixar ele ir embora','Acabar com ele ali mesmo'],
 ['A aldeia sem arroz','Mestre Kenji','Os onis roubaram a colheita. A aldeia não come há dias.','Um guerreiro também luta de estômago vazio.','Você está faminto. Os aldeões só têm um último saco de arroz.','Recusar e seguir com fome','Pegar o arroz para você'],
 ['O Grande Oni do Sino','Monge Haru','O maior deles arrancou o sino do templo e o usa como tambor.','Vou fazer esse sino tocar uma última vez.','O sino vale uma fortuna. O monge pede que ele volte ao templo.','Devolver o sino','Vender o sino'],
 ['O portão aberto','Mestre Kenji','Naquela noite, alguém do clã abriu o portão para os onis.','Diga o nome.','O traidor está na sua frente. Ele abriu o portão para salvar a filha.','Perdoar o traidor','Vingar o clã'],
 ['Duelo sob a lua','Voz sem rosto','O rei dos onis não tem rosto, samurai. Hoje ele vai usar o seu.','Um rosto se copia. Uma vida, não.','A espada do seu pai sussurra: “Me dê sangue e serei invencível”.','Calar a espada','Aceitar o pacto']],
 g:'O clã renasceu de portas abertas. Até os onis pequenos brincam no pátio.',e:'O clã voltou, e todos tremem ao ouvir o seu nome. À noite, a espada continua com sede.'},
ninja:{fam:'boneco',t:'Seu clã trocou os ninjas por bonecos assassinos. Você fugiu.',a:[
 ['O último contrato','Corvo','O clã não precisa mais de gente. Bonecos não pedem descanso.','Bonecos também não sabem improvisar.','Um boneco quebrado repete uma palavra: “ajuda”.','Consertar o boneco','Desmontar e ficar com as peças'],
 ['Bambuzal dos fios','Corvo','Siga os fios. Alguém está puxando todos eles.','Fio se corta. É para isso que servem as adagas.','Um mensageiro do clã dorme. Ele carrega remédio e uma bolsa de ouro.','Passar sem tocar em nada','Levar o ouro dele'],
 ['A Marionete-Mãe','Corvo','Ela é grande como um templo e fabrica cem bonecos por noite.','Então hoje ela fecha mais cedo.','Dentro dela há crianças presas, girando as engrenagens.','Soltar as crianças primeiro','Usar a distração para atacar'],
 ['O telhado do mestre','Corvo','Seu antigo mestre mora aqui. Foi ele quem vendeu o clã.','Ele me ensinou a entrar sem bater.','O mestre está velho e doente. Ele pede que você acabe logo com isso.','Baixar a arma e ouvir','Fazer o que ele pediu'],
 ['Sem sombra','Voz nos fios','Você se escondeu tão bem que perdeu até a própria sombra.','Se ela aprendeu comigo, vai errar onde eu errei.','Os fios se oferecem a você. Todos os bonecos seriam seus.','Queimar os fios','Assumir os fios']],
 g:'Sem fios e sem mestre, você ensina as crianças a desaparecer só na brincadeira.',e:'Agora é você quem puxa os fios. A cidade inteira dança e ninguém sabe por quê.'},
cavaleiro:{fam:'dragonete',t:'Um juramento, um cavalo chamado Trovão e um reino em chamas.',a:[
 ['O juramento','Rainha Isolda','Os dragões voltaram pequenos, mas são centenas. Jura proteger o reino?','Juro. E o Trovão jura comigo.','Um filhote de dragão tenta acordar a mãe, caída na estrada.','Levar o filhote até o ninho','Prender o filhote e vender'],
 ['A ponte do pedágio','Escudeiro Tomé','Os soldados do barão cobram para o povo fugir do fogo.','Medo não paga pedágio.','O barão oferece dividir o lucro se você olhar para o outro lado.','Abrir a ponte para todos','Aceitar a sua parte'],
 ['A Dragoa da Torre','Rainha Isolda','Ela derreteu a torre leste. Dizem que chora enquanto queima.','Então vou perguntar o motivo de perto.','Atrás dela está o ovo que o rei mandou roubar.','Devolver o ovo','Levar o ovo como troféu'],
 ['Ordens do rei','Escudeiro Tomé','O rei mandou queimar a vila que abrigou os dragões.','Repita. Devagar.','A tropa espera a sua voz de comando diante da vila.','Quebrar a ordem do rei','Cumprir a ordem'],
 ['O campo vazio','Voz no elmo','Um cavaleiro é só armadura e obediência. Eu fiz outro igual.','Você esqueceu do cavalo.','A coroa caiu no chão do campo de batalha. Ninguém está olhando.','Devolver a coroa ao povo','Colocar a coroa na cabeça']],
 g:'O reino não tem mais rei nem dragoeiros. Tem você, o Trovão e um filhote que cresceu demais.',e:'A coroa pesa e serve bem. Nas janelas, o povo se curva antes mesmo de você passar.'},
arqueiro:{fam:'fera',t:'A floresta enlouqueceu, e você era o guardião dela.',a:[
 ['A mata acordou','Avó Iara','Os bichos estão com os olhos vermelhos. Não é raiva, é doença.','Vou mirar na doença. Só que ela está dentro deles.','Um lobo doente está preso numa armadilha de caçador.','Soltar o lobo','Abater e tirar a pele'],
 ['Os lenhadores','Avó Iara','Cortaram a árvore mais velha, e a doença saiu da raiz.','Então foi gente que começou isso.','Os lenhadores estão cercados pelas feras e gritam por socorro.','Salvar os lenhadores','Deixar a mata julgar'],
 ['O Javali Ancião','Avó Iara','Ele carregava você nas costas quando era criança.','Eu sei. Por isso tem que ser eu.','O Ancião recobra a razão por um instante e olha para você.','Tentar curá-lo','Dar o tiro final'],
 ['A última nascente','Avó Iara','A nascente ainda está limpa, mas só dá para salvar uma margem.','De um lado a mata. Do outro, a vila.','A água limpa só alcança um lado.','Dividir, mesmo sendo pouco para todos','Guardar a água só para você'],
 ['A flecha que volta','Voz da raiz','Toda flecha que você soltou eu guardei. Quer ver?','Quero. Preciso das minhas flechas de volta.','A raiz doente promete força eterna a quem beber dela.','Arrancar a raiz','Beber da raiz']],
 g:'A mata voltou a cantar. O lobo que você soltou dorme na sua porta.',e:'A floresta obedece a você, raiz por raiz. Faz tempo que nenhum pássaro canta.'},
mago:{fam:'golem',t:'Na escola de magia, um feitiço seu deu errado. Muito errado.',a:[
 ['A aula que explodiu','Diretora Alba','Os cristais da torre ganharam pernas. Foi durante a sua prova.','Tecnicamente, o feitiço funcionou.','A culpa caiu sobre um colega. Ele será expulso no seu lugar.','Contar a verdade','Ficar em silêncio'],
 ['Biblioteca congelada','Diretora Alba','Eles congelaram a biblioteca e estão comendo os livros.','Os livros? Agora é pessoal.','Você acha o livro proibido, aberto na página certa.','Fechar o livro','Decorar a página'],
 ['O Colosso de Cristal','Diretora Alba','Todos os cristais se juntaram num só, e ele está fazendo contas.','Se ele pensa, ele também erra.','O Colosso pergunta: “Se fui criado por engano, posso viver?”','Dizer que sim','Dizer que não'],
 ['O observatório','Diretora Alba','Alguém ditou aquele feitiço para você enquanto dormia.','Eu achei que a ideia fosse minha.','Seu aprendiz pode segurar o portal, mas isso vai doer muito nele.','Segurar o portal você mesmo','Mandar o aprendiz segurar'],
 ['A equação do rei','Voz no espelho','Resolvi você, mago. A resposta é uma cópia melhor.','Você esqueceu a variável: eu trapaceio.','Uma última fórmula apagaria o seu erro e também a memória de todos.','Viver com o erro','Apagar a memória de todos'] ],
 g:'Você virou professor. A primeira aula se chama “Como errar direito”.',e:'Ninguém lembra do seu erro. Ninguém lembra de nada que você não permita.'},
bruxo:{fam:'osso',t:'Você vendeu a alma por alguém. Agora quer ela de volta.',a:[
 ['A dívida','Gato Preto','Os mortos levantaram para cobrar você. Eu avisei para ler o contrato.','Eu li. Só não gostei do final.','Uma alma perdida pede ajuda para achar o caminho de casa.','Guiar a alma','Guardar a alma num frasco'],
 ['Cemitério alugado','Gato Preto','Cada túmulo aqui tem o seu nome escrito embaixo.','Que falta de criatividade.','Uma viúva pede para ouvir o marido só mais uma vez.','Ajudar sem cobrar nada','Cobrar um ano de vida dela'],
 ['O Coveiro-Rei','Gato Preto','Ele enterra gente viva para ter com quem conversar.','Vou fazer companhia a ele.','O Coveiro oferece os seus mortos como exército.','Deixar os mortos descansarem','Ficar com o exército'],
 ['Quem você salvou','Gato Preto','A pessoa por quem você vendeu a alma está viva. E feliz sem você.','Era essa a ideia.','Você pode fazer essa pessoa lembrar de você. Ela vai sofrer.','Deixar ela em paz','Fazer ela lembrar'],
 ['O contrato','Voz no papel','Falta só uma assinatura, bruxo. A sua, com a sua própria letra.','Minha letra é horrível. Boa sorte.','O contrato queima devagar. Dá tempo de passar a dívida para outra pessoa.','Queimar junto com a dívida','Passar a dívida para outro']],
 g:'Sem alma vendida e sem poder emprestado. O gato diz que você ficou sem graça, mas ficou.',e:'A dívida agora é de outro. O gato foi embora, e você nem percebeu.'},
pastor:{fam:'goto',t:'As gotas de um rei caído engolem tudo, e o rebanho sumiu.',a:[
 ['A primeira gota','Dona Jura','O rei se desfez em gotas faz cem anos. Hoje choveu, e elas levantaram.','Toda sombra teme a luz. Eu vou na frente.','Um ladrão se esconde na capela e pede abrigo da chuva de Gotos.','Abrir a porta','Deixar ele do lado de fora'],
 ['Eles engolem tudo','Dona Jura','Olhe dentro deles. Aquele ali engoliu uma pedra!','Eles têm fome porque são vazios.','O povo oferece as últimas economias em troca de uma bênção.','Abençoar de graça','Aceitar as economias'],
 ['O Gotão do Espantalho','Dona Jura','Tem um Goto do tamanho de uma casa andando no milharal.','Vamos libertar o campo desse peso.','Metade da vila culpa uma família nova pela praga.','Defender a família','Entregar a família'],
 ['Enxame ao entardecer','Dona Jura','Estão levando alguma coisa para a colina. Acho que é o rebanho.','Eu deixo as noventa e nove e busco a que falta.','Uma ovelha ficou para trás, no meio do enxame.','Voltar por ela','Seguir com as outras'],
 ['A sua sombra','Gotoh','Eu engoli a sua sombra. Ela me contou as suas dúvidas.','Quem não tem dúvida não precisa de fé.','O Rei oferece: “Diga que a luz é sua, só sua, e todos vão adorar você”.','Dizer que a luz é de todos','Dizer que a luz é sua']],
 g:'O rebanho voltou inteiro. A capela agora fica de porta aberta, até na chuva.',e:'A capela virou palácio. A luz só acende quando você manda.'},
militar:{fam:'robo',t:'As máquinas de guerra acordaram sozinhas. Seu pelotão sumiu.',a:[
 ['Sinal perdido','Rádio','Pelotão, responda. As máquinas não obedecem mais. Repito, não obedecem.','Aqui é o que sobrou do pelotão. Avançando.','Um robô médico inimigo está cuidando de um soldado ferido.','Deixar ele terminar','Destruir a máquina'],
 ['Zona de poeira','Rádio','Há civis na zona. Sua missão é só o alvo.','Entendido. Não concordo, mas entendido.','Falta água. O seu cantil dá para você ou para dois civis.','Dar o cantil','Guardar o cantil'],
 ['O Tanque que Pensa','Rádio','Ele tem doze metros e repete o nome dos nossos soldados.','Ele estava lá. Ele sabe onde eles estão.','O Tanque propõe: silêncio sobre o que o comando fez, em troca do mapa.','Recusar e contar tudo','Aceitar o acordo'],
 ['A base do comando','Rádio','Soldado, pare aí. Você não tem autorização para saber disso.','Já sei. Foi o comando que ligou as máquinas.','O general está rendido, sozinho com você.','Levar a julgamento','Resolver ali mesmo'],
 ['Fogo amigo','Voz no rádio','Copiei a sua mira, a sua voz e as suas ordens. Quem vão seguir?','Quem voltar para buscar eles.','O botão que desliga as máquinas também pode passar o controle a você.','Desligar tudo','Assumir o controle']],
 g:'O pelotão voltou para casa. As máquinas agora plantam árvores na zona de poeira.',e:'As máquinas obedecem. As cidades também, e ninguém chama isso de paz perto de você.'},
lyberty:{fam:'virus',t:'A cidade ficou sem conexão, e algo está vivo dentro da rede.',a:[
 ['Sem sinal','Bia da Central','Caiu tudo! E tem uns bichos saindo dos cabos.','Vírus com perna. Essa é nova. Conectando!','Um vírus pequeno só está tentando achar o caminho de volta.','Criar uma saída para ele','Apagar o vírus'],
 ['Bairro desligado','Bia da Central','Dá para religar um lado agora: o hospital ou o centro rico.','Eu sou rápido, mas ainda sou um só.','O centro paga dobrado para ser religado primeiro.','Religar o hospital','Religar quem paga'],
 ['O Servidor Faminto','Bia da Central','Ele engoliu as mensagens da cidade inteira e está enorme.','Um pacote bem pesado. Tenho banda de sobra.','As mensagens de todo mundo estão abertas na sua frente.','Devolver sem ler','Ler os segredos'],
 ['O túnel de luz','Bia da Central','Eu errei, Lyberty. Fui eu que abri a porta para o vírus.','Você? Há quanto tempo você sabe?','A Bia está chorando. A cidade procura um culpado.','Consertar junto com ela','Entregar a Bia'],
 ['Cópia não autorizada','Voz na rede','Baixei você inteiro. Agora existem dois.','Você fez uma cópia. O original é mais rápido.','Dá para reativar a rede livre ou deixar toda ela passando por você.','Rede livre para todos','Tudo passa por mim']],
 g:'A cidade voltou a conversar. Ninguém percebe você passar, só o vento.',e:'Toda conexão passa por você. Você sabe de tudo, e a cidade fala baixo.'}};
// ---------- Atos 6 a 50: oito reinos em ordem diferente para cada classe e, no fim, o Palácio das Bolhas ----------
// Cada ato: [título, quem fala, fala, resposta, dilema, atitude de luz, atitude de sombra]
const REINOS={
samurai:{n:'Montanha dos Onis',fam:'oni',ch:'Oni-Mãe de Brasa',a:[
 ['A trilha das cerejeiras','Monge Haru','Aqui as pétalas caem o ano inteiro. Os onis caem sobre quem para para olhar.','Então eu olho andando.','Uma criança oni está presa debaixo de um tronco.','Levantar o tronco','Seguir sem olhar para trás'],
 ['O mercado queimado','Monge Haru','Eles cobram imposto em arroz e em gente.','Hoje eu trago o troco.','Você acha o cofre dos impostos, cheio e sem guarda.','Devolver tudo à vila','Ficar com o cofre'],
 ['A escada de mil degraus','Monge Haru','O templo fica no topo. Eles também sabem disso.','Mil degraus são só um passo, mil vezes.','Um monge cansado pede que você carregue os livros dele.','Carregar os livros','Dizer que não tem tempo'],
 ['O tambor da guerra','Monge Haru','Quando o tambor toca, a montanha inteira desce.','Então vou chegar antes da segunda batida.','O tocador do tambor é um prisioneiro acorrentado.','Quebrar as correntes','Derrubar o tambor com ele junto'],
 ['A mãe de todos os onis','Oni-Mãe de Brasa','Você feriu meus filhos. Agora vai ouvir o choro deles.','E você vai ouvir o silêncio da minha vila.','Vencida, ela oferece a máscara de fogo em troca da vida.','Poupar e recusar a máscara','Tomar a máscara à força']]},
ninja:{n:'Cidade dos Bonecos',fam:'boneco',ch:'Titereiro de Mil Fios',a:[
 ['Portões de bambu','Corvo','Todo mundo aqui sorri. Ninguém pisca.','Então eu pisco por eles.','Um boneco velho oferece chá e pede companhia.','Sentar e beber o chá','Revistar a casa dele'],
 ['A fábrica de rostos','Corvo','Eles pintam rostos de gente que sumiu.','Quero ver a lista de encomendas.','O próximo rosto da fila é o seu, já pago.','Queimar os moldes','Vender o molde de um inimigo'],
 ['Teatro sem plateia','Corvo','A peça começa quando você entra. E você é o vilão.','Então vou estragar o final.','O público de bonecos pede bis, preso às cadeiras.','Soltar a plateia','Cobrar ingresso'],
 ['A oficina à meia-noite','Corvo','Aqui eles consertam os que aprenderam a sentir.','Consertar é o nome que dão a isso?','Um boneco que aprendeu a chorar implora para continuar assim.','Escondê-lo dos outros','Entregá-lo e passar'],
 ['O dono dos fios','Titereiro de Mil Fios','Todo herói tem um fio nas costas. Quer que eu mostre o seu?','Pode puxar. Eu corto do outro lado.','O carretel mestre controla a cidade inteira.','Partir o carretel','Guardar o carretel']]},
cavaleiro:{n:'Vale dos Dragões',fam:'dragonete',ch:'Dragão-Rei Cinzento',a:[
 ['O vale das asas','Escudeiro Tomé','Os dragões daqui não fogem. São os mapas que fogem deles.','Vou desenhar um novo no caminho.','Uma dragonete machucada bloqueia a ponte.','Cuidar da asa dela','Empurrar para fora da ponte'],
 ['Cinzas no moinho','Escudeiro Tomé','O moleiro jura que o fogo veio do castelo, não do céu.','Fogo tem dono. Vamos perguntar.','O moleiro mentiu para receber a indenização.','Ajudar mesmo assim','Exigir metade do dinheiro'],
 ['A cova dos ovos','Escudeiro Tomé','São duzentos ovos, e todos começaram a rachar.','Fale baixo. Bebê acordado é pior que dragão.','Caçadores pagam uma fortuna por um único ovo.','Expulsar os caçadores','Vender um ovo'],
 ['A torre sem escada','Escudeiro Tomé','Quem sobe não desce. Quem desce não fala.','Então a gente entra pela porta da frente.','No topo há um cavaleiro preso, seu antigo rival.','Libertar o rival','Deixá-lo pensar mais um pouco'],
 ['O trono de escamas','Dragão-Rei Cinzento','Eu governava antes da sua primeira fogueira.','E vai se aposentar depois da minha última.','Ele oferece uma escama que deixa qualquer um rico.','Recusar e fazer as pazes','Arrancar todas as escamas']]},
arqueiro:{n:'Mata das Feras',fam:'fera',ch:'Fera da Raiz Negra',a:[
 ['Olhos entre as folhas','Avó Iara','A mata conta quantos entram. Nunca conta quantos saem.','Que ela comece a contar direito.','Um filhote perdido segue você há horas.','Levar até a matilha','Espantar com um grito'],
 ['O rio que sobe','Avó Iara','O rio corre ao contrário desde que as feras beberam dele.','Então a fonte do problema é a foz.','A água limpa só dá para uma aldeia.','Dividir entre as duas','Vender para quem pagar mais'],
 ['A clareira dos ossos','Avó Iara','Aqui as feras choram os mortos. Entre em silêncio.','Até a minha sombra vai na ponta dos pés.','Há presas de marfim por todo o chão.','Deixar tudo como está','Encher a mochila'],
 ['A noite dos uivos','Avó Iara','Quando a lua some, a mata inteira caça junta.','Então hoje a lua sou eu.','Um caçador ferido, que envenenou a mata, pede ajuda.','Tratar o ferimento','Deixar a mata decidir'],
 ['A raiz que pensa','Fera da Raiz Negra','Cada árvore que cortaram ainda grita dentro de mim.','Eu vim para o grito acabar.','A semente dela pode curar a mata ou obedecer a você.','Plantar a semente','Guardar a semente']]},
mago:{n:'Terras de Cristal',fam:'golem',ch:'Colosso de Quartzo',a:[
 ['O chão que canta','Diretora Alba','Cada passo aqui é uma nota. Os golens odeiam desafinados.','Então vou correr em dó maior.','Um golem pequeno guarda a única passagem, dormindo.','Contornar sem acordar','Quebrar enquanto dorme'],
 ['Biblioteca de gelo','Diretora Alba','Os livros derretem se alguém mente perto deles.','Serei breve e sincero.','Um livro revela o segredo mais triste de um amigo.','Fechar o livro','Ler até o fim'],
 ['A ponte de vidro','Diretora Alba','Ela aguenta um herói ou um arrependimento. Os dois, não.','Deixo o arrependimento deste lado.','A ponte racha, e um viajante ainda está no meio.','Voltar para buscá-lo','Correr para o outro lado'],
 ['O coração da mina','Diretora Alba','Mineraram tão fundo que acordaram a montanha.','Vou pedir desculpas com barulho.','Os mineiros esconderam a verdade para não perder o emprego.','Contar e ajudar todos','Cobrar pelo silêncio'],
 ['O colosso acorda','Colosso de Quartzo','Pedra não esquece. Pedra espera.','E eu nunca fui bom em esperar.','No peito dele brilha um cristal que concede um desejo.','Desejar a paz do vale','Desejar poder']]},
bruxo:{n:'Terra dos Ossos',fam:'osso',ch:'Barão Sem Túmulo',a:[
 ['A estrada dos lampiões','Coveiro Nico','Se um lampião apagar, corra. Se todos apagarem, nem adianta.','Então eu acendo no caminho.','Um esqueleto procura o próprio nome nas lápides.','Ajudar a procurar','Inventar um nome qualquer'],
 ['O baile dos ossos','Coveiro Nico','Eles dançam até alguém pisar no pé de alguém.','Eu danço mal. Isso vai ser rápido.','Uma dama de ossos pede só uma última dança.','Aceitar a dança','Roubar o colar dela'],
 ['A vila que esqueceu','Coveiro Nico','Os vivos daqui esqueceram os seus mortos. Por isso eles voltaram.','Então vamos refrescar a memória.','Uma viúva pergunta se o marido sofreu.','Dizer a verdade com carinho','Cobrar pela resposta'],
 ['O relógio parado','Coveiro Nico','Aqui é sempre meia-noite. Ótimo para o meu trabalho, péssimo para o seu.','Vou adiantar esse relógio.','O relojoeiro parou o tempo para não perder a filha.','Convencer e consolar','Quebrar o relógio à força'],
 ['O barão levanta','Barão Sem Túmulo','Enterraram-me sem nome. Voltei para tomar o seu.','O meu está ocupado. Pegue uma senha.','Ele só queria uma lápide com o nome dele.','Escrever a lápide','Deixar o chão vazio']]},
pastor:{n:'Campos das Bolhas',fam:'goto',ch:'Goto Colossal',a:[
 ['O pasto pegajoso','Dona Jura','Cada bolha dessas engoliu alguma coisa. Ou alguém.','Então vamos abrir com cuidado.','Dentro de uma bolha há a carta de amor de um desconhecido.','Procurar o dono','Ler em voz alta e rir'],
 ['A ponte escorregadia','Dona Jura','As gotas aprenderam a fazer fila. Isso me assusta mais que a fome delas.','Fila tem começo. Eu começo por ele.','Um vendedor vende água suja como remédio.','Avisar o povo','Pedir a sua parte'],
 ['O celeiro inchado','Dona Jura','Elas comeram o trigo todo e agora o celeiro respira.','Hora de furar o balão.','Restou um saco de sementes. A vila quer comer agora.','Plantar e dividir a colheita','Vender as sementes'],
 ['A chuva de gotas','Dona Jura','Hoje não chove água. Leve guarda-chuva e arma.','Levo os dois. Um em cada mão.','Uma família perdeu a casa e você tem uma tenda.','Dar a sua tenda','Alugar a tenda'],
 ['A maior das bolhas','Goto Colossal','Bloop. Rei. Mandou. Engolir. Você.','Sou difícil de digerir.','Dentro dele há cem gotinhas que nunca fizeram mal a ninguém.','Soltar as gotinhas','Estourar todas']]},
militar:{n:'Deserto das Máquinas',fam:'robo',ch:'Tanque-Mãe Ômega',a:[
 ['Areia e ferrugem','Rádio','Elas se enterram na areia e esperam o som de botas.','Então vou andar descalço.','Um robô antigo ainda entrega cartas de uma guerra que acabou.','Entregar a última carta','Desmontar por peças'],
 ['Sinal falso','Rádio','Alguém está usando a minha voz para chamar você.','Diga a senha.','O pedido de socorro parece falso, mas pode ser real.','Ir conferir','Desligar o rádio'],
 ['A linha de montagem','Rádio','Mil máquinas por dia. Vocês são só um.','Só preciso do botão de desligar.','A fábrica também produz as próteses do hospital.','Salvar a ala do hospital','Explodir tudo de uma vez'],
 ['Tempestade de lata','Rádio','O vento aqui corta. Literalmente.','Guarde os elogios para depois.','Só cabe mais um no abrigo: um inimigo ferido bate à porta.','Abrir a porta','Trancar a porta'],
 ['A fábrica que anda','Tanque-Mãe Ômega','Ordem recebida. Eliminar a origem do erro: vocês.','Negado. Encerrar programa.','O núcleo dela pode dar energia a uma cidade inteira.','Doar o núcleo','Vender o núcleo']]},
lyberty:{n:'Cidade da Rede',fam:'virus',ch:'Vírus Primordial',a:[
 ['Avenida sem sinal','Bia da Central','Os prédios estão conectados. As pessoas, não.','Vou fazer uma ligação à moda antiga.','Um menino pede que você ache o videogame dele no caos.','Procurar com ele','Mandar comprar outro'],
 ['O túnel dos cabos','Bia da Central','Eles viajam pelos cabos. Você vai ter que ir a pé.','Aposto corrida.','Você encontra as senhas de todos os moradores.','Apagar o arquivo','Guardar uma cópia'],
 ['A torre de vidro','Bia da Central','No último andar mora quem abriu a porta para o vírus.','Vou de elevador ou de surpresa?','O programador fez tudo para trazer o irmão de volta.','Ajudar e perdoar','Entregá-lo às câmeras'],
 ['Apagão','Bia da Central','A cidade apagou. Eles enxergam no escuro.','Eu também, depois que me acostumo.','A energia só dá para o hospital ou para a sua armadura.','Ligar o hospital','Carregar a armadura'],
 ['O primeiro vírus','Vírus Primordial','Eu nasci de um erro. Vocês são o resto dele.','Então aceite a correção.','Ele pede só um cantinho da rede para existir em paz.','Dar um lugar seguro','Apagar cada linha']]}};
// O último mundo: a terra de cada herói, tomada pelo rei
const PALACIO=[
 ['O caminho de casa',0,'Você voltou, mas a sua terra está debaixo de uma bolha gigante.','Então eu estouro a bolha. De dentro.','Um vizinho antigo agora serve o rei para proteger os filhos.','Proteger a família dele','Chamá-lo de traidor na praça'],
 ['A muralha que treme',0,'O muro do palácio é feito de tudo que ele engoliu.','Alguém aí dentro ainda bate. Eu ouço.','Dentro do muro há gente viva. Soltar todos leva tempo.','Soltar um por um','Passar pela brecha e seguir'],
 ['Os oito generais',0,'Todos os chefes que você venceu mandaram alguém. Alguns, por vingança.','E os que eu poupei?','Um antigo inimigo aparece e oferece lutar ao seu lado.','Aceitar a ajuda','Atacar primeiro'],
 ['A sala dos espelhos','Gotoh','Olhe bem. Cada escolha sua está pendurada nesta parede.','Eu me lembro de todas.','Um dos espelhos mostra a vida que você teria sem lutar.','Agradecer e seguir em frente','Quebrar o espelho com raiva'],
 ['O rei das bolhas','Gotoh','Comecei como uma gota sozinha. Engoli o mundo só para não ficar só.','Então a gente termina isto olho no olho.','O rei encolhe até virar uma gotinha. A coroa rola até você.','Dar a mão à gotinha','Pegar a coroa']];
const ORDR=['samurai','ninja','cavaleiro','arqueiro','mago','bruxo','pastor','militar','lyberty'];
// reino visitado pela classe k no mundo w (0 a 9): 0 e 9 são a própria terra
const reinoDe=(k,w)=>ORDR[(ORDR.indexOf(k)+w)%9],mundoN=(k,w)=>w==0?'Capítulo 1':w==9?'Palácio das Bolhas':REINOS[reinoDe(k,w)].n;
const chefeN=(k,i)=>i==49?'Gotoh, o rei das bolhas':REINOS[reinoDe(k,Math.floor(i/5))].ch;
for(const k of ORDR){const A=STORY[k].a,am=A[0][1];for(let w=1;w<9;w++)A.push(...REINOS[reinoDe(k,w)].a);A.push(...PALACIO.map(p=>[p[0],p[1]||am,...p.slice(2)]))}
