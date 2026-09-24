import { motion } from "framer-motion";
import { Activity, Building2, FileCheck2, HeartPulse, ReceiptText, ShieldCheck } from "lucide-react";
import { practiceAreas } from "../data/profile";

const icons = [FileCheck2, ReceiptText, Activity, ShieldCheck, HeartPulse, Building2];

export function PracticeAreas() {
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {practiceAreas.map((item, index) => {
      const Icon = icons[index % icons.length];
      return <motion.article key={item.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .45, delay: Math.min(index * .04, .2) }} className="feature-card">
        <span className="feature-icon"><Icon size={20}/></span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </motion.article>
    })}
  </div>;
}
