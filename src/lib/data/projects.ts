import { getToolIcon } from '$lib/config/toolIcons';
import type { ClientApp, MyApp, Tab, ProjectData } from '$lib/types/projects';

export const clientApps: ClientApp[] = [
    {
        id: '1',
        name: 'Simbium: Plataforma de Atendimento & Gestão com IA',
        image: '/assets/img/clients/simbium.webp',
        link: 'https://simbium.com/',
        role: 'Tech Lead & Arquiteto de Software',
        year: '2026',
        myRole:
            '<p>Atuei como Tech Lead e Arquiteto de Software, liderando a engenharia da plataforma SaaS multicanal de atendimento inteligente com IA para o setor fitness.</p><p><strong>Microsserviços & Concorrência:</strong> Arquitetei e desenvolvi os microsserviços de alta performance em Go (Fiber, gRPC) e PostgreSQL, integrando Redis para filas e pub/sub de mensageria em tempo real.</p><p><strong>Engenharia de IA Humanizada:</strong> Orquestrei pipelines de LLMs com validações determinísticas de negócio, evitando alucinações e garantindo respostas precisas para dúvidas frequentes, qualificação de leads e agendamento automático de aulas experimentais via WhatsApp e Instagram.</p>',
        description:
            'Plataforma SaaS de inteligência conversacional e gestão (SGA) para o mercado fitness. Automatiza vendas e suporte 24/7 via WhatsApp e Instagram com IA humanizada, qualificação de leads, agendamento de aulas experimentais e funil CRM em tempo real.',
        technologies: ['Go', 'TypeScript', 'PostgreSQL', 'Docker', 'TailwindCSS', 'Redis'],
        features: [
            'Atendimento automatizado 24/7 com IA conversacional humanizada via WhatsApp e Instagram',
            'Qualificação inteligente de leads e agendamento automático de aulas experimentais',
            'Funil de vendas CRM em formato Kanban com inbox multicanal unificado',
            'Arquitetura de microsserviços em Go (Fiber, gRPC) e PostgreSQL de alta performance',
            'Orquestração de LLMs com validação determinística contra alucinações'
        ],
        stackImages: ['Go', 'TypeScript', 'PostgreSQL', 'Docker'].map((t) => getToolIcon(t) ?? ''),
        stackImageNames: ['Go', 'TypeScript', 'PostgreSQL', 'Docker'],
        backgroundColor: '#FFEFEA',
        titleColor: '#000000',
        type: 'desktop',
        secondaryInFront: true,
        phoneImages: [
            '/assets/img/clients/simbium-logo.webp',
            '/assets/img/clients/simbium.webp'
        ],
        additionalImages: [
            '/assets/img/clients/simbium.webp',
            '/assets/img/clients/simbium-sga.webp',
            '/assets/img/clients/simbium-demo.webp',
            '/assets/img/clients/simbium-mobile.webp'
        ]
    },
    {
        id: '2',
        name: 'EduCanoas: App de gestão educacional',
        image: '/assets/img/clients/educanoas-preview.webp',
        link: 'https://apkpure.com/br/educanoas/br.com.abaco.rs.canoas.educanoas',
        role: 'Lead Mobile Developer',
        year: '2022-2023',
        myRole:
            '<p>Liderei o desenvolvimento mobile do aplicativo educacional para a rede municipal de ensino, atendendo professores, responsáveis e alunos.</p><p><strong>Arquitetura Híbrida:</strong> Projetei o app em Ionic e Cordova com sincronização offline e integração com Firebase Cloud Messaging para notificações instantâneas de comunicados e notas escolares.</p>',
        description:
            'Aplicativo mobile de gestão educacional para escolas, permitindo acompanhamento de alunos, comunicação com pais, gerenciamento de notas, frequência e atividades escolares.',
        technologies: ['Ionic', 'Android', 'iOS', 'Cordova', 'Firebase'],
        features: [
            'Painel para professores, alunos e pais',
            'Sistema de mensagens e notificações push',
            'Controle de frequência e notas',
            'Calendário de eventos e atividades',
            'Compartilhamento de documentos e materiais',
            'Sincronização offline'
        ],
        stackImages: ['Ionic', 'Android', 'iOS', 'Cordova'].map((t) => getToolIcon(t) ?? ''),
        stackImageNames: ['Ionic', 'Android', 'iOS', 'Cordova'],
        backgroundColor: '#E1F0FF',
        titleColor: '#000000',
        type: 'mobile',
        phoneImages: ['/assets/img/clients/educanoas1.webp', '/assets/img/clients/educanoas2.webp'],
        additionalImages: [
            '/assets/img/clients/educanoas-preview.webp',
            '/assets/img/clients/educanoas1.webp',
            '/assets/img/clients/educanoas2.webp'
        ]
    },
    {
        id: '3',
        name: 'myQIMA: Certificações Internacionais & Gestão com IA',
        image: '/assets/img/clients/myqima-dashboard.webp',
        link: 'https://www.qima.com.br/food/myqima-food-safety-certification-platform',
        role: 'Engenheiro de Software',
        year: '2024 - 2025',
        myRole:
            '<p>Engenheiro de Software responsável pela migração e modernização dos módulos de certificações internacionais de produtos orgânicos (USDA Organic, EU Organic, GFSI).</p><p><strong>Microfrontends & BFF:</strong> Desenvolvi microfrontends modulares em Angular integrados a BFFs em Quarkus com compilação nativa GraalVM e microsserviços em Spring Boot.</p><p><strong>IA para Auditoria Documental:</strong> Implementei pipelines em Python (FastAPI, Ollama e gRPC) para análise e auditoria automatizada de conformidade de relatórios técnicos e documentos de clientes.</p>',
        description:
            'Plataforma global de certificações e segurança alimentar da QIMA. Atuação na modernização e migração dos módulos de certificações internacionais de produtos orgânicos, automatizando auditorias de conformidade, emissão de certificados e compliance regulatório com arquitetura de microsserviços e inteligência artificial.',
        technologies: ['Angular', 'Spring Boot', 'Quarkus', 'FastAPI', 'Python', 'Ollama', 'gRPC'],
        features: [
            'Migração e modernização do módulo de certificações internacionais de orgânicos (USDA Organic, EU Organic, GFSI)',
            'Microfrontends em Angular para gestão de auditorias, inspeções e relatórios técnicos',
            'BFF de alta performance em Quarkus com compilação nativa (GraalVM) e microsserviços Spring Boot',
            'Pipeline de IA com Python, Ollama, FastAPI e gRPC para auditoria e validação documental de conformidade',
            'Dashboard em tempo real para rastreabilidade de certificações, planos de ação corretiva (CAPA) e renovações automatizadas'
        ],
        stackImages: ['Angular', 'Spring Boot', 'Quarkus', 'FastAPI', 'Python', 'Ollama', 'gRPC'].map((t) => getToolIcon(t) ?? ''),
        stackImageNames: ['Angular', 'Spring Boot', 'Quarkus', 'FastAPI', 'Python', 'Ollama', 'gRPC'],
        backgroundColor: '#FFF0F2',
        titleColor: '#000000',
        type: 'desktop-left',
        phoneImages: ['/assets/img/clients/myqima-dashboard.webp', '/assets/img/clients/myqima-nc-screen.webp'],
        additionalImages: [
            '/assets/img/clients/myqima-dashboard.webp',
            '/assets/img/clients/myqima-nc-screen.webp'
        ]
    },
    {
        id: '4',
        name: 'Sucesso360: Plataforma de CRM & Pós-Vendas',
        image: '/assets/img/clients/sucesso360-dashboard.webp',
        role: 'Líder Técnico & DevOps',
        year: '2022 - 2024',
        myRole:
            '<p>Líder Técnico e Engenheiro DevOps, responsável por liderar o time de engenharia e projetar a arquitetura da plataforma corporativa de pós-vendas para a Oi Soluções.</p><p><strong>Arquitetura Modular:</strong> Estruturei microfrontends em Angular desacoplados por domínio (Onboarding, Ongoing, Suporte, Playbooks e Health Score) e microsserviços em Quarkus, .NET e Node.js.</p><p><strong>DevOps & CI/CD:</strong> Construí toda a infraestrutura automatizada de pipelines CI/CD com GitHub Actions, Docker e provisionamento de infraestrutura como código com Terraform.</p>',
        description:
            'Plataforma corporativa de CRM voltada à gestão completa do ciclo de pós-vendas (Sucesso do Cliente) para a Oi Soluções. Construída com arquitetura modular de microfrontends em Angular e microsserviços em Quarkus, .NET e Node.js, cobrindo múltiplos domínios (Onboarding, Ongoing, Suporte, Playbooks e Expansão) com infraestrutura DevOps e automação CI/CD.',
        technologies: ['Angular', 'Quarkus', '.NET', 'Node.js', 'Docker', 'Terraform', 'CI/CD'],
        features: [
            'Arquitetura modular de microfrontends em Angular com deploys independentes por domínio',
            'Microsserviços de alta disponibilidade desenvolvidos em Quarkus, .NET e Node.js',
            'Cobertura completa de pós-vendas: Onboarding, Gestão de Playbooks, Planos de Ação e Health Score',
            'Módulos integrados: Conhecer o Cliente, Painel de Experiência, Radar de Pendências e Dashboard de Gestão',
            'Atuação como DevOps: estruturação completa de pipelines CI/CD (GitHub Actions) e provisionamento de infraestrutura (Terraform e Docker)'
        ],
        stackImages: ['Angular', 'Quarkus', '.NET', 'Node.js', 'Docker', 'Terraform'].map((t) => getToolIcon(t) ?? ''),
        stackImageNames: ['Angular', 'Quarkus', '.NET', 'Node.js', 'Docker', 'Terraform'],
        backgroundColor: '#E8F7EC',
        titleColor: '#000000',
        type: 'desktop',
        phoneImages: ['/assets/img/clients/sucesso360-login.webp', '/assets/img/clients/sucesso360-dashboard.webp'],
        additionalImages: [
            '/assets/img/clients/sucesso360-dashboard.webp',
            '/assets/img/clients/sucesso360-login.webp'
        ]
    }
];

