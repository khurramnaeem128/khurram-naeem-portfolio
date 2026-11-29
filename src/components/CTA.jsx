
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Mail,
} from "lucide-react";

import Reveal from "./Reveal";
import { site } from "../data/site";

export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
      <Reveal>
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.3 }}
          className="relative isolate overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center shadow-2xl shadow-black/10 sm:px-12 md:py-20"
        >
          {/* Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-[var(--accent)]/15 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[var(--accent2)]/15 blur-[100px]" />

          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[var(--accent)]/[0.06] via-transparent to-[var(--accent2)]/[0.06]" />

          {/* Content */}
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-2 text-sm font-semibold text-[var(--accent)]">
              <Sparkles size={16} />
              Have a project in mind?
            </div>

            <h2 className="font-head text-3xl font-extrabold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
              Let's turn your ideas into{" "}
              <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] bg-clip-text text-transparent">
                reality.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
              From modern websites and full-stack applications to AI-powered
              solutions and workflow automation, let's build something that
              makes a real difference to your business.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[var(--accent)] px-7 py-4 font-bold text-[var(--on)] shadow-lg shadow-[var(--accent)]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--accent)]/25"
              >
                Start a Project
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--soft)] px-7 py-4 font-semibold text-[var(--ink)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <MessageCircle size={19} />
                Let's Talk
              </a>
            </div>

            {/* Email */}
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              <Mail size={16} />
              {site.email}
            </a>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
