
import { motion } from "framer-motion";
import {
  Code2,
  Bot,
  ShoppingCart,
  ArrowUpRight,
  CheckCircle2,
  Workflow,
  BrainCircuit,
  Database,
  MessageSquare,
  Globe,
  BarChart3,
  Rocket,
} from "lucide-react";

import { Link } from "react-router-dom";
import { site } from "../data/site";
import Reveal from "./Reveal";

const serviceIcons = [
  Workflow,
  Bot,
  Database,
  MessageSquare,
  Globe,
  Code2,
  BarChart3,
  ShoppingCart,
  Rocket,
];

function ServicesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {site.services.map((service, index) => {
        const Icon = serviceIcons[index] || BrainCircuit;

        return (
          <Reveal key={service.title} delay={(index % 2) * 0.08}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-xl hover:shadow-black/10 sm:p-6"
            >
              {/* Background glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[var(--accent)]/5 blur-3xl transition-all duration-500 group-hover:bg-[var(--accent)]/15" />

              {/* Card header */}
              <div className="relative flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] transition-all duration-300 group-hover:border-[var(--accent)]/40 group-hover:bg-[var(--accent)] group-hover:text-[var(--on)]">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <span className="font-head text-2xl font-extrabold text-[var(--line)] transition-colors group-hover:text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Service information */}
              <h3 className="relative mt-6 font-head text-xl font-extrabold leading-snug text-[var(--ink)] sm:text-2xl">
                {service.title}
              </h3>

              <p className="relative mt-3 text-sm leading-7 text-[var(--muted)]">
                {service.description}
              </p>

              {/* Features */}
              {service.features?.length > 0 && (
                <ul className="relative mt-5 grid gap-2.5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--muted)]"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Contact Link */}
              <Link
                to="/contact"
                className="relative mt-7 flex items-center justify-between border-t border-[var(--line)] pt-4"
              >
                <span className="text-sm font-bold text-[var(--accent)] transition-colors group-hover:text-[var(--ink)]">
                  Explore Service
                </span>

                <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on)]">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </motion.article>
          </Reveal>
        );
      })}
    </div>
  );
}

export default ServicesGrid;
