"use client";

import { useEffect, useRef } from "react";

const items = [
  { year: "2023 —", title: "BSc Computer Science", where: "University of Cape Town", note: "Algorithms, systems programming, software engineering." },
  { year: "2025", title: "Practical Training", where: "e-Government Authority, Tanzania", note: "Blockchain development, full-stack engineering, and contributed to the SGR ticket system website." },
  { year: "2026 —", title: "Senior IT", where: "HighHope Schools, Mbweni", note: "Managing school technology systems, digital infrastructure, and IT operations." },
  { year: "2024 —", title: "President, EASOC", where: "UCT", note: "Leading 200+ East African students. Events, mentorship, industry partnerships." },
  { year: "2024", title: "Certifications", where: "AWS · Google · Meta · IBM", note: "Cloud, frontend, IT support, data science." },
];

export default function Experience() {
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
    <section id="experience" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">04</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>Experience</h2>
      </div>

      <div className="space-y-0">
        {items.map((item) => (
          <div
            key={item.title}
            className="fade-in group grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 sm:gap-8 py-8 transition-colors"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <span className="text-xs font-mono pt-1" style={{ color: "var(--text-muted)" }}>{item.year}</span>
            <div>
              <h3 className="font-semibold group-hover:text-gold transition-colors" style={{ color: "var(--text-primary)" }}>
                {item.title}
              </h3>
              <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>{item.where}</p>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