export const myApps: MyApp[] = [
    {
        id: 2,
        name: 'Meu Tempero! — Cuiabá',
        category: 'games',
        categories: ['games'],
        image: '/assets/img/apps/meutempero-salao-servico.webp',
        caption:
            'Simulador 3D Culinário & Gestão em Svelte 5, Three.js (WebGPU) e Tauri v2',
        role: 'Criador Solo, Game Designer & Engenheiro 3D',
        year: '2025 - 2026',
        myRole:
            '<p>Idealizei a visão criativa, mecânicas de gameplay e desenvolvi toda a engenharia de software do zero utilizando <strong>Svelte 5</strong>, <strong>Three.js (com suporte experimental a WebGPU)</strong> e empacotamento nativo com <strong>Tauri v2 (Rust)</strong>.</p><p><strong>Modelagem Histórica & Cenários 3D:</strong> Programei e modelei cenários 3D detalhados dos maiores patrimônios de Cuiabá: a Catedral Basílica Bom Jesus com vitrais e altar, o Palácio da Instrução com arcos neoclássicos, o Casario histórico colonial cuiabano e o ônibus urbano oficial (Linha 605).</p><p><strong>Física Culinária & Sistemas:</strong> Desenvolvi o motor de física de despensa com cálculo volumétrico real de ingredientes em peso (kg) e volume (L), sem estoques mágicos. Criei o minigame de corte em primeira pessoa com física vetorial de lâmina e fatiamento contínuo.</p><p><strong>Shaders & Ambiente Dinâmico:</strong> Implementei shader de curvatura esférica de mundo estilo <em>Animal Crossing</em> no Three.js, ciclo dia/noite cuiabano sincronizado e clima dinâmico com temporais de verão e poças reflexivas.</p>',
        description:
            'Jogo 3D acolhedor e estratégico ambientado no coração de Cuiabá (Mato Grosso). Combina a intensidade de Overcooked com o ritmo acolhedor de Stardew Valley e a personalização de Café Mania. O jogador assume a histórica Cantina da Vó Adelaide: cuida da horta no quintal, atende clientes no salão, despacha entregas via iFome para motoboys e viaja de ônibus urbano (Linha 605) até o Mercado do Porto.',
        technologies: ['Svelte', 'Three.js', 'TypeScript', 'TailwindCSS', 'Tauri', 'Rust'],
        features: [
            'Preparo Físico & Despensa Realista: Ingredientes com peso (kg) e volume (L), sem caixotes mágicos em geladeiras e prateleiras',
            'Minigame de Corte em 1ª Pessoa: Faca controlada por mouse/toque fatiando legumes e carnes com espessura dinâmica',
            'Estações Culinárias Diversificadas: Tábua de corte, frigideira com sacudimento, panela de pressão, pilão socável e forno de barro',
            'Cardápio Tradicional Cuiabano: Arroz Maria Isabel em lote, mujica de pintado, ventrecha de pacu, bolo de arroz e refresco de caju',
            'Ciclo Dia/Noite & Clima Determinístico: Amanhecer às 5h40, calor cuiabano, temporais de verão com poças reflexivas e anoitecer dinâmico',
            'Rua Beira-Rio Viva & Ônibus Urbano: Passantes com rotina própria, Seu Lourival e seu carrinho de picolé, vira-lata Caramelo e ônibus Marcopolo Torino',
            'Motor Gráfico Three.js + WebGPU: Curvatura esférica de mundo estilo Animal Crossing com fallback automático para WebGL',
            'Interface Liquid Glass & Multiplataforma: Design translúcido responsivo com suporte a toque/joystick e build nativo em Tauri v2 (Rust)'
        ],
        background: '#FFF7EA',
        link: 'https://meutempero.gustavolara.pro/',
        // v0.2.0 (app Android + desktop, release assinado)
        apkUrl: 'https://apps.gustavolara.pro/v1/meutempero/latest-android.apk',
        apkSize: '14.6 MB',
        apkVersion: '0.2.2',
        extraDownloads: [
            // o repositório é privado: links diretos, com a versão no caminho (trocar a cada versão)
            { label: 'Windows', url: 'https://apps.gustavolara.pro/v1/meutempero/files/0.2.1/MeuTempero_0.2.1_x64-setup.exe', size: '5 MB', kind: 'monitor' },
            { label: 'Linux', url: 'https://apps.gustavolara.pro/v1/meutempero/files/0.2.1/MeuTempero_0.2.1_amd64.AppImage', size: '85 MB', kind: 'monitor' }
        ],
        landscapeShots: true,
        additionalImages: [
            '/assets/img/apps/meutempero-tela-titulo.webp',
            '/assets/img/apps/meutempero-criacao-personagem.webp',
            '/assets/img/apps/meutempero-cutscene-aviao.webp',
            '/assets/img/apps/meutempero-cutscene-cabine.webp',
            '/assets/img/apps/meutempero-cutscene-mae.webp',
            '/assets/img/apps/meutempero-cutscene-caderno.webp',
            '/assets/img/apps/meutempero-cutscene-janela.webp',
            '/assets/img/apps/meutempero-cutscene-pouso.webp',
            '/assets/img/apps/meutempero-chegada.webp',
            '/assets/img/apps/meutempero-cozinha.webp',
            '/assets/img/apps/meutempero-corte.webp',
            '/assets/img/apps/meutempero-pilao.webp',
            '/assets/img/apps/meutempero-primeira-pessoa.webp',
            '/assets/img/apps/meutempero-salao-noite.webp',
            '/assets/img/apps/meutempero-celular.webp',
            '/assets/img/apps/meutempero-celular-caderno.webp',
            '/assets/img/apps/meutempero-afk-celular.webp',
            '/assets/img/apps/meutempero-afk-cochilo.webp',
            '/assets/img/apps/meutempero-horta.webp',
            '/assets/img/apps/meutempero-fachada.webp',
            '/assets/img/apps/meutempero-entardecer.webp',
            '/assets/img/apps/meutempero-chuva.webp',
            '/assets/img/apps/meutempero-onibus-chegando.webp',
            '/assets/img/apps/meutempero-onibus-ponto.webp',
            '/assets/img/apps/meutempero-onibus-catraca.webp',
            '/assets/img/apps/meutempero-onibus-rua.webp',
            '/assets/img/apps/meutempero-onibus-desembarque.webp',
            '/assets/img/apps/meutempero-mercado-bancas.webp',
            '/assets/img/apps/meutempero-mercado-armazem.webp',
            '/assets/img/apps/meutempero-centro-avenida.webp',
            '/assets/img/apps/meutempero-catedral-interior.webp',
            '/assets/img/apps/meutempero-praca-republica.webp',
            '/assets/img/apps/meutempero-praca-alencastro.webp'
        ]
    },
    {
        id: 6,
        name: 'Deadly BiteZ',
        category: 'games',
        categories: ['games'],
        image: '/assets/img/apps/bitez-survival-street-tps.webp',
        caption:
            'Hardcore Multiplayer Zombie Survival Roguelike em Svelte, Three.js & Mapa Real OpenStreetMap',
        role: 'Criador Solo, Arquiteto de Software & Engenheiro Gráfico / Game Dev',
        year: '2025 - 2026',
        myRole:
            '<p>Como único desenvolvedor, concebi, arquitetei e programei todo o projeto do zero, unindo <strong>SvelteKit</strong> reativo com <strong>Three.js</strong> para criar um jogo de sobrevivência 3D de alta performance direto no navegador.</p><p><strong>Pipeline Gráfica & Shaders:</strong> Desenvolvi shaders customizados em GLSL implementando a técnica <em>Depth-Priority Supersampling</em> (DPSS), resolvendo o problema crítico de silhuetas subpixel em voxel/pixel art 3D para manter contornos nítidos a 60 FPS sem borrão de anti-aliasing convencional.</p><p><strong>Engenharia de Terreno & OpenStreetMap:</strong> Criei o pipeline procedural que converte dados geoespaciais reais de coordenadas do Brasil e América Latina (via OpenStreetMap e Overture Maps) em geometria 3D explorável com colisão poligonal em tempo real.</p><p><strong>Rede Híbrida & Concorrência:</strong> Arquitetei a infraestrutura multiplayer em Go (Golang) com WebSockets para gerenciamento de instâncias e persistência, aliada a conexões peer-to-peer em WebRTC para latência ultrabaixa em sincronização de projéteis e combate.</p><p><strong>Modelagem & Rigging Procedural:</strong> Modelei e animei todas as 5 classes de zumbis, sobreviventes militares táticos, 16 armas com balística e safehouses completas em arquivos .glb otimizados com footprint reduzido (5 KB a 288 KB).</p>',
        description:
            'Hardcore survival roguelike multiplayer 3D em tempo real construído com Svelte e Three.js. Inspirado em clássicos de sobrevivência como DayZ e Left 4 Dead, o jogo apresenta um mundo persistente onde seu sobrevivente permanece no mapa mesmo após o logout (o sono é a maior vulnerabilidade). Conta com integração inovadora de mapas reais via OpenStreetMap e Overture Maps, cobrindo todo o Brasil e América Latina em escala 1:1 com geração procedural em estilo retrô low-poly/PSX.',
        technologies: ['Svelte', 'Three.js', 'TypeScript', 'Go', 'WebSocket', 'WebRTC'],
        features: [
            'Mundo Real em Escala 1:1 (Brasil e América Latina): Spawn em qualquer coordenada real via OpenStreetMap com ruas e prédios exploráveis',
            'Mundo Persistente & Sobrevivência Real-Time: Seu personagem permanece no local ao deslogar; ciclo contínuo de fome, sede, infecção e cura',
            'Múltiplos Modos de Jogo: Campanha Singleplayer com história, Sobrevivência Zumbi MMO, Desarme de Bomba competitivo e Roguelike Top-Down',
            'Modo Split-Screen Local (2 Jogadores): Suporte a tela dividida no mesmo computador com suporte nativo a múltiplos gamepads',
            'Sistema Tático de Armas & Balística: Arsenal completo com recuo, dispersão, slots de inventário físico, granadas e estações de fabricação',
            'Construção & Fortificação de Bases: Barricadas, portas com permissões de acesso e proteção de refúgios contra hordas noturnas',
            'Customização 3D de Sobrevivente: Estúdio completo de personalização de personagens em Three.js (roupas, chapéus, acessórios e tons de pele)',
            'Rede Híbrida de Alta Concorrência: Backend em Go com WebSockets e conexões P2P WebRTC via PeerJS para latência ultrabaixa'
        ],
        background: '#F4ECEC',
        link: 'https://bitez.gustavolara.pro/',
        // v1.0.0: app Android + desktop com o jogo inteiro embutido (joga offline)
        apkUrl: 'https://apps.gustavolara.pro/v1/deadlybitez/latest-android.apk',
        apkSize: '57.3 MB',
        apkVersion: '1.1.1',
        extraDownloads: [
            // o repositório é privado: links diretos, com a versão no caminho (trocar a cada versão)
            { label: 'Windows', url: 'https://apps.gustavolara.pro/v1/deadlybitez/files/1.1.1/DeadlyBiteZ_1.1.1_x64-setup.exe', size: '28 MB', kind: 'monitor' },
            { label: 'Linux', url: 'https://apps.gustavolara.pro/v1/deadlybitez/files/1.1.1/DeadlyBiteZ_1.1.1_amd64.AppImage', size: '117 MB', kind: 'monitor' }
        ],
        landscapeShots: true,
        additionalImages: [
            '/assets/img/apps/bitez-menu.webp',
            '/assets/img/apps/bitez-character-creation.webp',
            '/assets/img/apps/bitez-login.webp',
            '/assets/img/apps/bitez-create-room.webp',
            '/assets/img/apps/bitez-survival-spawn-latam.webp',
            '/assets/img/apps/bitez-survival-spawn-streets.webp',
            '/assets/img/apps/bitez-survival-horde.webp',
            '/assets/img/apps/bitez-survival-building-cutaway.webp',
            '/assets/img/apps/bitez-survival-rain-rooftop.webp',
            '/assets/img/apps/bitez-campaign-cutscene.webp',
            '/assets/img/apps/bitez-campaign-neon-rain.webp',
            '/assets/img/apps/bitez-campaign-xray-killcam.webp',
            '/assets/img/apps/bitez-campaign-bullet-time.webp',
            '/assets/img/apps/bitez-roguelike-boss-horde.webp',
            '/assets/img/apps/bitez-roguelike-level-up.webp',
            '/assets/img/apps/bitez-coop-horde-arena.webp',
            '/assets/img/apps/bitez-coop-squad-closeup.webp',
            '/assets/img/apps/bitez-deathmatch-loadout.webp',
            '/assets/img/apps/bitez-deathmatch-firefight.webp',
            '/assets/img/apps/bitez-bomb-defuse-round-start.webp',
            '/assets/img/apps/bitez-bomb-defuse-topdown.webp'
        ]
    },
    {
        id: 1,
        name: 'Tropicalia Launcher',
        category: ['software', 'games'],
        categories: ['software', 'games'],
        image: '/assets/img/apps/tropicalia-launcher-desktop-home.webp',
        caption:
            'Launcher Cross-Platform (Desktop & Mobile) para Minecraft em Tauri v2, Rust & SvelteKit 5',
        role: 'Arquiteto de Software & Engenheiro Fullstack (Rust / SvelteKit 5)',
        year: '2025 - 2026',
        myRole:
            '<p>Projetei e programei o launcher multiplataforma completo para Windows, Linux, macOS e Android substituindo Electron por <strong>Tauri v2 e Rust</strong>, atingindo inicialização sub-segundo e uso irrisório de memória RAM.</p><p><strong>Engenharia de Concorrência em Rust:</strong> Desenvolvi o orquestrador multi-thread de download paralelo com validação criptográfica (SHA-1/SHA-256) de instâncias e mods do Minecraft, tolerante a falhas de conexão.</p><p><strong>Segurança & Autenticação:</strong> Implementei o fluxo completo de autenticação Microsoft OAuth2 com PKCE, token refresh seguro e isolamento de perfis offline.</p><p><strong>Frontend Reativo:</strong> Desenvolvi a interface moderna com SvelteKit 5 e TailwindCSS com integração direta às APIs do Modrinth e CurseForge.</p>',
        description:
            'Launcher oficial do ecossistema TropicaliaCraft desenvolvido para Windows, Linux, macOS e Android. Integra motor gráfico híbrido, autenticação Microsoft OAuth2, gerenciador inteligente de instâncias, download acelerado de mods via Modrinth/CurseForge e sincronização automática de perfis com servidor híbrido.',
        technologies: ['Tauri', 'Rust', 'Svelte', 'TypeScript', 'Android'],
        features: [
            'Arquitetura nativa ultra leve com Tauri v2 e Rust',
            'Frontend moderno e reativo com SvelteKit 5 e TailwindCSS',
            'Suporte multiplataforma completo (Windows, Linux, macOS e Android)',
            'Gerenciador de instâncias e versões de Minecraft (Vanilla, Fabric, Forge, NeoForge, Quilt)',
            'Integração nativa com APIs do Modrinth e CurseForge para mods e shaders',
            'Suporte a contas Microsoft OAuth2 e autenticação offline',
            'Sincronização automática e conexão com servidores TropicaliaCraft'
        ],
        background: '#FFF2EB',
        link: 'https://tropicalia.gustavolara.pro/launcher',
        apkUrl: 'https://apps.gustavolara.pro/v1/tropicalia-launcher/latest-android.apk',
        apkVersion: '0.1.8',
        apkSize: '142.1 MB',
        githubUrl: 'https://github.com/gusdslara/tropicaliacraft-launcher',
        additionalImages: [
            '/assets/img/apps/tropicalia-launcher-desktop-home.webp',
            '/assets/img/apps/tropicalia-launcher-desktop-mods.webp'
        ],
        phoneImages: [
            '/assets/img/apps/tropicalia-launcher-mobile-home.webp',
            '/assets/img/apps/tropicalia-launcher-mobile-mods.webp'
        ]
    },
    {
        // Origem: portfolio/texts/wearai.md, portfolio/screens/wearai/ e portfolio/builds/wearai/.
        id: 12,
        name: 'AI Wear (Wear OS)',
        category: 'software',
        categories: ['software'],
        openSource: true,
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/wearai.webp',
        image: '/assets/img/apps/wearos/wearai-09-live-call-speaking.webp',
        caption: 'Gemini, ChatGPT e Perplexity no relógio, com chamada de voz em tempo real, imagem, vídeo e pesquisa profunda',
        role: 'Criador Solo & Desenvolvedor Wear OS (Kotlin / Compose for Wear OS)',
        year: '2026',
        myRole:
            '<p>Desenvolvi sozinho um cliente nativo de <strong>Wear OS</strong> em <strong>Kotlin e Compose for Wear OS</strong> para Gemini, ChatGPT e Perplexity, com interface própria para a tela redonda, em vez de um site encolhido.</p><p><strong>Voz em tempo real:</strong> chamadas pelo Gemini Live e pelo OpenAI Realtime via WebSocket, microfone de 16 kHz com cancelamento de eco, áudio de 24 kHz e um orbe que reage à voz com transcrição ao vivo.</p><p><strong>Criações em segundo plano:</strong> imagem, vídeo e pesquisa profunda rodam como jobs com WorkManager e avisam quando ficam prontos.</p><p><strong>Login e segurança:</strong> chaves enviadas pelo app do celular (Wear Data Layer), por uma página de QR Code servida pelo relógio no Wi-Fi ou digitadas no relógio, guardadas com AES-GCM no Android Keystore.</p>',
        description:
            'Cliente nativo de Wear OS para Gemini, ChatGPT e Perplexity com interface própria para tela redonda. Toque no microfone e fale, ou abra uma chamada de voz em tempo real. Gera imagens e vídeos de 6 segundos e manda pesquisas profundas que avisam quando ficam prontas. As chaves de API entram pelo celular via Bluetooth, por QR Code ou digitadas no relógio.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'Wear OS'],
        features: [
            'Chamada de voz em tempo real (Gemini Live e OpenAI Realtime) com orbe animado e transcrição ao vivo',
            'Chat por voz com detecção de silêncio, respostas em markdown e fontes que abrem no celular',
            'Criações: imagens (Nano Banana, GPT Image), vídeo (Gemini Omni) e pesquisa profunda com aviso ao terminar',
            'Três formas de login: app do celular via Bluetooth, QR Code no Wi-Fi ou digitando no relógio',
            'Chaves criptografadas com AES-GCM no Android Keystore, fora dos backups',
            'Tema preto AMOLED, rolagem pela coroa e botão de falar com um toque na tela inicial'
        ],
        background: '#E8F7F1',
        githubUrl: 'https://github.com/gusdslara/wearos-ai-tool',
        // v2.1 (portfolio/builds/wearai). SHA-256 relógio b32599ea…9fbe, celular d1a8902e…c474
        apkUrl: 'https://apps.gustavolara.pro/v1/wearos-ai-tool-wear/latest-wearos.apk',
        apkSize: '3.7 MB',
        apkVersion: '2.2.1',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/wearos-ai-tool/latest-android.apk',
        companionApkSize: '1.8 MB',
        companionApkVersion: '2.2.1',
        wearosImages: [
            '/assets/img/apps/wearos/wearai-01-home.webp',
            '/assets/img/apps/wearos/wearai-09-live-call-speaking.webp',
            '/assets/img/apps/wearos/wearai-02-home-talk-button.webp',
            '/assets/img/apps/wearos/wearai-03-assistant-menu.webp',
            '/assets/img/apps/wearos/wearai-06-chat-question.webp',
            '/assets/img/apps/wearos/wearai-07-chat-answer.webp',
            '/assets/img/apps/wearos/wearai-11-create-image.webp',
            '/assets/img/apps/wearos/wearai-13-image-result.webp',
            '/assets/img/apps/wearos/wearai-15-research-report.webp',
            '/assets/img/apps/wearos/wearai-18-video-generating.webp',
            '/assets/img/apps/wearos/wearai-19-settings.webp'
        ],
        phoneImages: [
            '/assets/img/apps/wearai-mobile-companion-paired.webp',
            '/assets/img/apps/wearai-mobile-companion-send.webp'
        ]
    },
    {
        // Antes "Meutube" / KidsTV (mesmo app, pacote com.kidstv.app).
        // Origem: portfolio/texts/kidtube.md, portfolio/screens/kidtube/ e portfolio/builds/kidtube/.
        id: 10,
        name: 'KidTube',
        category: 'software',
        categories: ['software'],
        icon: '/assets/img/apps/kidtube-icon.webp',
        image: '/assets/img/apps/kidtube-tv-inicio.webp',
        caption: 'Vídeos escolhidos pelos pais, para Android TV, Fire TV e celular, em Kotlin e Jetpack Compose',
        role: 'Criador Solo & Desenvolvedor Android (Kotlin / Compose / Android TV)',
        year: '2026',
        myRole:
            '<p>Desenvolvi sozinho o app em <strong>Kotlin e Jetpack Compose</strong>, com interface de toque para celular e tablet e interface de 10 pés para Android TV e Fire TV no mesmo APK.</p><p><strong>Player próprio sem anúncios:</strong> o KidTube extrai os streams com NewPipeExtractor e um cliente SABR próprio, com PO token gerado no aparelho para vídeos "feito para crianças", e toca no <strong>Media3/ExoPlayer</strong> até 1080p. Os downloads rodam em segundo plano com WorkManager e retomam de onde pararam.</p><p><strong>TV configurada pelo celular:</strong> o celular acha a TV no Wi-Fi por NSD/mDNS e copia vídeos, canais e curtidas depois da senha dos pais da TV. Sem o app, um QR Code abre uma página servida pela própria TV (NanoHTTPD + ZXing) para buscar no YouTube e colar links.</p><p><strong>Controle dos pais:</strong> senha com PBKDF2 e bloqueio por tentativas, trava de tela para a criança e recomendações calculadas no aparelho, sem servidor.</p>',
        description:
            'App de vídeos em que os pais escolhem cada vídeo: a criança não vê busca, recomendações, comentários nem anúncios do YouTube. Os pais montam canais numerados, como TV a cabo, que retomam de onde a criança parou. Os vídeos tocam no player próprio do KidTube, sem anúncios, e podem ser baixados para ver sem internet. Na TV, os pais copiam a biblioteca do celular da criança pelo Wi-Fi ou abrem uma página pelo QR Code para adicionar vídeos de qualquer celular. Tudo que muda o catálogo fica atrás da senha dos pais.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'Room'],
        features: [
            'Canais como TV a cabo: numerados, com Canal +/-, número digitado e guia; cada canal retoma de onde a criança parou',
            'Player próprio sem anúncios (Media3) até 1080p, incluindo vídeos "feito para crianças" via SABR, e downloads em segundo plano que retomam',
            'Configurar a TV pelo celular (2.2): copia vídeos, canais, curtidas e, se quiser, a mesma senha pelo Wi-Fi, com descoberta automática da TV',
            'QR Code na TV abre uma página para buscar no YouTube, colar vários links de uma vez e montar canais de qualquer celular',
            'Área dos pais com senha (PBKDF2 e bloqueio por tentativas), trava de tela para a criança e painel do que a criança curte',
            'Recomendações no próprio aparelho a partir de curtidas, vídeos assistidos e pulados, sem enviar nada a servidor',
            'Um único APK para celular, tablet, Android TV e Fire TV (Android 8.0+); o celular também vira controle da TV'
        ],
        background: '#E6F6FD',
        githubUrl: 'https://github.com/gusdslara/kidtube',
        // APK 2.2.5 universal, o mesmo da release v2.2.5 (link fixo do apps hub). SHA-256 8ffe58ce…3f5d
        apkUrl: 'https://apps.gustavolara.pro/v1/kidtube/latest-android.apk',
        apkSize: '4.2 MB',
        apkVersion: '2.2.5',
        additionalImages: [
            '/assets/img/apps/kidtube-tv-inicio.webp',
            '/assets/img/apps/kidtube-tv-configurar-celular.webp'
        ],
        phoneImages: [
            '/assets/img/apps/kidtube-mobile-inicio.webp',
            '/assets/img/apps/kidtube-mobile-levar-tv.webp',
            '/assets/img/apps/kidtube-mobile-copiar-biblioteca.webp',
            '/assets/img/apps/kidtube-mobile-pagina-qr.webp'
        ]
    },
    {
        id: 3,
        name: 'Crash Team Racing Native (Wear OS)',
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/ctr.webp',
        image: '/assets/img/apps/wearos/ctr-round-cove.webp',
        caption: 'Port nativo de Crash Team Racing (PS1) em C/SDL3 rodando a 60 FPS no pulso',
        role: 'Engenheiro de Sistemas Embarcados & Porting (C / SDL3 / Wear OS)',
        year: '2025 - 2026',
        myRole:
            '<p>Realizei o port nativo e compilação em <strong>C</strong> para a arquitetura ARM do Android Wear OS (smartwatches Galaxy Watch / One UI Watch), baseado no projeto open-source <a href="https://github.com/Simon358/ctr-native-android" target="_blank" rel="noopener noreferrer" class="text-emerald-600 underline font-medium hover:text-emerald-500">ctr-native-android</a>.</p><p><strong>Aceleração Gráfica & Otimização:</strong> Integrei <strong>SDL3</strong> com aceleração de hardware <strong>OpenGL ES</strong>, mantendo renderização contínua a 60 FPS com consumo energético rigorosamente controlado para evitar superaquecimento no pulso.</p><p><strong>Ergonomia em Display Circular:</strong> Redesenhei toda a interface e projetei os botões PlayStation clássicos (△, ✕, □, ○, L1/R1, L2/R2) e D-Pad em arco radial anatômico, aproveitando a curvatura física da borda de telas circulares de 432x432 px.</p>',
        description:
            'Port nativo de alto desempenho para smartwatches Wear OS (Galaxy Watch / One UI Watch). Desenvolvido em C com aceleração SDL3 e OpenGL ES 60 FPS, adaptado especificamente para telas circulares de 432x432 px com controles PlayStation em arco e D-pad central.',
        technologies: ['C', 'SDL', 'Android', 'Wear OS', 'OpenGL'],
        features: [
            'Aceleração gráfica nativa via hardware com OpenGL ES a 60 FPS fluidos',
            'Interface e HUD adaptados para display circular de 432x432 (One UI Watch)',
            'Controles clássicos de PlayStation (△, ✕, □, ○, L1/R1, L2/R2) e D-Pad em arco ergonômico',
            'Áudio e trilha sonora original sintetizada em tempo real via SDL3',
            'Sistema de Save State e progresso preservado no armazenamento do smartwatch',
            'Sua própria ROM (.bin + .cue ou .chd) enviada por Wi-Fi com QR Code, pela rede do próprio relógio ou pelo app do celular via Bluetooth, sem internet'
        ],
        background: '#FFF2EB',
        githubUrl: 'https://github.com/gusdslara/ctr-wearos',
        apkUrl: 'https://apps.gustavolara.pro/v1/ctr-wearos-wear/latest-wearos.apk',
        apkSize: '13.3 MB',
        apkVersion: '0.1.0-beta.8.1',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/ctr-wearos-companion/latest-android.apk',
        companionApkSize: '1.5 MB',
        companionApkVersion: '0.1.0-beta.8.1',
        wearosImages: [
            '/assets/img/apps/wearos/ctr-round-controls.webp',
            '/assets/img/apps/wearos/ctr-round-cove.webp',
            '/assets/img/apps/wearos/ctr-round-boost.webp',
            '/assets/img/apps/wearos/ctr-round-trophy.webp',
            '/assets/img/apps/wearos/ctr-wear-01-main-menu.webp',
            '/assets/img/apps/wearos/ctr-wear-03-intro-3d.webp',
            '/assets/img/apps/wearos/ctr-wear-04-intro-oxide.webp',
            '/assets/img/apps/wearos/ctr-wear-06-character-select.webp',
            '/assets/img/apps/wearos/ctr-wear-07-track-select.webp',
            '/assets/img/apps/wearos/ctr-wear-08-race-intro.webp',
            '/assets/img/apps/wearos/ctr-wear-10-racing-accelerate.webp',
            '/assets/img/apps/wearos/ctr-wear-11-racing.webp',
            '/assets/img/apps/wearos/ctr-wear-12-racing.webp'
        ],
        additionalImages: [
            '/assets/img/apps/wearos/ctr-menu-title.webp',
            '/assets/img/apps/wearos/ctr-menu-kart.webp',
            '/assets/img/apps/wearos/ctr-menu-track.webp'
        ]
    },
    {
        id: 4,
        name: 'Super Mario World (Wear OS)',
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/smw.webp',
        image: '/assets/img/apps/wearos/smw-round-1.webp',
        caption: 'Port nativo de Super Mario World adaptado para relógios Wear OS',
        role: 'Engenheiro de Software & Sistemas Móveis (C / SDL)',
        year: '2025',
        myRole:
            '<p>Compilei e adaptei o código-fonte C descompilado do jogo para execução nativa no sistema operacional Android Wear OS a partir da base <a href="https://github.com/freyta/smw-android" target="_blank" rel="noopener noreferrer" class="text-emerald-600 underline font-medium hover:text-emerald-500">smw-android</a>.</p><p><strong>Arquitetura de Controles Anti Ghost-Tap:</strong> Criei o overlay tátil translúcido de alto contraste com zonas de toque desacopladas, impedindo toques acidentais entre o D-Pad virtual e os botões de ação (A/B) durante corridas e saltos rápidos.</p><p><strong>Preservação Gráfica:</strong> Ajustei a escala e a vinheta radial circular garantindo visualização pixel-perfect do clássico sem distorções no aspecto do jogo original.</p>',
        description:
            'Adaptação nativa para smartwatches Wear OS baseada na descompilação de Super Mario World. Compilado nativamente em C e SDL com overlay de controles táteis circulares translúcidos de alto contraste, vinheta radial e gameplay com zero ghost taps.',
        technologies: ['C', 'Android', 'Wear OS', 'SDL'],
        features: [
            'Renderização precisa preservando física e timing original',
            'Overlay tátil padronizado: Topo (L, SELECT, R), Esquerda (B), Direita (A) e Base (START)',
            'Correção de Ghost Tap: D-Pad virtual e área do botão B desacoplados para evitar toques involuntários ao andar',
            'Mapeamento completo do mapa mundi (Yoshi Island) e fases',
            'Baixo consumo de bateria e alta performance',
            'Sua própria .sfc enviada direto por Wi-Fi com QR Code, pela rede do próprio relógio ou pelo app do celular via Bluetooth, sem internet'
        ],
        background: '#E8F8EE',
        githubUrl: 'https://github.com/gusdslara/smw-wearos',
        apkUrl: 'https://apps.gustavolara.pro/v1/smw-wearos-wear/latest-wearos.apk',
        apkSize: '20.9 MB',
        apkVersion: '1.0.8',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/smw-wearos/latest-android.apk',
        companionApkSize: '1.5 MB',
        companionApkVersion: '1.0.8',
        extraDownloads: [
            { label: 'Android', labelKey: 'common.modal.downloadPhoneGame', url: 'https://apps.gustavolara.pro/v1/smw-phone/latest-android.apk', size: '4.7 MB', kind: 'smartphone' }
        ],
        wearosImages: [
            '/assets/img/apps/wearos/smw-round-controls.webp',
            '/assets/img/apps/wearos/smw-round-1.webp',
            '/assets/img/apps/wearos/smw-round-map-1.webp',
            '/assets/img/apps/wearos/smw-round-3.webp',
            '/assets/img/apps/wearos/smw-wear-01-title.webp',
            '/assets/img/apps/wearos/smw-wear-02-menu.webp',
            '/assets/img/apps/wearos/smw-wear-03-yoshis-house.webp',
            '/assets/img/apps/wearos/smw-wear-04-walk-touch.webp',
            '/assets/img/apps/wearos/smw-wear-05-walking.webp',
            '/assets/img/apps/wearos/smw-wear-06-world-map.webp',
            '/assets/img/apps/wearos/smw-wear-07-level-start.webp',
            '/assets/img/apps/wearos/smw-wear-08-running.webp',
            '/assets/img/apps/wearos/smw-wear-09-running.webp',
            '/assets/img/apps/wearos/smw-wear-10-jump.webp'
        ]
    },
    {
        id: 5,
        name: 'Pokémon FireRed (Wear OS)',
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/firered.webp',
        image: '/assets/img/apps/wearos/pkmn-round-battle-charmander.webp',
        caption: 'Port de Pokémon FireRed otimizado para display circular',
        role: 'Desenvolvedor & Engenheiro de Porting (Lua / C / Android)',
        year: '2025',
        myRole:
            '<p>Adaptei o motor open-source gen1recomp (LÖVE2D/Lua e C) para o ecossistema Android Wear OS.</p><p><strong>Interface Circular & Aro Digital:</strong> Reprogramei a renderização das caixas de diálogo e telas de batalha Pokémon para máxima legibilidade em displays circulares, implementando suporte nativo à navegação por aro rotativo (rotary input) e gestos rápidos.</p>',
        description:
            'Port de Pokémon FireRed para relógios Wear OS, com o jogo reescrito em Lua (não é recompilação nem emulador), baseado na engine open-source <a href="https://github.com/bryanthaboi/gen1recomp" target="_blank" rel="noopener noreferrer" class="text-emerald-600 underline font-medium hover:text-emerald-500">gen1recomp</a> (LÖVE2D/Lua). Mesma UI e paleta de alto contraste do SMW, com ajustes para diálogos em telas circulares e navegação via aro digital.',
        technologies: ['Lua', 'C', 'Android', 'Wear OS'],
        features: [
            'Padronização de UI idêntica ao SMW: Topo (L, SELECT, R), Esquerda (B), Direita (A) e Base (START)',
            'Gesto direcional e botão B desacoplados sem conflitos ao andar',
            'Renderização e texto ajustados para leitura ergonômica em smartwatch',
            'Navegação rápida em batalhas Pokémon por gestos na tela',
            'Suporte a rotação de menus pela coroa física / aro digital',
            'Sistema de áudio e efeitos sonoros sincronizados',
            'Sua própria ROM enviada por Wi-Fi com QR Code, pela rede do próprio relógio ou pelo app do celular via Bluetooth, sem internet'
        ],
        background: '#FFF0F0',
        githubUrl: 'https://github.com/gusdslara/gen1recomp-wearos',
        apkUrl: 'https://apps.gustavolara.pro/v1/gen1recomp-wearos-wear/latest-wearos.apk',
        apkSize: '37.0 MB',
        apkVersion: '1.0.6',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/gen1recomp-wearos-companion/latest-android.apk',
        companionApkSize: '1.6 MB',
        companionApkVersion: '1.0.6',
        extraDownloads: [
            { label: 'Android', labelKey: 'common.modal.downloadPhoneGame', url: 'https://apps.gustavolara.pro/v1/firered-phone/latest-android.apk', size: '26.0 MB', kind: 'smartphone' }
        ],
        wearosImages: [
            '/assets/img/apps/wearos/pkmn-round-controls.webp',
            '/assets/img/apps/wearos/pkmn-round-pokecenter.webp',
            '/assets/img/apps/wearos/pkmn-round-battle-charmander.webp',
            '/assets/img/apps/wearos/pkmn-round-oak-dialog.webp'
        ]
    },
    {
        id: 7,
        name: 'Metal Gear Solid (Wear OS)',
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/mgs.webp',
        image: '/assets/img/apps/wearos/mgs-round-circular.webp',
        caption: 'Metal Gear Solid 1 (PS1) recompilado no próprio relógio a partir do seu disco, com controles furtivos e mira por giroscópio',
        role: 'Engenheiro de Porting & Sistemas Embarcados (C / C++ / NDK / Wear OS)',
        year: '2025 - 2026',
        myRole:
            '<p>Portei e compilei nativamente o código de recompilação estática de <strong>Metal Gear Solid 1 (SLUS-005.94)</strong> em <strong>C / C++</strong> com Android NDK para smartwatches Wear OS (Samsung Galaxy Watch e Google Pixel Watch), integrando aceleração de hardware e otimizando o consumo energético.</p><p><strong>Dynamic Stealth Stick & Giroscópio:</strong> Implementei um analógico virtual flutuante com sensibilidade dinâmica (inclinação suave para caminhada furtiva silenciosa em grades metálicas e inclinação total para corrida de escape). Adicionei suporte a mira em 1ª pessoa via giroscópio do pulso (FPP com △).</p><p><strong>Interface Tátil Circular & CODEC:</strong> Projetei os botões clássicos de PlayStation (□ atirar/imobilizar, ○ socos/ações, ✕ agachar/rastejar, △ visão 1ª pessoa) ao longo do arco da tela circular, atalhos rápidos de inventário (L) e armas (R) na borda superior, e acesso instantâneo ao rádio CODEC no topo.</p>',
        description:
            'Port e recompilação nativa de Metal Gear Solid 1 para smartwatches Wear OS. Roda com renderização 4:3 circular autêntica, overlay tátil de alta precisão com analógico furtivo dinâmico, mira em primeira pessoa com giroscópio do relógio e sintonia de rádio CODEC. Nenhum código do jogo vem no app: na primeira abertura o relógio recompila o jogo a partir do disco do jogador com TinyCC. O programa principal e as primeiras fases viram código nativo; as demais fases ainda são interpretadas, a menos que o APK seja compilado no PC.',
        technologies: ['C', 'C++', 'TinyCC', 'Android', 'Wear OS'],
        features: [
            'Dynamic Stealth Stick com toque dinâmico: passos suaves sem barulho e corrida',
            'Mira em 1ª pessoa com giroscópio do relógio ao acionar FPP (△)',
            'Overlay tátil PlayStation minimalista de alta precisão adaptado para telas circulares de 432x432 px',
            'Atalhos táteis de acesso rápido ao inventário (L) e armamento (R) na curvatura superior',
            'Botão dedicado CODEC no topo para comunicações táticas via rádio',
            'Bring your own ROM de verdade: o relógio traduz o executável do seu disco 1 para C e compila com TinyCC no próprio pulso; nenhum APK traz código ou dado do jogo',
            '"Preparando o jogo" só na primeira vez: menos de um minuto no Galaxy Watch 7, depois abre em ~1 s a partir de um cache selado por SHA-256',
            'Discos enviados pelo app do celular ou por uma página que o relógio serve via QR Code; os temporários são apagados após compilar',
            'Também no celular Android: o mesmo jogo na horizontal, com o mesmo "traga sua ROM" (tradução e compilação com TinyCC no próprio celular), controles de toque e mira por giroscópio'
        ],
        background: '#EEF3EA',
        githubUrl: 'https://github.com/gusdslara/mgsone-recomp-wearos',
        // v0.2.0 (portfolio/builds/mgs), bring your own ROM: recompila no relógio com TinyCC a partir do disco do usuário.
        // SHA-256 relógio 6a33cd64…7cde, celular d08ac390…7348. Os APKs v0.1.x (traziam a tradução do jogo) não voltam.
        apkUrl: 'https://apps.gustavolara.pro/v1/mgsone-wearos-wear/latest-wearos.apk',
        apkSize: '15.7 MB',
        apkVersion: '0.2.5',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/mgsone-wearos-companion/latest-android.apk',
        companionApkSize: '1.5 MB',
        companionApkVersion: '0.2.5',
        // Jogo completo no celular (com.mgsnative.phone), também bring your own ROM.
        extraDownloads: [
            { label: 'Android', labelKey: 'common.modal.downloadPhoneGame', url: 'https://apps.gustavolara.pro/v1/mgsone-wearos/latest-android.apk', size: '15.7 MB', kind: 'smartphone' }
        ],
        wearosImages: [
            '/assets/img/apps/wearos/mgs-round-controls.webp',
            '/assets/img/apps/wearos/mgs-round-circular.webp',
            '/assets/img/apps/wearos/mgs-round-stealth.webp',
            '/assets/img/apps/wearos/mgs-round-raw.webp',
            '/assets/img/apps/wearos/mgs-round-preparing-translate.webp',
            '/assets/img/apps/wearos/mgs-round-preparing-compile.webp'
        ]
    },
    {
        id: 13,
        name: 'Metal Gear Solid: Portable Ops',
        category: 'games',
        categories: ['games'],
        icon: '/assets/img/apps/portable-ops-icon.webp',
        image: '/assets/img/apps/portable-ops-titulo.webp',
        caption: 'Metal Gear Solid: Portable Ops (PSP) nativo no celular e no relógio, recompilado no próprio aparelho a partir da sua ISO',
        role: 'Engenheiro de Porting & Recompilação (C / C++ / NDK / Vulkan)',
        year: '2026',
        myRole:
            '<p>Levei o port de PC <strong>portable-ops-native</strong> para <strong>celulares Android e relógios Wear OS, em 32 e 64 bits</strong>, com controles de toque, câmera por giroscópio e, no relógio, envio da ISO por Wi-Fi com QR Code.</p><p><strong>Compilação no aparelho:</strong> fiz o recompilador de PSP do PortableKit gerar <strong>C</strong> e embarquei o <strong>TinyCC</strong> para compilar no próprio celular ou relógio. Assim o app não distribui código nem dados do jogo. Também reduzi a tradução de 9 minutos para 25 segundos no celular.</p>',
        description:
            'Port nativo de Metal Gear Solid: Portable Ops para celulares Android e relógios Wear OS, baseado no projeto <a href="https://github.com/zexk/portable-ops-native" target="_blank" rel="noopener noreferrer" class="text-emerald-600 underline font-medium hover:text-emerald-500">portable-ops-native</a>. O app não traz código nem dados do jogo: na primeira abertura ele traduz o código de PSP da ISO do jogador para C e compila no próprio aparelho com TinyCC.',
        technologies: ['C', 'C++', 'TinyCC', 'Android', 'Wear OS'],
        features: [
            'Traga seu jogo: nenhum pacote contém ISO, arquivos do disco ou código recompilado, e o empacotador recusa qualquer um que contenha',
            'Um compilador no bolso: o recompilador PortableKit gera C e o TinyCC compila no aparelho; o APK tem cerca de 9 MB em vez de 140 MB',
            'Primeira abertura em cerca de 40 segundos num Galaxy A23; cada fase é preparada em um ou dois segundos, só na primeira vez',
            'Tradução 20 vezes mais rápida no celular: de 9 minutos para 25 segundos',
            'Mesmo jogo da versão de PC: um teste compara as traduções em C e C++, e as telas de título e menu são iguais pixel a pixel',
            'Controles de toque com ícones de ação e câmera por giroscópio',
            'No relógio, a ISO é enviada por Wi-Fi a partir de uma página aberta pelo QR Code (testado no Galaxy Watch7)'
        ],
        background: '#FBEDE6',
        githubUrl: 'https://github.com/gusdslara/portable-ops-native-android',
        apkUrl: 'https://apps.gustavolara.pro/v1/portable-ops/latest-android.apk',
        apkSize: '9.5 MB',
        apkVersion: '0.2.4',
        extraDownloads: [
            { label: 'Wear OS', url: 'https://apps.gustavolara.pro/v1/portable-ops/latest-wearos.apk', size: '9.7 MB', kind: 'watch' }
        ],
        landscapeShots: true,
        additionalImages: [
            '/assets/img/apps/portable-ops-titulo.webp',
            '/assets/img/apps/portable-ops-preparando.webp'
        ]
    },
    {
        id: 8,
        name: 'Final Fantasy Tactics Advance (Wear OS)',
        openSource: true,
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/ffta.webp',
        image: '/assets/img/apps/wearos/ffta-wear-07-battle-move.webp',
        caption: 'Port nativo de Final Fantasy Tactics Advance (GBA) com layout circular sem distorção e cursor pela coroa',
        role: 'Engenheiro de Porting & Sistemas Embarcados (Rust / Kotlin / Wear OS)',
        year: '2026',
        myRole:
            '<p>Levei o <a href="https://github.com/Jorge262007/FFTARecomp" target="_blank" rel="noopener noreferrer">FFTARecomp</a> de Jorge Rios para relógios Wear OS e portei o recompilador, em <strong>Rust</strong>, para <strong>32 bits</strong> (armeabi-v7a), o sistema da maioria dos Galaxy Watch. O jogo é traduzido e compilado no próprio aparelho ou, para aparelho lento, no computador, a partir da ROM do jogador.</p><p><strong>Layout Circular sem Distorção:</strong> O quadro 240×160 é desenhado como o maior retângulo 3:2 que cabe no vidro redondo, sem cortes nem esticamentos, e os botões ocupam as calotas livres ao redor, com a borda interna acompanhando a imagem para nunca cobrir um pixel do jogo.</p><p><strong>Controles para Tática no Pulso:</strong> Implementei D-pad por arraste com âncora que segue o polegar e histerese anti-tremor, toque rápido como A, toque com dois dedos como B, modo diagonal para os mapas isométricos, velocidade 3× e cursor pela coroa/aro rotativo. Também criei o auto-resume do estado e a transferência da ROM sem internet: Wi-Fi com QR Code, rede própria do relógio ou app do celular via Bluetooth.</p>',
        description:
            'Final Fantasy Tactics Advance recompilado para código nativo no relógio e no celular, em 32 e 64 bits, sem emulador, a partir do FFTARecomp de Jorge Rios. Layout circular sem distorção com botões nas áreas livres do vidro, gestos de toque e arraste pensados para o grid tático, cursor pela coroa e transferência da ROM sem internet (Wi-Fi com QR Code ou app do celular via Bluetooth).',
        technologies: ['Rust', 'Kotlin', 'Android', 'Wear OS'],
        features: [
            'Quadro 3:2 inteiro no vidro redondo, sem cortes nem distorção, com 3 presets de zoom',
            'Botões nas calotas livres (L/M/R, B/>>/A, SELECT/START) sem cobrir a imagem do jogo',
            'D-pad por arraste com âncora que segue o polegar, toque = A e dois dedos = B',
            'Modo diagonal para mapas isométricos de batalha e velocidade 3× para lutas longas',
            'Cursor de menus pela coroa / aro rotativo do relógio',
            'Auto-resume do estado; ROM enviada por Wi-Fi com QR Code, rede do próprio relógio ou app do celular via Bluetooth, sem internet'
        ],
        background: '#FBF4E4',
        apkUrl: 'https://apps.gustavolara.pro/v1/fftarecomp-wearos-wear/latest-wearos.apk',
        apkSize: '11.1 MB',
        apkVersion: '3.1-wear.9',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/fftarecomp-wearos-companion/latest-android.apk',
        companionApkSize: '1.6 MB',
        companionApkVersion: '3.1-wear.9',
        extraDownloads: [
            { label: 'Android', labelKey: 'common.modal.downloadPhoneGame', url: 'https://apps.gustavolara.pro/v1/fftarecomp-phone/latest-android.apk', size: '13.7 MB', kind: 'smartphone' }
        ],
        wearosImages: [
            '/assets/img/apps/wearos/ffta-wear-05-story.webp',
            '/assets/img/apps/wearos/ffta-wear-07-battle-move.webp',
            '/assets/img/apps/wearos/ffta-wear-01-resume.webp',
            '/assets/img/apps/wearos/ffta-wear-04-name-entry.webp',
            '/assets/img/apps/wearos/ffta-wear-06-tutorial.webp'
        ]
    },
    {
        id: 9,
        name: 'Super Monkey Ball Jr. (Wear OS)',
        openSource: true,
        category: 'games',
        categories: ['games'],
        isWearOS: true,
        icon: '/assets/img/apps/wearos/icons/smbjr.webp',
        image: '/assets/img/apps/wearos/smbjr-wear-12-rolling.webp',
        caption: 'Port nativo de Super Monkey Ball Jr. (GBA) controlado pela inclinação do pulso',
        role: 'Engenheiro de Porting & Sistemas Embarcados (C / SDL3 / Wear OS)',
        year: '2026',
        myRole:
            '<p>Desenvolvi o port de Super Monkey Ball Jr. para smartwatches Wear OS, Android, desktop e web (WebAssembly), em um shell <strong>SDL3</strong> próprio escrito em <strong>C</strong>. No relógio e no celular o jogo é <strong>recompilado</strong> para código nativo no próprio aparelho; no desktop e na web ele roda sobre o núcleo libmgba.</p><p><strong>Giroscópio do Pulso:</strong> O macaco rola pela inclinação do pulso, com calibração automática da pose neutra a cada fase, stick de dedo somado à inclinação para correções finas e conversão analógico → D-pad por PWM (sigma-delta), como um analógico de verdade.</p><p><strong>Lente Redonda & HUD Nativo:</strong> Durante a fase, a cena 3D preenche o disco inteiro com zoom sem distorção no centro e compressão só na borda. Os sprites do HUD são lidos da OAM a cada quadro e redesenhados para a tela redonda: bomba e pavio curvados no topo, placar e bananas próximos à borda e mensagens como GOAL! passando pela mesma lente.</p>',
        description:
            'Super Monkey Ball Jr. recompilado para código nativo no relógio e no celular, em 32 e 64 bits, sem emulador, em um shell SDL3 próprio. Controle pela inclinação do pulso via giroscópio, lente redonda que preenche o disco durante as fases e HUD redesenhado nativamente para o display circular.',
        technologies: ['C', 'SDL', 'Android', 'Wear OS'],
        features: [
            'Controle por inclinação do pulso com calibração automática a cada fase',
            'Stick de dedo somado ao giroscópio para correções finas',
            'Lente redonda: a fase 3D ocupa o disco inteiro sem distorcer o centro',
            'HUD nativo redesenhado para a tela circular a partir dos sprites da OAM',
            'Menus planos sem distorção, com botões grandes nas áreas livres',
            'Coroa ajusta a força da lente; ROM enviada por Wi-Fi com QR Code, rede do relógio ou app do celular via Bluetooth'
        ],
        background: '#EEF8E6',
        apkUrl: 'https://apps.gustavolara.pro/v1/supermonkeyballjr-recomp/latest-wearos.apk',
        apkSize: '7.4 MB',
        apkVersion: '1.0.8',
        companionApkUrl: 'https://apps.gustavolara.pro/v1/supermonkeyballjr-recomp-companion/latest-android.apk',
        companionApkSize: '1.7 MB',
        companionApkVersion: '1.0.8',
        extraDownloads: [
            { label: 'Android', labelKey: 'common.modal.downloadPhoneGame', url: 'https://apps.gustavolara.pro/v1/supermonkeyballjr-recomp/latest-android.apk', size: '7.4 MB', kind: 'smartphone' }
        ],
        wearosImages: [
            '/assets/img/apps/wearos/smbjr-wear-02-title.webp',
            '/assets/img/apps/wearos/smbjr-wear-12-rolling.webp',
            '/assets/img/apps/wearos/smbjr-wear-01-intro.webp',
            '/assets/img/apps/wearos/smbjr-wear-04-menu.webp',
            '/assets/img/apps/wearos/smbjr-wear-05-menu.webp',
            '/assets/img/apps/wearos/smbjr-wear-06-difficulty.webp',
            '/assets/img/apps/wearos/smbjr-wear-07-character.webp',
            '/assets/img/apps/wearos/smbjr-wear-08-stage-intro.webp',
            '/assets/img/apps/wearos/smbjr-wear-09-flyover.webp',
            '/assets/img/apps/wearos/smbjr-wear-10-ready-go.webp',
            '/assets/img/apps/wearos/smbjr-wear-11-rolling-stick.webp',
            '/assets/img/apps/wearos/smbjr-wear-13-rolling.webp'
        ]
    }
];

