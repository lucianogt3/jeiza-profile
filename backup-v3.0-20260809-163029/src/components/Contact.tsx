import { Mail, Linkedin, Download } from "lucide-react";
import { profile } from "../data/profile";
import { Card } from "./Card";

export function Contact() {
  return (
    <Card className="p-6 md:p-7">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Contato</div>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight">Vamos conversar</h3>
          <p className="mt-3 text-slate-300 leading-relaxed max-w-xl">
            Auditoria hospitalar, qualidade/SCIH, conformidade e eficiência no ciclo da conta —
            com foco em reduzir perdas e apoiar a segurança do paciente.
          </p>

          <div className="mt-5 grid gap-3">
            <a
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition"
              href={`mailto:${profile.email}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-slate-950/40">
                <Mail size={18} className="text-cyan-300" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-bold">E-mail</div>
                <div className="text-xs text-slate-300 truncate">{profile.email}</div>
              </div>
            </a>

            <a
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-slate-950/40">
                <Linkedin size={18} className="text-violet-300" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-bold">LinkedIn</div>
                <div className="text-xs text-slate-300 truncate">Abrir perfil</div>
              </div>
            </a>

            {/* ✅ CV (estático no Nginx) */}
            <a
              className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-violet-500/90 to-cyan-400/90 px-4 py-3 text-slate-950 font-black hover:brightness-110 transition"
              href="/assets/cv-jeiza.pdf"
              download="cv-jeiza.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/25">
                <Download size={18} />
              </span>
              <div className="min-w-0">
                <div className="text-sm">Baixar currículo</div>
                <div className="text-xs opacity-80">PDF</div>
              </div>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-cyan-400/10 p-6">
          <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Assinatura</div>
          <div className="mt-3 text-lg font-extrabold">{profile.name}</div>
          <div className="mt-2 text-sm text-slate-200/90">{profile.location}</div>

          <div className="mt-6 text-sm text-slate-200/80 leading-relaxed">
            “Paixão por promover excelência em cuidados de saúde e impulsionar melhorias contínuas nos processos clínicos.”
          </div>

          <div className="mt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} • Página moderna em React + Tailwind + animações.
          </div>
        </div>
      </div>
    </Card>
  );
}