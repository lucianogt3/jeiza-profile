import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck, Sparkles, TrendingDown, GraduationCap, Download } from "lucide-react";
import { profile } from "../data/profile";
import { Card } from "./Card";
import { Badge } from "./Badge";
import JeizaPhoto from "../assets/jeiza.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.6 } }),
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* aura */}
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-52 right-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-emerald-400/25 to-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 md:pt-16 md:pb-10">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-7">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={0.05}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(52,211,153,0.18)]" />
              Auditoria • Convênios • SCIH • Qualidade
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              custom={0.12}
              variants={fadeUp}
              className="mt-4 text-4xl md:text-6xl font-black tracking-tight leading-[1.02]"
            >
              {profile.name}
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
                Enfermeira Auditora
              </span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={0.2}
              variants={fadeUp}
              className="mt-4 max-w-2xl text-slate-300 leading-relaxed"
            >
              {profile.title}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0.28}
              variants={fadeUp}
              className="mt-5 flex flex-wrap gap-2"
            >
              <Badge>Tasy</Badge>
              <Badge>Wareline</Badge>
              <Badge>CBHPM</Badge>
              <Badge>SIMPRO</Badge>
              <Badge>BRASÍNDICE</Badge>
              <Badge>Redução de glosas</Badge>
              <Badge>Conformidade</Badge>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0.35}
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-violet-500/90 to-cyan-400/90 px-5 py-3 text-sm font-black text-slate-950 hover:brightness-110 transition"
              >
                <Sparkles size={18} /> Contato
              </a>
              <a
                href="#experiencia"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10 transition"
              >
                <ArrowDown size={18} /> Ver experiência
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0.44}
              variants={fadeUp}
              className="mt-8 grid gap-3 sm:grid-cols-3"
            >
              <Card className="p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Especialidade</div>
                <div className="mt-2 text-sm font-bold">Auditoria hospitalar</div>
                <div className="mt-2 text-xs text-slate-300">Preventiva • Concorrente • Retrospectiva • Analítica</div>
              </Card>
              <Card className="p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Resultado</div>
                <div className="mt-2 text-sm font-bold">Redução de glosas</div>
                <div className="mt-2 text-xs text-slate-300">Conformidade contratual e preservação financeira</div>
              </Card>
              <Card className="p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Base</div>
                <div className="mt-2 text-sm font-bold">Qualidade & SCIH</div>
                <div className="mt-2 text-xs text-slate-300">Protocolos, segurança do paciente e melhoria contínua</div>
              </Card>
            </motion.div>
          </div>

          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="floaty"
            >
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-violet-500/40 to-cyan-400/40 blur-2xl" />
                <img
                  src={JeizaPhoto}
                  alt="Jeiza S. Santos"
                  className="relative rounded-[28px] border border-white/20 shadow-2xl object-cover w-full aspect-[4/5] md:aspect-[1/1]"
                />
                <div className="relative mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <GraduationCap size={16} className="text-violet-300" />
                    Bacharel em Enfermagem • 2011–2016
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Card className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-extrabold tracking-tight">{profile.location}</div>
                      <div className="mt-1 text-xs text-slate-300">Auditoria de contas, conformidade e qualidade</div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 border border-white/10">
                      <ShieldCheck size={18} className="text-cyan-300" />
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <TrendingDown size={16} className="text-emerald-300" /> Estratégia
                      </div>
                      <div className="mt-2 text-sm font-bold">Menos glosas, mais conformidade</div>
                      <div className="mt-1 text-xs text-slate-300">
                        Correção preventiva, documentação robusta e negociação técnica com operadoras.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs text-slate-300">Resumo</div>
                      <div className="mt-2 text-sm text-slate-200 leading-relaxed">
                        {profile.summary}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <a
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold hover:bg-white/10 transition text-center"
                        href={`mailto:${profile.email}`}
                      >
                        E-mail
                      </a>
                      <a
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-violet-500/90 to-cyan-400/90 px-4 py-3 text-sm font-black text-slate-950 hover:brightness-110 transition text-center"
                        href="/assets/cv-jeiza.pdf"
                        download="cv-jeiza.pdf"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Download size={16} /> Baixar CV
                      </a>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}