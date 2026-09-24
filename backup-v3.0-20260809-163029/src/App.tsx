import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { Card } from "./components/Card";
import { Charts } from "./components/Charts";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Results } from "./components/Results";
import { Certifications } from "./components/Certifications";
import { profile } from "./data/profile";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden">
      <Nav />
      <Hero />

      <Section
        id="sobre"
        title="Sobre"
        subtitle="Perfil com foco em auditoria, conformidade contratual e qualidade assistencial — visual premium e direto."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Resumo</div>
            <p className="mt-3 text-slate-200/90 leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                { t: "Auditoria de contas", d: "Análise técnica e documental com foco em conformidade e rastreabilidade" },
                { t: "Glosas & recursos", d: "Identificação de motivos, ajustes e negociação técnica com prestadores/operadoras" },
                { t: "Qualidade/SCIH", d: "Protocolos, segurança do paciente e melhoria contínua" },
              ].map((b) => (
                <div key={b.t} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-extrabold">{b.t}</div>
                  <div className="mt-2 text-xs text-slate-300 leading-relaxed">{b.d}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Métricas em destaque</div>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
                  8+
                </div>
                <div className="text-xs text-slate-300">anos com atuação em auditoria (2017–2025)</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                  4
                </div>
                <div className="text-xs text-slate-300">instituições-chave em auditoria (Rim, Encore, INCOR, Unique)</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  5
                </div>
                <div className="text-xs text-slate-300">referências técnicas (Tasy, Wareline, CBHPM, SIMPRO, BRASÍNDICE)</div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section
        id="resultados"
        title="Resultados & impacto"
        subtitle="Blocos visuais para destacar impacto em auditoria (sem inflar números — foco em entregas e método)."
      >
        <Results />
      </Section>

      <Section
        id="certificacoes"
        title="Certificações & MBAs"
        subtitle="Formações diretamente conectadas à auditoria, qualidade e gestão."
      >
        <Certifications />
      </Section>

      <Section
        id="impacto"
        title="Destaques visuais"
        subtitle="Gráficos e blocos para impacto visual imediato (ideal para primeira impressão)."
      >
        <Charts />
      </Section>

      <Section
        id="experiencia"
        title="Experiência"
        subtitle="Timeline moderna com animações, destacando auditoria, qualidade e conformidade."
      >
        <ExperienceTimeline />
      </Section>

      <Section
        id="competencias"
        title="Competências"
        subtitle="Barras e blocos de ferramentas/tabelas aplicadas à auditoria hospitalar."
      >
        <Skills />
      </Section>

      <Section
        id="formacao"
        title="Formação"
        subtitle="Formação acadêmica e especializações relevantes para auditoria, qualidade e gestão."
      >
        <Education />
      </Section>

      <Section
        id="contato"
        title="Contato"
        subtitle="Ações rápidas para e-mail, LinkedIn e download do currículo."
      >
        <Contact />
      </Section>

      <div className="pb-6" />
    </div>
  );
}
