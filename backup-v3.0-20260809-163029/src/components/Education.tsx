import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/profile";
import { Card } from "./Card";

export function Education() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {education.map((e, idx) => (
        <motion.div
          key={e.title + idx}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
        >
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold tracking-tight">{e.title}</div>
                <div className="mt-1 text-sm text-slate-300">{e.org}</div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
                <GraduationCap size={18} className="text-violet-300" />
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-400">{e.period}</div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
