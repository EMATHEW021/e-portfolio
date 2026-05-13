"use client";

import { useEffect, useRef } from "react";

const skills = [
  { title: "Languages", items: "Python, Java, TypeScript, JavaScript, C, SQL, Dart" },
  { title: "Frontend", items: "React, Next.js, TailwindCSS, HTML/CSS" },
  { title: "Mobile", items: "Flutter, React Native, Expo" },
  { title: "Backend", items: "Node.js, Express, Django, Flask, REST APIs, Blockchain" },
  { title: "Databases", items: "PostgreSQL, MongoDB, Firebase, Supabase" },
  { title: "Payments", items: "M-Pesa, Stripe, PayStack" },
  { title: "DevOps", items: "Docker, Git, GitHub Actions, Vercel, Linux" },
  { title: "Data", items: "Pandas, NumPy, Matplotlib, Jupyter" },
  { title: "Security", items: "AES Encryption, JWT, OWASP, Pen Testing" },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.05 }
    );
    const el = ref.current;
    if (el) el.querySelectorAll(".fade-in, .stagger-children").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">02</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>Skills</h2>
      </div>

      <div className="stagger-children space-y-0">
        {skills.map((cat) => (
          <div
            key={cat.title}
            className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 py-5 transition-colors"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <span className="font-semibold text-sm w-28 shrink-0 group-hover:text-gold transition-colors" style={{ color: "var(--text-primary)" }}>
              {cat.title}
            </span>
            <span className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {cat.items}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
