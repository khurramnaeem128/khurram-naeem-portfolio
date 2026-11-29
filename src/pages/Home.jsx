
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Hero from "../components/Hero";
import SectionHead from "../components/SectionHead";
import ServicesGrid from "../components/ServicesGrid";
import ProjectsGrid from "../components/ProjectsGrid";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Services Preview */}
      <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-24">
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            tag="What I Do"
            title="Solutions built around your business"
            text="From modern websites to intelligent automation, I build practical digital solutions that help businesses save time and grow online."
          />

          <ServicesGrid />

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-6 py-3.5 font-semibold text-[var(--ink)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Explore All Services
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[var(--accent2)]/5 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            tag="My Portfolio"
            title="Projects I've worked on"
            text="Explore my work across full-stack web development, AI automation, APIs and machine learning."
          />

          <ProjectsGrid />

          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 font-semibold text-[var(--ink)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              View All Projects
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
