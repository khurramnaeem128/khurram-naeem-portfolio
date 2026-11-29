
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

import { site } from "../data/site";

const up = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d },
});

const badges = [
  ["React.js", "top-[7%] -left-3 md:-left-8", 0],
  ["Node.js", "top-[18%] -right-3 md:-right-7", 1.5],
  ["n8n", "top-[47%] -left-3 md:-left-9", 3],
  ["Python", "top-[60%] -right-3 md:-right-7", 4],
];

const socialLinks = [
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedin },
  { name: "GitHub", href: site.github, Icon: FaGithub },
  { name: "WhatsApp", href: site.whatsapp, Icon: FaWhatsapp },
];

const stats = [
  {
    value: "AI Automation",
    label: "n8n Workflows",
  },
  {
    value: "Full-Stack",
    label: "Web Development",
  },
  {
    value: "24/7 Available",
    label: "Quick Response",
  },
  {
    value: "Open to Opportunities",
    label: "Remote / On-site / Hybrid",
  },
];

const skills = [
  "AI Automation",
  "Full-Stack Web Development",
  "Python",
  "n8n",
  "RAG",
  "React.js",
  "Node.js",
  "LLMs",
  "AI Agents",
  "FastAPI",
  "Workflow Automation",
  "API Integration",
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden py-20 md:py-28">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[var(--accent2)]/10 blur-[120px]" />

      {/* Main Hero Layout */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 md:grid-cols-[1.15fr_.85fr]">

        {/* Hero Content */}
        <div className="relative z-10">
          <motion.div
            {...up(0.05)}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--muted)] shadow-lg shadow-black/10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </span>
            Available for freelance and full-time work
          </motion.div>

          <motion.p
            {...up(0.1)}
            className="mb-4 text-lg font-semibold text-[var(--accent)]"
          >
            Hello, I'm {site.name}
          </motion.p>

          <motion.h1
            {...up(0.15)}
            className="font-head text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            AI Automation &{" "}
            <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] bg-clip-text text-transparent">
              Full-Stack
            </span>{" "}
            Developer building smart digital solutions.
          </motion.h1>

          <motion.p
            {...up(0.25)}
            className="mt-7 text-xl font-semibold text-[var(--ink)]"
          >
            I build{" "}
            <TypeAnimation
              sequence={site.words.flatMap((word) => [word, 1500])}
              repeat={Infinity}
              className="text-[var(--accent)]"
            />
          </motion.p>

          <motion.p
            {...up(0.35)}
            className="mt-5 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg"
          >
            {site.intro}
          </motion.p>

          {/* Main Buttons */}
          <motion.div
            {...up(0.45)}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-[var(--accent)] px-7 py-3.5 font-bold text-[var(--on)] shadow-lg shadow-[var(--accent)]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Hire Me
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-7 py-3.5 font-bold text-[var(--ink)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              View Projects
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            {...up(0.5)}
            className="mt-7 flex items-center gap-4"
          >
            <span className="text-sm font-semibold text-[var(--muted)]">
              Connect:
            </span>

            {socialLinks.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${name} profile`}
                title={name}
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
              >
                <Icon size={19} />
              </a>
            ))}
          </motion.div>

          {/* Four Portfolio Stats */}
          <motion.div
            {...up(0.55)}
            className="mt-12 grid grid-cols-2 gap-x-3 gap-y-5 border-t border-[var(--line)] pt-8 sm:grid-cols-4 sm:gap-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <b className="block font-head text-sm font-extrabold leading-tight text-[var(--ink)] sm:text-base lg:text-lg">
                  {stat.value}
                </b>

                <span className="mt-2 block text-[11px] font-medium leading-relaxed text-[var(--muted)] sm:text-xs">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Animated Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="absolute -inset-5 rounded-[40px] opacity-30 blur-3xl"
            style={{
              background:
                "conic-gradient(from 90deg, var(--accent), var(--accent2), var(--accent))",
            }}
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-2xl">
            <div className="h-full w-full overflow-hidden rounded-[25px] bg-[var(--soft)]">
              <motion.img
                src={site.photo}
                alt={`${site.name} - Full-Stack AI Developer`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{
                  opacity: 1,
                  scale: [1.05, 1.09, 1.05],
                }}
                transition={{
                  opacity: { duration: 0.8 },
                  scale: {
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.12 }}
                className="h-full w-full object-cover object-[center_22%]"
              />
            </div>
          </div>

          {/* Floating Technology Badges */}
          {badges.map(([label, position, delay]) => (
            <motion.span
              key={label}
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              }}
              className={`absolute z-10 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--ink)] shadow-xl ${position}`}
            >
              <span className="mr-2 text-[var(--accent)]">✦</span>
              {label}
            </motion.span>
          ))}

          {/* Developer Code Card */}
          <div className="relative z-20 -mt-12 ml-3 w-[94%] rounded-2xl border border-[#293751] bg-[#101a2b] p-5 font-mono text-xs leading-7 text-[#cbd5e1] shadow-2xl sm:ml-0 md:-ml-8 md:w-[92%] sm:text-sm">
            <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-auto text-[10px] text-slate-400">
                developer.js
              </span>
            </div>

            <pre className="overflow-x-auto whitespace-pre-wrap">
{`const developer = {
  name: "Khurram Naeem",
  role: "Full-Stack AI Developer",
  skills: ["React", "Python", "n8n"],
  backend: ["Node.js", "FastAPI"],
  available: true,
};`}
            </pre>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Infinite Moving Skills Line */}
      <motion.div
        {...up(0.65)}
        className="relative mt-12 w-full overflow-hidden border-y border-[var(--line)] py-4"
      >
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center whitespace-nowrap"
              aria-hidden={copy === 1}
            >
              {skills.map((skill) => (
                <span
                  key={`${copy}-${skill}`}
                  className="flex items-center text-sm font-semibold text-[var(--muted)] sm:text-base"
                >
                  <span className="px-3 transition-colors hover:text-[var(--accent)] sm:px-4">
                    {skill}
                  </span>
                  <span className="text-[var(--accent)]">•</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
