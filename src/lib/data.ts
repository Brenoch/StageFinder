import type { Alert, Job, Modality, ScrapeLog } from "./types";

export const sourceDirectories = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/jobs/search/?keywords=estagio%20tecnologia&location=Brasil",
    note: "Busca oficial no LinkedIn",
  },
  {
    name: "Indeed",
    url: "https://br.indeed.com/browsejobs/Title/Est%C3%A1gio-Tecnologia",
    note: "Busca oficial no Indeed",
  },
  {
    name: "Vagas.com.br",
    url: "https://www.vagas.com.br/vagas-de-Est%C3%A1gio-Tecnologia",
    note: "Busca oficial no Vagas.com.br",
  },
  {
    name: "Gupy",
    url: "https://portal.gupy.io/job-search/term=estagio%20tecnologia",
    note: "Busca oficial no portal Gupy",
  },
  {
    name: "Infojobs",
    url: "https://www.infojobs.com.br/vagas-de-estagiario-tecnologia-da-informacao.aspx",
    note: "Busca oficial no Infojobs",
  },
  {
    name: "Glassdoor",
    url: "https://www.glassdoor.com.br/Vaga/estagio-tecnologia-vagas-SRCH_KO0%2C18.htm",
    note: "Busca oficial no Glassdoor",
  },
  {
    name: "Catho",
    url: "https://www.catho.com.br/vagas/estagio-tecnologia/",
    note: "Busca oficial na Catho",
  },
  {
    name: "Trampos.co",
    url: "https://www.trampos.co/oportunidades",
    note: "Busca oficial no Trampos.co",
  },
  {
    name: "CIEE",
    url: "https://portal.ciee.org.br/quero-uma-vaga/",
    note: "Vitrine oficial CIEE",
  },
];

