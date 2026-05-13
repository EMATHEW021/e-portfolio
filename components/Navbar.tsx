"use client";

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md" : "bg-transparent"
      }`}
      style={scrolled ? { background: "var(--nav-bg)", borderBottom: "1px solid var(--border)" } : undefined}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <a
            href="#"
            className="text-sm font-bold tracking-wider transition-colors"
            style={{ color: "var(--text-primary)" }}
          >
            EM<span style={{ color: "var(--accent)" }}>.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-xs uppercase tracking-[0.15em] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              className="transition-colors"
              style={{ color: "var(--text-primary)" }}
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`block h-px bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-1.5" : ""}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="py-4 space-y-1" style={{ borderTop: "1px solid var(--border)" }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="nav-link block py-2 text-xs uppercase tracking-[0.15em] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
