import { motion } from "framer-motion";
import { ArrowDown, Download, Linkedin, MapPin, ShieldCheck } from "lucide-react";
import { highlights, profile } from "../data/profile";
import JeizaPhoto from "../assets/jeiza.jpg";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f7f8fa]">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b9d3cc] bg-white/80 px-3 py-1.5 text-xs font-bold text-[#153f39] shadow-sm">
            <ShieldCheck size={15}/> Auditoria • Conformidade • Qualidade
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl md:text-6xl">
            Jeiza da Silva <span className="text-[#1b675b]">Santos</span>
          </h1>
          <p className="mt-4 text-xl font-bold text-slate-700 sm:text-2xl">Enfermeira Auditora</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{profile.headline}</p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin size={17} className="text-[#1b675b]"/> {profile.location}</div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/assets/cv-jeiza.pdf" download="cv-jeiza.pdf" className="btn-primary btn-large"><Download size={18}/> Baixar currículo</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary btn-large"><Linkedin size={18}/> LinkedIn</a>
            <a href="#experiencia" className="btn-ghost btn-large"><ArrowDown size={18}/> Ver experiência</a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {highlights.map(item => (
              <div key={item.label} className="hero-stat">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <small>{item.detail}</small>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .97, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, delay: .08 }} className="relative z-10 mx-auto w-full max-w-md lg:max-w-none">
          <div className="portrait-shell">
            <div className="portrait-topline"><span>Perfil profissional</span><b>Auditoria em Saúde</b></div>
            <div className="portrait-frame">
              <img src={JeizaPhoto} alt="Jeiza da Silva Santos" className="h-full w-full object-cover" />
            </div>
            <div className="portrait-footer">
              <div><span>Foco</span><strong>Conformidade • Glosas • Qualidade</strong></div>
              <div className="portrait-mark">JS</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
