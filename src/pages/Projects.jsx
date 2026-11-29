
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import ProjectsGrid from "../components/ProjectsGrid";
import CTA from "../components/CTA";

export default function Projects() {
  return (
    <>
      <PageHeader
        title="My Projects"
        text="A selection of web applications, AI automation workflows and software projects built using modern technologies."
      />

      {/* Projects Introduction */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                My Work
              </span>

              <h2 className="mt-4 font-head text-3xl font-extrabold leading-tight sm:text-4xl">
                Turning ideas into practical digital solutions.
              </h2>
            </div>

            <p className="leading-8 text-[var(--muted)]">
              From full-stack web applications to AI-powered automation, each
              project reflects my work with modern development tools,
              programming technologies and real-world problem solving.
            </p>
          </div>

          {/* Project Highlights */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                value: "Web",
                label: "Development",
              },
              {
                value: "AI",
                label: "& Automation",
              },
              {
                value: "ML",
                label: "Projects",
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <span className="font-head text-3xl font-extrabold text-[var(--accent)]">
                  {item.value}
                </span>

                <p className="mt-2 font-semibold text-[var(--muted)]">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Project Collection */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-12">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Portfolio Showcase
            </span>

            <h2 className="mt-3 font-head text-3xl font-extrabold sm:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
              Explore my work across frontend development, backend systems,
              e-commerce, AI automation and machine learning.
            </p>
          </div>

          <ProjectsGrid />
        </div>
      </section>

      {/* Contact CTA */}
      <CTA />
    </>
  );
}
