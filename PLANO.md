# PLANO — VÉRTICE PARK
Versão 1.0 · 03/12/2026
Documento operacional. A visão integral está no LIVRO-MESTRE.md. Este plano não substitui nem resume o Livro Mestre.

## Escopo desta fase
Concluir somente a página inicial do livro digital do Vértice Park. Nenhuma página interna será iniciada até a aprovação explícita do responsável.

## Referências obrigatórias
- Livro conceitual: [LIVRO-MESTRE.md](./LIVRO-MESTRE.md).
- Kit de execução: [Kit-skills-site](https://github.com/inteligenciaartificial341-code/Kit-skills-site).
- Regras do kit: seguir a ordem do MAPA.md e CLAUDE.md, incluindo planejamento, construção por etapa, revisão independente, testes responsivos e pré-publicação.
- Limitação do ambiente: integração GitHub permite ler e atualizar arquivos, mas não executa automaticamente os agentes Claude Code, scripts ou Playwright locais do kit. Capturas reais serão necessárias para revisão visual final.

## Etapas e critérios de pronto
| # | Etapa | Estado | Pronto quando |
|---|---|---|---|
| 0 | Conferência documental | Concluída nesta revisão | Livro Mestre criado; PLANO alinhado; nomes e relações registrados; pendências explícitas |
| 1 | Direção visual da home | Concluída | Direção cinematográfica aplicada; portal monumental existente tratado como cena central; paleta e hierarquia alinhadas ao Livro Mestre |
| 2 | Hero / portal monumental | Ajuste de enquadramento aplicado nesta rodada; revisão visual pendente | Ilustração panorâmica monumental em SVG, portal dimensional em camadas, atmosfera cósmica, arquitetura, escala humana e reflexos; composição adaptada para celular e desktop; validar em navegador real e ajustar com capturas |
| 3 | Manifesto e transição | Implementada; revisão visual pendente | Mensagem fiel ao Livro Mestre; animação de entrada respeita movimento reduzido; validar ritmo e leitura no celular |
| 4 | Cinco mundos | Cinco artes SVG redesenhadas com cenas mais elaboradas e integradas; revisão visual pendente | Cada território possui ilustração própria, descrição acessível, identidade cromática e cartão responsivo; conferir composição e responsividade |
| 5 | Encerramento e navegação | Estrutura implementada; revisão visual pendente | Navegação funcional, chamada final e rodapé; conceito identificado como em desenvolvimento; validar fluxo e leitura em telas reais |
| 6 | Revisão visual independente | Pendente | Revisor distinto do construtor; capturas 390×844 e 1440×900; problemas registrados e corrigidos; até 3 rodadas |
| 7 | Pré-publicação | Pendente | Checklist de links, acessibilidade, SEO, segurança, peso e arquivos publicados |
| 8 | Aprovação final da home | Pendente | Responsável inspeciona a versão publicada e aprova explicitamente; só então planejar próxima página |

## Direção visual a validar
- Cinematográfica, monumental e imersiva; não uma página genérica de tecnologia.
- Portal dimensional como protagonista da abertura, com arquitetura futurista e escala humana.
- Paleta Vértice: grafite #0B0B0F, azul #0EA5FF, violeta #8B5CF6, branco #FFFFFF e cinza #94A3B8.
- Montserrat para títulos e Inter para textos.
- Imagens ilustrativas devem ser distintas, coerentes com o Livro Mestre e identificadas como conceituais quando não representarem tecnologia/instalação existente.

## Critérios técnicos e de qualidade
- Mobile-first; testar 390×844 e 1440×900.
- Sem rolagem horizontal, conteúdo cortado ou mídia quebrada.
- Um H1, hierarquia semântica, texto real no HTML e alt descritivo.
- Contraste mínimo de 4.5:1 para texto normal; alvos de toque confortáveis.
- Respeitar prefers-reduced-motion.
- Separar HTML, CSS e JavaScript; teto de 350 linhas por arquivo.
- Otimizar imagens e fontes; evitar dependências desnecessárias.
- Não usar imagens de referência sem licença/uso permitido; não inventar fontes ou demos técnicas.
- Não apresentar o parque como construído ou atrações como operacionais.
- Falha crítica/alta confirmada bloqueia publicação.

## Controle de mudanças
- Até 3 rodadas por etapa, conforme método do kit.
- Construtor trabalha apenas na etapa e nos arquivos listados; revisor visual não edita.
- Registrar resultado, falhas, correções e capturas no histórico de testes.
- Decisões de negócio, fusões de conceitos, nomes e prioridades retornam ao responsável.
- Ideias novas vão primeiro para LIVRO-MESTRE.md; depois são refletidas no plano se afetarem a etapa em execução.

## Arquivos previstos
- index.html — estrutura e conteúdo da home.
- css/estilo.css — identidade visual e responsividade.
- js/experiencia.js — interações.
- assets/ — imagens e ilustrações.
- LIVRO-MESTRE.md — visão integral e memória conceitual.
- PLANO.md — execução e aprovação por etapas.

## Histórico da rodada 02 — 03/12/2026
- Corrigidas sequências literais `\\n` que estavam aparecendo na página e invalidavam a sintaxe do JavaScript/CSS em pontos dos arquivos.
- Removidos glifos decorativos redundantes dos cards dos mundos.
- Reforçada a composição do hero no desktop e no mobile; o enquadramento ainda precisa ser conferido em navegador real.
- Redesenhadas as cinco artes SVG para incluir elementos de cena mais específicos de cada mundo, mantendo-as como ilustrações conceituais (não fotografias nem instalações reais).
- Revisão por capturas e aprovação do responsável continuam pendentes. Nenhuma página interna foi iniciada.

## Gate atual
**Home em construção avançada: portal, manifesto, cinco mundos com artes conceituais próprias, encerramento, CSS responsivo e interações JavaScript publicados. Aguarda revisão visual em navegador real e aprovação do responsável. Nenhuma página interna foi iniciada.**

## Histórico da rodada 03 — 10/12/2026
- Home refeita a partir do mockup aprovado pelo responsável: hero com o vídeo animado do portal (barra de menu gravada no vídeo removida por recorte; o botão "Explore os mundos" do vídeo virou área clicável alinhada em qualquer tela).
- Trilha sonora licenciada fornecida pelo responsável (`assets/media/trilha.mp3`), tocando em loop a 32% do volume com fade; liberada pelo portal de entrada "Entrar no universo" (navegadores bloqueiam som automático) e controlável no botão de som do topo.
- Cinco mundos, seis atrações do portal, quatro eventos e quatro itens do ecossistema digital usando os WebP do kit de 45 imagens (`assets/img` original, `assets/thumb` 640px).
- Cada card abre uma página imersiva em tela cheia (sobreposição com endereço próprio, ex. `#mundo/cosmos`), sem recarregar a página — por isso a música não para. Textos baseados no Livro Mestre; aviso de conceito em todas.
- Botão "Comprar ingressos" do mockup trocado por "Ingressos", que informa que não há venda (evita promessa comercial).
- SVGs antigos preservados em `assets/`, não usados mais na home.
- Pendências do responsável: imagem "Vértice Nexus" mostra um núcleo/globo, mas o Livro Mestre define Nexus como montanha-russa; Vértice Quantum e Quantum Lab não constam no Livro Mestre (imagens não usadas); distribuição das atrações por mundo é proposta a validar.

## Histórico da rodada 04 — 10/12/2026
- Aplicadas as definições do responsável: Nexus sem a imagem do pavilhão/globo (card e página com arte provisória "imagem em produção"); Vértice Quantum e Quantum Lab incluídos como conceitos aprovados; distribuição de atrações por mundo tratada como pendente.
- Páginas dos mundos não listam mais atrações como se fossem definitivas. Só aparecem, em "Em estudo para este mundo", as recomendações explícitas (Quantum → Cosmos, Quantum Lab → Intelligence, Nexus → Adrenaline), marcadas como pendentes de validação.
- 14 atrações por identidade própria: Vértice Arena, Robot Arena (associada à família Arena), Real Steel (independente), Tactical Mission, Vértice Fighters, Avatar Expedition, Deep Universe, Infinity Corridor, Human 2.0, Dream Factory, Vértice Genesis, Vértice Quantum, Vértice Quantum Lab e Vértice Nexus. Cada uma informa "mundo: pendente de validação" ou "recomendado — pendente".
- Livro Mestre atualizado para v1.2 (seção 13), preservando as definições anteriores.
- Otimização de peso: 40 imagens de 14,6 MB para 6,2 MB (versões grandes de 1280 px, ~160 KB, carregadas só ao abrir uma página) + miniaturas de 560 px (~45 KB); vídeo de 1,5 MB para 570 KB (desktop) e 410 KB (celular); trilha de 3,7 MB para 2,2 MB (MP3 96 kbps, carregada só após o clique de entrada). A abertura da home passou a carregar cerca de 2 MB, incluindo vídeo, poster e miniaturas visíveis.
- Endereços das páginas imersivas passaram a usar hífen (ex.: `#mundo-cosmos`, `#atracao-robot-arena`) para funcionar também na pré-visualização publicada.
