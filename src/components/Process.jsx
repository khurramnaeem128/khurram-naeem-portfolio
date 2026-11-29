
import { motion } from "framer-motion";
import {
  MessageSquare,
  Palette,
  Code2,
  Rocket,
  ArrowDown,
} from "lucide-react";

import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { site } from "../data/site";

const stepIcons = [
  MessageSquare,
  Palette,
  Code2,
  Rocket,
];

export default function Process() {
  return (
    <section className="relative overflow-hidden py-20 md:py-24">
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[var(--accent)]/5 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          tag="My Process"
          title="How we'll work together"
          text="A simple and transparent process that takes your idea from the first conversation to a finished solution."
        />

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting Line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-[var(--accent)]/10 via-[var(--accent)]/60 to-[var(--accent2)]/10 lg:block" />

          {site.steps.map((step, index) => {
            const Icon = stepIcons[index] || Code2;

            return (
              <Reveal key={step.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/50"
                >
                  {/* Number and Icon */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 font-head text-lg font-extrabold text-[var(--accent)] transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--on)]">
                      0{index + 1}
                    </div>

                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-110">
                      <Icon size={22} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mt-7 font-head text-xl font-bold text-[var(--ink)]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {step.description}
                  </p>

                  {/* Bottom Label */}
                  <div className="mt-7 flex items-center justify-between border-t border-[var(--line)] pt-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Step {index + 1}
                    </span>

                    <ArrowDown
                      size={17}
                      className="text-[var(--accent)] transition-transform duration-300 group-hover:translate-y-1"
                    />
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