export const jobs: Job[] = [
  {
    id: "bairesdev-frontend-indeed",
    title: "Estagio Frontend React",
    company: "BairesDev",
    companyInitials: "BD",
    area: "Tecnologia",
    city: "Sao Paulo",
    state: "SP",
    country: "Brasil",
    modality: "Remoto",
    salary: "R$ 2.600",
    salaryMin: 2600,
    workload: "30h semanais",
    semester: "A partir do 3o semestre",
    language: "Ingles intermediario",
    pcd: true,
    stack: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    tags: ["Frontend", "Produto", "Internacional"],
    description:
      "Voce vai apoiar o time de engenharia na criacao de interfaces web usadas por clientes internacionais. A rotina inclui transformar prototipos em componentes React, consumir APIs REST, corrigir bugs de layout, melhorar acessibilidade e acompanhar code reviews com desenvolvedores plenos e seniors. A vaga combina aprendizado pratico, padroes de codigo modernos e contato com produto.",
    requirements: [
      "Cursando Tecnologia, Sistemas, Ciencia da Computacao ou areas proximas",
      "Base em HTML, CSS, JavaScript e React",
      "Nocoes de Git, responsividade e consumo de APIs",
      "Ingles para leitura tecnica e reunioes simples",
    ],
    benefits: [
      "Home office",
      "Mentoria tecnica",
      "Horario flexivel",
      "Plano de desenvolvimento",
    ],
    source: "Indeed",
    sourceUrl:
      "https://applicants.bairesdev.com/job/545/288100/apply?utm_source=indeedjobposting&utm_medium=erp&utm_campaign=erp_links",
    publishedAt: "2026-04-16",
    expiresAt: "2026-05-18",
  },
  {
    id: "dados-datario",
    title: "Estagio em Dados e BI",
    company: "DataRio",
    companyInitials: "DR",
    area: "Dados",
    city: "Rio de Janeiro",
    state: "RJ",
    country: "Brasil",
    modality: "Hibrido",
    salary: "R$ 1.900",
    salaryMin: 1900,
    workload: "30h semanais",
    semester: "A partir do 2o semestre",
    language: "Ingles basico",
    pcd: false,
    stack: ["Python", "SQL", "Power BI"],
    tags: ["BI", "Analytics", "Relatorios"],
    description:
      "Construa dashboards e analises para times de operacao, comercial e produto. A rotina inclui extrair dados com SQL, limpar bases simples, criar indicadores em Power BI, validar inconsistencias e apresentar resultados para liderancas. O objetivo e desenvolver raciocinio analitico, qualidade de dados e comunicacao clara.",
    requirements: [
      "SQL basico",
      "Nocoes de estatistica",
      "Interesse por visualizacao de dados",
    ],
    benefits: ["Auxilio transporte", "VR", "Curso de dados"],
    source: "CIEE",
    sourceUrl:
      "https://portal.ciee.org.br/detalhe-vaga/5701241-vaga-de-estagio-em-suporte-tecnico-manutencao-e-outros-servicos-em-tecnologia-da-informacao.html",
    publishedAt: "2026-04-16",
    expiresAt: "2026-05-12",
  },
  {
    id: "java-fintech",
    title: "Estagio Java Backend",
    company: "VerdePay",
    companyInitials: "VP",
    area: "Tecnologia",
    city: "Curitiba",
    state: "PR",
    country: "Brasil",
    modality: "Remoto",
    salary: "R$ 2.400",
    salaryMin: 2400,
    workload: "30h semanais",
    semester: "A partir do 4o semestre",
    language: "Ingles tecnico",
    pcd: true,
    stack: ["Java", "Spring Boot", "PostgreSQL"],
    tags: ["Backend", "Fintech", "APIs"],
    description:
      "Participe da evolucao de APIs financeiras com mentoria de engenheiros seniors. Voce vai apoiar criacao de endpoints, testes unitarios, ajustes em consultas SQL, documentacao tecnica e investigacao de logs. A vaga e boa para quem quer aprender backend com Java, banco relacional e boas praticas de deploy.",
    requirements: [
      "Java basico",
      "Git",
      "Conhecimento inicial em bancos relacionais",
    ],
    benefits: ["Bolsa acima da media", "Home office", "Gympass"],
    source: "Infojobs",
    sourceUrl:
      "https://www.infojobs.com.br/vagas-de-estagiario-tecnologia-da-informacao.aspx",
    publishedAt: "2026-04-15",
    expiresAt: "2026-05-20",
  },
  {
    id: "marketing-growth",
    title: "Estagio em Marketing Growth",
    company: "MovaEdu",
    companyInitials: "ME",
    area: "Marketing",
    city: "Campinas",
    state: "SP",
    country: "Brasil",
    modality: "Remoto",
    salary: "R$ 1.600",
    salaryMin: 1600,
    workload: "25h semanais",
    semester: "A partir do 1o semestre",
    language: "Portugues nativo",
    pcd: false,
    stack: ["SEO", "CRM", "GA4"],
    tags: ["Growth", "Conteudo", "Educacao"],
    description:
      "Apoie campanhas de aquisicao, conteudo e CRM para estudantes universitarios. O dia a dia envolve pesquisa de palavras-chave, criacao de briefings, segmentacao de listas, acompanhamento de funil e relatorios de desempenho. A vaga combina escrita, experimentacao e marketing orientado por dados.",
    requirements: [
      "Boa escrita",
      "Interesse por metricas",
      "Organizacao de rotina",
    ],
    benefits: ["Ajuda de custo", "Cursos", "Horario flexivel"],
    source: "Trampos.co",
    sourceUrl:
      "https://www.trampos.co/oportunidade/771504-estagiario-a-em-recrutamento-e-selecao",
    publishedAt: "2026-04-14",
    expiresAt: "2026-05-08",
  },
  {
    id: "ux-produto-minas",
    title: "Estagio em Produto e UX",
    company: "AptaHealth",
    companyInitials: "AH",
    area: "Produto",
    city: "Belo Horizonte",
    state: "MG",
    country: "Brasil",
    modality: "Presencial",
    salary: "R$ 1.800",
    salaryMin: 1800,
    workload: "30h semanais",
    semester: "A partir do 3o semestre",
    language: "Ingles basico",
    pcd: true,
    stack: ["Figma", "Pesquisa", "Discovery"],
    tags: ["UX", "Healthtech", "Produto"],
    description:
      "Pesquise jornadas, prototipe fluxos e acompanhe metricas de ativacao. Voce vai organizar entrevistas, sintetizar aprendizados, criar fluxos em Figma, documentar requisitos e ajudar PMs a priorizar melhorias. A vaga da contato com discovery, delivery e analise de impacto em produto digital.",
    requirements: [
      "Portfolio academico",
      "Figma basico",
      "Curiosidade por usuarios",
    ],
    benefits: ["VR", "Plano odontologico", "Trilha de produto"],
    source: "Gupy",
    sourceUrl:
      "https://estagio-tech-infnet.gupy.io/jobs/9321208?jobBoardSource=gupy_public_page",
    publishedAt: "2026-04-12",
    expiresAt: "2026-05-10",
  },
  {
    id: "qa-porto",
    title: "Estagio QA Automation",
    company: "Atlas Cloud",
    companyInitials: "AC",
    area: "Tecnologia",
    city: "Porto Alegre",
    state: "RS",
    country: "Brasil",
    modality: "Hibrido",
    salary: "R$ 2.000",
    salaryMin: 2000,
    workload: "30h semanais",
    semester: "A partir do 2o semestre",
    language: "Ingles tecnico",
    pcd: false,
    stack: ["Playwright", "JavaScript", "APIs"],
    tags: ["QA", "Automacao", "Cloud"],
    description:
      "Crie testes automatizados para fluxos web, APIs e pipelines de qualidade. A rotina inclui escrever cenarios com Playwright, validar bugs reportados, registrar evidencias, acompanhar CI e conversar com devs para prevenir regressao. A vaga desenvolve visao de produto, detalhe tecnico e automacao.",
    requirements: [
      "Logica de programacao",
      "Nocoes de testes",
      "Vontade de aprender automacao",
    ],
    benefits: ["VR", "Equipamento", "Certificacoes"],
    source: "Catho",
    sourceUrl:
      "https://www.catho.com.br/vagas/estagio-em-tecnologia/35730182/",
    publishedAt: "2026-04-10",
    expiresAt: "2026-05-02",
  },
  {
    id: "suporte-recife",
    title: "Estagio em Suporte TI",
    company: "Conecta Recife",
    companyInitials: "CR",
    area: "Tecnologia",
    city: "Recife",
    state: "PE",
    country: "Brasil",
    modality: "Presencial",
    salary: "R$ 1.500",
    salaryMin: 1500,
    workload: "25h semanais",
    semester: "A partir do 1o semestre",
    language: "Portugues nativo",
    pcd: true,
    stack: ["Windows", "Redes", "Service Desk"],
    tags: ["Suporte", "Infra", "Atendimento"],
    description:
      "Atenda usuarios, organize chamados e apoie manutencao de computadores. O estagiario ajuda na configuracao de maquinas, instalacao de softwares, triagem de incidentes, controle de inventario e orientacao basica a colaboradores. A vaga oferece base forte em suporte corporativo e infraestrutura.",
    requirements: [
      "Curso tecnico ou superior em TI",
      "Boa comunicacao",
      "Conhecimento basico em redes",
    ],
    benefits: ["Vale transporte", "VR", "Seguro de vida"],
    source: "CIEE",
    sourceUrl:
      "https://portal.ciee.org.br/detalhe-vaga/5662907-vaga-de-estagio.html",
    publishedAt: "2026-04-09",
    expiresAt: "2026-04-30",
  },
  {
    id: "financeiro-floripa",
    title: "Estagio Financeiro Analytics",
    company: "Solarium Energia",
    companyInitials: "SE",
    area: "Financas",
    city: "Florianopolis",
    state: "SC",
    country: "Brasil",
    modality: "Hibrido",
    salary: "R$ 1.700",
    salaryMin: 1700,
    workload: "30h semanais",
    semester: "A partir do 3o semestre",
    language: "Ingles basico",
    pcd: false,
    stack: ["Excel", "SQL", "Power BI"],
    tags: ["Financeiro", "Energia", "Analytics"],
    description:
      "Apoie indicadores financeiros, conciliacoes e analises de crescimento. A rotina inclui organizar planilhas, validar receitas e despesas, montar dashboards, acompanhar variacoes mensais e preparar materiais para reunioes. A vaga combina financas, dados e comunicacao executiva.",
    requirements: [
      "Excel intermediario",
      "Raciocinio analitico",
      "Organizacao com prazos",
    ],
    benefits: ["VR", "Bolsa idiomas", "Modelo hibrido"],
    source: "Vagas.com.br",
    sourceUrl:
      "https://www.vagas.com.br/vagas/v2780306/estagio-em-ti-industrial",
    publishedAt: "2026-04-08",
    expiresAt: "2026-05-05",
  },
];

