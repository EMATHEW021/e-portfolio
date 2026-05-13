"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  alpha: number;
  speed: number;
  angle: number;
  drift: number;
  color: string;
  twinkleSpeed: number;
  twinklePhase: number;
  isStar: boolean;
}

function getParticleColors(): string[] {
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  switch (theme) {
    case "light":
      return [
        "#b8962e", "#c9a030", "#a07a20",
        "#0090aa", "#007a92", "#006878",
        "#888888", "#999999", "#aaaaaa",
        "#4a8a2a", "#3d7322",
      ];
    case "dusk":
      return [
        "#d4af37", "#e8c84a", "#c9a030",
        "#C084FC", "#a855f7", "#7C3AED",
        "#F0ECF6", "#B8A9CC", "#9580b8",
        "#7C3AED", "#6D28D9",
      ];
    default:
      return [
        "#d4af37", "#e8c84a", "#c9a030",
        "#00f0ff", "#00c8dd", "#0090aa",
        "#ffffff", "#cccccc", "#aaaaaa",
        "#2d5016", "#4a8a2a",
      ];
  }
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 3;
    };
    resize();
    window.addEventListener("resize", resize);

    const initParticles = () => {
      const colors = getParticleColors();
      const count = Math.min(200, Math.floor(window.innerWidth / 6));
      particlesRef.current = Array.from({ length: count }, () => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const isStar = Math.random() > 0.4;
        return {
          x, y,
          baseX: x,
          baseY: y,
          size: isStar ? Math.random() * 1.5 + 0.3 : Math.random() * 3 + 1,
          alpha: isStar ? Math.random() * 0.8 + 0.2 : Math.random() * 0.3 + 0.05,
          speed: Math.random() * 0.2 + 0.05,
          angle: Math.random() * Math.PI * 2,
          drift: Math.random() * 0.5 + 0.2,
          color: isStar
            ? colors[Math.floor(Math.random() * colors.length)]
            : colors[Math.floor(Math.random() * 5)],
          twinkleSpeed: Math.random() * 2 + 1,
          twinklePhase: Math.random() * Math.PI * 2,
          isStar,
        };
      });
    };
    initParticles();

    const refreshColors = () => {
      const colors = getParticleColors();
      for (const p of particlesRef.current) {
        p.color = p.isStar
          ? colors[Math.floor(Math.random() * colors.length)]
          : colors[Math.floor(Math.random() * 5)];
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY + window.scrollY };
    };
    const onScroll = () => {
      mouseRef.current.y = mouseRef.current.y;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll);

    const onThemeChange = () => refreshColors();
    window.addEventListener("themechange", onThemeChange);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeRef.current += 0.016;
      const time = timeRef.current;
      const scrollY = window.scrollY;
      const mouse = { x: mouseRef.current.x, y: mouseRef.current.y };

      const viewTop = scrollY - 100;
      const viewBottom = scrollY + window.innerHeight + 100;

      for (const p of particlesRef.current) {
        if (p.y < viewTop || p.y > viewBottom) continue;

        p.angle += p.speed * 0.015;
        p.x = p.baseX + Math.sin(p.angle) * 25 * p.drift;
        p.y = p.baseY + Math.cos(p.angle * 0.6) * 15 * p.drift;

        p.baseY -= p.speed * 0.08;
        if (p.baseY < -30) {
          p.baseY = canvas.height + 30;
          p.baseX = Math.random() * canvas.width;
        }

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const pushRadius = 120;
        let drawX = p.x;
        let drawY = p.y;

        if (dist < pushRadius && dist > 0) {
          const force = (pushRadius - dist) / pushRadius;
          drawX += (dx / dist) * force * 50;
          drawY += (dy / dist) * force * 50;
        }

        const twinkle = p.isStar
          ? 0.5 + 0.5 * Math.sin(time * p.twinkleSpeed + p.twinklePhase)
          : 1;
        const alpha = p.alpha * twinkle;

        const screenY = drawY - scrollY;

        if (p.isStar) {
          const s = p.size;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(drawX - s * 2, screenY);
          ctx.lineTo(drawX + s * 2, screenY);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(drawX, screenY - s * 2);
          ctx.lineTo(drawX, screenY + s * 2);
          ctx.stroke();
          ctx.globalAlpha = alpha * 1.2;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(drawX, screenY, s * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha * 0.2;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(drawX, screenY, s, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.25;
          ctx.shadowBlur = 20;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(drawX, screenY, p.size * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(drawX, screenY, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onThemeChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
}
