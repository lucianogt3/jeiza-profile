import { CheckCircle2, FileSearch2, HeartHandshake, ShieldCheck } from "lucide-react";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { PracticeAreas } from "./components/PracticeAreas";
import { Section } from "./components/Section";
import { Skills } from "./components/Skills";
import { profile } from "./data/profile";

const principles = [
  { icon: FileSearch2, title: "Análise criteriosa", text: "Leitura técnica, documental e contratual com rastreabilidade do processo." },
  { icon: CheckCircle2, title: "Conformidade", text: "Aderência a regras, protocolos e registros necessários ao ciclo da conta." },
  { icon: HeartHandshake, title: "Interface colaborativa", text: "Comunicação entre assistência, auditoria, faturamento e operadoras." },
  { icon: ShieldCheck, title: "Qualidade", text: "Melhoria contínua com atenção à segurança do paciente e eficiência operacional." },
];

export default function App() {
  return <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
    <Nav />
    <Hero />

    <Section id="sobre" eyebrow="PERFIL" title="Auditoria com visão assistencial e financeira." subtitle="Experiência construída na interface entre qualidade do cuidado, conformidade documental e sustentabilidade do ciclo da conta hospitalar.">
      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <article className="content-card p-6 sm:p-8"><p className="text-base leading-8 text-slate-600 sm:text-lg">{profile.summary}</p></article>
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map(({icon: Icon, title, text}) => <article key={title} className="principle-card"><span><Icon size={18}/></span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </Section>

    <Section id="atuacao" eyebrow="ÁREAS DE ATUAÇÃO" title="Competências aplicadas à auditoria hospitalar." subtitle="Uma visão objetiva das frentes em que Jeiza atua e dos contextos que compõem sua trajetória profissional.">
      <PracticeAreas />
    </Section>

    <Section id="experiencia" eyebrow="TRAJETÓRIA" title="Experiência profissional." subtitle="Atuação em instituições hospitalares e operadora, com evolução de responsabilidades em auditoria, hemodinâmica, qualidade e gestão.">
      <ExperienceTimeline />
    </Section>

    <Section id="competencias" eyebrow="FERRAMENTAS" title="Sistemas, tabelas e conhecimentos técnicos." subtitle="Sem percentuais subjetivos: somente ferramentas e temas efetivamente presentes na experiência profissional.">
      <Skills />
    </Section>

    <Section id="formacao" eyebrow="FORMAÇÃO" title="Formação e aperfeiçoamento profissional." subtitle="Graduação, especializações, MBAs e cursos conectados à auditoria, qualidade e gestão em saúde.">
      <Education />
    </Section>

    <Section id="contato" eyebrow="CONEXÃO" title="Contato profissional.">
      <Contact />
    </Section>

    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-7 text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Auditoria Hospitalar • Goiânia/GO</span>
      </div>
    </footer>
  </div>;
}
