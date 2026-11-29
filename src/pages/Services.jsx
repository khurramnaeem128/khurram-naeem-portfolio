
import { motion } from "framer-motion";
import {
  Code2,
  Bot,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import ServicesGrid from "../components/ServicesGrid";
import Process from "../components/Process";
import CTA from "../components/CTA";

const highlights = [
  {
    number: "01",
    title: "AI Automation",
    description:
      "AI-powered assistants, intelligent agents and automated workflows that simplify repetitive tasks.",
    Icon: Bot,
    label: "AI & Automation",
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description:
      "Modern web applications with responsive React interfaces, backend APIs and database integration.",
    Icon: Code2,
    label: "Web Development",
  },
  {
    number: "03",
    title: "Workflow Integration",
    description:
      "Connect applications, APIs and business tools to create efficient, connected digital workflows.",
    Icon: Workflow,
    label: "Automation",
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services & Expertise"
        text="I develop intelligent AI solutions, automate business workflows and build modern full-stack web applications."
      />

      {/* Services Introduction */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[var(--accent2)]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                What I do
              </span>

              <h2 className="mt-4 font-head text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Building smarter solutions through{" "}
                <span className="text-[var(--accent)]">
                  code and automation.
                </span>
              </h2>
            </div>

            <p className="leading-8 text-[var(--muted)]">
              I combine software development, Python, AI integrations and
              workflow automation to create practical digital solutions.
              My focus is on building applications that work efficiently,
              solve real problems and deliver a better user experience.
            </p>
          </div>

          {/* Core Expertise */}
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.Icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 transition-colors duration-300 hover:border-[var(--accent)]/60"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--accent)]/5 blur-3xl transition-all group-hover:bg-[var(--accent)]/15" />

                  <div className="relative flex items-center justify-between">
                    <div className="grid h-13 w-13 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--bg)] text-[var(--accent)]">
                      <Icon size={25} />
                    </div>

                    <span className="font-head text-2xl font-extrabold text-[var(--line)] group-hover:text-[var(--accent)]">
                      {item.number}
                    </span>
                  </div>

                  <span className="relative mt-7 inline-block text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                    {item.label}
                  </span>

                  <h3 className="relative mt-2 font-head text-xl font-extrabold text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="relative mt-6 flex items-center justify-end border-t border-[var(--line)] pt-4">
                    <ArrowUpRight
                      size={19}
                      className="text-[var(--muted)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Services */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Technical Capabilities
            </span>

            <h2 className="mt-3 font-head text-3xl font-extrabold sm:text-4xl">
              What I Can Build
            </h2>

            <p className="mt-4 leading-7 text-[var(--muted)]">
              From AI-powered applications to complete web solutions,
              explore my development and automation capabilities.
            </p>
          </div>

          <ServicesGrid />
        </div>
      </section>

      {/* Development Process */}
      <Process />

      {/* Contact */}
      <CTA />
    </>
  );
}
