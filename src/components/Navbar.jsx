
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../data/site";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `relative whitespace-nowrap text-sm font-medium transition-colors duration-300 ${
      isActive
        ? "text-[var(--accent)]"
        : "text-[var(--muted)] hover:text-[var(--ink)]"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-[var(--soft)] text-[var(--accent)]"
        : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]"
    }`;

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/90 shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)] font-head text-lg font-extrabold text-[var(--on)] transition-transform duration-300 group-hover:rotate-6">
            KN
          </span>

          <span className="font-head text-lg font-extrabold tracking-tight text-[var(--ink)] sm:text-xl">
            {site.name}
            <span className="text-[var(--accent)]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-6">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={navClass}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--on)] shadow-lg shadow-[var(--accent)]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:inline-flex"
          >
            Hire Me
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] text-xl text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="border-t border-[var(--line)] bg-[var(--surface)] px-5 py-5 shadow-xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={closeMenu}
                className={mobileNavClass}
              >
                {label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-center text-sm font-bold text-[var(--on)]"
            >
              Hire Me ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
