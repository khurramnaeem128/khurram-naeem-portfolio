
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";

import PageHeader from "../components/PageHeader";
import { site } from "../data/site";

const contactLinks = [
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: site.linkedin,
    icon: FaLinkedin,
    color: "#0A66C2",
  },
  {
    label: "GitHub",
    value: "Explore my projects",
    href: site.github,
    icon: FaGithub,
    color: "var(--ink)",
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.whatsapp,
    icon: FaWhatsapp,
    color: "#25D366",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Let's Connect"
        text="I'm open to job opportunities, internships, and professional collaborations."
      />

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[var(--accent2)]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Get in touch
            </span>

            <h2 className="mt-5 font-head text-3xl font-extrabold sm:text-5xl">
              Have an opportunity?
              <br />
              <span className="text-[var(--accent)]">
                Let's talk.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-[var(--muted)]">
              I'm interested in joining innovative teams, contributing to
              real-world projects and growing as an AI Automation Engineer
              and Full-Stack Web Developer. Feel free to contact me about
              job openings, internships or professional collaborations.
            </p>

            <div className="mt-12">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                Email me directly
              </p>

              <a
                href={`mailto:${site.email}`}
                className="group inline-flex flex-wrap items-center justify-center gap-2 font-head text-xl font-bold text-[var(--accent)] transition-colors hover:text-[var(--ink)] sm:text-3xl md:text-4xl"
              >
                {site.email}
                <ArrowUpRight
                  size={25}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                "Job Opportunity - AI Automation Engineer & Full-Stack Web Developer"
              )}`}
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[var(--accent)] px-7 py-4 font-bold text-[var(--on)] transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Mail size={20} />
              Send Me an Email
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 grid gap-5 sm:grid-cols-3"
          >
            {contactLinks.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-lg hover:shadow-black/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-13 w-13 place-items-center rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                      <Icon
                        size={25}
                        color={item.color}
                        aria-label={item.label}
                      />
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <h3 className="mt-6 font-head text-xl font-bold">
                    {item.label}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {item.value}
                  </p>
                </motion.a>
              );
            })}
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center text-sm text-[var(--muted)]">
            <MapPin size={18} className="text-[var(--accent)]" />
            Based in {site.location}
            <span>·</span>
            Available for remote and onsite opportunities
          </div>

          <div className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center sm:p-8">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--soft)] text-[var(--accent)]">
              <MessageCircle size={23} />
            </div>

            <h3 className="mt-4 font-head text-xl font-bold">
              Let's build something meaningful.
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-[var(--muted)]">
              I'm always happy to connect with recruiters, software
              companies, developers and professionals working on
              interesting technology.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
