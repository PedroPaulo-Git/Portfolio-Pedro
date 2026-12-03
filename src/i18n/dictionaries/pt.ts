const pt = {
  meta: {
    title: "Pedro Paulo | Desenvolvedor Full Stack (Node.js, NestJS, React)",
    description:
      "Desenvolvedor Full Stack com foco em back-end: Node.js, NestJS, TypeScript, arquitetura orientada a eventos no Google Cloud e front-end em React/Next.js.",
    ogTagline: "Back-end orientado a eventos · Node.js · NestJS · GCP · React",
  },
  topbar: {
    copy: "Copiar",
    copied: "Copiado",
    cv: "CV",
    cvPt: "Currículo em português",
    cvEn: "Resume in English",
    language: "Idioma",
    theme: "Tema",
    light: "Claro",
    dark: "Escuro",
  },
  hero: {
    hello: "Olá, sou Pedro 👋",
    status: "Atualmente na PASS · aberto a propostas",
    lines: ["Back-end que escala,", "produtos que", "funcionam."],
    description:
      "Desenvolvedor Full Stack com foco em back-end. Construo o motor de reservas e emissão de uma plataforma SaaS de viagens corporativas: APIs em NestJS, eventos no Google Cloud e integrações com companhias aéreas e meios de pagamento.",
    contact: "Entrar em contato",
    projects: "Ver projetos",
  },
  marqueeLabel: "Tecnologias que uso no dia a dia",
  experience: {
    statement: "Sistemas de reservas, pagamentos e integrações para quem viaja a trabalho",
    pill: "Experiência",
    current: "Atual",
    jobs: [
      {
        role: "Desenvolvedor Full Stack",
        company: "PASS",
        context: "Startup internacional de Travel Tech · B2B e B2C · Remoto",
        period: "12/2025 – Atual",
        highlights: [
          "Ciclo completo da venda em NestJS + Prisma: reserva, emissão, conciliação, cancelamento, anulação de e-ticket, remarcação de voo e extras no pós-venda.",
          "Arquitetura orientada a eventos no Google Cloud Pub/Sub, com um worker por fornecedor, callbacks, idempotência, retries e dead-letter queue.",
          "Integrações com Azul, Travelfusion (incluindo a certificação), Rextur, Wooba, Hotelbeds e Quero Passagem, gateway Cielo e a plataforma Benner via M2M.",
          "Motor de workflow de aprovação com níveis, ramos paralelos, aprovador substituto e política de viagens aplicada no servidor.",
          "Multi-tenancy com bancos isolados por cliente e segredos no Cloud KMS e no Secret Manager. API v2 reconstruída em DDD.",
          "Front-end em React/Next.js: telas por perfil de acesso, vouchers em PDF, rateio por centro de custo e um assistente de IA no mapa de viagens.",
        ],
        tags: ["NestJS", "Prisma", "MySQL", "Pub/Sub", "Cloud Run", "Next.js", "TanStack Query", "Zustand"],
      },
      {
        role: "Desenvolvedor Full Stack",
        company: "SoftMakers",
        context: "Software house · clientes QCA Advocacia e HSBS · Remoto",
        period: "09/2024 – 10/2025",
        highlights: [
          "Responsável técnico pela arquitetura de uma esteira de RPA jurídica de ponta a ponta: scraping, n8n com LLMs, geração de PDF e upload automático aos tribunais.",
          "Identifiquei e corrigi uma falha crítica de bypass de 2FA no NextAuth e refatorei o login com validação obrigatória de tokens no servidor.",
        ],
        tags: ["Node.js", "n8n", "LLMs", "RPA", "NextAuth", "Docker"],
      },
    ],
  },
  architecture: {
    eyebrow: "Estudo de caso",
    title: "Emissão de passagens",
    titleSoft: "orientada a eventos",
    description:
      "Como uma venda sai do front-end e vira um bilhete emitido no fornecedor, sem que a API fique presa esperando a companhia aérea responder.",
    lanes: {
      client: { title: "Front-end", items: ["Next.js + BFF", "Telas por perfil"] },
      api: { title: "Booking API", items: ["NestJS · Cloud Run", "MySQL multi-tenant", "Cloud Storage"] },
      bus: { title: "Google Cloud Pub/Sub", items: ["BOOKING/CREATE", "BOOKING/ISSUE", "PAY", "Dead-letter queue"] },
      workers: { title: "Workers por fornecedor", items: ["Aéreo", "Hotel", "Locação", "Rodoviário", "Pagamento"] },
      suppliers: {
        title: "Fornecedores",
        items: ["Azul", "Travelfusion", "Rextur", "Wooba", "Hotelbeds", "Quero Passagem", "Cielo"],
      },
    },
    callback: "callback do worker → PATCH /issue · /callback · /reconcile",
    stepsTitle: "O fluxo, passo a passo",
    steps: [
      "A API grava a venda no banco do cliente (tenant) e o snapshot no bucket.",
      "Ela publica os eventos BOOKING/CREATE e PAY no Pub/Sub e responde na hora.",
      "O worker do fornecedor resolve a credencial do tenant e faz a reserva.",
      "O localizador volta para a API por callback, que libera a emissão.",
      "A emissão segue o mesmo caminho via BOOKING/ISSUE e é conciliada com o bilhete real.",
      "O que falha após as tentativas vai para a dead-letter queue, sem travar a venda.",
    ],
    takeaways: [
      { title: "Desacoplamento", text: "Cada fornecedor é um worker independente. Um fornecedor lento não derruba os outros." },
      { title: "Idempotência", text: "Eventos podem ser entregues mais de uma vez, e reprocessar nunca emite duas vezes." },
      { title: "Multi-tenant", text: "O tenant viaja no evento, e o worker resolve a credencial e o ambiente de cada cliente." },
    ],
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Minha jornada",
    paragraphs: [
      "Comecei na tecnologia em 2021 com Análise e Desenvolvimento de Sistemas. JavaScript e React foram minha base e, desde então, fui descendo a pilha até o back-end, que é onde mais gosto de trabalhar.",
      "Hoje cuido do coração de uma plataforma de viagens corporativas: APIs em NestJS, mensageria no Google Cloud, integrações com companhias aéreas e meios de pagamento e o front-end em Next.js. Antes disso, trabalhei com segurança de aplicações e com automação usando RPA, n8n e LLMs.",
    ],
    highlights: [
      { title: "Back-end:", text: "APIs em NestJS e Node.js, arquitetura orientada a eventos, multi-tenancy e DDD." },
      { title: "Front-end:", text: "React e Next.js com TanStack Query, Zustand, i18n e foco em performance." },
      { title: "Cloud:", text: "Google Cloud (Pub/Sub, Cloud Run, KMS), AWS EC2, Docker e CI/CD." },
    ],
    tiles: [
      { value: "1.100+", label: "Commits em 2026", icon: "gitcommit" },
      { value: "800+", label: "Pull requests", icon: "programming" },
      { value: "240", label: "Arquivos de teste", icon: "success" },
      { value: "8", label: "Integrações", icon: "api" },
    ],
  },
  projects: {
    title: "Trabalhos",
    titleSoft: "Selecionados",
    description: "Uma seleção dos projetos mais relevantes, do SaaS completo à landing page focada em conversão.",
    live: "Ver online",
    code: "Código",
    showMore: "Mostrar mais projetos",
    showLess: "Mostrar menos",
    featured: [
      {
        slug: "nous",
        name: "Nous",
        kind: "SaaS de produtividade",
        date: "Abril 2026",
        description:
          "Monorepo com notas, tarefas, flashcards e um cofre de senhas criptografado no navegador (AES-256 + PBKDF2). Tem autenticação JWT, modelo freemium, painel admin e i18n.",
        tags: ["Next.js 15", "Fastify", "PostgreSQL", "Zod", "AES-256"],
        github: "https://github.com/PedroPaulo-Git/Nous",
      },
      {
        slug: "pass-fleet",
        name: "Gestão de Frota",
        kind: "Desafio técnico · SaaS",
        date: "Dezembro 2025",
        description:
          "Plataforma full stack de frota: veículos, abastecimentos, ocorrências, alertas de documentos e upload de arquivos no MinIO. Roda em Docker Compose, com migrações automáticas.",
        tags: ["Fastify", "Next.js 15", "Prisma", "PostgreSQL", "Docker"],
        href: "https://pass-desafiotecnico.vercel.app",
        github: "https://github.com/PedroPaulo-Git/pass_desafiotecnico",
        image: "/projects/pass-fleet.webp",
      },
      {
        slug: "brasil-barbearias",
        name: "BrasilBarbearias",
        kind: "SaaS de agendamento",
        date: "Julho 2025",
        description:
          "Várias barbearias, cada uma com sua página pública, agenda com disponibilidade em tempo real, serviços com preço e duração e bloqueio de horários recorrentes.",
        tags: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
        github: "https://github.com/PedroPaulo-Git/brasilbarbearias",
        image: "/projects/brasil-barbearias.webp",
      },
      {
        slug: "restaurant",
        name: "Plataforma de Restaurante",
        kind: "Sistema de pedidos",
        date: "Junho 2024",
        description: "Gestão de restaurante com pagamentos via Stripe, autenticação JWT e painel administrativo.",
        tags: ["React", "Node.js", "Express", "Prisma", "Stripe"],
        href: "https://ideal-restaurante.vercel.app/",
        github: "https://github.com/PedroPaulo-Git/IdealRestaurante",
        image: "/projects/restaurant.webp",
      },
    ],
    more: [
      { name: "Gestor de Veículos (EPTA)", kind: "Desafio técnico", date: "Julho 2025", github: "https://github.com/PedroPaulo-Git/teste-epta-fullstack", image: "/projects/epta.webp" },
      { name: "PortSoftware", kind: "Site institucional", date: "Abril 2025", href: "https://www.portsoftware.com.br/", image: "/projects/portsoftware.webp" },
      { name: "Catalano Motos", kind: "Landing page · consórcio Honda", date: "Março 2025", href: "https://www.catalanomotos.com.br", image: "/projects/catalano.webp" },
      { name: "Grill Burgueria", kind: "Site com Mercado Pago", date: "Março 2025", href: "https://ifoodgrillburguer.com/", image: "/projects/grill.webp" },
      { name: "31Hamburgueria", kind: "Landing page · Vue.js", date: "Dezembro 2024", href: "https://31hamburgueria.vercel.app/", image: "/projects/31hamburgueria.webp" },
      { name: "Dontorrir", kind: "Landing page · odontologia", date: "Dezembro 2024", href: "https://dontorrir.vercel.app/", image: "/projects/dontorrir.webp" },
      { name: "PsicoCasal", kind: "Landing page · psicologia", date: "Novembro 2024", href: "https://psicocasal.vercel.app/", image: "/projects/psicologia.webp" },
      { name: "Gestão de Pets", kind: "Processo seletivo", date: "Março 2024", github: "https://github.com/PedroPaulo-Git/desafio-junior-1", image: "/projects/pet-system.webp" },
      { name: "MoviesRating", kind: "Projeto pessoal", date: "Janeiro 2023", href: "https://pedropaulo-git.github.io/MoviesRating/", image: "/projects/movies.webp" },
    ],
  },
  stack: {
    pill: "Stack",
    groups: [
      { title: "Back-end", items: ["Node.js", "NestJS", "TypeScript", "Express", "Fastify", "REST", "DDD", "Swagger/OpenAPI"] },
      { title: "Cloud e DevOps", items: ["GCP", "Pub/Sub", "Cloud Run", "Cloud Build", "KMS", "Secret Manager", "AWS EC2", "Docker", "CI/CD"] },
      { title: "Dados", items: ["MySQL", "PostgreSQL", "Prisma ORM", "Multi-tenancy"] },
      { title: "Front-end", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Zustand", "Zod", "i18n"] },
      { title: "Segurança e pagamentos", items: ["JWT", "OAuth 2.0 / OIDC", "M2M", "MFA/2FA", "3D Secure", "Cielo", "Stripe", "Mercado Pago"] },
      { title: "IA e automação", items: ["Vercel AI SDK", "OpenAI API", "LLMs", "n8n", "RPA", "Claude Code", "Jest"] },
    ],
  },
  contact: {
    lines: ["Me fale sobre", "sua próxima vaga", "ou projeto"],
    description: "Aberto a oportunidades remotas, no Brasil e no exterior, com foco em back-end e produtos SaaS.",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappMessage: "Olá, Pedro! Vi seu portfólio e gostaria de conversar.",
  },
  footer: {
    rights: "Todos os direitos reservados.",
  },
};

export default pt;
export type Dictionary = typeof pt;
