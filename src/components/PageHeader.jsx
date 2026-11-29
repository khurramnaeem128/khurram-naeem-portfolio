
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function PageHeader({ title, text }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--line)] bg-[var(--surface)] py-20 text-center md:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 -bottom-32 -z-10 h-80 w-80 rounded-full bg-[var(--accent2)]/10 blur-[110px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]/30" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl px-5 sm:px-8"
      >
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]"
        >
          <Sparkles size={14} />
          Explore
        </motion.div>

        {/* Page Title */}
        <h1 className="font-head text-4xl font-extrabold leading-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
          {title}
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          {text}
        </p>

        {/* Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 72 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)]"
        />
      </motion.div>
    </section>
  );
}
