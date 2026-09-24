export type Experience = {
  org: string;
  role: string;
  place: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export const profile = {
  name: "Jeiza da Silva Santos",
  shortName: "Jeiza Santos",
  role: "Enfermeira Auditora",
  headline: "Auditoria hospitalar, convênios, conformidade, glosas, qualidade e gestão em saúde.",
  location: "Goiânia, Goiás — Brasil",
  email: "jeizadasilvasantos@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeiza-s-santos-509090179/",
  site: "https://jeiza.nursetec.com.br",
  summary:
    "Enfermeira Auditora com trajetória em auditoria preventiva, concorrente, retrospectiva e analítica, atuando na conformidade de contas hospitalares, análise de glosas, interface com operadoras e melhoria dos processos assistenciais e administrativos. Experiência complementar em hemodinâmica, OPME, SCIH, qualidade e gestão hospitalar.",
};

export const highlights = [
  { label: "Atuação", value: "Auditoria hospitalar", detail: "Preventiva • Concorrente • Retrospectiva • Analítica" },
  { label: "Especialidade", value: "Convênios & glosas", detail: "Conformidade técnica, documental e contratual" },
  { label: "Experiência complementar", value: "Qualidade & SCIH", detail: "Protocolos, segurança e melhoria contínua" },
];

export const practiceAreas = [
  {
    title: "Auditoria de contas hospitalares",
    text: "Análise técnica e documental de contas, registros assistenciais, codificação, materiais, medicamentos e conformidade antes do faturamento.",
  },
  {
    title: "Convênios, glosas e recursos",
    text: "Identificação de causas de glosa, alinhamento com regras contratuais e mediação técnica com operadoras e prestadores.",
  },
  {
    title: "Auditoria preventiva e concorrente",
    text: "Atuação durante a jornada assistencial para identificar inconformidades precocemente e apoiar a aderência aos protocolos.",
  },
  {
    title: "Qualidade, SCIH e segurança",
    text: "Participação em processos de melhoria contínua, educação permanente, comissões e rotinas de qualidade e segurança do paciente.",
  },
  {
    title: "Hemodinâmica e OPME",
    text: "Experiência com procedimentos de alta complexidade, materiais especiais, boletins cirúrgicos e conformidade de hemodinâmica.",
  },
  {
    title: "Gestão hospitalar",
    text: "Integração entre assistência, auditoria, faturamento, suprimentos e gestão para organizar fluxos e reduzir retrabalho.",
  },
];

export const tools = [
  { group: "Sistemas", items: ["Tasy", "Wareline"] },
  { group: "Tabelas", items: ["CBHPM", "SIMPRO", "BRASÍNDICE"] },
  { group: "Auditoria", items: ["Preventiva", "Concorrente", "Retrospectiva", "Analítica"] },
  { group: "Temas", items: ["Glosas", "OPME", "Hemodinâmica", "SCIH", "Qualidade"] },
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
      "Mediação técnica com auditorias externas visando redução de glosas e preservação financeira.",
    ],
    tags: ["Retrospectiva", "Conformidade", "Glosas"],
  },
  {
    org: "Grupo Fácil (IPASGO Saúde)",
    role: "Enfermeira Auditora",
    place: "Goiânia/GO",
    period: "Jul/2024 — Dez/2025",
    bullets: [
      "Colaboração na implantação do processo de auditoria retrospectiva intra-hospitalar junto à rede de prestadores.",
      "Estruturação e padronização de fluxos e conformidade técnica.",
      "Interface técnica operadora ↔ instituições com foco em mitigação de perdas.",
    ],
    tags: ["Operadora", "Padronização", "Conformidade"],
  },
  {
    org: "Hospital do Rim",
    role: "Enfermeira Auditora",
    place: "Goiânia/GO",
    period: "Mar/2022 — Jul/2024",
    bullets: [
      "Auditoria preventiva e operacional para correção precoce de inconformidades e otimização de recursos.",
      "Auditoria concorrente com foco em adesão a protocolos e melhores práticas.",
      "Auditoria retrospectiva e analítica de contas, codificação e tendências de glosas.",
    ],
    tags: ["Preventiva", "Concorrente", "Analítica"],
  },
  {
    org: "Hospital Encore",
    role: "Enfermeira Auditora",
    place: "Aparecida de Goiânia/GO",
    period: "Mai/2018 — Mar/2022",
    bullets: [
      "Auditoria interna e acompanhamento de resultados junto ao faturamento.",
      "Auditorias em hemodinâmica e procedimentos de alta complexidade.",
      "Educação continuada, feedbacks e participação em comitês de melhoria da qualidade.",
    ],
    tags: ["Hemodinâmica", "Auditoria", "Qualidade"],
  },
  {
    org: "INCOR — Hospital e Maternidade Nossa Senhora Aparecida",
    role: "Coordenadora de Enfermagem Hemodinâmica / Auditora Preventiva",
    place: "Caldas Novas/GO",
    period: "Jan/2017 — Mar/2018",
    bullets: [
      "Atuação integrada entre coordenação assistencial, gestão administrativa e auditoria em alta complexidade.",
      "Auditoria especializada em OPME e revisão de registros e boletins cirúrgicos.",
      "Gestão de recursos e interface com faturamento para eficiência do ciclo da conta.",
    ],
    tags: ["OPME", "Hemodinâmica", "Gestão"],
  },
];

export const education = [
  { title: "MBA em Gestão Hospitalar", org: "Faculdade ITH", period: "2024 — 2025" },
  { title: "MBA em Qualidade e Acreditação em Saúde", org: "Faculdade ITH", period: "2024 — 2025" },
  { title: "Auditoria em Serviços de Saúde", org: "CGESP", period: "2016 — 2018" },
  { title: "SCIH — Serviço de Controle de Infecção Hospitalar", org: "CGESP", period: "2016 — 2018" },
  { title: "Bacharel em Enfermagem", org: "Universidade Salgado de Oliveira", period: "Concluído" },
];

export const certifications = [
  "Cálculo de tabela CBHPM",
  "Rol ANS e TUSS",
  "SIMPRO e BRASÍNDICE — medicamentos",
  "Introdução à auditoria de contas hospitalares e diminuição de glosas",
  "Introdução ao faturamento na área da saúde",
  "Principais códigos de glosas e recursos",
];
