
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Process from "../components/Process";
import CTA from "../components/CTA";
import { site } from "../data/site";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building modern, responsive and interactive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    number: "01",
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and REST APIs.",
    skills: ["Python", "Node.js", "Express.js", "FastAPI", "REST APIs"],
    number: "02",
  },
  {
    title: "Database & Storage",
    description: "Managing structured data and application databases.",
    skills: ["PostgreSQL", "SQL", "SQLite"],
    number: "03",
  },
  {
    title: "AI & Machine Learning",
    description: "Working with machine learning models and AI integrations.",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "LLM Integrations",
      "Agentic AI",
      "RAG",
      "Prompt Engineering",
      "Scikit-learn",
      "PyTorch",
      "Hugging Face",
    ],
    number: "04",
  },
  {
    title: "AI & Workflow Automation",
    description: "Connecting applications and automating repetitive business tasks.",
    skills: [
      "n8n",
      "AI Automation",
      "AI Agents",
      "AI Chatbots",
      "Workflow Automation",
      "Webhooks",
      "API Integrations",
    ],
    number: "05",
  },
  {
    title: "Data & Web Scraping",
    description: "Collecting, processing and analyzing data.",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Web Scraping",
      "Browser Automation",
      "Selenium",
    ],
    number: "06",
  },
  {
    title: "Development Tools",
    description: "Tools for development, version control and deployment.",
    skills: ["Git", "GitHub", "VS Code", "Vercel"],
    number: "07",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="About Me"
        text="Full-Stack AI Developer focused on building modern web applications, AI solutions and intelligent automation."
      />

      {/* About Introduction */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] opacity-20 blur-xl" />

              <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-2xl">
                <img
                  src={site.photo}
                  alt={`${site.name} - Full-Stack AI Developer`}
                  className="h-full w-full rounded-[22px] object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 shadow-xl sm:-right-5">
                <p className="text-sm font-semibold text-[var(--muted)]">
                  My Professional Focus
                </p>
                <p className="mt-1 font-head text-lg font-extrabold text-[var(--accent)]">
                  Web + AI + Automation
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Get to know me
            </span>

            <h2 className="mt-4 font-head text-3xl font-extrabold leading-tight sm:text-4xl">
              Who is {site.name}?
            </h2>

            <p className="mt-6 leading-8 text-[var(--muted)]">
              I'm a Full-Stack AI Developer focused on building modern websites,
              full-stack applications and intelligent automation solutions. I
              work across frontend and backend development to create digital
              products that are functional, responsive and user-friendly.
            </p>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              Alongside web development, I build n8n workflows, integrate AI
              services, connect APIs and automate repetitive business tasks.
              My work also includes Python, FastAPI, databases and machine
              learning projects.
            </p>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              I enjoy solving practical problems through technology and
              developing solutions that help businesses work smarter.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-xl bg-[var(--accent)] px-6 py-3 font-bold text-[var(--on)] shadow-lg shadow-[var(--accent)]/10 transition-all duration-300 hover:-translate-y-1"
              >
                Work With Me ↗
              </Link>

              <a
                href={site.cv}
                download
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-6 py-3 font-bold text-[var(--ink)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Download CV ↓
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Technical Expertise
              </span>

              <h2 className="mt-3 font-head text-3xl font-extrabold sm:text-4xl">
                Skills & Technologies
              </h2>

              <p className="mt-4 leading-7 text-[var(--muted)]">
                Technologies and tools I use to build web applications,
                AI-powered solutions and workflow automations.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.number} delay={index * 0.06}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/60"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-head text-2xl font-extrabold text-[var(--accent)]">
                      {group.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </div>

                  <h3 className="font-head text-xl font-bold">
                    {group.title}
                  </h3>

                  <p className="mt-3 min-h-[52px] text-sm leading-6 text-[var(--muted)]">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <Process />

      {/* Contact CTA */}
      <CTA />
    </>
  );
}
