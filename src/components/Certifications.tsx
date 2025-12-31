import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "../data/profile";
import { Card } from "./Card";

export function Certifications() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {certifications.map((c, idx) => (
        <motion.div
          key={c.title + idx}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
        >
          <Card className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold tracking-tight">{c.title}</div>
                <div className="mt-1 text-sm text-slate-300">{c.org}</div>
                <div className="mt-3 text-xs text-slate-400">{c.year}</div>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                <Award size={18} className="text-violet-300" />
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