/** Products shown in "Plataformas" (sold, closed source); they open the same project modal. */
export const platformApps: MyApp[] = [
];

export const tabs: Tab[] = [
    {
        id: 'all',
        label: 'Todos',
        icon: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z'
    },
    {
        id: 'software',
        label: 'Software',
        icon: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z'
    },
    {
        id: 'hardware',
        label: 'Hardware',
        icon: 'M6 4h12v1H6V4zm0 15h12v1H6v-1zm14-7h-1V7h-3V4h-1v3h-2V4h-1v3H9V4H8v3H5v5H4v1h1v2H4v1h1v3h3v3h1v-3h2v3h1v-3h2v3h1v-3h3v-5h1v-1zm-3 5H7V8h10v9z'
    },
    {
        id: '3d',
        label: 'Modelagem 3D',
        icon: 'M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44a.5.5 0 0 1-.57 0l-7.9-4.44A1 1 0 0 1 3.5 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.09.36-.14.57-.14s.41.05.57.14l7.9 4.44c.32.17.53.5.53.88v9zM12 4.14L5.82 7.62 12 11.1l6.18-3.48L12 4.14zM11 19.38l-6-3.38V9.38l6 3.38v6.62zm2 0v-6.62l6-3.38v6.62l-6 3.38z'
    },
    {
        id: 'games',
        label: 'Games',
        icon: 'M15.5 14a1.5 1.5 0 1 0-1.5-1.5 1.5 1.5 0 0 0 1.5 1.5zm3.5-3a1.5 1.5 0 1 0-1.5-1.5 1.5 1.5 0 0 0 1.5 1.5zM21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2z'
    }
];

