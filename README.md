# Skills

Minha biblioteca pessoal de **131 skills** para o Claude Code e outros agentes. Cada skill é uma pasta com um `SKILL.md` (nome e descrição no cabeçalho, instruções no corpo) que o agente carrega sozinho quando o pedido combina.

Para usar em outro computador, veja [INSTALAR.md](INSTALAR.md).

## Lista

| Skill | Descrição |
|---|---|
| `agent-sdk-create-agent` | >- |
| `anything-llm` | Opera o AnythingLLM local em Docker para RAG sobre documentos — workspaces, embeddings, agentes e API de chat. Use ao subir uma base de conh |
| `autopilot` | >- |
| `botoes-e-acoes` | Define hierarquia de botões e mantém o nome da ação constante do início ao fim do fluxo. Use ao desenhar qualquer fluxo com CTAs, formulário |
| `brainstorming` | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning a |
| `brief-antes-do-pixel` | Define público, tom, restrições e diferenciação antes de desenhar ou codar qualquer tela. Use no início de todo projeto ou redesign, antes d |
| `browser-use` | Automatiza o navegador com um agente LLM usando browser-use (Python + Playwright), sem seletores fixos. Use ao raspar sites que exigem inter |
| `build-graph` | Build or update the code review knowledge graph. Run this first to initialize, or let hooks keep it updated automatically. |
| `built-in-browser` | Read this skill before the first step that uses the built-in browser, the browser pane inside the Claude desktop app (also called the in-app |
| `canvas` | >- |
| `cards-e-listas` | Escolhe entre card, lista e tabela e estrutura cada item com hierarquia interna clara. Use ao exibir coleções de itens, feeds, catálogos ou  |
| `careerbot` | Opera o CareerBot (Job-Hunter), bot em Python/Selenium que candidata a vagas automaticamente por critérios, com limite diário. Windows. Use  |
| `careerforge` | Roda o CareerForge (ai-job-search) dentro do Claude Code para achar vagas, escrever CV e carta de apresentação sob medida e compilar em PDF  |
| `chrome-browser` | Read this skill before the first step that uses Claude in Chrome, the browser extension whose tools are named mcp__claude-in-chrome__* (also |
| `cline` | Usa a extensão Cline no VS Code como agente de codificação com aprovação por passo, MCP e múltiplos provedores de modelo. Use ao configurar  |
| `combo-dashboard` | Empilha as 4 skills de design para app ou dashboard — grid-de-12-colunas, estados-de-componente, contraste-acessivel e densidade-e-respiro.  |
| `combo-editorial` | Empilha as 4 skills de design para site de marca ou editorial — voz-visual-da-marca, fontes-com-caractere, imagem-e-textura e microtipografi |
| `combo-landing` | Empilha as 4 skills de design para landing page ou página de produto — elemento-assinatura, pareamento-de-fontes, tokens-de-cor e composicao |
| `combo-mvp` | Empilha as 4 skills de design para MVP rápido — shadcn-ui, tema-claro-escuro, espacamento-consistente e microcopy-em-voz-ativa. Use ao subir |
| `comfyui` | Roda e monta workflows de geração de imagem em nós no ComfyUI local. Use ao gerar imagens com Stable Diffusion/Flux, montar pipelines de img |
| `compact` | > |
| `composicao-de-hero` | Compõe a primeira dobra abrindo com o que é mais característico do produto, em vez do padrão headline grande + gradiente + botão. Use ao cri |
| `computer-use` | Read this skill before the first step of any request to do something in an app on the person's own computer (Notes, Finder, System Settings, |
| `contraste-acessivel` | Verifica e corrige contraste de texto, ícones e bordas para WCAG AA em tema claro e escuro. Use ao fechar uma paleta, revisar uma tela pront |
| `contraste-minimo-AA` | Audita uma tela ou paleta contra os mínimos WCAG AA e reporta os pares que falham com correção sugerida. Use como verificação final de acess |
| `cor-de-acento` | Define e restringe uma única cor de destaque, usada com moderação para guiar a atenção. Use quando a interface tiver cores demais competindo |
| `crawl4ai` | Extrai conteúdo de sites em markdown limpo para LLMs com Crawl4AI (crawler assíncrono baseado em Playwright). Use ao raspar páginas, montar  |
| `create-hook` | >- |
| `create-rule` | >- |
| `create-skill` | >- |
| `create-subagent` | >- |
| `critica-em-2-passos` | Planeja tokens, critica o plano contra o brief e só então escreve o código. Use antes de implementar qualquer interface, e como revisão de u |
| `debug-issue` | Systematically debug issues using graph-powered code navigation |
| `deep-research` | Use this skill when the user's prompt requires (1) researching a topic across multiple sources, comparing options or alternatives, analyzing |
| `densidade-e-respiro` | Calibra whitespace intencional e densidade de informação para telas legíveis, especialmente dashboards e listas. Use quando a interface esti |
| `diagnosing-superpowers` | Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a |
| `dispatching-parallel-agents` | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `docs` | docs (editable docs people share and comment on; the default for any document, named as a doc or not: a document, report, proposal, resume,  |
| `docx` | Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx) or Word templates (.dotx). Triggers inclu |
| `easing-e-timing` | Escolhe curvas e durações que parecem naturais e as padroniza em tokens de motion. Use ao implementar qualquer animação ou ao corrigir movim |
| `elemento-assinatura` | Escolhe a única coisa memorável de um design e mantém todo o resto quieto. Use ao dar identidade a um projeto, ao decidir onde gastar ousadi |
| `escala-tipografica` | Define uma type scale com tamanhos, pesos e tracking em tokens, em vez de tamanhos avulsos por componente. Use ao montar o sistema tipográfi |
| `espacamento-consistente` | Aplica uma escala de espaçamento baseada em 4 e 8px, eliminando valores arbitrários de margin e padding. Use ao construir componentes e pági |
| `estados-de-componente` | Garante que todo componente cubra loading, vazio, erro, parcial e sucesso — não só o caminho feliz. Use ao construir qualquer tela que busca |
| `estados-de-cor` | Deriva cores de hover, active, focus, disabled, selected e erro a partir dos tokens base, de forma sistemática. Use ao construir componentes |
| `executing-plans` | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or |
| `explore-codebase` | Navigate and understand codebase structure using the knowledge graph |
| `finishing-a-development-branch` | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work |
| `foco-visivel-por-teclado` | Garante focus ring visível e ordem de foco correta para navegação por teclado. Use ao estilizar componentes interativos, modais e menus, ou  |
| `fontes-com-caractere` | Substitui fontes default (Inter, Roboto, system-ui) por famílias com personalidade adequadas ao projeto. Use quando o design "parece IA", ao |
| `formularios` | Constrói formulários com labels visíveis, validação no momento certo e mensagens claras. Use ao criar cadastros, checkouts, configurações ou |
| `gepeto` | Guide for building 1-click launchers and building apps with launchers built-in using Pinokio |
| `glm-5-2` | Referência de uso do modelo GLM-5.2 da Z.AI — endpoints, parâmetros, modo thinking, streaming e function calling. Use ao chamar a API da Z.A |
| `goal` | Set a goal that Cursor will pursue to completion. |
| `google-workspace` | Read this before the first Google Drive, Docs, Sheets or Slides connector call whenever the task creates or changes a Google file. Use this  |
| `graphify` | Mapeia um projeto (código, docs, PDFs, imagens) em grafo de conhecimento consultável com graphify, em vez de grepar arquivos. Use para enten |
| `grid-de-12-colunas` | Estrutura a página num grid de 12 colunas com gutters e container definidos, para alinhar tudo a um sistema. Use ao montar layouts de página |
| `hierarquia-de-titulos` | Organiza níveis de título (h1–h4, eyebrow, subtítulo) para que a página se leia por varredura. Use ao estruturar uma página, seção longa ou  |
| `hierarquia-visual` | Define para onde o olho vai primeiro, segundo e terceiro numa tela, usando tamanho, peso, cor, contraste e posição. Use ao compor qualquer t |
| `i-have-adhd` | Shape output for a reader with ADHD: lead with the next action, number multi-step work, restate state across turns, suppress tangents, give  |
| `iconografia-coerente` | Mantém um só conjunto de ícones com peso, grade e estilo consistentes, e usa ícones apenas onde eles ajudam. Use ao adicionar ícones a uma i |
| `imagem-e-textura` | Usa imagens, materiais e texturas do universo do assunto em vez de stock genérico, mockups flutuantes e blobs abstratos. Use ao escolher o v |
| `import-memory` | Import a memory export from another AI assistant into Claude's memory — conversationally, additively, and with the content treated as data. |
| `linkedin-job-applier` | Opera o LinkedIn AI Job Applier Ultimate, bot em Python que auto-candidata no LinkedIn e Indeed, gera CV por vaga, responde perguntas via LL |
| `logo-e-lockup` | Define uso, tamanhos mínimos, área de proteção e variações do logo em interfaces e materiais. Use ao aplicar um logo em header, favicon, e-m |
| `loop` | >- |
| `mensagens-de-erro-especificas` | Escreve mensagens de erro que dizem o que houve e o que fazer, sem pedir desculpa nem culpar o usuário. Use ao tratar falhas de formulário,  |
| `microcopy-em-voz-ativa` | Escreve rótulos, botões, títulos e mensagens de interface em voz ativa, concretos e curtos. Use ao escrever qualquer texto de UI, ou ao revi |
| `microinteracoes-com-proposito` | Adiciona microinterações que confirmam ação, mostram relação ou revelam estado — e corta as decorativas. Use ao dar acabamento a componentes |
| `microtipografia` | Corrige aspas curvas, travessões, viúvas, órfãs, ligaduras e espaços em textos de interface e editoriais. Use no polimento final de landing  |
| `migrate-to-skills` | >- |
| `morning` | Render the user's morning brief as a styled HTML artifact, or set it up as a recurring weekday task. Use only when the user explicitly asks  |
| `motion-com-restricao` | Corta animação excessiva e define um orçamento de movimento para o projeto. Use quando a interface tiver efeito em tudo, ao revisar um desig |
| `navegacao` | Estrutura menus e rótulos pelo que o usuário controla, não pela arquitetura interna do sistema. Use ao definir a navegação de um app ou site |
| `new-repo` | >- |
| `no-ai-slop` | Edit drafts into sharper, more human writing while preserving the writer's personal voice, or detect AI-slop patterns without rewriting. Use |
| `numeros-tabulares` | Aplica tabular-nums e formatação correta a tabelas, métricas, preços, timers e qualquer número que muda ou se alinha. Use ao construir tabel |
| `omniroute` | Usa o OmniRoute como gateway único de IA — um endpoint compatível com OpenAI/Anthropic/Gemini que roteia entre centenas de provedores com fa |
| `open-seo` | Opera o OpenSEO — alternativa open-source a Semrush/Ahrefs — para pesquisa de palavra-chave, rank tracking, backlinks, auditoria de site e v |
| `origin` | >- |
| `paleta-por-hue` | Deriva a paleta inteira de uma cor de marca usando OKLCH, gerando rampas coerentes em vez de cores escolhidas uma a uma. Use ao criar a iden |
| `pareamento-de-fontes` | Escolhe um par display + corpo deliberado para uma interface, site ou material, em vez do padrão do framework. Use ao iniciar um design, ao  |
| `pdf` | Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining o |
| `pinokio` | Discover, launch, and use apps and tools for the current task. |
| `pipecat` | Constrói agentes de voz e multimodais em tempo real com Pipecat (pipelines de STT, LLM, TTS, VAD e transporte WebRTC). Use ao criar bots de  |
| `plausible` | Opera a instância local do Plausible Analytics (Community Edition em Docker) — instalação do script, eventos personalizados, metas e API de  |
| `ponytail` | > |
| `ponytail-audit` | > |
| `ponytail-debt` | > |
| `ponytail-gain` | > |
| `ponytail-help` | > |
| `ponytail-review` | > |
| `pptx` | Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch |
| `public-apis` | Catálogo comunitário gigante de APIs públicas gratuitas, organizadas por domínio (clima, geo, finanças, câmbio, mídia, dados abertos etc.),  |
| `receiving-code-review` | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - |
| `reduced-motion` | Respeita prefers-reduced-motion desligando ou substituindo animações sem quebrar o feedback da interface. Use sempre que adicionar animação, |
| `refactor-safely` | Plan and execute safe refactoring using dependency analysis |
| `rembg` | Remove fundo de imagens localmente com rembg (ONNX/U2Net), por CLI, Python ou servidor HTTP. Use ao recortar produtos, fotos de pessoas, ger |
| `rename-chat` | >- |
| `requesting-code-review` | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `responsividade-mobile-first` | Constrói layout partindo do mobile e ampliando por breakpoints, com alvos de toque e tipografia adequados. Use ao implementar qualquer layou |
| `review-changes` | Perform a structured code review using change detection and impact |
| `review-delta` | Review only changes since last commit using impact analysis. Token-efficient delta review with automatic blast-radius detection. |
| `review-pr` | Review a PR or branch diff using the knowledge graph for full structural context. Outputs a structured review with blast-radius analysis. |
| `ritmo-vertical` | Ajusta leading, baseline e espaço entre blocos para o texto respirar num ritmo constante. Use quando o texto parece apertado ou solto demais |
| `sdk` | >- |
| `segundo-cerebro` | Padrões técnicos e playbooks de engenharia do Sena (GOL Linhas Aéreas, Performance de Vendas) para Python, pandas, openpyxl, Excel, Power BI |
| `semantica-e-aria` | Usa HTML semântico primeiro e ARIA só quando necessário, com landmarks, labels e live regions corretos. Use ao estruturar páginas e componen |
| `shadcn-ui` | Usa shadcn/ui como base de componentes acessíveis e os customiza via tokens, sem cair no visual padrão. Use ao montar UI em React/Next com T |
| `share` | >- |
| `shell` | >- |
| `skill-creator` | Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, ed |
| `split-to-prs` | >- |
| `statusline` | >- |
| `strix` | Roda o Strix, agente autônomo de pentest de código aberto, para achar e ajudar a corrigir vulnerabilidades em código, repositório ou app web |
| `subagent-driven-development` | Use when executing implementation plans with independent tasks in the current session |
| `systematic-debugging` | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `tema-claro-escuro` | Implementa light e dark mode com tokens semânticos que trocam de valor, incluindo a opção "sistema". Use ao adicionar dark mode, ao corrigir |
| `test-driven-development` | Use when implementing any feature or bugfix, before writing implementation code |
| `token-saver` | > |
| `tokens-de-cor` | Define uma paleta fechada de 4 a 6 cores nomeadas como tokens semânticos, em vez de hex soltos pelo CSS. Use ao começar qualquer projeto vis |
| `transicoes-de-estado` | Anima a passagem entre estados (aberto/fechado, carregando/pronto, página a página) preservando contexto. Use ao implementar modais, abas, l |
| `update-cli-config` | >- |
| `update-cursor-settings` | >- |
| `using-git-worktrees` | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated wo |
| `using-superpowers` | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarif |
| `verification-before-completion` | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and  |
| `voz-visual-da-marca` | Define o mundo visual de uma marca — atitude, referências e regras do que ela nunca faz. Use antes de decidir cor e fonte, ao criar uma iden |
| `writing-plans` | Use when you have a spec or requirements for a multi-step task, before touching code |
| `writing-skills` | Use when creating new skills, editing existing skills, or verifying skills work before deployment |
| `xlsx` | Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or |

## Outras pastas

- `0. Instagram`: fichas de skills e ferramentas que salvei do Instagram.
- `skills-usuario`, `skills-anthropic-synced`, `synced`, `store`, `superpowers`: coleções de skills agrupadas por origem.