const alertSeed = [
  {
    id: "mobile-iel",
    title: "Estagio Mobile React Native",
    company: "LoopFit",
    companyInitials: "LF",
    area: "Tecnologia",
    city: "Fortaleza",
    state: "CE",
    country: "Brasil",
    modality: "Remoto",
    salary: "R$ 2.100",
    salaryMin: 2100,
    workload: "30h semanais",
    semester: "A partir do 3o semestre",
    language: "Ingles tecnico",
    pcd: false,
    stack: ["React Native", "TypeScript", "APIs"],
    tags: ["Mobile", "Fitness", "Produto"],
    description:
      "Desenvolva telas mobile, integre APIs e acompanhe metricas de uso do app. A rotina inclui criar componentes React Native, corrigir bugs visuais, validar fluxos em Android e iOS, acompanhar crash reports e participar de refinamentos com produto. A vaga oferece base pratica em app mobile e experiencia de usuario.",
    requirements: [
      "JavaScript basico",
      "Conhecimento inicial em React",
      "Interesse por apps mobile",
    ],
    benefits: ["Bolsa auxilio", "Home office", "Cursos"],
    source: "Glassdoor",
    sourceUrl:
      "https://www.glassdoor.com.br/job-listing/est%C3%A1gio-em-vendas-de-tecnologia-siemens-JV_IC2475802_KO0%2C31_KE32%2C39.htm?jl=1009964135941",
    publishedAt: "2026-04-16",
    expiresAt: "2026-05-22",
  },
  {
    id: "devops-linkedin",
    title: "Estagio DevOps Cloud",
    company: "CloudBee",
    companyInitials: "CB",
    area: "Tecnologia",
    city: "Sao Paulo",
    state: "SP",
    country: "Brasil",
    modality: "Hibrido",
    salary: "R$ 2.300",
    salaryMin: 2300,
    workload: "30h semanais",
    semester: "A partir do 4o semestre",
    language: "Ingles intermediario",
    pcd: true,
    stack: ["AWS", "Docker", "Linux"],
    tags: ["Cloud", "DevOps", "Infra"],
    description:
      "Apoie pipelines, ambientes cloud e rotinas de observabilidade. Voce vai revisar logs, documentar rotinas, acompanhar deploys, automatizar tarefas simples e aprender fundamentos de AWS, Docker e Linux com apoio do time. A vaga e indicada para quem quer crescer em infraestrutura moderna.",
    requirements: [
      "Linux basico",
      "Nocoes de redes",
      "Interesse por cloud",
    ],
    benefits: ["VR", "Certificacao", "Plano de saude"],
    source: "LinkedIn",
    sourceUrl:
      "https://www.linkedin.com/jobs/search/?keywords=estagio%20tecnologia&location=Brasil",
    publishedAt: "2026-04-15",
    expiresAt: "2026-05-25",
  },
  {
    id: "rh-indeed",
    title: "Estagio em Recursos Humanos",
    company: "Ponte Talentos",
    companyInitials: "PT",
    area: "RH",
    city: "Salvador",
    state: "BA",
    country: "Brasil",
    modality: "Presencial",
    salary: "R$ 1.450",
    salaryMin: 1450,
    workload: "25h semanais",
    semester: "A partir do 2o semestre",
    language: "Portugues nativo",
    pcd: false,
    stack: ["Recrutamento", "Excel", "People"],
    tags: ["RH", "People", "Selecao"],
    description:
      "Apoie triagem, entrevistas, onboarding e indicadores de pessoas. A rotina inclui organizar curriculos, agendar conversas, acompanhar candidatos, atualizar planilhas e apoiar comunicacoes internas. A vaga desenvolve visao de recrutamento, cultura e operacao de RH.",
    requirements: [
      "Boa comunicacao",
      "Organizacao",
      "Interesse por recrutamento",
    ],
    benefits: ["Vale transporte", "VR", "Trilha de RH"],
    source: "Indeed",
    sourceUrl:
      "https://br.indeed.com/browsejobs/Title/Est%C3%A1gio-Tecnologia",
    publishedAt: "2026-04-14",
    expiresAt: "2026-05-14",
  },
  {
    id: "design-99jobs",
    title: "Estagio Design UI",
    company: "Pixel Norte",
    companyInitials: "PN",
    area: "Design",
    city: "Manaus",
    state: "AM",
    country: "Brasil",
    modality: "Remoto",
    salary: "R$ 1.750",
    salaryMin: 1750,
    workload: "30h semanais",
    semester: "A partir do 2o semestre",
    language: "Ingles basico",
    pcd: true,
    stack: ["Figma", "UI", "Design System"],
    tags: ["Design", "Interface", "Produto"],
    description:
      "Crie componentes, telas e prototipos para produtos digitais. O estagiario apoia a manutencao do design system, prepara telas responsivas, organiza bibliotecas no Figma, documenta variacoes de componentes e acompanha feedbacks de produto. A vaga ajuda a evoluir criterio visual e consistencia.",
    requirements: [
      "Figma basico",
      "Portfolio academico",
      "Olhar para consistencia visual",
    ],
    benefits: ["Horario flexivel", "Cursos", "Ajuda de custo"],
    source: "Gupy",
    sourceUrl:
      "https://asaastech.gupy.io/",
    publishedAt: "2026-04-13",
    expiresAt: "2026-05-13",
  },
  {
    id: "engenharia-vagas",
    title: "Estagio Engenharia de Processos",
    company: "MetalSul",
    companyInitials: "MS",
    area: "Engenharia",
    city: "Joinville",
    state: "SC",
    country: "Brasil",
    modality: "Presencial",
    salary: "R$ 1.950",
    salaryMin: 1950,
    workload: "30h semanais",
    semester: "A partir do 5o semestre",
    language: "Ingles basico",
    pcd: false,
    stack: ["Excel", "Lean", "Power BI"],
    tags: ["Engenharia", "Processos", "Industria"],
    description:
      "Mapeie processos, acompanhe indicadores e apoie melhorias operacionais. Voce vai coletar dados em linha, atualizar dashboards, analisar gargalos, apoiar padronizacao de processos e registrar ganhos de produtividade. A vaga aproxima engenharia, operacao e dados.",
    requirements: [
      "Excel intermediario",
      "Nocoes de Lean",
      "Boa analise de dados",
    ],
    benefits: ["Restaurante", "Transporte", "Seguro de vida"],
    source: "Vagas.com.br",
    sourceUrl:
      "https://www.vagas.com.br/vagas-de-Est%C3%A1gio-Tecnologia",
    publishedAt: "2026-04-11",
    expiresAt: "2026-05-16",
  },
  {
    id: "java-remoto",
    name: "Java remoto",
    keywords: "Java remoto",
    filters: ["Tecnologia", "Remoto", "R$ 2.000+"],
    channels: ["Email", "Painel"],
  },
  {
    id: "dados-rj",
    name: "Dados RJ",
    keywords: "estagio dados RJ",
    filters: ["Dados", "Rio de Janeiro", "Hibrido"],
    channels: ["Email", "Push"],
  },
] satisfies Array<Alert | Job>;

