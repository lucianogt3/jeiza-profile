export type Experience = {
  org: string;
  role: string;
  place: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export type Education = {
  title: string;
  org: string;
  period: string;
};

export const profile = {
  name: "Jeiza S. Santos",
  title:
    "Enfermeira Auditora • Auditoria de Convênios, Preventiva e Concorrente • Gestão Hospitalar • SCIH • Qualidade e Acreditação",
  location: "Goiânia, Goiás — Brasil",
  email: "jeizadasilvasantos@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeiza-s-santos-509090179/",
  summary:
    "Enfermeira Auditora com experiência sólida em análise de contas hospitalares, auditorias preventivas, concorrentes e retrospectivas, mediação técnica com auditorias externas e foco em redução de glosas e conformidade contratual. Domínio dos sistemas Tasy e Wareline e das tabelas CBHPM, SIMPRO e BRASÍNDICE.",
};

export const skills = [
  { name: "Auditoria hospitalar", level: 95 },
  { name: "Auditoria de convênios", level: 92 },
  { name: "Conformidade & contratos", level: 90 },
  { name: "Redução de glosas", level: 88 },
  { name: "SCIH / Controle de Infecção", level: 85 },
  { name: "Qualidade & Acreditação", level: 84 },
  { name: "Gestão hospitalar", level: 82 },
  { name: "Análise (dados) & relatórios", level: 78 },
];

export const experience: Experience[] = [
  {
    org: "Hospital Unique",
    role: "Enfermeira Auditora",
    place: "Goiânia/GO",
    period: "Jul/2024 — Atual",
    bullets: [
      "Gestão e execução de auditoria retrospectiva interna, com foco em preparação e conformidade com operadoras.",
      "Padronização de fluxos de análise documental e conformidade técnica.",
      "Mediação técnica com auditorias externas visando redução de glosas e preservação financeira."
    ],
    tags: ["Retrospectiva", "Conformidade", "Glosas"],
  },
  {
    org: "Grupo Fácil (IPASGO Saúde)",
    role: "Enfermeira Auditora",
    place: "Goiânia/GO",
    period: "Jul/2024 — Dez/2025",
    bullets: [
      "Colaboração e implantação do processo de auditoria retrospectiva intra-hospitalar junto à rede de prestadores.",
      "Estruturação e padronização de fluxos e conformidade técnica.",
      "Interface técnica operadora ↔ instituições com foco em mitigação de perdas."
    ],
    tags: ["Operadora", "Padronização", "Mitigação"],
  },
  {
    org: "Hospital do Rim",
    role: "Enfermeira Auditora",
    place: "Goiânia/GO",
    period: "Mar/2022 — Jul/2024",
    bullets: [
      "Auditoria preventiva/operacional: correção precoce de inconformidades e otimização de recursos.",
      "Auditoria concorrente à beira leito: adesão a protocolos e melhores práticas.",
      "Auditoria retrospectiva/analítica: revisão de contas, codificação e análise de tendências de glosas."
    ],
    tags: ["Preventiva", "Concorrente", "Analítica"],
  },
  {
    org: "Hospital Encore",
    role: "Enfermeira Auditora",
    place: "Aparecida de Goiânia/GO",
    period: "Mai/2018 — Mar/2022",
    bullets: [
      "Coordenação de auditoria interna e monitoramento de resultados ao faturamento.",
      "Auditorias em hemodinâmica e alta complexidade, garantindo conformidade e segurança.",
      "Educação continuada, feedbacks e participação em comitês de melhoria de qualidade."
    ],
    tags: ["Hemodinâmica", "Coordenação", "Qualidade"],
  },
  {
    org: "INCOR — Hospital e Maternidade Nossa Senhora Aparecida",
    role: "Coordenadora de Enfermagem Hemodinâmica / Auditora Preventiva",
    place: "Caldas Novas/GO",
    period: "Jan/2017 — Mar/2018",
    bullets: [
      "Gestão híbrida (técnica, administrativa e auditoria) em alta complexidade.",
      "Auditoria especializada em OPME e revisão de boletins cirúrgicos.",
      "Gestão de suprimentos e interface com faturamento para eficiência do ciclo de cobrança."
    ],
    tags: ["OPME", "Gestão", "Protocolos"],
  },
];

export const education: Education[] = [
  { title: "MBA em Gestão Hospitalar", org: "Faculdade ITH", period: "2024 — 2025" },
  { title: "MBA em Qualidade e Acreditação em Saúde", org: "Faculdade ITH", period: "2024 — 2025" },
  { title: "Auditoria em Serviços de Saúde", org: "CGESP", period: "2016 — 2018" },
  { title: "SCIH — Serviço de Controle de Infecção Hospitalar", org: "CGESP", period: "2016 — 2018" },
  { title: "Bacharel em Enfermagem", org: "Universidade Salgado de Oliveira", period: "—" },
];


export const certifications = [
  { title: "Auditoria em Serviços de Saúde", org: "CGESP", year: "2016–2018" },
  { title: "SCIH — Controle de Infecção Hospitalar", org: "CGESP", year: "2016–2018" },
  { title: "MBA em Gestão Hospitalar", org: "Faculdade ITH", year: "2024–2025" },
  { title: "MBA em Qualidade e Acreditação em Saúde", org: "Faculdade ITH", year: "2024–2025" },
];

export const resultsBlocks = [
  {
    kpi: "Redução de glosas",
    desc: "Atuação preventiva e corretiva na conformidade documental, codificação e negociação técnica.",
    notes: ["mapa de motivos", "planos de ação", "padronização de evidências"],
  },
  {
    kpi: "Conformidade contratual",
    desc: "Revisão técnica e alinhamento com regras das operadoras antes do envio, reduzindo retrabalho.",
    notes: ["checklists", "auditoria por amostragem", "linha de cuidado"],
  },
  {
    kpi: "Qualidade & SCIH",
    desc: "Apoio a protocolos, melhoria contínua e segurança do paciente com base em evidências.",
    notes: ["indicadores", "comissões", "educação continuada"],
  },
];
