import { AnimatePresence, motion } from "framer-motion";
import { Download, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";

const links = [
  ["sobre", "Sobre"],
  ["atuacao", "Atuação"],
  ["experiencia", "Experiência"],
  ["competencias", "Competências"],
  ["formacao", "Formação"],
  ["contato", "Contato"],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#f7f8fa]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Ir ao início">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#153f39] text-sm font-black tracking-tight text-white shadow-card">JS</span>
          <span className="hidden sm:block">
            <strong className="block text-sm text-slate-950">{profile.shortName}</strong>
            <small className="block text-[11px] font-medium text-slate-500">{profile.role}</small>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className="nav-link">{label}</a>)}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary"><Linkedin size={16}/> LinkedIn</a>
          <a href="/assets/cv-jeiza.pdf" download="cv-jeiza.pdf" className="btn-primary"><Download size={16}/> Currículo</a>
        </div>

        <button onClick={() => setOpen(v => !v)} className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-900 md:hidden" aria-label="Abrir menu">
          {open ? <X size={20}/> : <Menu size={20}/>} 
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-slate-200 bg-white md:hidden">
            <div className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
              {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">{label}</a>)}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary justify-center"><Linkedin size={16}/> LinkedIn</a>
                <a href="/assets/cv-jeiza.pdf" download="cv-jeiza.pdf" className="btn-primary justify-center"><Download size={16}/> Currículo</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