export const moreProjects: ProjectData[] = [
    {
        id: 'memorycard',
        name: 'memorycard.cloud',
        category: 'software',
        categories: ['software'],
        image: '/assets/img/illustrations/memorycard-digital.webp',
        color: '#E8F8EE',
        role: 'Criador Solo & Arquiteto Fullstack',
        year: '2025 - 2026',
        myRole:
            '<p>Idealizei e desenvolvi a plataforma open-source de ponta a ponta para sincronização automática de salvamentos de jogos na nuvem e catálogo curado de Recomps & Decomps nativos.</p><p><strong>Aplicação Multiplataforma:</strong> Desenvolvi o cliente desktop/mobile com <strong>Tauri v2 (Rust)</strong> e <strong>Svelte 5 / SvelteKit</strong>, monitorando diretórios de saves em tempo real com compactação determinística, validação de hash SHA-256 e resolução automática de conflitos.</p><p><strong>Backend & Infraestrutura Cloud:</strong> Construí a API RESTful em <strong>Go (Fiber)</strong> containerizada com <strong>Docker</strong> e hospedada na nuvem, gerenciando autenticação JWT, versionamento de backups e espelhamento automatizado de releases.</p>',
        description:
            'Launcher de games, backups de saves automáticos e download de ports, recomps e decomps.',
        technologies: ['Go', 'Docker', 'Azure', 'Svelte', 'Tauri', 'Rust'],
        features: [
            'Sincronização e backup automático em nuvem para saves de jogos, lojas e emuladores',
            'Monitoramento em tempo real de diretórios locais com validação SHA-256 e resolução de conflitos',
            'Hub integrado de Recomps & Decomps nativos com instalação em 1 clique por plataforma',
            'Backend em Go (Fiber) containerizado em Docker com autenticação JWT e armazenamento em nuvem',
            'Cliente multiplataforma leve construído com Svelte 5, SvelteKit e Tauri v2 (Rust)',
            'Novo na 0.1.6 (Android): página Ferramentas por console, cofre de chaves/BIOS/firmware, requisitos de cada port exibidos antes de instalar e pastas de save do port ligadas ao backup',
            'Na 0.1.7: recebe avisos de jogos novos com o app fechado'
        ],
        githubUrl: 'https://github.com/gustavodslara/svelte-memorycarddigital-landingpage',
        link: 'https://memorycard.cloud/',
        // v0.1.7 (portfolio/builds/memorycard). SHA-256 APK cad138d3…87de; Windows 0caf27d7…bccf; Linux 8a5d505e…fb04
        apkUrl: 'https://apps.gustavolara.pro/v1/memorycard/latest-android.apk',
        apkSize: '77.2 MB',
        apkVersion: '0.1.12',
        extraDownloads: [
            { label: 'Windows · Linux', url: 'https://github.com/gusdslara/memorycardcloud-launcher/releases/tag/v0.1.11', kind: 'monitor' }
        ]
    },
    {
        id: 'm0',
        name: 'TropicaliaCraft Landing Page',
        category: 'software',
        categories: ['software'],
        image: '/assets/img/apps/tropicalia-landing-1.webp',
        additionalImages: [
            '/assets/img/apps/tropicalia-landing-1.webp',
            '/assets/img/apps/tropicalia-landing-2.webp'
        ],
        color: '#F5F5F0',
        role: 'Engenheiro Frontend & Arquiteto Web',
        year: '2025',
        myRole:
            '<p>Desenvolvi a landing page oficial com arquitetura de alto desempenho em <strong>Angular Zoneless</strong> com Server-Side Generation (SSG), integrada a endpoints em Go/Fiber para dados e status dinâmicos do servidor.</p>',
        description: 'Landing Page em Angular (SSG) Zoneless + Go/Fiber',
        technologies: ['Angular', 'Go', 'TailwindCSS'],
        features: [
            'Hidratação Zoneless para máxima performance',
            'Server-Side Generation (SSG)',
            'Integração com API RESTful em Go',
            'Design responsivo e acessível'
        ],
        link: 'https://tropicaliacraft.gustavolara.pro/'
    },
    {
        id: 'homestream',
        name: 'Sonam',
        openSource: true,
        category: 'software',
        image: '/assets/img/apps/sonam-desktop.webp',
        modalImage: '/assets/img/apps/sonam-library.webp',
        phoneImages: ['/assets/img/apps/sonam-mobile.webp'],
        additionalImages: [
            '/assets/img/apps/sonam-real-desktop.webp',
            '/assets/img/apps/sonam-real-party.webp',
            '/assets/img/apps/sonam-real-mobile.webp',
            '/assets/img/apps/sonam-real-mobile-offline.webp'
        ],
        color: '#EDF2E8',
        role: 'Desenvolvedor Fullstack',
        year: '2026',
        myRole: '<p>Projetei e desenvolvi o servidor de mídia local em <strong>Rust/Axum e SQLite</strong>, a interface responsiva em <strong>Svelte 5</strong> e o aplicativo desktop com <strong>Tauri 2</strong>. Implementei upload, coleções, pesquisa, perfis e permissões aplicadas pelo servidor.</p><p>Desenvolvi salas para <strong>assistir junto</strong> por WebSocket, com o servidor como relógio, cópias offline em IndexedDB com cota de espaço, envio retomável, torrents, lixeira e backup. A reprodução usa HTTP Range e conversão via FFmpeg. O mesmo servidor roda em PC, Docker e celular Android, e há clientes para Android TV, iOS e Roku; a validação em TVs físicas continua pendente.</p>',
        description: 'Servidor pessoal de vídeos, músicas e fotos para assistir em casa, junto com outras pessoas ou sem conexão.',
        githubUrl: 'https://github.com/gusdslara/sonam-media-server',
        apkUrl: 'https://apps.gustavolara.pro/v1/sonam-android/latest-android.apk',
        apkVersion: '0.2.1',
        apkSize: '19.7 MB',
        extraDownloads: [
            { label: 'Android TV', url: 'https://apps.gustavolara.pro/v1/sonam-tv/latest-androidtv.apk', size: '50 KB' },
            { label: 'Windows · Linux', url: 'https://github.com/gusdslara/sonam-media-server/releases/tag/v0.2.0', kind: 'monitor' }
        ],
        technologies: ['Rust', 'Svelte', 'TypeScript', 'Tauri', 'SQLite', 'Docker', 'FFmpeg'],
        features: ['Biblioteca de vídeos, músicas e fotos com coleções, perfis e permissões, acessível por um endereço em vez de IP', 'Assistir junto: salas sincronizadas para várias pessoas verem o mesmo vídeo', 'Salvar no aparelho com controle de espaço, tocando a cópia local e sincronizando a posição depois', 'Envio retomável, downloads por torrent com permissão por perfil, lixeira de 30 dias e backup guiado', 'Servidor para Windows, Linux, Docker ou celular Android, com app para Android TV']
    },
    {
        id: 'cloudpad',
        name: 'CloudPad',
        openSource: true,
        category: 'software',
        categories: ['software', 'games'],
        image: '/assets/img/apps/cloudpad-panel.webp',
        modalImage: '/assets/img/apps/cloudpad-xcloud.webp',
        phoneImages: ['/assets/img/apps/cloudpad-gyro.webp'],
        additionalImages: [
            '/assets/img/apps/cloudpad-panel.webp',
            '/assets/img/apps/cloudpad-gyro.webp',
            '/assets/img/apps/cloudpad-output.webp',
            '/assets/img/apps/cloudpad-quality.webp'
        ],
        color: '#E6F4EA',
        role: 'Criador Solo',
        year: '2026',
        myRole:
            '<p>Criei um cliente do Xbox Cloud Gaming para <strong>Android e Linux</strong> com <strong>Tauri</strong>, que abre o xbox.com/play com o <strong>Better xCloud</strong> oficial embutido, sem extensão nem Tampermonkey. No Android, um plugin nativo faz o papel do app oficial do Better xCloud: vibração do jogo no celular e no controle, mouse e teclado com o ponteiro capturado, atalhos de volume e brilho, capturas e atalhos de jogo na tela inicial. No Linux ele roda sobre Chromium (CEF), que tem o WebRTC que falta no WebKitGTK.</p><p>Implementei a mira por giroscópio de ponta a ponta, como um complemento separado (BX Gyro) que também funciona no app oficial do Better xCloud e no navegador. No Android, um plugin em <strong>Kotlin</strong> lê o sensor de movimento de qualquer controle que o sistema expõe, por USB ou Bluetooth, e o do celular; no Linux, um módulo em <strong>Rust</strong> lê os sensores do controle pelo evdev. Em <strong>TypeScript</strong>, os dados viram movimento do analógico direito ou, em jogos com controles de toque próprios, um dedo arrastando na tela, com calibração automática por repouso.</p>',
        description: 'Xbox Cloud Gaming no Android e no Linux, com Better xCloud embutido e mira por giroscópio do controle ou do celular.',
        technologies: ['Tauri', 'Rust', 'Kotlin', 'TypeScript', 'Android'],
        features: [
            'Better xCloud oficial embutido: abre o xbox.com/play pronto, sem extensão',
            'No Android, os recursos do app do Better xCloud: vibração, mouse e teclado, atalhos de volume e brilho, capturas e atalhos na tela inicial',
            'Giroscópio do controle por USB ou Bluetooth (DualSense, DualShock 4, Switch Pro, Joy-Con) ou do celular',
            'Mira no analógico direito ou por toque, em jogos com controles de toque próprios',
            'Resolução até 1080p HQ, qualidade de imagem e limite de bitrate ajustáveis',
            'Atualização automática pelo apps.gustavolara.pro no Android'
        ],
        githubUrl: 'https://github.com/gusdslara/cloudpad',
        apkUrl: 'https://apps.gustavolara.pro/v1/cloudpad/latest-android.apk',
        apkVersion: '0.3.1',
        apkSize: '8.4 MB',
        extraDownloads: [
            { label: 'Linux', url: 'https://github.com/gusdslara/cloudpad/releases/tag/v0.1.1', kind: 'monitor' }
        ]
    },
    {
        id: 'gamepadman',
        name: 'GamepadMan',
        openSource: true,
        category: 'software',
        categories: ['software', 'games'],
        image: '/assets/img/apps/gamepadman-xbox.webp',
        modalImage: '/assets/img/apps/gamepadman-editor-playstation.webp',
        phoneImages: ['/assets/img/apps/gamepadman-home.webp', '/assets/img/apps/gamepadman-bluetooth-2.webp'],
        additionalImages: [
            '/assets/img/apps/gamepadman-xbox.webp',
            '/assets/img/apps/gamepadman-editor-playstation.webp',
            '/assets/img/apps/gamepadman-nintendo.webp',
            '/assets/img/apps/gamepadman-home.webp',
            '/assets/img/apps/gamepadman-bluetooth-2.webp'
        ],
        color: '#F0F7E1',
        role: 'Criador Solo',
        year: '2026',
        myRole:
            '<p>Desenvolvi em <strong>Kotlin</strong> um app que cria um controle virtual no Android pelo <strong>uhid</strong>, então os jogos o leem como um controle de verdade. O próprio app se ativa pela Depuração sem fio, sem root e sem PC.</p><p>No modo <strong>Bluetooth LE</strong>, implementei um servidor HID over GATT que apresenta o celular como controle Xbox ou DualSense. O driver oficial da Sony no Linux reconhece o DualSense, com os relatórios assinados. Também fiz o editor de layout sobre o jogo, com ícones por botão, e o arrasto na tela que vira analógico direito.</p>',
        description: 'Controles na tela que os jogos leem como um controle de verdade. Também transforma o celular num controle Xbox ou DualSense por Bluetooth, sem ADB.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'Bluetooth LE'],
        features: [
            'Bluetooth sem ativação nem ADB: o celular aparece como Xbox Wireless Controller, DualSense (experimental) ou controle padrão',
            'Layouts Xbox, PlayStation e Nintendo, editáveis por cima do jogo',
            'Ícone pronto ou PNG próprio em cada botão, com selo opcional do botão original',
            'Mira arrastando em qualquer área livre da tela, ou com analógico visível',
            'Botões de volume como LB, RB ou qualquer outro',
            'No próprio celular: sem root e sem PC, com ativação única pela Depuração sem fio'
        ],
        githubUrl: 'https://github.com/gusdslara/gamepadman-android',
        apkUrl: 'https://apps.gustavolara.pro/v1/gamepadman/latest-android.apk',
        apkVersion: '1.6.0',
        apkSize: '7.6 MB'
    },
    {
        id: 'wearphone',
        name: 'Wear Remote Phone',
        openSource: true,
        category: 'software',
        categories: ['software'],
        isWearOS: true,
        image: '/assets/img/apps/wearos/icons/wearphone.svg',
        color: '#E6F9F1',
        role: 'Criador Solo & Desenvolvedor Wear OS / Android (Kotlin / Compose)',
        year: '2026',
        myRole:
            '<p>Desenvolvi sozinho os aplicativos nativos de <strong>Wear OS</strong> e <strong>Android</strong> em <strong>Kotlin e Jetpack Compose</strong> com protocolo binário compartilhado em módulo <code>:core</code>, framing sobre TCP/WebSocket, handshake mútuo HMAC-SHA256 e criptografia <strong>AES-256-GCM</strong>.</p><p><strong>Espelhamento & Controle Remoto:</strong> Implementei modo leve sem permissão via <code>AccessibilityService</code> (funciona inclusive na tela de bloqueio) e modo fluido via <code>MediaProjection</code>, transmitindo apenas a região visível no tamanho da tela do relógio, com toques/arrastos, zoom até 9× pela coroa/bezel com minimapa, launcher de apps com 1 toque e desbloqueio remoto por PIN ou senha.</p><p><strong>3 Modos & Relay E2EE:</strong> Criei a seleção automática entre <strong>Bluetooth</strong> (Wear Data Layer), <strong>Wi-Fi LAN</strong> (TCP com AES-256-GCM) e acesso remoto fora da rede local via <strong>Relay WebSocket zero-knowledge</strong> open-source e self-hostable em <strong>Node.js / Docker</strong> (<code>room</code> derivada por SHA-256 e tráfego cifrado ponta a ponta).</p>',
        description:
            'Controle remoto estilo AnyDesk/RustDesk do smartphone Android (ex.: Galaxy S23) direto pelo smartwatch Wear OS (Galaxy Watch) — espelhamento leve sem permissão (via AccessibilityService) ou fluido (MediaProjection), desbloqueio remoto por PIN ou senha, tela inteira ou tela cheia circular, zoom até 9× por pinça, coroa/bezel ou botões, ditado e teclado para escrever no celular, launcher de apps com 1 toque e 3 modos de conexão automática: Bluetooth, Wi-Fi LAN (AES-256-GCM) e acesso remoto fora da rede local via Relay WebSocket E2EE (zero-knowledge, open-source e self-hostable).',
        technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'Wear OS', 'Node.js', 'Docker'],
        features: [
            'Espelhamento leve sem permissão via AccessibilityService (funciona na tela de bloqueio) ou fluido via MediaProjection',
            'Desbloqueio remoto por PIN ou senha, com aviso quando o celular recusa, e atalhos rápidos (Voltar, Início, Recentes, Notificações, Volume e Energia)',
            'Tela inteira ou tela cheia preenchendo o círculo, com zoom até 9× por pinça, coroa/bezel ou botões e minimapa',
            'Menus nas bordas do relógio, sem botões sobre a imagem, com lista para abrir os apps do celular',
            '3 modos de conexão automática: Bluetooth (Wear Data Layer), Wi-Fi LAN (AES-256-GCM) e acesso remoto fora da LAN',
            'Relay WebSocket E2EE zero-knowledge, open-source e self-hostable (Node.js / Docker), com senha de acesso e handshake mútuo HMAC-SHA256',
            'Tela Escrever com ditado, teclado do relógio, correção no meio do texto e respostas rápidas; senhas nunca vão como texto',
            'Botão para desconectar o relógio nos dois apps, que corta o acesso na hora e troca a chave'
        ],
        githubUrl: 'https://github.com/gusdslara/wear-remote-phone',
        link: 'https://apps.gustavolara.pro/'
    },
    {
        id: 'wear-remote-desktop',
        name: 'Wear Remote Desktop',
        category: 'software',
        categories: ['software'],
        isWearOS: true,
        image: '/assets/img/apps/wearos/icons/wear-remote-desktop.svg',
        apkUrl: 'https://apps.gustavolara.pro/v1/wear-remote-desktop/latest-wearos.apk',
        apkSize: '3.2 MB',
        apkVersion: '1.1.1',
        wearosImages: [
            '/assets/img/apps/wearos/wrd-01.webp',
            '/assets/img/apps/wearos/wrd-02.webp',
            '/assets/img/apps/wearos/wrd-03.webp',
            '/assets/img/apps/wearos/wrd-04.webp',
            '/assets/img/apps/wearos/wrd-05.webp'
        ],
        color: '#E4EFFC',
        role: 'Criador Solo & Desenvolvedor Wear OS / Rust',
        year: '2026',
        myRole:
            "<p>Desenvolvi sozinho o aplicativo nativo de <strong>Wear OS</strong> em <strong>Kotlin e Jetpack Compose</strong> e o programa de PC em <strong>Rust</strong>, para Windows e Linux.</p><p><strong>Cliente RustDesk:</strong> escrevi do zero, em Kotlin, o protocolo de conexão: busca pelo ID, caminho direto ou por relay, conferência da identidade do PC e vídeo decodificado pelo próprio relógio.</p><p><strong>Host próprio:</strong> pareamento <strong>X25519</strong> com comparação de código, sessão com prova mútua e <strong>AES-256-GCM</strong>, e envio só da região que está à vista, no tamanho da tela do relógio.</p>",
        description:
            "Mostra e controla o computador pelo relógio Wear OS, com toque, zoom, teclado e voz. Conecta pelo RustDesk, com servidor público ou próprio, ou por um programa de PC feito em Rust, na rede local ou, de longe, por um servidor próprio com senha.",
        technologies: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'Rust', 'Windows', 'Linux'],
        features: [
            "Conexão com o RustDesk que já está no PC, em casa ou na rua, por ID e senha",
            "Programa de PC em Rust para Windows e Linux (X11), pareado por um código de 6 dígitos",
            "Tela inteira ou preenchendo o círculo, com zoom até 9× por pinça, coroa/bezel ou botões",
            "Toque, botão direito, rolagem, arrasto, atalhos de teclado e troca de monitor",
            "Escrita pelo teclado do relógio ou por ditado",
            "Reconexão automática quando a rede cai",
            "Senhas cifradas no Android Keystore e sessão cifrada de ponta a ponta"
        ],
        link: 'https://apps.gustavolara.pro/#wear-remote-desktop'
    },
    {
        id: 'project-otg',
        name: 'Project OTG',
        openSource: true,
        category: 'software',
        categories: ['software'],
        isWearOS: true,
        image: '/assets/img/apps/wearos/icons/project-otg.svg',
        color: '#E3F7EE',
        role: 'Criador & Desenvolvedor Full Stack / Wear OS',
        year: '2026',
        myRole:
            "<p>Criei uma plataforma para acompanhar e comandar agentes de programação de qualquer lugar: um serviço em <strong>Node.js e TypeScript</strong> no PC, um intermediador em <strong>Docker com PostgreSQL</strong> na VPS, console em <strong>React 19</strong> e aplicativos nativos de <strong>Android e Wear OS</strong> em <strong>Kotlin e Jetpack Compose</strong>.</p><p><strong>Orquestração:</strong> o motor do Kanban isola cada card em um worktree do git, roda os testes, abre o PR, entrega a review a outra sessão de IA e só então faz merge e publica. O progresso sai de fatos, como etapa, critérios, tarefas e testes, e não de estimativa.</p><p><strong>Tempo real e segurança:</strong> eventos por SSE com retomada, avisos cifrados no navegador, uma credencial revogável por aparelho e senha pedida de novo para abrir o terminal ou mudar comandos.</p>",
        description:
            "Programe e cuide dos seus projetos com Claude Code, Codex e Antigravity a partir do relógio, do celular ou do navegador. As IAs trabalham no PC e um quadro Kanban mostra o progresso de 0 a 100%, os testes, os prints e o que espera por você.",
        technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Kotlin', 'Jetpack Compose', 'Wear OS', 'Docker'],
        features: [
            "Kanban em que a IA programa, testa, abre o PR, passa por review de outra IA, faz merge e publica",
            "Toda conversa vira um card, com nome dado por IA, atividades, comentários, testes e progresso",
            "Estados com a mesma cor e o mesmo ícone em todas as telas: trabalhando, tem pergunta, pede permissão, impedida, interrompida, concluída",
            "Perguntas e permissões respondidas direto da notificação, no celular e no relógio",
            "Terminal, arquivos e git do PC sem SSH e sem abrir portas em casa",
            "App de Wear OS com quadro, conversas, prints com ampliação, comando por voz, bloco e complicação",
            "Contas com papéis, painel de cada máquina e a mesma conversa continuada no console ou no terminal",
            "Voz no lugar do teclado em mensagens, respostas, cards e comandos, transcrita no próprio PC, sem chave e sem enviar o áudio para fora",
            "Um pedido grande vira várias frentes em paralelo, em mais de uma máquina, com quem espera quem à vista e uma IA que junta e testa no fim",
            "GitHub Projects e issues ligados ao Kanban: nada começa sem você liberar",
            "Instala em Linux, Windows, macOS e Android com o painel e o banco juntos, e ensina cada tela com dados de exemplo"
        ],
        githubUrl: 'https://github.com/gusdslara/project-otg',
        link: 'https://apps.gustavolara.pro/#project-otg'
    },
    {
        id: 'manilha',
        name: 'Manilha: Truco Online',
        category: 'games',
        categories: ['games'],
        image: '/assets/img/apps/manilha-mesa.webp',
        additionalImages: [
            '/assets/img/apps/manilha-mesa-celular.webp',
            '/assets/img/apps/manilha-salao-celular.webp',
            '/assets/img/apps/manilha-salao.webp'
        ],
        color: '#F3E7CF',
        role: 'Criador & Desenvolvedor Full Stack',
        year: '2026',
        myRole:
            "<p>Desenvolvi o truco online de ponta a ponta: motor de regras puro e determinístico em <strong>Go</strong> (Paulista e Mineiro), mesas em tempo real por <strong>WebSocket</strong> com o servidor como autoridade e interface em <strong>Svelte 5</strong> com identidade própria, o \"Boteco Impresso\".</p><p><strong>Jogo justo:</strong> o embaralhamento usa sorteio criptográfico com commit-reveal em SHA-256, e cada jogador só recebe do servidor o que pode ver. Os bots seguem a mesma regra.</p><p><strong>Carteira:</strong> livro-razão de partidas dobradas em SQLite, com lançamentos que sempre somam zero e não se repetem, desenvolvido com testes antes do código. O Pix ainda é de teste.</p>",
        description:
            "Truco online em tempo real, nas regras Paulista e Mineiro, com treino grátis contra bots e visual de boteco impresso. Protótipo com Pix de teste.",
        technologies: ['Go', 'Svelte', 'TypeScript', 'TailwindCSS', 'SQLite'],
        features: [
            "Mesas de dupla em tempo real, com sinais para o parceiro e reações",
            "Treino grátis contra bots de três estilos",
            "Arena de 8 jogadores em mata-mata",
            "Embaralhamento verificável com commit-reveal em SHA-256",
            "Tour guiado para quem nunca jogou",
            "Instala como aplicativo no celular e no computador"
        ],
        link: 'https://truco.gustavolara.pro/'
    },
    {
        id: 'netlog',
        name: 'NetLog',
        category: 'software',
        categories: ['software'],
        image: '/assets/img/apps/netlog-entrada.webp',
        additionalImages: [
            '/assets/img/apps/netlog-entrada.webp',
            '/assets/img/apps/netlog-entrada-celular.webp'
        ],
        color: '#E3F7EE',
        role: 'Criador & Desenvolvedor Full Stack',
        year: '2026',
        myRole:
            "<p>Criei o conjunto completo: um app <strong>Android</strong> que usa uma VPN local para registrar os acessos de rede do próprio aparelho, uma API em <strong>Go (Fiber)</strong> com <strong>PostgreSQL</strong> e um painel em <strong>SvelteKit</strong>.</p><p><strong>Entrega confiável:</strong> os eventos chegam em lotes, sem duplicar, e só são confirmados depois de gravados. A captura e os filtros podem ser ajustados à distância.</p><p><strong>Acesso restrito:</strong> o aparelho usa um token e o painel pede usuário e senha. Tudo roda em Docker na minha VPS, com backup diário.</p>",
        description:
            "Mostra quais apps do seu celular Android acessam a internet, para onde e quando. O app registra e o painel, protegido por senha, organiza.",
        technologies: ['Kotlin', 'Android', 'Go', 'PostgreSQL', 'Svelte', 'Docker'],
        features: [
            "Registro feito no próprio aparelho por uma VPN local, sem root",
            "Painel com busca e filtros por app, tipo, rede e período",
            "Captura ligada, desligada e ajustada à distância",
            "Envio em lotes, sem perder nem duplicar eventos",
            "Acesso ao painel só com usuário e senha",
            "Painel instalável como aplicativo"
        ],
        link: 'https://netlog.gustavolara.pro/'
    },
    {
        id: 'm10',
        name: 'Tropicalia Server',
        category: 'hardware',
        categories: ['hardware', 'software'],
        image: '/assets/img/apps/server.webp',
        modalImage: '/assets/img/apps/tropicalia-server-architecture.svg',
        color: '#E0FFF4',
        role: 'Arquiteto de Infraestrutura & Engenheiro DevOps',
        year: '2024 - 2026',
        myRole:
            '<p>Desenvolvimento e orquestração de infraestrutura corporativa de alta performance hospedada na <strong>AWS (EC2 & EBS)</strong> para a rede de servidores <strong>TropicaliaCraft</strong>.</p><p><strong>Cross-Play Nativo & Bridge:</strong> Suporte transparente entre Minecraft Java Edition e Bedrock Edition (consoles, mobile e PC) via GeyserMC e Floodgate com porta UDP dedicada (19132) e tradução em tempo real de pacotes e autenticação Xbox Live.</p><p><strong>Autenticação Unificada (SSO):</strong> Integração direta entre Landing Page web (Angular) e servidores in-game via microserviço daemon em Go/Bun, criptografia de senhas em <strong>Argon2id</strong>, emissão de tokens JWT <code>tpp1.*</code>, persistência transacional ACID com <strong>SQLite</strong> (<code>tropicalia.db</code>) e sincronização bidirecional de skins com SkinsRestorer.</p><p><strong>DevOps, JVM & Segurança Linux:</strong> Pipeline automatizado de provisionamento multi-JDK (Eclipse Temurin 21 e 25 via <code>ensure-java</code>), isolamento de processos em Linux com Systemd (<code>NoNewPrivileges</code>, <code>ProtectSystem</code> e comunicação FIFO Unix Sockets), terminação SSL/TLS automática com Caddy v2 e sintonia de Garbage Collection (Aikar\'s Flags G1GC/ZGC) para 20 TPS contínuos.</p>',
        description: 'Infraestrutura AWS (EC2 & EBS), Cross-play GeyserMC e SSO SQLite',
        technologies: ['AWS', 'Docker', 'Go', 'TypeScript', 'Node.js'],
        features: [
            'Nuvem AWS (EC2 & EBS): Servidores dedicados com volumes persistentes EBS e Security Groups estritos',
            'Cross-Play Java + Bedrock: Conexão unificada via GeyserMC e Floodgate (porta UDP 19132)',
            'Autenticação SSO Web ↔ Game: Criptografia Argon2id, tokens JWT tpp1.* e banco transacional SQLite',
            'Sincronização de Skins: Upload PNG na web com envio imediato via SkinsRestorer in-game',
            'Auto-Java (ensure-java): Detecção e instalação automática de Eclipse Temurin JDK 21 e 25',
            'Segurança Systemd & IPC: Sandboxing estrito (NoNewPrivileges) e console via FIFO Unix Sockets',
            'Reverse Proxy Caddy v2: Terminação SSL automática e streaming de eventos SSE',
            'Tuning de Baixa Latência: Aikar\'s Flags com G1GC/ZGC assegurando 20 TPS estáveis'
        ],
        link: 'https://tropicaliacraft.gustavolara.pro/'
    },
    {
        id: '3d-8',
        name: 'Meta Quest 3',
        openSource: true,
        category: '3d',
        image: '/assets/3dmodels/meta_quest_3.webp',
        color: '#EBE4FF',
        role: 'Modelador 3D',
        year: '2024',
        description: 'Headset de realidade mista Meta Quest 3 com controladores e detalhes de engenharia',
        technologies: ['Blender', 'ThreeJS'],
        modelPath: '/assets/3dmodels/meta_quest_3.glb'
    },
    {
        id: '3d-cuiaba-catedral',
        name: 'Catedral Basílica de Cuiabá',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/cuiaba-catedral-bom-jesus.webp',
        color: '#FFF5EB',
        role: 'Modelador 3D & Artista de Cenários',
        year: '2025 - 2026',
        myRole:
            '<p>Modelei e reconstruí historicamente em 3D para Three.js a Catedral Basílica Bom Jesus de Cuiabá, reproduzindo as duas torres com cruzes e relógios, paredes laterais com cobogós e vitrais coloridos, e nave interna com bancos de madeira entalhada, mosaico e altar.</p>',
        description: 'Catedral completa: torres com relógios e cruzes, paredes com cobogós e vitrais coloridos, telhado hip roof e interior com mosaico e altar',
        technologies: ['ThreeJS', 'TypeScript'],
        modelPath: '/assets/3dmodels/cuiaba-catedral-bom-jesus.glb'
    },
    {
        id: '3d-cuiaba-palacio',
        name: 'Palácio da Instrução',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/cuiaba-palacio-da-instrucao.webp',
        color: '#E8F4F8',
        role: 'Modelador 3D & Artista de Cenários',
        year: '2025 - 2026',
        myRole:
            '<p>Modelei o edifício histórico do Palácio da Instrução de Cuiabá com todas as venezianas louvre brancas, arcos neoclássicos, portões trabalhados em ferro, balaustradas e bandeiras estaduais e nacionais.</p>',
        description: 'Palácio com todas as venezianas louvre brancas, arcos neoclássicos, portões trabalhados, balaustradas e bandeiras',
        technologies: ['ThreeJS', 'TypeScript'],
        modelPath: '/assets/3dmodels/cuiaba-palacio-da-instrucao.glb'
    },
    {
        id: '3d-cuiaba-onibus',
        name: 'Ônibus Urbano de Cuiabá',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/cuiaba-onibus-urbano.webp',
        color: '#E8F8EE',
        role: 'Modelador 3D & Hard Surface',
        year: '2025 - 2026',
        myRole:
            '<p>Modelei o ônibus urbano oficial de Cuiabá (Marcopolo Torino - Linha 605) com a pintura real verde/amarela do município, letreiro eletrônico em LED e interior detalhado com assentos e catraca funcional.</p>',
        description: 'Ônibus urbano oficial de Cuiabá (Linha 605) com pintura verde/amarela, letreiro LED, interior com catraca e assentos',
        technologies: ['ThreeJS', 'TypeScript'],
        modelPath: '/assets/3dmodels/cuiaba-onibus-urbano.glb'
    },
    {
        id: '3d-cuiaba-casario',
        name: 'Casario Histórico Cuiabano',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/cuiaba-casario-historico-row.webp',
        color: '#FEF9C3',
        role: 'Modelador 3D & Artista de Cenários',
        year: '2025 - 2026',
        myRole:
            '<p>Modelei o conjunto completo dos 3 casarões coloniais tradicionais cuiabanos geminados com platibanda decorada, beiral com telhas capa-e-canal, portas altas em madeira e cores coloniais preservadas.</p>',
        description: 'Conjunto completo dos 3 casarões tradicionais cuiabanos geminados com platibanda decorada e beiral com telhas capa-e-canal',
        technologies: ['ThreeJS', 'TypeScript'],
        modelPath: '/assets/3dmodels/cuiaba-casario-historico-row.glb'
    },
    {
        id: '3d-bitez-zombies',
        name: 'Deadly BiteZ: Inimigos',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/bitez/thumb-zombies.webp',
        color: '#FFE4E6',
        role: 'Artista Técnico 3D & Engenheiro de Shaders GLSL',
        year: '2026',
        myRole:
            '<p>Modelei em voxels, estruturei os esqueletos de rigging de animação e programei os shaders customizados em GLSL com a técnica <em>Depth-Priority Supersampling</em> (DPSS) para eliminar perda de silhueta subpixel. Desenvolvi o visualizador interativo em Three.js com seletor de animações e variantes com interpolação suave.</p>',
        description: 'Variantes de mortos-vivos (Walker, Tank, Boomer, Hunter, Crawler) com animações esqueléticas e rig procedural',
        technologies: ['ThreeJS', 'GLSL', 'TypeScript', 'Blender'],
        features: [
            '5 variantes com mecânicas e animações exclusivas (Walker, Tank colossal, Boomer tóxico, Hunter ágil e Crawler rastejante)',
            'Filtro retrô com Depth-Priority Supersampling shader com priorização de silhueta',
            'Seletor manual de animações com interpolação suave (cross-fade)'
        ],
        modelPath: '/assets/3dmodels/bitez/zombie-walker.glb',
        modelCategory: 'zombies',
        modelVariants: [
            { id: 'walker', label: 'Walker', path: '/assets/3dmodels/bitez/zombie-walker.glb' },
            { id: 'tank', label: 'Tank', path: '/assets/3dmodels/bitez/zombie-tank.glb' },
            { id: 'boomer', label: 'Boomer', path: '/assets/3dmodels/bitez/zombie-boomer.glb' },
            { id: 'hunter', label: 'Hunter', path: '/assets/3dmodels/bitez/zombie-hunter.glb' },
            { id: 'crawler', label: 'Crawler', path: '/assets/3dmodels/bitez/zombie-crawler.glb' }
        ],
        link: 'https://bitez.gustavolara.pro/',
    },
    {
        id: '3d-bitez-survivors',
        name: 'Deadly BiteZ: Sobrevivente',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/bitez/thumb-survivors.webp',
        color: '#E0F2FE',
        role: 'Modelador 3D & Animador de Personagens',
        year: '2026',
        myRole:
            '<p>Modelei e configurei os sobreviventes táticos masculino e feminino com uniformes modulares, rigging esquelético e arsenal acoplado. Programei o conjunto completo de animações (Idle, Walk, Run, Jump, Melee Punch, Melee Axe e Reload) integrados diretamente ao visualizador 3D do portfólio.</p>',
        description: 'Sobreviventes masculinos e femininos com equipamento militar tático, rigging completo e animações de ação',
        technologies: ['ThreeJS', 'GLSL', 'TypeScript', 'Blender'],
        features: [
            'Sobrevivente Masculino com farda tática e Feminina com camisa xadrez e mochila militar',
            'Pipeline visual Pixel Art com amostragem 2× e controle de profundidade',
            'Conjunto completo de animações: Walk, Run, Jump, Melee Punch, Melee Axe e Reload'
        ],
        modelPath: '/assets/3dmodels/bitez/character-survivor-male.glb',
        modelCategory: 'survivors',
        modelVariants: [
            { id: 'male', label: 'Masculino', path: '/assets/3dmodels/bitez/character-survivor-male.glb' },
            { id: 'female', label: 'Feminino', path: '/assets/3dmodels/bitez/character-survivor-female.glb' }
        ],
        link: 'https://bitez.gustavolara.pro/',
    },
    {
        id: '3d-bitez-safehouse',
        name: 'Deadly BiteZ: Construções',
        category: '3d',
        categories: ['3d', 'games'],
        image: '/assets/3dmodels/bitez/thumb-safehouse.webp',
        color: '#FEF3C7',
        role: 'Arquiteto 3D & Engenheiro de Interatividade Mecânica',
        year: '2026',
        myRole:
            '<p>Desenvolvi a arquitetura completa da Safehouse com 3 cômodos mobiliados, 8 móveis funcionais e rack com 16 armas militares. Programei no Three.js o ciclo de animação contínuo automático que sincroniza o destravamento e elevação suave do teto, abertura de móveis internos e retorno suave da cobertura com ancoragem clampWhenFinished.</p>',
        description: 'Safehouse mobiliada completa com ciclo animado contínuo com teto e interior mobiliado, portas articuladas e showroom de móveis',
        technologies: ['ThreeJS', 'GLSL', 'TypeScript', 'Blender'],
        features: [
            'Safehouse com 3 cômodos mobiliados: Sala, Cozinha, Quarto e Banheiro detalhados',
            'Ciclo contínuo automático: abre e fecha portas com o teto, eleva o teto e abre todo o interior mobiliado',
            'Opções de controle manual: Ciclo Automático, Manter Aberto (visão interna) ou Manter Fechado',
            'Showroom com os 8 móveis funcionais e expositor do arsenal com 16 armas militares'
        ],
        modelPath: '/assets/3dmodels/bitez/building-safehouse-interior.glb',
        modelCategory: 'safehouse',
        modelVariants: [
            { id: 'safehouse', label: 'Safehouse Completa', path: '/assets/3dmodels/bitez/building-safehouse-interior.glb' },
            { id: 'showroom', label: 'Showroom de Móveis', path: '/assets/3dmodels/bitez/furniture-showroom.glb' },
            { id: 'arsenal', label: 'Rack de Armas', path: '/assets/3dmodels/bitez/guns-arsenal-rack.glb' }
        ],
        link: 'https://bitez.gustavolara.pro/',
    }
];
