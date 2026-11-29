// All site copy lives here, in both languages, so updating the CV means
// editing this file instead of hunting through components.

export type Lang = "en" | "pt";

export interface Stat {
  value: string;
  label: string;
}

export interface Role {
  dates: string;
  title: string;
  bullets: string[];
}

export interface Employer {
  company: string;
  location: string;
  blurb?: string;
  roles: Role[];
}

export interface Project {
  title: string;
  description: string;
  badges: string[];
  logo: "unb" | "google" | "orion";
  pdf?: string;
  github?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SiteContent {
  nav: { experience: string; projects: string; contact: string };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleAccent: string;
    lede: string;
    roleTag: string;
    cta: { email: string; linkedin: string; github: string };
  };
  impact: { heading: string; stats: Stat[] };
  experience: { heading: string; intro: string; employers: Employer[]; more: string; less: string };
  projects: { heading: string; intro: string; items: Project[]; viewPdf: string; openPdf: string; openGithub: string };
  stack: {
    heading: string;
    groups: SkillGroup[];
    education: { heading: string; degree: string; school: string; dates: string; note: string };
    languages: { heading: string; items: string };
  };
  footer: { heading: string; cta: string; location: string; rights: string };
}

const EMPLOYERS: Record<Lang, Employer[]> = {
  en: [
    {
      company: "ToysReloved",
      location: "Berlin, Germany",
      blurb: "Circular commerce company making toy resale more efficient through data, automation and AI.",
      roles: [
        {
          dates: "Jan 2026 – Present",
          title: "Data & Automation Engineer",
          bullets: [
            "First data hire: designed the company's Supabase (PostgreSQL) schema and a Bronze/Silver/Gold dbt project with a certified semantic layer, migrating data off Bubble and spreadsheets.",
            "Built a production multi-agent workflow in LangGraph on Google Cloud Run that prices and classifies toys end to end — rebuilt from n8n to code, 50% faster with 30% better output quality.",
            "Caught a silent failure where an aged-inventory metric ran clean but returned wrong numbers, traced it to an overwritable date field by reconciling against Shopify, and shipped the fix.",
            "Runs daily-use Claude Code agents in production: pricing review, pre-publication item review, and a self-healing pipeline that traces Slack errors to root cause and opens a fix PR.",
          ],
        },
      ],
    },
    {
      company: "MyraMorph",
      location: "Remote, Brazil",
      blurb: "Consultancy building solutions for more efficient, sustainable building infrastructure.",
      roles: [
        {
          dates: "Aug 2025 – Jan 2026",
          title: "Data Scientist and Engineer",
          bullets: [
            "Built and orchestrated data pipelines across heterogeneous sources, with validation checks and monitoring for reliable downstream analysis.",
            "Developed classification, semantic-matching and anomaly-detection workflows using OpenAI and Hugging Face models.",
            "Contributed to a ~70% improvement in data quality and AI readiness through better data structures and validation.",
          ],
        },
      ],
    },
    {
      company: "Grupo Orion",
      location: "Brasília, Brazil",
      blurb: "Cortex SaaS: an IoT and data analytics platform for building infrastructure.",
      roles: [
        {
          dates: "May 2023 – Aug 2025",
          title: "Technology Manager / Technical Data Lead",
          bullets: [
            "Redesigned a financial allocation process from 20 to 5 business days, letting leadership cut vacation-cover staffing costs by 47%.",
            "Moved the company's spreadsheets into a database and automated the CEO's income statement, cutting the work from a week to 5 minutes.",
            "Combined real-time access data with ML predictions to optimize a client's cleaning staff allocation — R$30,000/month saved, 70% better service quality.",
          ],
        },
        {
          dates: "Jul 2022 – May 2023",
          title: "Junior Data Scientist",
          bullets: [
            "Built Python ETL pipelines integrating client platforms via REST APIs and web scraping into PostgreSQL on Azure, with automated validation.",
            "Developed a GPT-powered analytics dashboard that answered stakeholder questions in natural language.",
          ],
        },
        {
          dates: "Feb 2022 – Jul 2022",
          title: "Data Scientist Intern",
          bullets: [
            "Prepared and cleaned time-series datasets for AI forecasting with pandas, NumPy and SQL, reaching ~95% data quality for training.",
          ],
        },
      ],
    },
  ],
  pt: [
    {
      company: "ToysReloved",
      location: "Berlim, Alemanha",
      blurb: "Empresa de comércio circular que torna a revenda de brinquedos mais eficiente com dados, automação e IA.",
      roles: [
        {
          dates: "jan/2026 – atual",
          title: "Data & Automation Engineer",
          bullets: [
            "Primeira contratação de dados da empresa: desenhou o schema no Supabase (PostgreSQL) e um projeto dbt em camadas Bronze/Silver/Gold com camada semântica certificada, migrando os dados do Bubble e de planilhas.",
            "Construiu um fluxo multiagente em produção com LangGraph no Google Cloud Run que precifica e classifica brinquedos de ponta a ponta — reescrito de n8n para código, 50% mais rápido e 30% melhor em qualidade.",
            "Encontrou uma falha silenciosa em que uma métrica de estoque envelhecido rodava sem erro mas retornava números errados; rastreou a um campo de data sobrescrevível reconciliando com o Shopify, e corrigiu.",
            "Mantém agentes do Claude Code em uso diário em produção: revisão de preços, revisão de itens antes da publicação, e um pipeline autocorretivo que rastreia erros no Slack até a causa raiz e abre um PR com a correção.",
          ],
        },
      ],
    },
    {
      company: "MyraMorph",
      location: "Remoto, Brasil",
      blurb: "Consultoria de soluções para infraestrutura predial mais eficiente e sustentável.",
      roles: [
        {
          dates: "ago/2025 – jan/2026",
          title: "Data Scientist and Engineer",
          bullets: [
            "Construiu e orquestrou pipelines de dados entre fontes heterogêneas, com validações e monitoramento para análises confiáveis.",
            "Desenvolveu fluxos de classificação, correspondência semântica e detecção de anomalias com modelos da OpenAI e Hugging Face.",
            "Contribuiu para uma melhoria de ~70% na qualidade dos dados e na prontidão para IA.",
          ],
        },
      ],
    },
    {
      company: "Grupo Orion",
      location: "Brasília, Brasil",
      blurb: "Cortex SaaS: plataforma de IoT e análise de dados para infraestrutura predial.",
      roles: [
        {
          dates: "mai/2023 – ago/2025",
          title: "Technology Manager / Technical Data Lead",
          bullets: [
            "Redesenhou um processo de rateio financeiro de 20 para 5 dias úteis, permitindo à liderança cortar 47% dos custos de cobertura de férias.",
            "Migrou as planilhas financeiras da empresa para um banco de dados e automatizou o DRE do CEO, reduzindo o trabalho de uma semana para 5 minutos.",
            "Combinou dados de acesso em tempo real com previsões de ML para otimizar a escala de limpeza de um cliente — R$30 mil/mês economizados, 70% de melhoria na qualidade do serviço.",
          ],
        },
        {
          dates: "jul/2022 – mai/2023",
          title: "Junior Data Scientist",
          bullets: [
            "Construiu pipelines de ETL em Python integrando plataformas de clientes via APIs REST e web scraping até o PostgreSQL no Azure, com validação automatizada.",
            "Desenvolveu um dashboard analítico com GPT que respondia perguntas de stakeholders em linguagem natural.",
          ],
        },
        {
          dates: "fev/2022 – jul/2022",
          title: "Data Scientist Intern",
          bullets: [
            "Preparou e limpou dados de séries temporais para previsão com pandas, NumPy e SQL, alcançando ~95% de qualidade para treinamento.",
          ],
        },
      ],
    },
  ],
};

