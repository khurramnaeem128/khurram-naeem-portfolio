
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Users,
  HeartPulse,
  Bot,
  Database,
  Brain,
  ExternalLink,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import Reveal from "./Reveal";
import { site } from "../data/site";

const categoryIcons = {
  "Web Development": Code2,
  "E-commerce": ShoppingBag,
  "Full-Stack Application": Users,
  "Healthcare Website": HeartPulse,
  "AI Automation": Bot,
  "Backend Development": Database,
  "Machine Learning": Brain,
};

const projectColors = [
  "from-blue-600/30 to-cyan-500/10",
  "from-purple-600/30 to-pink-500/10",
  "from-emerald-600/30 to-teal-500/10",
  "from-green-600/30 to-lime-500/10",
  "from-indigo-600/30 to-violet-500/10",
  "from-orange-600/30 to-amber-500/10",
  "from-fuchsia-600/30 to-purple-500/10",
];

export default function ProjectsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {site.projects.map((project, index) => {
        const Icon = categoryIcons[project.category] || Code2;

        const isGithubProject = project.url?.includes("github.com");
        const liveUrl = isGithubProject ? "" : project.url;
        const githubUrl =
          project.githubUrl || (isGithubProject ? project.url : "");

        return (
          <Reveal key={project.title} delay={(index % 3) * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-2xl hover:shadow-black/10"
            >
              {/* Project Screenshot */}
              <div className="relative h-48 overflow-hidden bg-[var(--surface)]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} website screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div
                    className={`grid h-full w-full place-items-center bg-gradient-to-br ${
                      projectColors[index % projectColors.length]
                    }`}
                  >
                    <div className="grid h-[72px] w-[72px] place-items-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md">
                      <Icon size={34} strokeWidth={1.6} />
                    </div>
                  </div>
                )}

                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  PROJECT {String(index + 1).padStart(2, "0")}
                </span>

                <span className="absolute bottom-5 left-5 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  {project.category || "Development"}
                </span>

                {project.projectType && (
                  <span className="absolute right-4 top-4 max-w-[65%] rounded-lg border border-white/15 bg-black/60 px-2.5 py-1.5 text-right text-[10px] font-semibold text-white backdrop-blur-md">
                    {project.projectType}
                  </span>
                )}

                {(liveUrl || githubUrl) && (
                  <span className="absolute bottom-5 right-5 text-white">
                    <ArrowUpRight size={20} />
                  </span>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-head text-xl font-extrabold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-5 mt-auto flex flex-wrap gap-2 pt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div
                  className={`grid gap-2 ${
                    liveUrl && githubUrl ? "sm:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-3 text-sm font-bold text-[var(--on)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <ExternalLink size={16} />
                      Live Website
                    </a>
                  )}

                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500 bg-emerald-500 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-xl"
                    >
                      <FaGithub size={17} />
                      GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>

                {!liveUrl && !githubUrl && (
                  <div className="rounded-xl border border-dashed border-[var(--line)] px-4 py-3 text-center text-xs font-medium text-[var(--muted)]">
                    Project details available on request
                  </div>
                )}
              </div>
            </motion.article>
          </Reveal>
        );
      })}
    </div>
  );
}