jobs.push(...(alertSeed.filter((item) => "title" in item) as Job[]));

export const alerts: Alert[] = alertSeed.filter(
  (item) => "keywords" in item,
) as Alert[];

export const scrapeLogs: ScrapeLog[] = [
  {
    id: "linkedin-20260416",
    source: "LinkedIn",
    status: "warning",
    message: "Coleta parcial com fallback por link direto",
    executedAt: "2026-04-16 09:02",
    collected: 15,
  },
  {
    id: "indeed-20260416",
    source: "Indeed",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:08",
    collected: 27,
  },
  {
    id: "vagas-20260416",
    source: "Vagas.com.br",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:12",
    collected: 19,
  },
  {
    id: "gupy-20260416",
    source: "Gupy",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:16",
    collected: 24,
  },
  {
    id: "infojobs-20260416",
    source: "Infojobs",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:20",
    collected: 17,
  },
  {
    id: "glassdoor-20260416",
    source: "Glassdoor",
    status: "warning",
    message: "Coleta parcial com fallback por link direto",
    executedAt: "2026-04-16 09:24",
    collected: 13,
  },
  {
    id: "catho-20260416",
    source: "Catho",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:28",
    collected: 16,
  },
  {
    id: "trampos-20260416",
    source: "Trampos.co",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:32",
    collected: 9,
  },
  {
    id: "ciee-20260416",
    source: "CIEE",
    status: "online",
    message: "Coleta concluida",
    executedAt: "2026-04-16 09:36",
    collected: 42,
  },
];