const PROJECTS: Record<Lang, Project[]> = {
  en: [
    {
      title: "Bachelor's Thesis",
      description:
        "Evaluating gender and race biases in automatic facial recognition, using deep learning models (MTCNN, DLIB, RetinaFace, FaceNet, VGG-Face) and statistical methods including Bayesian inference and confusion matrices.",
      badges: ["Python", "Deep Learning", "Face Recognition", "Bayesian Inference"],
      logo: "unb",
      pdf: "https://drive.google.com/file/d/1UtUj4WKvnZO1hprYyg7CIQxG3R2u0w3e/preview",
    },
    {
      title: "Capstone Project — Google",
      description:
        "Bike-share analytics to convert casual riders into annual members, using behavior patterns and engagement metrics.",
      badges: ["Python", "Pandas", "Data Viz"],
      logo: "google",
      pdf: "https://drive.google.com/file/d/17KlHx4Rxe77Tt4yrg192HytM8Gb4s4KW/preview",
      github: "https://github.com/marinacsqueiroz/CyclistAnalysis",
    },
    {
      title: "Predictive Algorithms",
      description:
        "Forecasting building metrics (energy, water, maintenance) with ~85% accuracy to optimize resources and operations.",
      badges: ["Time Series", "FastAI", "scikit-learn", "Flask"],
      logo: "orion",
      pdf: "https://drive.google.com/file/d/1OCbpqZkQnJCHn_TDaaet8ueiCR6iKAqN/preview",
    },
  ],
  pt: [
    {
      title: "Trabalho de Conclusão de Curso",
      description:
        "Avaliação de viés de gênero e raça no reconhecimento facial automático, com modelos de deep learning (MTCNN, DLIB, RetinaFace, FaceNet, VGG-Face) e métodos estatísticos como inferência bayesiana e matrizes de confusão.",
      badges: ["Python", "Deep Learning", "Reconhecimento Facial", "Inferência Bayesiana"],
      logo: "unb",
      pdf: "https://drive.google.com/file/d/1UtUj4WKvnZO1hprYyg7CIQxG3R2u0w3e/preview",
    },
    {
      title: "Capstone — Google",
      description:
        "Análise de um programa de bicicletas compartilhadas para converter usuários casuais em assinantes anuais, usando padrões de comportamento e métricas de engajamento.",
      badges: ["Python", "Pandas", "Visualização de Dados"],
      logo: "google",
      pdf: "https://drive.google.com/file/d/17KlHx4Rxe77Tt4yrg192HytM8Gb4s4KW/preview",
      github: "https://github.com/marinacsqueiroz/CyclistAnalysis",
    },
    {
      title: "Algoritmos Preditivos",
      description:
        "Previsão de métricas prediais (energia, água, manutenção) com ~85% de acurácia para otimizar recursos e operações.",
      badges: ["Séries Temporais", "FastAI", "scikit-learn", "Flask"],
      logo: "orion",
      pdf: "https://drive.google.com/file/d/1OCbpqZkQnJCHn_TDaaet8ueiCR6iKAqN/preview",
    },
  ],
};

