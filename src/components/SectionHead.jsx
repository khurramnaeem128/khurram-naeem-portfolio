
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function SectionHead({ tag, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      {/* Section Tag */}
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
        <Sparkles size={14} />
        {tag}
      </div>

      {/* Heading */}
      <h2 className="font-head text-3xl font-extrabold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {/* Description */}
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
        {text}
      </p>

      {/* Accent Line */}
      <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)]" />
    </motion.div>
  );
}
