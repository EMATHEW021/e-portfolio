"use client";

import { useEffect, useRef } from "react";

const items = [
  {
    title: "Loving Care Foundation",
    text: "Active member supporting orphanages and vulnerable children in Tanzania. Fundraising, supply drives, mentorship.",
  },
  {
    title: "Job Creation",
    text: "DukaOS and WorkHub aren\u2019t just products \u2014 they\u2019re tools that create employment and give small businesses a real shot.",
  },
  {
    title: "Community",
    text: "Built a support network for 200+ East African students at UCT. Academic help, career guidance, a place to belong.",
  },
];

export default function Impact() {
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
    <section id="impact" ref={ref} className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="fade-in flex items-center gap-4 mb-20">
        <span className="text-gold/50 font-mono text-xs tracking-widest">05</span>
        <div className="w-8 h-px bg-gold/30" />
        <h2 className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--text-muted)" }}>Impact</h2>
      </div>

      <div className="fade-in grid md:grid-cols-3 gap-12">
        {items.map((item) => (
          <div key={item.title} className="group">
            <h3 className="font-semibold mb-3 group-hover:text-gold transition-colors" style={{ color: "var(--text-primary)" }}>
              {item.title}
            </h3>
            <p className="text-sm leading-loose" style={{ color: "var(--text-muted)" }}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
