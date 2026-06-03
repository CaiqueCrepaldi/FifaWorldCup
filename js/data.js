const TEAMS = {
  brasil: {
    id: "brasil", name: "Brasil", flag: "🇧🇷", group: "A", confederation: "CONMEBOL",
    worldCups: 22, titles: 5, titleYears: [1958, 1962, 1970, 1994, 2002],
    bestResult: "Campeão (5×)",
    appearances: [1930,1934,1938,1950,1954,1958,1962,1966,1970,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Pelé","Ronaldo","Ronaldinho","Zico","Romário","Rivaldo","Roberto Carlos","Cafu"],
    history: "O Brasil é o maior campeão da história da Copa do Mundo com 5 títulos conquistados em 1958, 1962, 1970, 1994 e 2002. É o único país a ter participado de todas as 22 edições do torneio sem nunca ter ficado de fora. A Seleção Canarinho é sinônimo de futebol: o estilo brasileiro, caracterizado pela habilidade, criatividade e jogo coletivo, influenciou o esporte no mundo inteiro. Pelé, considerado o maior jogador de todos os tempos, conquistou três títulos mundiais com a camisa 10. Em 2002, no Japão e Coreia, Ronaldo Fenômeno foi o grande destaque com 8 gols, levando o Brasil ao penta de forma invicta.",
    copa2026: "Em 2026, o Brasil chega com o objetivo de conquistar o aguardado hexacampeonato, encerrando uma espera que começou em 2002. Com uma nova geração talentosa liderada por Vinícius Jr., Rodrygo e Endrick, a Seleção é um dos grandes favoritos ao título.",
    color: "#009c3b"
  },
  argentina: {
    id: "argentina", name: "Argentina", flag: "🇦🇷", group: "A", confederation: "CONMEBOL",
    worldCups: 18, titles: 3, titleYears: [1978, 1986, 2022],
    bestResult: "Campeão (3×)",
    appearances: [1930,1934,1958,1962,1966,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Lionel Messi","Diego Maradona","Gabriel Batistuta","Mario Kempes","Osvaldo Ardiles"],
    history: "A Argentina é tricampeã mundial com títulos em 1978 (em casa), 1986 (com Maradona) e 2022 (com Messi). A Copa de 1986 no México ficou marcada para sempre pelo gênio de Diego Maradona, que conduziu a Argentina ao título com a 'Mão de Deus' e o 'Gol do Século' contra a Inglaterra. Em 2022 no Catar, Lionel Messi conquistou o único troféu que faltava em sua carreira lendária, numa final dramática contra a França que terminou em 3×3 e foi decidida nos pênaltis.",
    copa2026: "Atual campeã do mundo, a Argentina chega ao torneio como uma das grandes favoritas. Lionel Messi, em possivelmente sua última Copa do Mundo, será o grande centro das atenções. O time conta com jovens talentos ao lado dos veteranos campeões de 2022.",
    color: "#75aadb"
  },
  nigeria: {
    id: "nigeria", name: "Nigéria", flag: "🇳🇬", group: "A", confederation: "CAF",
    worldCups: 7, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (1994, 1998, 2014)",
    appearances: [1994,1998,2002,2010,2014,2018,2022],
    legendPlayers: ["Rashidi Yekini","Jay-Jay Okocha","Nwankwo Kanu","Victor Osimhen"],
    history: "As Super Águias chegaram ao futebol mundial em 1994 com uma das melhores estreias, chegando às oitavas. Com jogadores como Jay-Jay Okocha, um dos mais habilidosos de sua geração, a Nigéria é uma das seleções africanas mais populares do mundo.",
    copa2026: "Com Victor Osimhen entre os melhores centroavantes do mundo, a Nigéria tem potencial para uma grande campanha. O time nigeriano combina poder físico com habilidade técnica.",
    color: "#008751"
  },
  servia: {
    id: "servia", name: "Sérvia", flag: "🇷🇸", group: "A", confederation: "UEFA",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Fase de grupos",
    appearances: [2006, 2010, 2018, 2022],
    legendPlayers: ["Dejan Stanković","Nemanja Vidić","Aleksandar Mitrović","Dušan Vlahović"],
    history: "A Sérvia (e antes Iugoslávia) tem tradição no futebol europeu. Com Dušan Vlahović e Aleksandar Mitrović como dupla de ataque aterrorizante, é um dos times europeus com maior poder ofensivo.",
    copa2026: "A Sérvia chega com uma geração técnica e fisicamente forte. Vlahović e Mitrović formam uma das melhores duplas de centroavantes do torneio.",
    color: "#c6363c"
  },
  franca: {
    id: "franca", name: "França", flag: "🇫🇷", group: "B", confederation: "UEFA",
    worldCups: 16, titles: 2, titleYears: [1998, 2018],
    bestResult: "Campeão (2×)",
    appearances: [1930,1934,1938,1954,1958,1966,1978,1982,1986,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Kylian Mbappé","Zinedine Zidane","Thierry Henry","Michel Platini","Just Fontaine"],
    history: "A França é bicampeã mundial com títulos em 1998, em casa, e em 2018 na Rússia. O título de 1998 foi conquistado com Zinedine Zidane como astro, numa final histórica contra o Brasil (3×0). Em 2018, liderada por um jovem Kylian Mbappé de apenas 19 anos, a França derrotou a Croácia na final por 4×2. Em 2022, foi vice-campeã perdendo nos pênaltis para a Argentina após uma virada histórica na prorrogação.",
    copa2026: "Com Kylian Mbappé no auge de sua carreira, a França é uma das favoritas ao título em 2026. O time conta com elenco extremamente talentoso e experiência de finalistas recentes.",
    color: "#0055a4"
  },
  belgica: {
    id: "belgica", name: "Bélgica", flag: "🇧🇪", group: "B", confederation: "UEFA",
    worldCups: 14, titles: 0, titleYears: [],
    bestResult: "3º lugar (2018)",
    appearances: [1930,1934,1938,1954,1970,1982,1986,1990,1994,1998,2002,2014,2018,2022],
    legendPlayers: ["Kevin De Bruyne","Eden Hazard","Romelu Lukaku","Thibaut Courtois","Jan Vertonghen"],
    history: "A 'Geração de Ouro' belga chegou ao pico em 2018, conquistando o 3º lugar na Rússia com De Bruyne, Hazard, Lukaku e Courtois. Em 2022, foi eliminada na fase de grupos numa decepcionante saída precoce.",
    copa2026: "Em transição geracional, a Bélgica tenta renovar o elenco enquanto ainda conta com alguns veteranos de 2018. Uma nova geração está emergindo para tentar replicar os feitos dos anos anteriores.",
    color: "#ef3340"
  },
  australia: {
    id: "australia", name: "Austrália", flag: "🇦🇺", group: "B", confederation: "AFC",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2006)",
    appearances: [1974,2006,2010,2014,2018,2022],
    legendPlayers: ["Tim Cahill","Mark Schwarzer","Harry Kewell","Mathew Leckie"],
    history: "A Austrália entrou definitivamente no mapa do futebol mundial em 2006, chegando às quartas de final. Tim Cahill é um dos maiores artilheiros da história australiana e um dos cabeceadores mais precisos do futebol.",
    copa2026: "Os Socceroos chegam a 2026 com uma geração motivada após as boas campanhas recentes. O time australiano tem mostrado evolução constante no cenário internacional.",
    color: "#00843d"
  },
  arabia_saudita: {
    id: "arabia_saudita", name: "Arábia Saudita", flag: "🇸🇦", group: "B", confederation: "AFC",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (1994)",
    appearances: [1994,1998,2002,2006,2018,2022],
    legendPlayers: ["Sami Al-Jaber","Yasser Al-Qahtani","Salem Al-Dawsari"],
    history: "A Arábia Saudita causou a maior surpresa do Catar 2022 ao derrotar a Argentina de Messi por 2×1 na fase de grupos, em um dos maiores resultados da história das Copas. Em 1994, chegou às oitavas em sua melhor campanha.",
    copa2026: "Após a vitória histórica sobre a Argentina em 2022, a Arábia Saudita chega a 2026 com maior confiança. O país está investindo massivamente no futebol.",
    color: "#006c35"
  },
  alemanha: {
    id: "alemanha", name: "Alemanha", flag: "🇩🇪", group: "C", confederation: "UEFA",
    worldCups: 20, titles: 4, titleYears: [1954, 1974, 1990, 2014],
    bestResult: "Campeão (4×)",
    appearances: [1934,1938,1954,1958,1962,1966,1970,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Franz Beckenbauer","Gerd Müller","Lothar Matthäus","Oliver Kahn","Miroslav Klose"],
    history: "A Alemanha é tetracampeã mundial e uma das maiores potências do futebol. Miroslav Klose é o maior artilheiro da história das Copas com 16 gols. Em 2014 no Brasil, protagonizou um dos maiores jogos da história ao golear o Brasil por 7×1 na semifinal, antes de vencer a Argentina na final com gol de Götze na prorrogação.",
    copa2026: "Após decepções nas edições de 2018 e 2022 (eliminada na fase de grupos em ambas), a Alemanha se reorganizou com uma nova geração. Chega com motivação renovada para retomar o protagonismo mundial.",
    color: "#000000"
  },
  japao: {
    id: "japao", name: "Japão", flag: "🇯🇵", group: "C", confederation: "AFC",
    worldCups: 8, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (2002, 2010, 2018, 2022)",
    appearances: [1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Hidetoshi Nakata","Shunsuke Nakamura","Keisuke Honda","Takumi Minamino"],
    history: "O Japão é a maior potência do futebol asiático nas Copas. Em 2022, causou uma das maiores surpresas ao eliminar Alemanha e Espanha na fase de grupos, antes de ser eliminado nos pênaltis pela Croácia nas oitavas.",
    copa2026: "O Japão chega com uma geração de jogadores que atuam nos maiores clubes europeus. A capacidade de surpreender é marca registrada, e a classificação às oitavas é meta mínima.",
    color: "#bc002d"
  },
  escocia: {
    id: "escocia", name: "Escócia", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", group: "C", confederation: "UEFA",
    worldCups: 8, titles: 0, titleYears: [],
    bestResult: "Fase de grupos",
    appearances: [1954,1958,1974,1978,1982,1986,1990,1998],
    legendPlayers: ["Kenny Dalglish","Denis Law","Jim Leighton","Andy Robertson"],
    history: "A Escócia retorna à Copa após 28 anos de ausência, em 2026. Tem a curiosidade histórica de nunca ter passado da fase de grupos em suas 8 participações, apesar de ter chegado próximo várias vezes.",
    copa2026: "Andy Robertson do Liverpool lidera a nova geração escocesa neste retorno histórico. A torcida escocesa é conhecida como uma das mais apaixonadas do mundo.",
    color: "#003078"
  },
  costa_rica: {
    id: "costa_rica", name: "Costa Rica", flag: "🇨🇷", group: "C", confederation: "CONCACAF",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1990, 2014)",
    appearances: [1990,2002,2006,2014,2018,2022],
    legendPlayers: ["Bryan Ruiz","Keylor Navas","Paulo Wanchope"],
    history: "A Costa Rica protagonizou a maior surpresa da Copa de 2014 ao chegar nas quartas de final eliminando Uruguai e Itália na fase de grupos, com o goleiro Keylor Navas como herói.",
    copa2026: "Com a tradição de surpreender quando menos se espera, a Costa Rica representará a América Central com garra e o legado de Keylor Navas.",
    color: "#002b7f"
  },
  espanha: {
    id: "espanha", name: "Espanha", flag: "🇪🇸", group: "D", confederation: "UEFA",
    worldCups: 16, titles: 1, titleYears: [2010],
    bestResult: "Campeão (1×)",
    appearances: [1934,1950,1962,1966,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Xavi Hernández","Andres Iniesta","Iker Casillas","David Villa","Lamine Yamal"],
    history: "A Espanha conquistou seu único título em 2010 na África do Sul, completando uma era dourada do futebol espanhol dominada pelo tiki-taka. O gol de Andrés Iniesta na prorrogação da final contra a Holanda é um dos momentos mais emocionantes da história do torneio.",
    copa2026: "Com Lamine Yamal (apenas 18 anos), Pedri e Gavi, a Espanha representa uma das gerações mais talentosas da história recente. Vencedora da Euro 2024, chega a 2026 como forte candidata ao bicampeonato.",
    color: "#aa151b"
  },
  croacia: {
    id: "croacia", name: "Croácia", flag: "🇭🇷", group: "D", confederation: "UEFA",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Vice-campeão (2018), 3º lugar (1998, 2022)",
    appearances: [1998,2002,2006,2014,2018,2022],
    legendPlayers: ["Luka Modrić","Davor Šuker","Ivan Rakitić","Slaven Bilić"],
    history: "A Croácia é um dos maiores fenômenos do futebol moderno para uma nação pequena. Medalhista de bronze em sua estreia em 1998, vice em 2018 e terceiro lugar em 2022. Luka Modrić é Bola de Ouro 2018 e símbolo de uma geração extraordinária.",
    copa2026: "Com Luka Modrić em possivelmente sua última Copa do Mundo, a Croácia chega em busca de uma despedida à altura do legado de sua geração dourada.",
    color: "#ff0000"
  },
  marrocos: {
    id: "marrocos", name: "Marrocos", flag: "🇲🇦", group: "D", confederation: "CAF",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "4º lugar (2022)",
    appearances: [1970,1986,1994,1998,2018,2022],
    legendPlayers: ["Achraf Hakimi","Hakim Ziyech","Yassine Bounou","Romain Saïss"],
    history: "O Marrocos reescreveu a história do futebol africano em 2022 ao se tornar a primeira seleção africana a chegar nas semifinais de uma Copa do Mundo. Com um sistema defensivo impenetrável, eliminou Bélgica, Espanha e Portugal.",
    copa2026: "Após o feito histórico de 2022, o Marrocos chega a 2026 como o representante africano mais respeitado e candidato a repetir ou superar a campanha do Catar.",
    color: "#c1272d"
  },
  canada: {
    id: "canada", name: "Canadá", flag: "🇨🇦", group: "D", confederation: "CONCACAF",
    worldCups: 2, titles: 0, titleYears: [],
    bestResult: "Fase de grupos (1986, 2022)",
    appearances: [1986, 2022],
    legendPlayers: ["Alphonso Davies","Jonathan David","Atiba Hutchinson"],
    history: "O Canadá foi ao Mundial pela primeira vez em 1986 e ficou sem disputar uma Copa por 36 anos. Em 2022, retornou com uma geração excepcional liderada por Alphonso Davies do Bayern de Munique, mas não passou da fase de grupos.",
    copa2026: "País-sede em 2026, o Canadá terá a oportunidade histórica de jogar uma Copa do Mundo em casa. Alphonso Davies é um dos melhores laterais do mundo.",
    color: "#ff0000"
  },
  inglaterra: {
    id: "inglaterra", name: "Inglaterra", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", group: "E", confederation: "UEFA",
    worldCups: 16, titles: 1, titleYears: [1966],
    bestResult: "Campeão (1×)",
    appearances: [1950,1954,1958,1962,1966,1970,1982,1986,1990,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Bobby Moore","Gary Lineker","David Beckham","Wayne Rooney","Jude Bellingham"],
    history: "A Inglaterra conquistou seu único título mundial em 1966, no próprio país, com Geoff Hurst marcando o único hat-trick da história das finais da Copa. Desde então, acumula eliminações dolorosas, especialmente nos pênaltis.",
    copa2026: "Com Jude Bellingham e uma geração talentosa, a Inglaterra chega com grandes expectativas. O fim de 60 anos de espera pelo segundo título é o sonho da torcida inglesa.",
    color: "#cf081f"
  },
  eua: {
    id: "eua", name: "Estados Unidos", flag: "🇺🇸", group: "E", confederation: "CONCACAF",
    worldCups: 11, titles: 0, titleYears: [],
    bestResult: "3º lugar (1930)",
    appearances: [1930,1934,1950,1990,1994,1998,2002,2006,2010,2014,2022],
    legendPlayers: ["Landon Donovan","Clint Dempsey","Tim Howard","Christian Pulisic"],
    history: "Os EUA têm uma história curiosa na Copa. Em 1950, eliminaram a Inglaterra em uma das maiores surpresas da história. Em 2002, chegaram às quartas de final. O futebol americano vive um boom com a MLS crescendo e a chegada de grandes estrelas.",
    copa2026: "País-sede, os EUA vivem o maior momento do futebol americano. Com Christian Pulisic liderando uma geração que atua em grandes clubes europeus, a expectativa é de uma campanha respeitável.",
    color: "#002868"
  },
  senegal: {
    id: "senegal", name: "Senegal", flag: "🇸🇳", group: "E", confederation: "CAF",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2002)",
    appearances: [2002, 2018, 2022],
    legendPlayers: ["El Hadji Diouf","Sadio Mané","Kalidou Koulibaly"],
    history: "O Senegal teve uma estreia histórica em 2002, eliminando a França campeã e chegando às quartas de final. Em 2022, foi campeão africano e avançou às oitavas, onde foi eliminado pela Inglaterra.",
    copa2026: "Com Sadio Mané e uma das melhores gerações da história do futebol africano, o Senegal chega com ambições de repetir ou superar o feito de 2002.",
    color: "#00853f"
  },
  ira: {
    id: "ira", name: "Irã", flag: "🇮🇷", group: "E", confederation: "AFC",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (2022)",
    appearances: [1978,1998,2006,2014,2018,2022],
    legendPlayers: ["Ali Daei","Mehdi Mahdavikia","Sardar Azmoun"],
    history: "O Irã chegou às oitavas de final em 2022 após vencer o País de Gales e Gana antes de ser eliminado pelos EUA. Ali Daei foi o maior artilheiro de seleções do mundo até Cristiano Ronaldo superar seu recorde.",
    copa2026: "O Irã mantém tradição nas Copas e busca avançar ainda mais na competição, com uma das melhores gerações dos últimos anos.",
    color: "#239f40"
  },
  portugal: {
    id: "portugal", name: "Portugal", flag: "🇵🇹", group: "F", confederation: "UEFA",
    worldCups: 9, titles: 0, titleYears: [],
    bestResult: "3º lugar (1966)",
    appearances: [1966,1986,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Cristiano Ronaldo","Eusébio","Luís Figo","Rui Costa","Fernando Peyroteo"],
    history: "Portugal tem na Copa do Mundo uma história marcada por grandes atuações. O melhor resultado foi o 3º lugar em 1966, com Eusébio como artilheiro do torneio com 9 gols. Ronaldo é o maior artilheiro da história das seleções com mais de 130 gols.",
    copa2026: "Possivelmente a última Copa de Cristiano Ronaldo, Portugal chega com o objetivo de conquistar o inédito título mundial. Com um elenco equilibrado, a seleção lusitana é competitiva para ir longe.",
    color: "#006600"
  },
  mexico: {
    id: "mexico", name: "México", flag: "🇲🇽", group: "F", confederation: "CONCACAF",
    worldCups: 17, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1970, 1986)",
    appearances: [1930,1950,1954,1958,1962,1966,1970,1978,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Hugo Sánchez","Cuauhtémoc Blanco","Rafael Márquez","Jorge Campos","Javier Hernández"],
    history: "O México é o país de futebol mais importante da América do Norte. Sediou o torneio em 1970 e 1986. Nas últimas 7 edições (1994-2018), chegou às oitavas de final em todas, ficando famoso pela 'maldição do quinto jogo'.",
    copa2026: "País-sede de 2026, o México jogará perante sua apaixonada torcida com o objetivo de finalmente superar a maldição das oitavas.",
    color: "#006847"
  },
  uruguai: {
    id: "uruguai", name: "Uruguai", flag: "🇺🇾", group: "F", confederation: "CONMEBOL",
    worldCups: 14, titles: 2, titleYears: [1930, 1950],
    bestResult: "Campeão (2×)",
    appearances: [1930,1950,1954,1962,1966,1970,1974,1986,1990,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["José Nasazzi","Obdulio Varela","Luis Suárez","Diego Forlán","Enzo Valverde"],
    history: "O Uruguai tem a maior conquista proporcional na história: bicampeão com apenas 3 milhões de habitantes em 1930 e 1950. O Maracanazo de 1950 — quando venceu o Brasil no Maracanã lotado — é um dos momentos mais marcantes da história do esporte.",
    copa2026: "Com Enzo Valverde como nova estrela e Luis Suárez possivelmente em sua última Copa, o Uruguai mantém a tradição de garra e competitividade que define o futebol charrúa.",
    color: "#75aadb"
  },
  coreia_sul: {
    id: "coreia_sul", name: "Coreia do Sul", flag: "🇰🇷", group: "F", confederation: "AFC",
    worldCups: 11, titles: 0, titleYears: [],
    bestResult: "4º lugar (2002)",
    appearances: [1954,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022],
    legendPlayers: ["Park Ji-sung","Ahn Jung-hwan","Son Heung-min"],
    history: "A Coreia do Sul protagonizou o maior feito asiático em 2002, co-sediando a Copa junto com o Japão e chegando às semifinais de forma surpreendente. Com Son Heung-min no auge, é um dos representantes asiáticos mais respeitados.",
    copa2026: "Com Son Heung-min como capitão e estrela, a Coreia busca repetir os feitos históricos de 2002. O time tem qualidade técnica para avançar.",
    color: "#cd2e3a"
  },
  paises_baixos: {
    id: "paises_baixos", name: "Países Baixos", flag: "🇳🇱", group: "G", confederation: "UEFA",
    worldCups: 11, titles: 0, titleYears: [],
    bestResult: "Vice-campeão (1974, 1978, 2010)",
    appearances: [1934,1938,1974,1978,1990,1994,1998,2006,2010,2014,2022],
    legendPlayers: ["Johan Cruyff","Marco van Basten","Ruud Gullit","Arjen Robben","Virgil van Dijk"],
    history: "A Holanda é a seleção mais vitimada pelo título que nunca veio. Três finais perdidas (1974, 1978, 2010) e o Futebol Total de Johan Cruyff ficaram eternizados na história. A busca pela primeira estrela é uma das narrativas mais aguardadas do futebol mundial.",
    copa2026: "Com uma geração renovada liderada por Virgil van Dijk e Cody Gakpo, a Holanda chega a 2026 como competidora séria. A primeira estrela segue sendo o objetivo.",
    color: "#ff6600"
  },
  polonia: {
    id: "polonia", name: "Polônia", flag: "🇵🇱", group: "G", confederation: "UEFA",
    worldCups: 9, titles: 0, titleYears: [],
    bestResult: "3º lugar (1974, 1982)",
    appearances: [1938,1974,1978,1982,1986,2002,2006,2018,2022],
    legendPlayers: ["Grzegorz Lato","Zbigniew Boniek","Robert Lewandowski"],
    history: "A Polônia tem histórico rico nas Copas dos anos 70 e 80 com terceiros lugares. Robert Lewandowski, em 2022, finalmente marcou seu primeiro gol numa Copa aos 34 anos, realizando um sonho antigo.",
    copa2026: "Lewandowski em possivelmente sua última Copa do Mundo, o time polonês chega com o melhor centroavante de sua geração buscando um resultado histórico.",
    color: "#dc143c"
  },
  ecuador: {
    id: "ecuador", name: "Equador", flag: "🇪🇨", group: "G", confederation: "CONMEBOL",
    worldCups: 4, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (2006)",
    appearances: [2002, 2006, 2014, 2022],
    legendPlayers: ["Agustín Delgado","Iván Kaviedes","Enner Valencia"],
    history: "O Equador fez história em 2022 abrindo o torneio como primeiro jogo da Copa e vencendo o Qatar. Enner Valencia marcou 3 gols no torneio e é um dos maiores ídolos do futebol equatoriano.",
    copa2026: "Com uma geração jovem e o experiente Enner Valencia ainda como referência, o Equador busca repetir ou superar suas melhores campanhas históricas.",
    color: "#ffd100"
  },
  gana: {
    id: "gana", name: "Gana", flag: "🇬🇭", group: "G", confederation: "CAF",
    worldCups: 4, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2010)",
    appearances: [2006, 2010, 2014, 2022],
    legendPlayers: ["Michael Essien","Asamoah Gyan","Kevin-Prince Boateng","Jordan Ayew"],
    history: "Gana quase se tornou o primeiro país africano a chegar nas semifinais em 2010, eliminada nos pênaltis pelo Uruguai em uma partida controversa com a mão de Suárez na linha. Asamoah Gyan perdeu o pênalti decisivo.",
    copa2026: "Com Jordan Ayew e Mohammed Kudus representando uma nova geração, Gana busca voltar ao protagonismo de 2010.",
    color: "#006b3f"
  },
  italia: {
    id: "italia", name: "Itália", flag: "🇮🇹", group: "H", confederation: "UEFA",
    worldCups: 18, titles: 4, titleYears: [1934, 1938, 1982, 2006],
    bestResult: "Campeão (4×)",
    appearances: [1934,1938,1950,1954,1962,1966,1970,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014],
    legendPlayers: ["Roberto Baggio","Paolo Maldini","Francesco Totti","Gianluigi Buffon","Luca Toni"],
    history: "A Itália é tetracampeã mundial com títulos em 1934, 1938, 1982 e 2006. Em 1982, Paolo Rossi marcou 6 gols em sequência após ficar suspenso. Em 2006, venceu a França nos pênaltis, numa partida marcada pela cabeçada de Zidane em Materazzi. Não se classificou para 2018 e 2022.",
    copa2026: "Após ausências históricas em 2018 e 2022, a Itália retorna com enorme vontade de mostrar que voltou a ser potência. O orgulho nacional e a tradição defensiva estarão presentes.",
    color: "#009246"
  },
  colombia: {
    id: "colombia", name: "Colômbia", flag: "🇨🇴", group: "H", confederation: "CONMEBOL",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2014)",
    appearances: [1962,1990,1994,1998,2014,2018],
    legendPlayers: ["Carlos Valderrama","René Higuita","Radamel Falcao","James Rodríguez"],
    history: "A Colômbia brilhou em 2014 com James Rodríguez como artilheiro e melhor jogador do torneio até as quartas de final. James marcou o gol mais bonito daquela Copa contra o Uruguai. Carlos Valderrama é uma das figuras mais icônicas do futebol sul-americano.",
    copa2026: "Após ficar de fora de 2022, a Colômbia retorna renovada. Com uma geração de jogadores em grandes ligas europeias, tem potencial para boa campanha.",
    color: "#fcd116"
  },
  suica: {
    id: "suica", name: "Suíça", flag: "🇨🇭", group: "H", confederation: "UEFA",
    worldCups: 12, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1934, 1938, 1954)",
    appearances: [1934,1938,1950,1954,1962,1966,1994,2006,2010,2014,2018,2022],
    legendPlayers: ["Xherdan Shaqiri","Granit Xhaka","Yann Sommer"],
    history: "A Suíça é um time consistente que regularmente avança nas Copas sem ser favorita. Em 2022, chegou às quartas de final antes de ser eliminada por Portugal. Shaqiri e Xhaka são jogadores de nível europeu top.",
    copa2026: "A Suíça mantém uma regularidade invejável e chegará a 2026 como time competitivo, capaz de surpreender favoritos.",
    color: "#ff0000"
  },
  camaroes: {
    id: "camaroes", name: "Camarões", flag: "🇨🇲", group: "H", confederation: "CAF",
    worldCups: 8, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1990)",
    appearances: [1982,1990,1994,1998,2002,2010,2014,2022],
    legendPlayers: ["Roger Milla","Samuel Eto'o","Rigobert Song"],
    history: "Os Leões Indomáveis causaram a maior surpresa de 1990 chegando às quartas de final, com Roger Milla — que dançava ao lado da bandeirinha — como símbolo da alegria africana. Samuel Eto'o é um dos melhores jogadores africanos de todos os tempos.",
    copa2026: "Com uma nova geração e a memória dos grandes feitos, os Camarões representam o futebol central africano com orgulho.",
    color: "#007a5e"
  },
  turquia: {
    id: "turquia", name: "Turquia", flag: "🇹🇷", group: "I", confederation: "UEFA",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "3º lugar (2002)",
    appearances: [1954, 2002, 2026],
    legendPlayers: ["Hakan Şükür","Rüştü Reçber","Hakan Çalhanoğlu"],
    history: "A Turquia surpreendeu o mundo em 2002 chegando ao 3º lugar, com Hakan Şükür marcando o gol mais rápido da história das Copas (11 segundos). Em 2026, retorna ao torneio após longa ausência.",
    copa2026: "Com Hakan Çalhanoğlu e uma geração que brilhou na Eurocopa, a Turquia retorna com ambições de repetir a surpresa de 2002.",
    color: "#e30a17"
  },
  chile: {
    id: "chile", name: "Chile", flag: "🇨🇱", group: "I", confederation: "CONMEBOL",
    worldCups: 9, titles: 0, titleYears: [],
    bestResult: "3º lugar (1962)",
    appearances: [1930,1950,1962,1966,1974,1982,1998,2010,2014],
    legendPlayers: ["Carlos Caszely","Iván Zamorano","Marcelo Salas","Arturo Vidal","Alexis Sánchez"],
    history: "O Chile chegou ao seu auge com as gerações de 2010-2016, vencendo dois títulos consecutivos da Copa América (2015 e 2016). Em 2014, fez uma das melhores apresentações da primeira fase antes de ser eliminado pelo Brasil nos pênaltis.",
    copa2026: "O Chile retorna à Copa após ficar fora de 2018 e 2022. A geração de Vidal e Sánchez está em fim de carreira, e uma transição geracional está em andamento.",
    color: "#d52b1e"
  },
  dinamarca: {
    id: "dinamarca", name: "Dinamarca", flag: "🇩🇰", group: "I", confederation: "UEFA",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1998)",
    appearances: [1986,1998,2002,2010,2018,2022],
    legendPlayers: ["Peter Schmeichel","Brian Laudrup","Michael Laudrup","Christian Eriksen"],
    history: "A Dinamarca tem Christian Eriksen como sua maior estrela — um dos meiocampistas mais criativos do mundo. Em 2021, Eriksen sofreu uma parada cardíaca em campo na Eurocopa e retornou ao futebol de alto nível com uma coragem inspiradora.",
    copa2026: "Com Eriksen como motor criativo, a Dinamarca é um time difícil de bater e capaz de surpreender nas oitavas de final.",
    color: "#c60c30"
  },
  egito: {
    id: "egito", name: "Egito", flag: "🇪🇬", group: "I", confederation: "CAF",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Fase de grupos",
    appearances: [1934, 1990, 2018],
    legendPlayers: ["Hossam Hassan","Mohamed Salah"],
    history: "O Egito retorna à Copa puxado pela presença de Mohamed Salah, considerado um dos melhores jogadores do mundo. O atacante do Liverpool é o maior ídolo do futebol egípcio de todos os tempos.",
    copa2026: "Mohamed Salah na Copa do Mundo é o sonho de qualquer torcedor egípcio. Com o astro em forma, a seleção pode ir além da fase de grupos pela primeira vez.",
    color: "#ce1126"
  },
  ucrania: {
    id: "ucrania", name: "Ucrânia", flag: "🇺🇦", group: "J", confederation: "UEFA",
    worldCups: 2, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2006)",
    appearances: [2006, 2026],
    legendPlayers: ["Andriy Shevchenko","Oleksandr Zinchenko","Victor Tsygankov"],
    history: "A Ucrânia se classificou para apenas duas Copas, mas em 2006 protagonizou uma das melhores estreias, chegando às quartas de final com Andriy Shevchenko, um dos maiores atacantes de sua geração.",
    copa2026: "Representar a Ucrânia em uma Copa do Mundo durante um período de guerra tem enorme significado. O time chega com determinação extra para honrar o país.",
    color: "#0057b7"
  },
  venezuela: {
    id: "venezuela", name: "Venezuela", flag: "🇻🇪", group: "J", confederation: "CONMEBOL",
    worldCups: 1, titles: 0, titleYears: [],
    bestResult: "Fase de grupos (2026)",
    appearances: [2026],
    legendPlayers: ["Rómulo Otero","Salomón Rondón"],
    history: "A Venezuela classifica-se para a sua primeira Copa do Mundo em 2026, completando um feito histórico para uma nação que historicamente priorizava o beisebol. É uma das grandes surpresas das eliminatórias sul-americanas.",
    copa2026: "Estreante no torneio, a Venezuela representa um marco histórico para o futebol venezuelano. O time chegará com pouca pressão e muito entusiasmo.",
    color: "#cf142b"
  },
  irlanda: {
    id: "irlanda", name: "Irlanda", flag: "🇮🇪", group: "J", confederation: "UEFA",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1990)",
    appearances: [1990, 1994, 2002],
    legendPlayers: ["Roy Keane","Robbie Keane","Niall Quinn","Jack Charlton"],
    history: "A Irlanda viveu seu melhor momento com o técnico Jack Charlton nos anos 90, chegando às quartas em 1990. A nação vivia o chamado 'Charlton's Army' com entusiasmo nacional imenso.",
    copa2026: "Retornando à Copa após longa ausência, a Irlanda traz de volta a paixão de uma nação que ama o futebol intensamente.",
    color: "#169b62"
  },
  argelia: {
    id: "argelia", name: "Argélia", flag: "🇩🇿", group: "J", confederation: "CAF",
    worldCups: 4, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (2014)",
    appearances: [1982, 1986, 2010, 2014],
    legendPlayers: ["Lakhdar Belloumi","Rabah Madjer","Sofiane Feghouli","Riyad Mahrez"],
    history: "A Argélia causou uma das maiores surpresas de 1982 vencendo a Alemanha, e em 2014 chegou às oitavas de final. Riyad Mahrez, campeão da Premier League com o Manchester City, é o maior craque argelino da atualidade.",
    copa2026: "Com Mahrez e uma geração de jogadores que atuam na Europa, a Argélia é uma das seleções africanas mais temidas.",
    color: "#006233"
  },
  suecia: {
    id: "suecia", name: "Suécia", flag: "🇸🇪", group: "K", confederation: "UEFA",
    worldCups: 12, titles: 0, titleYears: [],
    bestResult: "Vice-campeão (1958)",
    appearances: [1934,1938,1950,1958,1970,1974,1978,1990,1994,2002,2006,2018],
    legendPlayers: ["Gunnar Nordahl","Zlatan Ibrahimović","Henrik Larsson"],
    history: "A Suécia foi vice-campeã em 1958 quando o Brasil de Pelé venceu no próprio país sueco. Zlatan Ibrahimović é o maior artilheiro e jogador sueco de todos os tempos, mas nunca brilhou em Copas. Em 2018, sem Zlatan (aposentado), chegou às quartas de final.",
    copa2026: "Sem um nome dominante como Zlatan, a Suécia confia no coletivo para fazer campanha respeitável.",
    color: "#006aa7"
  },
  paraguai: {
    id: "paraguai", name: "Paraguai", flag: "🇵🇾", group: "K", confederation: "CONMEBOL",
    worldCups: 9, titles: 0, titleYears: [],
    bestResult: "Quartas de final (2010)",
    appearances: [1930,1950,1958,1986,1998,2002,2006,2010,2022],
    legendPlayers: ["José Luis Chilavert","Roque Santa Cruz","Nelson Valdez"],
    history: "O Paraguai surpreendeu em 2010 chegando às quartas de final, com José Luis Chilavert como um dos goleiros mais carismáticos da história. Em 2022, voltou ao torneio após longa ausência.",
    copa2026: "O Paraguai representa uma das histórias de superação sul-americanas, um país pequeno que sempre competiu com dignidade na CONMEBOL.",
    color: "#d52b1e"
  },
  tunisia: {
    id: "tunisia", name: "Tunísia", flag: "🇹🇳", group: "K", confederation: "CAF",
    worldCups: 6, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (1978)",
    appearances: [1978,1998,2002,2006,2018,2022],
    legendPlayers: ["Tarak Dhiab","Sami Trabelsi","Wahbi Khazri"],
    history: "A Tunísia foi a primeira seleção africana a vencer uma partida em Copas do Mundo, derrotando o México em 1978. Regularmente classificada, representa o norte da África com qualidade.",
    copa2026: "A Tunísia mantém sua consistência nas Copas e chegará buscando avançar pela primeira vez além da fase de grupos.",
    color: "#e70013"
  },
  indonesia: {
    id: "indonesia", name: "Indonésia", flag: "🇮🇩", group: "K", confederation: "AFC",
    worldCups: 2, titles: 0, titleYears: [],
    bestResult: "Fase de grupos",
    appearances: [1938, 2026],
    legendPlayers: ["Egy Maulana Vikri","Marselino Ferdinan"],
    history: "A Indonésia (então Índias Orientais Holandesas) participou da Copa de 1938, sendo a primeira seleção asiática. Em 2026, retorna ao torneio após 88 anos de ausência em uma classificação histórica.",
    copa2026: "O retorno da Indonésia à Copa do Mundo é um marco histórico para o futebol asiático e a quarta nação mais populosa do mundo.",
    color: "#ce1126"
  },
  romenia: {
    id: "romenia", name: "Romênia", flag: "🇷🇴", group: "L", confederation: "UEFA",
    worldCups: 8, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1994)",
    appearances: [1930,1934,1938,1970,1990,1994,1998,2026],
    legendPlayers: ["Gheorghe Hagi","Dan Petrescu","Bogdan Lobonț"],
    history: "A Romênia teve sua era dourada em 1994 com Gheorghe Hagi — o 'Maradona dos Cárpatos' — levando a equipe às quartas de final. Hagi é considerado o maior jogador romeno de todos os tempos.",
    copa2026: "Retornando à Copa após 28 anos, a Romênia representa uma das classificações mais emocionantes das eliminatórias europeias.",
    color: "#002b7f"
  },
  peru: {
    id: "peru", name: "Peru", flag: "🇵🇪", group: "L", confederation: "CONMEBOL",
    worldCups: 5, titles: 0, titleYears: [],
    bestResult: "Quartas de final (1970, 1978)",
    appearances: [1930,1970,1978,1982,2018],
    legendPlayers: ["Teófilo Cubillas","Paolo Guerrero","Jefferson Farfán"],
    history: "O Peru teve sua geração de ouro nos anos 70, chegando às quartas em 70 e 78. Teófilo Cubillas é considerado um dos maiores jogadores peruanos de todos os tempos. Em 2018, retornou após 36 anos de ausência.",
    copa2026: "Classificado após eliminatórias difíceis, o Peru chega com Paolo Guerrero possivelmente em sua última Copa, buscando repetir os feitos históricos dos anos 70.",
    color: "#d91023"
  },
  noruega: {
    id: "noruega", name: "Noruega", flag: "🇳🇴", group: "L", confederation: "UEFA",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Oitavas de final (1998)",
    appearances: [1938, 1994, 1998],
    legendPlayers: ["Ole Gunnar Solskjær","John Arne Riise","Erling Haaland"],
    history: "A Noruega retorna à Copa do Mundo em 2026 puxada pela sensação Erling Haaland, considerado um dos melhores centroavantes do mundo. É a grande volta de uma seleção que ficou de fora por décadas.",
    copa2026: "Erling Haaland na Copa do Mundo é o evento que o futebol mundial esperava. O artilheiro do Manchester City tem tudo para ser um dos grandes destaques do torneio.",
    color: "#ef2b2d"
  },
  nova_zelandia: {
    id: "nova_zelandia", name: "Nova Zelândia", flag: "🇳🇿", group: "L", confederation: "OFC",
    worldCups: 3, titles: 0, titleYears: [],
    bestResult: "Fase de grupos (1982, 2010)",
    appearances: [1982, 2010, 2026],
    legendPlayers: ["Wynton Rufer","Chris Wood"],
    history: "A Nova Zelândia representa a Oceania nas Copas do Mundo. Em 2010, ficou invicta na fase de grupos ao empatar três jogos mas foi eliminada pelo saldo de gols.",
    copa2026: "Classificada pela OFC, a Nova Zelândia participa de sua terceira Copa com Chris Wood como principal referência.",
    color: "#00247d"
  }
};

