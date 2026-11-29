
import {
  ArrowUpRight,
  Mail,
  MoveUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: site.github,
    Icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: site.linkedin,
    Icon: FaLinkedin,
  },
  {
    name: "Email",
    href: `mailto:${site.email}`,
    Icon: Mail,
  },
  {
    name: "WhatsApp",
    href: site.whatsapp,
    Icon: FaWhatsapp,
  },
];

export default function Footer() {
  const location = useLocation();

  const handleBackToHome = () => {
    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-[var(--line)] bg-[var(--surface)]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr]">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] font-head text-lg font-extrabold text-[var(--on)]">
                KN
              </span>

              <span className="font-head text-xl font-extrabold text-[var(--ink)]">
                {site.name}
              </span>
            </Link>

            <p className="mt-6 max-w-md leading-8 text-[var(--muted)]">
              AI Automation Engineer & Full-Stack Web Developer building
              modern web applications, intelligent AI solutions and
              workflow automations that help businesses work smarter.
            </p>

            {/* Official Social Media Logos */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target={name === "Email" ? undefined : "_blank"}
                  rel={name === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={name}
                  title={name}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] text-[var(--muted)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--soft)] hover:text-[var(--accent)]"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-head text-base font-bold text-[var(--ink)]">
              Quick Links
            </h3>

            <ul className="mt-6 grid gap-4">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-head text-base font-bold text-[var(--ink)]">
              Let's Connect
            </h3>

            <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
              Have an opportunity, project or collaboration in mind?
              Let's connect and discuss how I can contribute.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--on)] transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--accent)]/20"
            >
              Contact Me
              <MoveUpRight size={17} />
            </Link>

            <a
              href={`mailto:${site.email}`}
              className="mt-6 block break-all text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              {site.email}
            </a>

            <p className="mt-2 text-sm text-[var(--muted)]">
              {site.location} · Open to Remote Opportunities
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-7 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          {/* Back to Home */}
          <Link
            to="/"
            onClick={handleBackToHome}
            className="group inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:text-[var(--accent)]"
          >
            Back to Home

            <ArrowUpRight
              size={17}
              className="transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:scale-110 group-hover:text-[var(--accent)]"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
