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