const GROUPS = {
  A: { teams: ["brasil","argentina","nigeria","servia"] },
  B: { teams: ["franca","belgica","australia","arabia_saudita"] },
  C: { teams: ["alemanha","japao","escocia","costa_rica"] },
  D: { teams: ["espanha","croacia","marrocos","canada"] },
  E: { teams: ["inglaterra","eua","senegal","ira"] },
  F: { teams: ["portugal","mexico","uruguai","coreia_sul"] },
  G: { teams: ["paises_baixos","polonia","ecuador","gana"] },
  H: { teams: ["italia","colombia","suica","camaroes"] },
  I: { teams: ["turquia","chile","dinamarca","egito"] },
  J: { teams: ["ucrania","venezuela","irlanda","argelia"] },
  K: { teams: ["suecia","paraguai","tunisia","indonesia"] },
  L: { teams: ["romenia","peru","noruega","nova_zelandia"] }
};

const HISTORY = [
  { year: 1930, host: "Uruguai", hostFlag: "🇺🇾", champion: "Uruguai", champFlag: "🇺🇾", runner: "Argentina", third: "Estados Unidos", teams: 13, topScorer: "Stábile (ARG) — 8 gols", fact: "Primeira Copa do Mundo da história. 13 seleções reunidas no Uruguai. A final terminou 4×2 para os anfitriões." },
  { year: 1934, host: "Itália", hostFlag: "🇮🇹", champion: "Itália", champFlag: "🇮🇹", runner: "Tchecoslováquia", third: "Alemanha", teams: 16, topScorer: "Nejedlý (TCH) — 5 gols", fact: "Primeira Copa com fase eliminatória. A Itália venceu a Tchecoslováquia na prorrogação por 2×1." },
  { year: 1938, host: "França", hostFlag: "🇫🇷", champion: "Itália", champFlag: "🇮🇹", runner: "Hungria", third: "Brasil", teams: 16, topScorer: "Leonidas (BRA) — 7 gols", fact: "A Itália tornou-se bicampeã. Seria a última Copa por 12 anos, interrompida pela Segunda Guerra Mundial." },
  { year: 1950, host: "Brasil", hostFlag: "🇧🇷", champion: "Uruguai", champFlag: "🇺🇾", runner: "Brasil", third: "Suécia", teams: 13, topScorer: "Ademir (BRA) — 9 gols", fact: "O Maracanazo: o Uruguai venceu o Brasil no Maracanã com 200.000 pessoas, num dos maiores choques da história esportiva." },
  { year: 1954, host: "Suíça", hostFlag: "🇨🇭", champion: "Alemanha Ocidental", champFlag: "🇩🇪", runner: "Hungria", third: "Áustria", teams: 16, topScorer: "Morlock / Kocsis — 6 gols", fact: "O Milagre de Berna: a Hungria era imbatível com 32 jogos sem derrota, mas perdeu a final para os alemães por 3×2." },
  { year: 1958, host: "Suécia", hostFlag: "🇸🇪", champion: "Brasil", champFlag: "🇧🇷", runner: "Suécia", third: "França", teams: 16, topScorer: "Just Fontaine (FRA) — 13 gols", fact: "Pelé, com 17 anos, encantou o mundo. Just Fontaine marcou 13 gols — recorde eterno. O Brasil venceu em solo sueco pela primeira vez." },
  { year: 1962, host: "Chile", hostFlag: "🇨🇱", champion: "Brasil", champFlag: "🇧🇷", runner: "Tchecoslováquia", third: "Chile", teams: 16, topScorer: "Garrincha / Vavá — 4 gols", fact: "O Brasil conquistou o bicampeonato mesmo sem Pelé lesionado. Garrincha foi o craque do torneio." },
  { year: 1966, host: "Inglaterra", hostFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", champion: "Inglaterra", champFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", runner: "Alemanha Ocidental", third: "Portugal", teams: 16, topScorer: "Eusébio (POR) — 9 gols", fact: "Geoff Hurst marcou hat-trick na final — o único da história. A Inglaterra conquistou seu único e aguardado título." },
  { year: 1970, host: "México", hostFlag: "🇲🇽", champion: "Brasil", champFlag: "🇧🇷", runner: "Itália", third: "Alemanha Ocidental", teams: 16, topScorer: "Gerd Müller (ALE) — 10 gols", fact: "O Brasil tricampeão com Pelé é considerado o melhor time da história das Copas. Gerd Müller foi artilheiro com 10 gols." },
  { year: 1974, host: "Alemanha", hostFlag: "🇩🇪", champion: "Alemanha Ocidental", champFlag: "🇩🇪", runner: "Holanda", third: "Polônia", teams: 16, topScorer: "Grzegorz Lato (POL) — 7 gols", fact: "Johan Cruyff e o Futebol Total holandês deslumbraram o mundo, mas perderam a final para a Alemanha." },
  { year: 1978, host: "Argentina", hostFlag: "🇦🇷", champion: "Argentina", champFlag: "🇦🇷", runner: "Holanda", third: "Brasil", teams: 16, topScorer: "Mario Kempes (ARG) — 6 gols", fact: "A Argentina venceu em casa com chuva de confete no Monumental de Nuñez. Kempes foi herói na final." },
  { year: 1982, host: "Espanha", hostFlag: "🇪🇸", champion: "Itália", champFlag: "🇮🇹", runner: "Alemanha Ocidental", third: "Polônia", teams: 24, topScorer: "Paolo Rossi (ITA) — 6 gols", fact: "Paolo Rossi ressurgiu das cinzas para ser artilheiro e campeão. Primeira Copa com 24 seleções. Brasil foi eliminado numa partida épica." },
  { year: 1986, host: "México", hostFlag: "🇲🇽", champion: "Argentina", champFlag: "🇦🇷", runner: "Alemanha Ocidental", third: "França", teams: 24, topScorer: "Gary Lineker (ING) — 6 gols", fact: "Maradona: 'a Mão de Deus' e o 'Gol do Século' contra a Inglaterra, tudo no mesmo jogo. A maior atuação individual da história." },
  { year: 1990, host: "Itália", hostFlag: "🇮🇹", champion: "Alemanha Ocidental", champFlag: "🇩🇪", runner: "Argentina", third: "Itália", teams: 24, topScorer: "Schillaci (ITA) — 6 gols", fact: "A Copa mais defensiva da história. A Alemanha venceu a final por 1×0 com pênalti controverso nos acréscimos." },
  { year: 1994, host: "Estados Unidos", hostFlag: "🇺🇸", champion: "Brasil", champFlag: "🇧🇷", runner: "Itália", third: "Suécia", teams: 24, topScorer: "Oleg Salenko (RUS) — 6 gols", fact: "O Brasil tetracampeão nos pênaltis. Roberto Baggio, a 'rabo de cavalo divina', cobrou o pênalti decisivo por cima do gol." },
  { year: 1998, host: "França", hostFlag: "🇫🇷", champion: "França", champFlag: "🇫🇷", runner: "Brasil", third: "Croácia", teams: 32, topScorer: "Davor Šuker (CRO) — 6 gols", fact: "Zidane marcou dois gols de cabeça na final e a França venceu em casa. O Brasil entrou misterioso, sem Ronaldo em condições." },
  { year: 2002, host: "Japão / Coreia do Sul", hostFlag: "🇯🇵", champion: "Brasil", champFlag: "🇧🇷", runner: "Alemanha", third: "Turquia", teams: 32, topScorer: "Ronaldo (BRA) — 8 gols", fact: "Ronaldo Fenômeno: 8 gols e o penta para o Brasil. Senegal e Coreia do Sul surpreenderam o mundo eliminando favoritos." },
  { year: 2006, host: "Alemanha", hostFlag: "🇩🇪", champion: "Itália", champFlag: "🇮🇹", runner: "França", third: "Alemanha", teams: 32, topScorer: "Miroslav Klose (ALE) — 5 gols", fact: "Zidane se despediu com uma cabeçada em Materazzi na final. A Itália venceu nos pênaltis. Última Copa de Ronaldo." },
  { year: 2010, host: "África do Sul", hostFlag: "🇿🇦", champion: "Espanha", champFlag: "🇪🇸", runner: "Holanda", third: "Alemanha", teams: 32, topScorer: "Thomas Müller (ALE) — 5 gols", fact: "Iniesta fez o gol do título na prorrogação. A Espanha sagrou-se campeã pela primeira vez. A vuvuzela conquistou o mundo." },
  { year: 2014, host: "Brasil", hostFlag: "🇧🇷", champion: "Alemanha", champFlag: "🇩🇪", runner: "Argentina", third: "Holanda", teams: 32, topScorer: "James Rodríguez (COL) — 6 gols", fact: "7×1: a Alemanha humilhou o Brasil na semifinal em Belo Horizonte. Götze fez o gol do título na prorrogação." },
  { year: 2018, host: "Rússia", hostFlag: "🇷🇺", champion: "França", champFlag: "🇫🇷", runner: "Croácia", third: "Bélgica", teams: 32, topScorer: "Harry Kane (ING) — 6 gols", fact: "Mbappé, com 19 anos, tornou-se o 2º jogador a marcar numa final, após Pelé em 1958. França venceu a Croácia por 4×2." },
  { year: 2022, host: "Catar", hostFlag: "🇶🇦", champion: "Argentina", champFlag: "🇦🇷", runner: "França", third: "Croácia", teams: 32, topScorer: "Kylian Mbappé (FRA) — 8 gols", fact: "Messi finalmente conquistou o título após uma final épica: 3×3 nos 120 minutos. Mbappé marcou hat-trick na final e ficou com a artilharia." },
  { year: 2026, host: "EUA · Canadá · México", hostFlag: "🇺🇸", champion: "?", champFlag: "🏆", runner: "?", third: "?", teams: 48, topScorer: "A escrever...", fact: "O maior torneio da história: 48 seleções, 12 grupos, 104 jogos em 3 países. Uma nova era do futebol mundial começa aqui." }
];
