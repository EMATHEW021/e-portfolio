"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) el.querySelectorAll(".fade-in").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = () => {
    const subject = encodeURIComponent(`From ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:erickmthew0021@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">06</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>Contact</h2>
      </div>

      <div className="fade-in grid lg:grid-cols-2 gap-20">
        {/* Left */}
        <div>
          <p className="text-2xl sm:text-3xl font-light leading-relaxed mb-10" style={{ color: "var(--text-primary)" }}>
            Got something in mind?<br />
            <span className="text-gold">Let&apos;s make it happen.</span>
          </p>

          <div className="space-y-5">
            {[
              { label: "erickmthew0021@gmail.com", href: "mailto:erickmthew0021@gmail.com" },
              { label: "+255 788 467 987", href: "tel:+255788467987" },
              { label: "LinkedIn", href: "https://linkedin.com/in/erickmkingule" },
              { label: "GitHub", href: "https://github.com/erickmkingule" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between py-3 transition-colors"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span className="text-sm group-hover:opacity-100 transition-colors" style={{ color: "var(--text-secondary)" }}>{l.label}</span>
                <svg className="w-3 h-3 group-hover:text-gold transition-colors" style={{ color: "var(--text-muted)" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="space-y-6">
          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block" style={{ color: "var(--text-muted)" }}>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-0 py-3 bg-transparent text-sm focus:outline-none transition-colors"
              style={{ borderBottom: "1px solid var(--border)", color: "var(--text-primary)" }}
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block" style={{ color: "var(--text-muted)" }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-0 py-3 bg-transparent text-sm focus:outline-none transition-colors"
              style={{ borderBottom: "1px solid var(--border)", color: "var(--text-primary)" }}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block" style={{ color: "var(--text-muted)" }}>Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-0 py-3 bg-transparent text-sm focus:outline-none transition-colors resize-none"
              style={{ borderBottom: "1px solid var(--border)", color: "var(--text-primary)" }}
              placeholder="Tell me about your project or idea..."
            />
          </div>
          <button
            onClick={handleSubmit}
            className="group relative px-8 py-4 bg-gold text-black font-semibold rounded-lg overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] text-sm tracking-wide"
          >
            <span className="relative z-10">Send Message</span>
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-32 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderTop: "1px solid var(--border)" }}>
        <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>&copy; {new Date().getFullYear()} Erick Mathew Mkingule</p>
        <p className="text-[11px]" style={{ color: "var(--text-muted)", opacity: 0.6 }}>Designed &amp; built with intention.</p>
      </div>
    </section>
  );
}
