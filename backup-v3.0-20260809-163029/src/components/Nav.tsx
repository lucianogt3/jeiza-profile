import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Download, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { profile } from "../data/profile";

const links = [
  { id: "sobre", label: "Sobre" },
  { id: "resultados", label: "Resultados" },
  { id: "certificacoes", label: "Certificações" },
  { id: "impacto", label: "Gráficos" },
  { id: "experiencia", label: "Experiência" },
  { id: "competencias", label: "Competências" },
  { id: "formacao", label: "Formação" },
  { id: "contato", label: "Contato" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const items = useMemo(() => links, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="group inline-flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/90 to-violet-500/90 text-slate-950 font-black shadow-glow">
            JS
          </div>
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight">{profile.name}</div>
            <div className="text-xs text-slate-300">Enfermeira Auditora</div>
          </div>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {items.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10 transition"
            href={`mailto:${profile.email}`}
          >
            <Mail size={16} /> E-mail
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10 transition"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          {/* ✅ CORREÇÃO AQUI: Tag única e fechada corretamente */}
          <a
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-violet-500/90 to-cyan-400/90 px-3 py-2 text-sm font-black text-slate-950 hover:brightness-110 transition"
            href="/assets/cv-jeiza.pdf"
            download="cv-jeiza.pdf"
          >
            <Download size={16} /> CV
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 transition"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-white/10"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 grid gap-2">
              {items.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5 transition"
                >
                  {l.label}
                </a>
              ))}
              <div className="grid grid-cols-1 gap-2 pt-2">
                <a className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10 transition"
                   href={`mailto:${profile.email}`}>
                  <span className="inline-flex items-center gap-2"><Mail size={16}/> {profile.email}</span>
                </a>
                <a className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10 transition"
                   href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="inline-flex items-center gap-2"><Linkedin size={16}/> LinkedIn</span>
                </a>
                <a
                  className="rounded-xl bg-gradient-to-br from-violet-500/90 to-cyan-400/90 px-3 py-2 text-sm font-black text-slate-950 hover:brightness-110 transition"
                  href="/assets/cv-jeiza.pdf"
                  download="cv-jeiza.pdf"
                >
                  <span className="inline-flex items-center gap-2"><Download size={16}/> Baixar CV</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}