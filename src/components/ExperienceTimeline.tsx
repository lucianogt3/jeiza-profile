import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { experience } from "../data/profile";

export function ExperienceTimeline() {
  return <div className="relative grid gap-5 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-slate-200 md:before:left-[21px]">
    {experience.map((item, index) => (
      <motion.article key={`${item.org}-${item.period}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: Math.min(index * .04, .18) }} className="relative pl-12 md:pl-16">
        <span className="timeline-dot">{index + 1}</span>
        <div className="experience-card">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="experience-role">{item.role}</span>
              <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950">{item.org}</h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
              <span className="meta-pill"><CalendarDays size={14}/> {item.period}</span>
              <span className="meta-pill"><MapPin size={14}/> {item.place}</span>
            </div>
          </div>
          <ul className="mt-5 grid gap-2.5 text-sm leading-6 text-slate-600">
            {item.bullets.map(bullet => <li key={bullet} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#d49a60]"/><span>{bullet}</span></li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
        </div>
      </motion.article>
    ))}
  </div>;
}
