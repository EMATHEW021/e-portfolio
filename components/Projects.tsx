"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    title: "DukaOS",
    tagline: "Inventory & POS for African SMEs",
    description: "Real-time stock tracking, M-Pesa payments, multi-store support, offline-first. Built because small businesses in East Africa deserve tools made for them.",
    link: "https://dukaos.com/",
    status: "Live",
  },
  {
    title: "Atlas Digital Vault",
    tagline: "Enterprise document security",
    description: "AES-256 encryption, role-based access, full audit trails. For organisations where losing a document isn\u2019t an option.",
    link: "https://atlasdigitalvault.app/",
    status: "Live",
  },
  {
    title: "WorkHub",
    tagline: "Workforce platform for East Africa",
    description: "Connecting job seekers with employers through smart matching, verified profiles, and integrated payments. Making hiring fair and accessible.",
    link: "",
    status: "Building",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) el.querySelectorAll(".fade-in").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">03</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>Selected Work</h2>
      </div>

      <div className="space-y-16">
        {projects.map((p, i) => (
          <div key={p.title} className="fade-in group">
            <div className="flex items-baseline gap-4 mb-4">
              <span
                className="text-6xl sm:text-8xl font-black transition-colors leading-none"
                style={{ color: "var(--number-ghost)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex items-center gap-3">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-2xl sm:text-3xl font-bold hover:text-gold transition-colors" style={{ color: "var(--text-primary)" }}>
                      {p.title}
                    </a>
                  ) : (
                    <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
                      {p.title}
                    </h3>
                  )}
                  <span className={`px-2 py-0.5 text-[9px] uppercase tracking-widest rounded-full ${
                    p.status === "Live"
                      ? "bg-gold/10 text-gold/80 border border-gold/20"
                      : "border"
                  }`} style={p.status !== "Live" ? { background: "var(--number-ghost)", color: "var(--text-muted)", borderColor: "var(--border)" } : undefined}>
                    {p.status}
                  </span>
                </div>
                <p className="text-gold/40 text-xs font-mono mt-1 tracking-wide">{p.tagline}</p>
              </div>
            </div>

            <p className="leading-relaxed max-w-2xl ml-0 sm:ml-20 mb-4" style={{ color: "var(--text-secondary)" }}>
              {p.description}
            </p>

            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-gold/60 hover:text-gold tracking-wider uppercase transition-all ml-0 sm:ml-20"
              >
                Visit
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
