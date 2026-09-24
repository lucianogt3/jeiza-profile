import { motion } from "framer-motion";
import { TrendingDown, FileCheck2, ShieldCheck } from "lucide-react";
import { resultsBlocks } from "../data/profile";
import { Card } from "./Card";
import { Badge } from "./Badge";

const icons = [TrendingDown, FileCheck2, ShieldCheck];

export function Results() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {resultsBlocks.map((b, idx) => {
        const Icon = icons[idx % icons.length];
        return (
          <motion.div
            key={b.kpi}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.25) }}
          >
            <Card className="p-6 h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Impacto</div>
                  <h3 className="mt-2 text-lg font-extrabold tracking-tight">{b.kpi}</h3>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon size={18} className="text-cyan-300" />
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">{b.desc}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {b.notes.map((n) => (
                  <Badge key={n}>{n}</Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
