import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experience } from "../data/profile";
import { Card } from "./Card";
import { Badge } from "./Badge";

export function ExperienceTimeline() {
  return (
    <div className="grid gap-4">
      {experience.map((e, idx) => (
        <motion.div
          key={e.org + idx}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: Math.min(idx * 0.05, 0.25) }}
        >
          <Card className="p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-lg font-extrabold tracking-tight">{e.org}</h3>
                <div className="mt-1 text-sm text-slate-300 font-semibold">{e.role}</div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Calendar size={14} /> {e.period}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <MapPin size={14} /> {e.place}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Briefcase size={14} /> Auditoria
                </span>
              </div>
            </div>

            <ul className="mt-4 grid gap-2 text-sm text-slate-200/90 leading-relaxed">
              {e.bullets.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300/90 shadow-[0_0_0_6px_rgba(34,211,238,0.12)]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {e.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