export const favoriteJobIds = [
  "bairesdev-frontend-indeed",
  "java-fintech",
];

export const duplicateCandidates = [
  {
    id: "dup-01",
    title: "Estagio Frontend React",
    company: "BairesDev",
    score: 0.91,
    sources: ["Indeed", "LinkedIn"],
  },
  {
    id: "dup-02",
    title: "Estagio Dados e BI",
    company: "DataRio",
    score: 0.86,
    sources: ["CIEE", "Vagas.com.br"],
  },
];

export type JobFilters = {
  q?: string;
  city?: string;
  modality?: string | string[];
  area?: string;
  stack?: string | string[];
  company?: string;
  salaryMin?: string;
  salaryMax?: string;
  date?: string;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const includes = (source: string, term: string) =>
  normalize(source).includes(normalize(term));

const list = (value?: string | string[]) => {
  if (!value) return [];
  return Array.isArray(value) ? value.filter(Boolean) : [value].filter(Boolean);
};

export function getJobById(id: string) {
  return jobs.find((job) => job.id === id);
}

export function getFilteredJobs(filters: JobFilters = {}) {
  return jobs.filter((job) => {
    const q = filters.q?.trim();
    const searchable = [
      job.title,
      job.description,
      job.company,
      job.area,
      job.city,
      job.state,
      ...job.stack,
      ...job.tags,
    ].join(" ");

    if (q && !includes(searchable, q)) return false;
    if (filters.city && !includes(job.city, filters.city)) return false;
    const modalities = list(filters.modality);
    const stacks = list(filters.stack);

    if (modalities.length > 0 && !modalities.includes(job.modality)) {
      return false;
    }
    if (filters.area && job.area !== filters.area) return false;
    if (stacks.length > 0 && !stacks.some((stack) => job.stack.some((item) => includes(item, stack)))) {
      return false;
    }
    if (filters.company && !includes(job.company, filters.company)) return false;
    if (filters.salaryMin && job.salaryMin < Number(filters.salaryMin)) return false;
    if (filters.salaryMax && job.salaryMin > Number(filters.salaryMax)) return false;
    if (filters.date === "today" && job.publishedAt !== "2026-04-16") {
      return false;
    }
    if (filters.date === "week" && job.publishedAt < "2026-04-09") {
      return false;
    }

    return true;
  });
}

export function getOptions() {
  const unique = (values: string[]) => Array.from(new Set(values)).sort();

  return {
    cities: unique(jobs.map((job) => job.city)),
    modalities: ["Remoto", "Hibrido", "Presencial"] satisfies Modality[],
    areas: unique(jobs.map((job) => job.area)),
    stacks: unique(jobs.flatMap((job) => job.stack)),
    companies: unique(jobs.map((job) => job.company)),
  };
}

export function getStats() {
  const activeJobs = jobs.length;
  const newToday = jobs.filter((job) => job.publishedAt === "2026-04-16").length;
  const remoteJobs = jobs.filter((job) => job.modality === "Remoto").length;
  const averageSalary = Math.round(
    jobs.reduce((total, job) => total + job.salaryMin, 0) / jobs.length,
  );

  return {
    activeJobs,
    newToday,
    remoteJobs,
    averageSalary,
    sourcesOnline: scrapeLogs.filter((log) => log.status === "online").length,
    duplicates: duplicateCandidates.length,
    activeUsers: 1280,
    applications: 342,
  };
}

export function getCompanies() {
  return Array.from(new Set(jobs.map((job) => job.company))).map((company) => {
    const firstJob = jobs.find((job) => job.company === company)!;

    return {
      company,
      initials: firstJob.companyInitials,
      openings: jobs.filter((job) => job.company === company).length,
      area: firstJob.area,
    };
  });
}

export function getTrendData() {
  return {
    stacks: [
      { name: "SQL", value: 3 },
      { name: "React", value: 1 },
      { name: "Java", value: 1 },
      { name: "Power BI", value: 2 },
    ],
    cities: [
      { name: "Sao Paulo", value: 2 },
      { name: "Rio de Janeiro", value: 1 },
      { name: "Curitiba", value: 1 },
      { name: "Porto Alegre", value: 1 },
    ],
    companies: [
      { name: "NovaLabs", value: 1 },
      { name: "DataRio", value: 1 },
      { name: "VerdePay", value: 1 },
      { name: "MovaEdu", value: 1 },
    ],
  };
}
