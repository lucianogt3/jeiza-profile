import { motion } from "framer-motion";

interface Props {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Section({ id, title, subtitle, children }: Props) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-12 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 max-w-3xl text-sm md:text-base text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className="mt-7">{children}</div>
      </motion.div>
    </section>
  );
}
