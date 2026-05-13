"use client";

import Robot from "./Robot";
import TypingEffect from "./TypingEffect";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 items-center">
        {/* Text */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          <p className="text-gold/70 font-mono text-xs tracking-[0.35em] mb-6 uppercase">
            Based in Cape Town, SA
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.02] mb-6 tracking-tight" style={{ color: "var(--text-primary)" }}>
            Erick Mathew
            <br />
            <span className="text-gold">Mkingule</span>
          </h1>

          <div className="text-lg sm:text-xl mb-10 h-8" style={{ color: "var(--text-muted)" }}>
            <TypingEffect
              words={[
                "Building tech that matters.",
                "Founder. Developer. Leader.",
                "From Dar es Salaam to the world.",
                "Code with purpose.",
              ]}
              className="font-light"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-gold text-black font-semibold rounded-lg overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              <span className="relative z-10 text-sm tracking-wide">View Work</span>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 font-semibold rounded-lg transition-all text-sm tracking-wide"
              style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Figure */}
        <div className="flex justify-center order-1 lg:order-2">
          <Robot />
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/30" />
        <span className="text-[9px] uppercase tracking-[0.4em]" style={{ color: "var(--text-muted)" }}>Scroll</span>
      </div>
    </section>
  );
}
