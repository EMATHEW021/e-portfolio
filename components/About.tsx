"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    const el = ref.current;
    if (el) el.querySelectorAll(".fade-in").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">01</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>About</h2>
      </div>

      <div className="fade-in space-y-8 max-w-3xl">
        <p className="text-2xl sm:text-3xl font-light leading-relaxed" style={{ color: "var(--text-primary)" }}>
          I&apos;m a computer science student at <span className="text-gold">UCT</span> who
          builds products people actually use — not just projects that sit on GitHub.
        </p>
        <p className="leading-loose" style={{ color: "var(--text-secondary)" }}>
          I started DukaOS because I watched small businesses in Tanzania struggle with
          tools that weren&apos;t built for them. I founded Atlas Digital Vault because
          document security shouldn&apos;t be a luxury. I lead EASOC because 200+ East
          African students at UCT needed someone to show up for them.
        </p>
        <p className="leading-loose" style={{ color: "var(--text-muted)" }}>
          I care less about the stack and more about the outcome. If it helps someone
          run their shop, protect their data, or find a job — I&apos;ll figure out the tech.
        </p>
      </div>

      <div className="fade-in grid grid-cols-3 gap-8 mt-20 max-w-xl">
        {[
          { n: "12+", l: "Projects shipped" },
          { n: "200+", l: "Community members" },
          { n: "5+", l: "Ventures launched" },
        ].map((s) => (
          <div key={s.l}>
            <p className="text-3xl font-black" style={{ color: "var(--text-primary)" }}>{s.n}</p>
            <p className="text-xs mt-1 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
