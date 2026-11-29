import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const field = "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--accent)]";

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7">
      <input className={field} name="name" placeholder="Your name" value={form.name} onChange={change} required />
      <input className={field} name="email" type="email" placeholder="Your email" value={form.email} onChange={change} required />
      <textarea className={field} name="message" rows="5" placeholder="Tell me about your project" value={form.message} onChange={change} required />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--on)] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "sent" && <p className="text-sm font-semibold text-[var(--accent2)]">Thanks! Your message was sent. I’ll reply soon.</p>}
      {status === "error" && <p className="text-sm font-semibold text-red-500">Could not send. Please email or WhatsApp me instead.</p>}
    </form>
  );
}