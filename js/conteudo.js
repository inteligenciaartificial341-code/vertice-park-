/* Conteúdo das páginas imersivas. Fonte: LIVRO-MESTRE.md.
   Tudo aqui é conceito em desenvolvimento: nada é descrito como construído ou operacional. */
window.VERTICE = (() => {
  const img = slug => `assets/img/${slug}.webp`;

  const mundos = [
    {
      id: 'cosmos', nome: 'Cosmos', cor: '#0EA5FF', tag: '01 · Exploração',
      chamada: 'Viaje além do mundo conhecido.',
      capa: 'cosmos', alt: 'Visitantes observam um planeta e uma estação espacial no pavilhão Vértice Cosmos',
      intro: 'Vértice Cosmos é o território dedicado à exploração do espaço: o sistema solar, as galáxias e os fenômenos do universo. A proposta é despertar no visitante a sensação de viajar além do mundo conhecido — sair da Terra sem sair do parque.',
      jornada: 'Você atravessa a entrada do pavilhão sob um céu estrelado, se aproxima de planetas em escala monumental e escolhe por onde seguir: mergulhar no universo profundo, comandar uma missão coletiva ou encarar um fenômeno cósmico.',
      itens: [
        ['Deep Universe', 'Exploração do universo profundo, com estrelas, galáxias, nebulosas e fenômenos cósmicos. Pode compartilhar tecnologia de projeção imersiva com ambientes oceânicos, mantendo identidade espacial própria.'],
        ['Vértice Solar', 'Experiência dedicada ao Sol e ao sistema solar: explorar visualmente planetas, órbitas e fenômenos solares.'],
        ['Black Hole', 'Experiência inspirada em um buraco negro — escuridão, profundidade, distorções visuais e sensação de deslocamento espacial. Mecânica ainda a definir.'],
        ['Vértice Mission Control', 'Centro de comando de missões coletivas de exploração espacial, em que os participantes assumem funções e colaboram para cumprir um objetivo.']
      ],
      galeria: [
        ['cosmos', 'Pavilhão Vértice Cosmos'],
        ['deep-universe-entrada', 'Deep Universe — entrada'],
        ['deep-universe-submersa', 'Deep Universe — experiência submersa']
      ]
    },
    {
      id: 'intelligence', nome: 'Intelligence', cor: '#38BDF8', tag: '02 · Inteligência',
      chamada: 'O futuro pensa — e responde a você.',
      capa: 'intelligence', alt: 'Criança interage com um robô humanoide diante de um cérebro holográfico no pavilhão Vértice Intelligence',
      intro: 'Vértice Intelligence é o território da inteligência artificial, da robótica, da automação e da invenção. Aqui o visitante encontra máquinas e agentes inteligentes e interage com tecnologias que percebem, aprendem ou respondem.',
      jornada: 'Você entra em um centro monumental guiado por um cérebro holográfico, conversa com sistemas inteligentes, acompanha robôs em ação e descobre como pessoas e tecnologia podem trabalhar juntas.',
      itens: [
        ['Robot Arena', 'Arena dedicada a disputas e demonstrações de robôs. Tem identidade própria, mas pertence à família de experiências de competição da Vértice Arena.'],
        ['Real Steel', 'Combate esportivo entre robôs, com máquinas projetadas para duelos controlados em arena, acompanhados pelo público.'],
        ['Human 2.0', 'O corpo humano, os sentidos, a ciência e a relação entre pessoas e tecnologia: como o corpo percebe, reage e pode interagir com recursos tecnológicos.'],
        ['Little Inventors', 'Espaço de descoberta e invenção para crianças, com montagens e desafios criativos lúdicos e apropriados à idade.']
      ],
      galeria: [
        ['intelligence', 'Pavilhão Vértice Intelligence'],
        ['intelligence-centro', 'Centro de inteligência artificial'],
        ['innovation-lab', 'Vértice Innovation Lab — laboratório de protótipos'],
        ['real-steel-fachada', 'Real Steel — fachada da arena'],
        ['real-steel-combate', 'Real Steel — combate entre robôs']
      ]
    },
    {
      id: 'reality', nome: 'Reality', cor: '#8B5CF6', tag: '03 · Imersão',
      chamada: 'Entre em outra realidade.',
      capa: 'reality', alt: 'Visitantes com óculos de realidade virtual diante do portal do pavilhão Vértice Reality',
      intro: 'Vértice Reality é o território das realidades digitais e dos mundos imersivos. Combina ambientes físicos e virtuais, avatares, portais e narrativas que fazem o visitante participar de outros universos — em vez de apenas assistir a eles.',
      jornada: 'Você atravessa um portal, assume um avatar e passa a explorar paisagens que não existem no mundo físico: cidades azuis, criaturas fantásticas e um universo digital vivo que continua mudando entre uma visita e outra.',
      itens: [
        ['Vértice Genesis', 'Grande ambiente imersivo que representa um universo digital vivo, com paredes de LED, projeções no piso e conteúdo envolvente; funciona como entrada e exploração de mundos digitais.'],
        ['Avatar Expedition', 'Você assume ou controla um avatar para percorrer ambientes digitais, cumprir objetivos e viver uma aventura em primeira pessoa.'],
        ['Vértice Fighters', 'Confronto competitivo entre avatares: participantes escolhem identidades digitais e disputam partidas em arenas virtuais.'],
        ['Escape Dimension', 'Fuga em ambiente imersivo: enigmas, pistas e trabalho em grupo para sair de uma dimensão cenográfica.']
      ],
      galeria: [
        ['reality', 'Portal do Vértice Reality'],
        ['reality-interior', 'Salão de experiências imersivas'],
        ['genesis-portal', 'Vértice Genesis — portal de entrada'],
        ['genesis-arvore', 'Vértice Genesis — árvore central'],
        ['avatar-paisagem', 'Avatar Expedition — mundo azul'],
        ['avatar-dragao', 'Avatar Expedition — criatura'],
        ['fighters-holografica', 'Vértice Fighters — arena holográfica']
      ]
    },
    {
      id: 'optics', nome: 'Optics', cor: '#C084FC', tag: '04 · Percepção',
      chamada: 'Veja além do visível.',
      capa: 'optics', alt: 'Visitantes diante de um cristal de luz e painéis de visão óptica no pavilhão Vértice Optics',
      intro: 'Vértice Optics é o território da luz e da percepção. Explora ilusões, reflexos, holografia, projeções e fenômenos visuais que desafiam a maneira como o visitante enxerga o espaço — e a si mesmo.',
      jornada: 'Você caminha entre feixes de luz, corredores que parecem não ter fim e imagens que ocupam o ar. Cada sala questiona uma certeza: o que é perto, o que é longe, o que é real.',
      itens: [
        ['Infinity Corridor', 'Corredor de percepção e ilusão que usa reflexos, luz e repetição visual para criar a sensação de profundidade infinita.'],
        ['Vértice Holographic Experience', 'Visualização holográfica em que imagens e elementos tridimensionais parecem ocupar o espaço físico.'],
        ['Vértice Immersive', 'Formato de ambientes audiovisuais imersivos, projeções e experiências sensoriais, com temas e programações que podem mudar.']
      ],
      galeria: [
        ['optics', 'Pavilhão Vértice Optics'],
        ['infinity-corridor', 'Infinity Corridor — passagem imersiva']
      ]
    },
    {
      id: 'adrenaline', nome: 'Adrenaline', cor: '#F97316', tag: '05 · Adrenalina',
      chamada: 'Supere seus limites.',
      capa: 'adrenaline', alt: 'Visitantes em uma montanha-russa futurista diante do pavilhão Vértice Adrenaline',
      intro: 'Vértice Adrenaline é o território da ação, dos desafios e da competição. Reúne experiências de movimento, velocidade, estratégia, esporte e disputas individuais ou em equipe.',
      jornada: 'Você sobe a bordo, sente a aceleração e depois troca o assento pela estratégia: missões táticas em equipe, combates em realidade mista e competições em que cada movimento conta.',
      itens: [
        ['Vértice Nexus', 'Montanha-russa futurista de alta intensidade, com portais monumentais, túneis de LED azul e violeta e iluminação sincronizada ao percurso.'],
        ['Vértice Arena', 'Núcleo de arenas e jogos presenciais, onde visitantes entram em desafios individuais ou coletivos e participam de competições.'],
        ['Tactical Mission', 'Missão estratégica em equipe: coordenar ações, interpretar objetivos e cumprir uma operação simulada.'],
        ['Spatial Ops', 'Combate em realidade mista, com elementos digitais posicionados no espaço físico.'],
        ['Infinity Tower e Flight of the Future', 'Ascensão vertical e voo futurista temático; mecanismos e tecnologia ainda serão definidos no projeto técnico.']
      ],
      galeria: [
        ['adrenaline', 'Pavilhão Vértice Adrenaline'],
        ['vertice-arena', 'Vértice Arena'],
        ['tactical-comando', 'Tactical Mission — centro de comando'],
        ['tactical-atirador', 'Tactical Mission — simulador'],
        ['fighters-vr', 'Vértice Fighters — arena VR']
      ]
    }
  ];

  // Atrações, eventos e ecossistema digital: [id, nome, imagem, texto, alt, galeria extra]
  const blocos = {
    atracao: [
      ['vertice-arena', 'Vértice Arena', 'vertice-arena', 'Núcleo de arenas e jogos presenciais do parque, onde visitantes entram em desafios individuais ou coletivos, acompanham partidas e participam de competições.', 'Arena monumental com palco central iluminado em azul e violeta e público ao redor'],
      ['robot-arena', 'Robot Arena', 'robot-arena', 'Arena dedicada a disputas e demonstrações de robôs. Mantém identidade própria, mas pertence à família de experiências de competição da Vértice Arena. Ao lado dela, Real Steel propõe o combate esportivo entre robôs como experiência própria.', 'Dois robôs em duelo diante do público na Robot Arena', ['real-steel-poster', 'real-steel-combate']],
      ['deep-universe', 'Deep Universe', 'deep-universe-entrada', 'Experiência do território Cosmos dedicada ao universo profundo: estrelas, galáxias, nebulosas e fenômenos cósmicos, com uma ambientação que mistura o espaço e o oceano.', 'Entrada da experiência Deep Universe com grande aquário e luzes azuis', ['deep-universe-submersa']],
      ['infinity-corridor', 'Infinity Corridor', 'infinity-corridor', 'Corredor de percepção e ilusão que utiliza reflexos, luz e repetição visual para criar a sensação de profundidade infinita e alterar a percepção de espaço.', 'Visitantes atravessam um corredor luminoso de profundidade infinita'],
      ['human-2-0', 'Human 2.0', 'human-2-0', 'Experiência sobre o corpo humano, os sentidos, a ciência e a relação entre pessoas e tecnologia — como o corpo percebe, reage e pode interagir com recursos tecnológicos.', 'Holograma anatômico central e painéis sobre evolução humana'],
      ['dream-factory', 'Dream Factory', 'dream-factory', 'Fábrica de sonhos e criação digital: o visitante apresenta uma ideia e acompanha sua transformação em um universo visual próprio, que pode explorar e guardar como lembrança personalizada.', 'Portal fantástico com ilhas flutuantes, cachoeiras e balões']
    ],
    evento: [
      ['spectacular', 'Vértice Spectacular', 'spectacular', 'Grande espetáculo visual do parque, concebido para combinar drones, fontes, fogos e projeções em uma apresentação coordenada que transforma o céu em palco.', 'Show noturno com drones formando um V, lasers e fogos'],
      ['future-day', 'Future Day', 'future-day', 'Evento especial dedicado ao futuro e à inovação, com programação temática, demonstrações e atividades especiais. O conteúdo de cada edição será definido.', 'Pavilhão futurista com hologramas e robótica'],
      ['summit', 'Vértice Summit', 'summit', 'Encontro de conteúdo e comunidade sobre tecnologia, inovação e futuro, com apresentações, demonstrações e conversas. Periodicidade e formato ainda a definir.', 'Auditório futurista com público e globo digital'],
      ['experience', 'Vértice Experience', 'experience', 'Formato de evento que apresenta ao público uma seleção de ambientes e atrações da Vértice em uma ocasião programada.', 'Pavilhão imersivo com teto galáctico e portais']
    ],
    digital: [
      ['companion', 'Vértice Companion', 'companion', 'Aplicativo ou companheiro digital que orienta o visitante e funciona como ponto de acesso à experiência antes, durante e depois da visita. Não confundir com Guardians of Vértice, a criatura digital.', 'Robô guia apresenta um mapa holográfico a uma família'],
      ['mission', 'Vértice Mission', 'mission', 'Sistema de missões e objetivos que conecta atrações e áreas do parque, dando ao visitante tarefas, progressão e motivos para explorar diferentes experiências.', 'Arena de missão com participantes usando headsets'],
      ['mapa-3d', 'Mapa 3D', 'mapa-3d', 'Representação tridimensional do parque para conhecer e explorar digitalmente áreas, mundos e atrações antes da visita.', 'Mapa holográfico tridimensional do parque'],
      ['tour-virtual', 'Tour Virtual', 'tour-virtual', 'Percurso digital pelo universo do Vértice Park, com uma prévia visual das experiências sem estar fisicamente no local.', 'Visitante com headset VR navega por um tour 360°']
    ]
  };

  return { mundos, blocos, img };
})();