const content: Record<Lang, SiteContent> = {
  en: {
    nav: { experience: "Experience", projects: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "DATA & AUTOMATION ENGINEER · BERLIN, GERMANY",
      titleLine1: "From robots",
      titleLine2: "to",
      titleAccent: "data.",
      lede: "Mechatronics engineer who found her path in data. Today I design data architecture, build production AI agents and ship the pipelines that save teams real time and money — then stay until they work.",
      roleTag: "Forward Deployed Engineer",
      cta: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    },
    impact: {
      heading: "Impact, in numbers",
      stats: [
        { value: "90%", label: "faster reporting — 20 days to 2, ToysReloved" },
        { value: "+70%", label: "pricing & ID confidence, ToysReloved" },
        { value: "R$30k", label: "saved monthly on staff allocation, Grupo Orion" },
        { value: "75%", label: "faster financial allocation process, Grupo Orion" },
      ],
    },
    experience: {
      heading: "Work experience",
      intro: "4+ years, three companies, one thread: go where the team works, build what they need, stay until it runs in production.",
      employers: EMPLOYERS.en,
      more: "Show more",
      less: "Show less",
    },
    projects: {
      heading: "Projects",
      intro: "Academic and personal work that shaped how I think about data, fairness and forecasting.",
      items: PROJECTS.en,
      viewPdf: "Read it",
      openPdf: "Open PDF",
      openGithub: "GitHub",
    },
    stack: {
      heading: "Tools & background",
      groups: [
        { label: "Languages & AI", items: ["Python", "TypeScript", "LangGraph", "MCP", "OpenAI / Claude / Hugging Face APIs"] },
        { label: "Data", items: ["SQL", "dbt", "PostgreSQL (Supabase)", "Airbyte", "ETL/ELT", "Power BI"] },
        { label: "Backend & cloud", items: ["Flask", "FastAPI", "GCP Cloud Run", "Azure Functions", "Vercel", "n8n", "GitHub Actions"] },
        { label: "Frontend & ops", items: ["React", "Claude Code", "Linux (SSH, cron, pm2)", "Git"] },
      ],
      education: {
        heading: "Education",
        degree: "B.Eng. in Mechatronics, Robotics and Control and Automation Engineering",
        school: "Universidade de Brasília (UnB)",
        dates: "Feb 2016 – Sep 2022",
        note: "Degree recognized in Anabin (Germany).",
      },
      languages: { heading: "Languages", items: "Portuguese (native) · English (fluent) · German (basic)" },
    },
    footer: {
      heading: "Let's talk",
      cta: "Open to data, automation and forward-deployed engineering roles.",
      location: "Berlin, Germany",
      rights: "Marina Lucchesi",
    },
  },
  pt: {
    nav: { experience: "Experiência", projects: "Projetos", contact: "Contato" },
    hero: {
      eyebrow: "DATA & AUTOMATION ENGINEER · BERLIM, ALEMANHA",
      titleLine1: "Do robô",
      titleLine2: "ao",
      titleAccent: "dado.",
      lede: "Engenheira mecatrônica que encontrou seu caminho nos dados. Hoje desenho arquitetura de dados, construo agentes de IA em produção e entrego os pipelines que economizam tempo e dinheiro de verdade para os times — e fico até funcionarem.",
      roleTag: "Forward Deployed Engineer",
      cta: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub" },
    },
    impact: {
      heading: "Impacto, em números",
      stats: [
        { value: "90%", label: "mais rápido no relatório — de 20 para 2 dias, ToysReloved" },
        { value: "+70%", label: "confiança em precificação e identificação, ToysReloved" },
        { value: "R$30k", label: "economizados por mês na escala de equipe, Grupo Orion" },
        { value: "75%", label: "mais rápido no processo de rateio financeiro, Grupo Orion" },
      ],
    },
    experience: {
      heading: "Experiência profissional",
      intro: "Mais de 4 anos, três empresas, um fio condutor: ir até onde o time trabalha, construir o que falta e ficar até funcionar em produção.",
      employers: EMPLOYERS.pt,
      more: "Ver mais",
      less: "Ver menos",
    },
    projects: {
      heading: "Projetos",
      intro: "Trabalhos acadêmicos e pessoais que moldaram meu jeito de pensar sobre dados, equidade e previsão.",
      items: PROJECTS.pt,
      viewPdf: "Ler",
      openPdf: "Abrir PDF",
      openGithub: "GitHub",
    },
    stack: {
      heading: "Ferramentas e formação",
      groups: [
        { label: "Linguagens & IA", items: ["Python", "TypeScript", "LangGraph", "MCP", "APIs OpenAI / Claude / Hugging Face"] },
        { label: "Dados", items: ["SQL", "dbt", "PostgreSQL (Supabase)", "Airbyte", "ETL/ELT", "Power BI"] },
        { label: "Backend & nuvem", items: ["Flask", "FastAPI", "GCP Cloud Run", "Azure Functions", "Vercel", "n8n", "GitHub Actions"] },
        { label: "Frontend & operação", items: ["React", "Claude Code", "Linux (SSH, cron, pm2)", "Git"] },
      ],
      education: {
        heading: "Formação",
        degree: "Engenharia Mecatrônica, Robótica e Controle e Automação",
        school: "Universidade de Brasília (UnB)",
        dates: "fev/2016 – set/2022",
        note: "Diploma reconhecido no Anabin (Alemanha).",
      },
      languages: { heading: "Idiomas", items: "Português (nativo) · Inglês (fluente) · Alemão (básico)" },
    },
    footer: {
      heading: "Vamos conversar",
      cta: "Aberta a oportunidades em dados, automação e engenharia forward-deployed.",
      location: "Berlim, Alemanha",
      rights: "Marina Lucchesi",
    },
  },
};

export const EMAIL = "marinacslucchesi@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/marinacslucchesi/";
export const GITHUB = "https://github.com/marinacsqueiroz";

export function getContent(lang: Lang): SiteContent {
  return content[lang];
}
