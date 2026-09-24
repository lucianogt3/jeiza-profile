import { motion } from "framer-motion";
import { Cpu, ShieldCheck, ClipboardList, LineChart, Hospital } from "lucide-react";
import { skills } from "../data/profile";
import { Card } from "./Card";

const iconMap = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("scih") || n.includes("infecção")) return ShieldCheck;
  if (n.includes("tasy") || n.includes("wareline") || n.includes("sistema")) return Cpu;
  if (n.includes("glosa") || n.includes("conformidade") || n.includes("auditoria")) return ClipboardList;
  if (n.includes("análise") || n.includes("relat")) return LineChart;
  return Hospital;
};

export function Skills() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Competências</div>
        <div className="mt-4 grid gap-4">
          {skills.map((s, idx) => {
            const Icon = iconMap(s.name);
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.2) }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-slate-950/40">
                      <Icon size={18} className="text-cyan-300" />
                    </span>
                    <div className="font-bold">{s.name}</div>
                  </div>
                  <div className="text-xs text-slate-300">{s.level}%</div>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-slate-900/70 border border-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500/90 to-cyan-400/90"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Ferramentas & tabelas</div>
        <div className="mt-4 grid gap-3">
          {[
            { title: "Sistemas", items: ["Tasy", "Wareline"] },
            { title: "Tabelas", items: ["CBHPM", "SIMPRO", "BRASÍNDICE"] },
            { title: "Auditoria", items: ["Preventiva", "Concorrente", "Retrospectiva", "Analítica"] },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-extrabold">{b.title}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {b.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-300 leading-relaxed">
          Tudo aqui é ajustável (títulos, níveis e foco). Se quiser, eu deixo 100% idêntico ao seu modelo
          “projeto premium” e adiciono seções como <strong className="text-slate-100">Certificações</strong>,
          <strong className="text-slate-100"> Resultados</strong> e <strong className="text-slate-100">Portfólio</strong>.
        </div>
      </Card>
    </div>
  );
}
