
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <h1 className="mb-3 text-6xl font-extrabold text-[var(--accent)]">
        404
      </h1>

      <p className="mb-8 text-lg text-[var(--muted)]">
        This page doesn’t exist.
      </p>

      <Link
        to="/"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="group inline-flex items-center gap-3 rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--on)] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <ArrowLeft
          size={18}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        Back to Home
      </Link>
    </section>
  );
}
