/* Conteúdo das páginas imersivas. Fonte: LIVRO-MESTRE.md (v1.2, 10/12/2026).
   Tudo aqui é conceito em desenvolvimento: nada é descrito como construído ou operacional.
   Regra: cada atração tem identidade própria. A associação de atrações a mundos NÃO está aprovada;
   quando há apenas recomendação do responsável, ela aparece como "recomendado — pendente de validação". */
window.VERTICE = (() => {
  const img = slug => `assets/img/${slug}.webp`;

  const mundos = [
    {
      id: 'cosmos', nome: 'Cosmos', cor: '#0EA5FF', tag: '01 · Exploração',
      chamada: 'Viaje além do mundo conhecido.',
      capa: 'cosmos', alt: 'Visitantes observam um planeta e uma estação espacial no pavilhão Vértice Cosmos',
      intro: 'Vértice Cosmos é o território dedicado à exploração do espaço: o sistema solar, as galáxias e os fenômenos do universo. A proposta é reunir experiências que despertem no visitante a sensação de viajar além do mundo conhecido.',
      jornada: 'Você atravessa a entrada do pavilhão sob um céu estrelado e se aproxima de planetas e fenômenos cósmicos em escala monumental, com a sensação de deixar a Terra para trás sem sair do parque.',
      galeria: [['cosmos', 'Pavilhão Vértice Cosmos']]
    },
    {
      id: 'intelligence', nome: 'Intelligence', cor: '#38BDF8', tag: '02 · Inteligência',
      chamada: 'O futuro pensa — e responde a você.',
      capa: 'intelligence', alt: 'Criança interage com um robô humanoide diante de um cérebro holográfico no pavilhão Vértice Intelligence',
      intro: 'Vértice Intelligence é o território da inteligência artificial, da robótica, da automação e da invenção. Apresenta máquinas, agentes inteligentes e experiências em que o visitante interage com tecnologias que percebem, aprendem ou respondem.',
      jornada: 'Você entra em um centro monumental guiado por um cérebro holográfico, interage com sistemas que percebem e respondem e descobre como pessoas e máquinas podem criar juntas.',
      galeria: [['intelligence', 'Pavilhão Vértice Intelligence'], ['intelligence-centro', 'Centro de inteligência artificial']]
    },
    {
      id: 'reality', nome: 'Reality', cor: '#8B5CF6', tag: '03 · Imersão',
      chamada: 'Entre em outra realidade.',
      capa: 'reality', alt: 'Visitantes com óculos de realidade virtual diante do portal do pavilhão Vértice Reality',
      intro: 'Vértice Reality é o território das realidades digitais e dos mundos imersivos. Combina ambientes físicos e virtuais, avatares, portais e narrativas que fazem o visitante participar de outros universos — em vez de apenas assistir a eles.',
      jornada: 'Você atravessa um portal, assume uma identidade digital e passa a explorar paisagens que não existem no mundo físico — um universo que pode continuar evoluindo entre uma visita e outra.',
      galeria: [['reality', 'Portal do Vértice Reality'], ['reality-interior', 'Salão de experiências imersivas']]
    },
    {
      id: 'optics', nome: 'Optics', cor: '#C084FC', tag: '04 · Percepção',
      chamada: 'Veja além do visível.',
      capa: 'optics', alt: 'Visitantes diante de um cristal de luz e painéis de visão óptica no pavilhão Vértice Optics',
      intro: 'Vértice Optics é o território da luz e da percepção. Explora ilusões, reflexos, holografia, projeções e fenômenos visuais que desafiam a maneira como o visitante enxerga o espaço.',
      jornada: 'Você caminha entre feixes de luz e imagens que parecem ocupar o ar. Cada ambiente questiona uma certeza: o que é perto, o que é longe, o que é real.',
      galeria: [['optics', 'Pavilhão Vértice Optics']]
    },
    {
      id: 'adrenaline', nome: 'Adrenaline', cor: '#F97316', tag: '05 · Adrenalina',
      chamada: 'Supere seus limites.',
      capa: 'adrenaline', alt: 'Visitantes em uma montanha-russa futurista diante do pavilhão Vértice Adrenaline',
      intro: 'Vértice Adrenaline é o território da ação, dos desafios e da competição. Reúne experiências de movimento, velocidade, estratégia, esporte e disputas individuais ou em equipe.',
      jornada: 'Você sente a aceleração, enfrenta desafios de movimento e estratégia e compete sozinho ou em equipe, em experiências em que cada movimento conta.',
      galeria: [['adrenaline', 'Pavilhão Vértice Adrenaline']]
    }
  ];

  /* Atrações por identidade própria.
     mundo: null = associação pendente; 'id' = recomendação do responsável, ainda pendente de validação. */
  const atracoes = [
    { id: 'vertice-arena', nome: 'Vértice Arena', foto: 'vertice-arena', mundo: null,
      alt: 'Arena monumental com palco central iluminado em azul e violeta e público ao redor',
      texto: 'Núcleo de arenas e jogos presenciais do parque, onde visitantes entram em desafios individuais ou coletivos, acompanham partidas e participam de competições.' },
    { id: 'robot-arena', nome: 'Robot Arena', foto: 'robot-arena', mundo: null,
      alt: 'Dois robôs em duelo diante do público na Robot Arena',
      texto: 'Arena dedicada a disputas e demonstrações de robôs. Mantém identidade própria.',
      relacao: ['vertice-arena', 'Experiência especializada dentro ou associada à família Vértice Arena.'] },
    { id: 'real-steel', nome: 'Real Steel', foto: 'real-steel-poster', mundo: null,
      alt: 'Dois robôs gigantes em combate na arena Real Steel',
      texto: 'Experiência independente de combate esportivo entre robôs, com máquinas projetadas para duelos controlados em uma arena e acompanhados pelo público.',
      galeria: [['real-steel-poster', 'Batalha de robôs'], ['real-steel-combate', 'Combate na arena'], ['real-steel-fachada', 'Fachada da arena']] },
    { id: 'tactical-mission', nome: 'Tactical Mission', foto: 'tactical-comando', mundo: null,
      alt: 'Equipe em um centro de comando de missão tática',
      texto: 'Missão estratégica em equipe: os participantes coordenam ações, interpretam objetivos e cumprem uma operação simulada em um ambiente de jogo.',
      galeria: [['tactical-comando', 'Centro de comando'], ['tactical-atirador', 'Experiência em ação'], ['tactical-simulador', 'Simulador'], ['tactical-park', 'Estação de simulação']] },
    { id: 'vertice-fighters', nome: 'Vértice Fighters', foto: 'fighters-holografica', mundo: null,
      alt: 'Participante em arena holográfica enfrentando um avatar digital',
      texto: 'Confronto competitivo entre avatares (também chamado Brigada de Avatares): participantes escolhem personagens ou identidades digitais e disputam partidas em arenas virtuais.',
      galeria: [['fighters-holografica', 'Arena holográfica'], ['fighters-vr', 'Arena VR'], ['fighters-duelo', 'Duelo de personagens'], ['fighters-combate', 'Interface de combate']] },
    { id: 'avatar-expedition', nome: 'Avatar Expedition', foto: 'avatar-paisagem', mundo: null,
      alt: 'Visitante com headset explora uma paisagem digital azul',
      texto: 'Experiência de exploração em que o visitante assume ou controla um avatar para percorrer ambientes digitais, cumprir objetivos e viver uma aventura em primeira pessoa.',
      galeria: [['avatar-paisagem', 'Paisagem do mundo azul'], ['avatar-cidade', 'Cidade azul'], ['avatar-dragao', 'Criatura e personagem']] },
    { id: 'deep-universe', nome: 'Deep Universe', foto: 'deep-universe-entrada', mundo: null,
      alt: 'Entrada da experiência Deep Universe com grande aquário e luzes azuis',
      texto: 'Exploração do universo profundo, com ambientação de estrelas, galáxias, nebulosas e fenômenos cósmicos. Pode compartilhar tecnologias de projeção imersiva com ambientes oceânicos, mas mantém identidade espacial própria.',
      galeria: [['deep-universe-entrada', 'Entrada'], ['deep-universe-submersa', 'Experiência submersa']] },
    { id: 'infinity-corridor', nome: 'Infinity Corridor', foto: 'infinity-corridor', mundo: null,
      alt: 'Visitantes atravessam um corredor luminoso de profundidade infinita',
      texto: 'Corredor de percepção e ilusão que usa reflexos, luz e repetição visual para criar a sensação de profundidade infinita. Não confundir com Infinity Tower, atração vertical.' },
    { id: 'human-2-0', nome: 'Human 2.0', foto: 'human-2-0', mundo: null,
      alt: 'Holograma anatômico central e painéis sobre evolução humana',
      texto: 'Experiência sobre o corpo humano, os sentidos, a ciência e a relação entre pessoas e tecnologia — como o corpo percebe, reage e pode interagir com recursos tecnológicos.' },
    { id: 'dream-factory', nome: 'Dream Factory', foto: 'dream-factory', mundo: null,
      alt: 'Portal fantástico com ilhas flutuantes, cachoeiras e balões',
      texto: 'Fábrica de sonhos e criação digital: o visitante apresenta uma ideia e acompanha sua transformação em um universo visual próprio, que pode explorar e guardar como lembrança personalizada.' },
    { id: 'vertice-genesis', nome: 'Vértice Genesis', foto: 'genesis-portal', mundo: null,
      alt: 'Portal de entrada do Vértice Genesis com árvore luminosa ao fundo',
      texto: 'Grande ambiente imersivo que representa um universo digital vivo, com paredes de LED, projeções no piso e conteúdo visual envolvente; funciona como espaço de entrada, apresentação ou exploração de mundos digitais.',
      galeria: [['genesis-portal', 'Portal de entrada'], ['genesis-arvore', 'Árvore central']] },
    { id: 'vertice-quantum', nome: 'Vértice Quantum', foto: 'quantum', mundo: 'cosmos',
      alt: 'Pavilhão com núcleo cristalino holográfico, anéis orbitais e painéis de átomos',
      texto: 'Experiência imersiva de física quântica: átomos, partículas, energia, dimensões e fenômenos invisíveis.' },
    { id: 'vertice-quantum-lab', nome: 'Vértice Quantum Lab', foto: 'quantum-lab', mundo: 'intelligence',
      alt: 'Laboratório com átomo holográfico central e estações interativas',
      texto: 'Laboratório interativo de física quântica, partículas, neurociência e tecnologias experimentais.' },
    { id: 'vertice-nexus', nome: 'Vértice Nexus', foto: null, mundo: 'adrenaline',
      alt: '',
      texto: 'Montanha-russa futurista de alta intensidade, com portais monumentais, túneis de LED azul e violeta, estruturas tecnológicas e iluminação sincronizada ao percurso, criando a sensação de atravessar dimensões. Engenharia e especificações técnicas ainda a definir.' }
  ];

  // Eventos e ecossistema digital: [id, nome, imagem, texto, alt]
  const blocos = {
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

  return { mundos, atracoes, blocos, img };
})();
