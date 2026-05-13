"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  connections: number[];
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
  phase: number;
  color: string;
}

interface ThemeColors {
  accent: string;
  accentRgb: string;
  glow: string;
  glowRgb: string;
  starColors: string[];
}

function getThemeColors(): ThemeColors {
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  switch (theme) {
    case "light":
      return {
        accent: "#b8962e",
        accentRgb: "184, 150, 46",
        glow: "#0090aa",
        glowRgb: "0, 144, 170",
        starColors: ["#b8962e", "#c9a030", "#0090aa", "#555", "#888", "#66bbcc", "#d4b84a", "#4a8a2a"],
      };
    case "dusk":
      return {
        accent: "#d4af37",
        accentRgb: "212, 175, 55",
        glow: "#C084FC",
        glowRgb: "192, 132, 252",
        starColors: ["#d4af37", "#e8c84a", "#C084FC", "#F0ECF6", "#B8A9CC", "#a78bfa", "#ffe066", "#7C3AED"],
      };
    default:
      return {
        accent: "#d4af37",
        accentRgb: "212, 175, 55",
        glow: "#00f0ff",
        glowRgb: "0, 240, 255",
        starColors: ["#d4af37", "#e8c84a", "#00f0ff", "#fff", "#ccc", "#88ddff", "#ffe066", "#2d5016"],
      };
  }
}

// Human silhouette as constellation points
const SILHOUETTE: [number, number][] = [
  // Head outline
  [200, 28], [215, 32], [225, 42], [230, 58], [228, 75], [220, 88],
  [210, 95], [200, 98], [190, 95], [180, 88], [172, 75], [170, 58],
  [175, 42], [185, 32],
  // Neck
  [192, 102], [208, 102], [195, 115], [205, 115],
  // Shoulders
  [170, 128], [145, 135], [130, 140],
  [230, 128], [255, 135], [270, 140],
  // Left arm
  [125, 155], [118, 178], [112, 200], [108, 225], [105, 245],
  // Right arm
  [275, 155], [282, 178], [288, 200], [292, 225], [295, 245],
  // Torso left
  [172, 130], [168, 160], [165, 190], [164, 220], [166, 250], [170, 275],
  // Torso right
  [228, 130], [232, 160], [235, 190], [236, 220], [234, 250], [230, 275],
  // Torso center
  [200, 140], [200, 170], [200, 200], [200, 230], [200, 260],
  // Hips
  [178, 285], [200, 290], [222, 285],
  // Left leg
  [175, 300], [172, 330], [170, 355], [168, 380], [165, 400], [160, 420],
  // Right leg
  [225, 300], [228, 330], [230, 355], [232, 380], [235, 400], [240, 420],
  // Chest detail
  [188, 155], [212, 155], [192, 175], [208, 175],
  // Core
  [200, 185],
];

// Define connections between points for the wireframe
const CONNECTIONS: [number, number][] = [
  // Head
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,0],
  // Neck
  [7,14],[6,15],[14,16],[15,17],
  // Shoulders
  [16,18],[18,19],[19,20], [17,21],[21,22],[22,23],
  // Left arm
  [20,24],[24,25],[25,26],[26,27],[27,28],
  // Right arm
  [23,29],[29,30],[30,31],[31,32],[32,33],
  // Torso left
  [18,34],[34,35],[35,36],[36,37],[37,38],[38,39],
  // Torso right
  [21,40],[40,41],[41,42],[42,43],[43,44],[44,45],
  // Torso center
  [16,46],[46,47],[47,48],[48,49],[49,50],
  // Hips
  [39,51],[50,52],[45,53],[51,52],[52,53],
  // Left leg
  [51,54],[54,55],[55,56],[56,57],[57,58],[58,59],
  // Right leg
  [53,60],[60,61],[61,62],[62,63],[63,64],[64,65],
  // Cross-torso
  [34,46],[46,40],[35,47],[47,41],[36,48],[48,42],[37,49],[49,43],[38,50],[50,44],
  // Chest
  [66,67],[66,68],[67,69],[68,69],
  // Core to chest
  [48,70],[68,70],[69,70],
  // Shoulder to torso
  [19,34],[22,40],
];

export default function Robot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -500, y: -500 });
  const pointsRef = useRef<Point[]>([]);
  const starsRef = useRef<Star[]>([]);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const colorsRef = useRef<ThemeColors>({
    accent: "#d4af37",
    accentRgb: "212, 175, 55",
    glow: "#00f0ff",
    glowRgb: "0, 240, 255",
    starColors: ["#d4af37", "#e8c84a", "#00f0ff", "#fff", "#ccc", "#88ddff", "#ffe066", "#2d5016"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 400;
    const H = 480;
    canvas.width = W;
    canvas.height = H;

    colorsRef.current = getThemeColors();

    const refreshColors = () => {
      colorsRef.current = getThemeColors();
      // Regenerate star colors
      const tc = colorsRef.current;
      for (const s of starsRef.current) {
        s.color = tc.starColors[Math.floor(Math.random() * tc.starColors.length)];
      }
    };

    // Initialize points from silhouette
    pointsRef.current = SILHOUETTE.map(([x, y]) => ({
      x, y,
      baseX: x,
      baseY: y,
      vx: 0,
      vy: 0,
      size: 1.5 + Math.random() * 1.5,
      connections: [],
    }));

    // Stars
    const initColors = colorsRef.current;
    starsRef.current = Array.from({ length: 100 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 1.8 + 0.2,
      alpha: Math.random() * 0.7 + 0.15,
      speed: Math.random() * 2.5 + 0.5,
      phase: Math.random() * Math.PI * 2,
      color: initColors.starColors[Math.floor(Math.random() * initColors.starColors.length)],
    }));

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = W / rect.width;
      const scaleY = H / rect.height;
      mouseRef.current = {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    const onThemeChange = () => refreshColors();
    window.addEventListener("themechange", onThemeChange);

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      timeRef.current += 0.016;
      const t = timeRef.current;
      const mouse = mouseRef.current;
      const pts = pointsRef.current;
      const tc = colorsRef.current;

      // Update points — subtle breathing + cursor interaction
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const breathX = Math.sin(t * 0.8 + i * 0.3) * 1.2;
        const breathY = Math.cos(t * 0.6 + i * 0.2) * 0.8;
        let targetX = p.baseX + breathX;
        let targetY = p.baseY + breathY;

        const dx = targetX - mouse.x;
        const dy = targetY - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100 && dist > 0) {
          const force = (100 - dist) / 100;
          targetX += (dx / dist) * force * 18;
          targetY += (dy / dist) * force * 18;
        }

        p.x += (targetX - p.x) * 0.08;
        p.y += (targetY - p.y) * 0.08;
      }

      // Draw connections
      for (const [a, b] of CONNECTIONS) {
        if (a >= pts.length || b >= pts.length) continue;
        const pa = pts[a];
        const pb = pts[b];
        const dx = pa.x - pb.x;
        const dy = pa.y - pb.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const alpha = Math.max(0, 0.12 - d * 0.0008);

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(${tc.accentRgb}, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw points
      for (const p of pts) {
        ctx.save();
        ctx.globalAlpha = 0.15;
        ctx.shadowBlur = 10;
        ctx.shadowColor = tc.accent;
        ctx.fillStyle = tc.accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = tc.accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Core / chest glow
      const corePoint = pts[70];
      if (corePoint) {
        ctx.save();
        const coreGrad = ctx.createRadialGradient(corePoint.x, corePoint.y, 0, corePoint.x, corePoint.y, 25);
        coreGrad.addColorStop(0, `rgba(${tc.glowRgb}, 0.25)`);
        coreGrad.addColorStop(0.5, `rgba(${tc.glowRgb}, 0.05)`);
        coreGrad.addColorStop(1, "transparent");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(corePoint.x, corePoint.y, 25 + Math.sin(t * 2) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.6 + Math.sin(t * 2) * 0.2;
        ctx.fillStyle = tc.glow;
        ctx.beginPath();
        ctx.arc(corePoint.x, corePoint.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(corePoint.x, corePoint.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Eye glow
      const leftEye = { x: 190, y: 68 };
      const rightEye = { x: 210, y: 68 };
      const eyeBreathX = Math.sin(t * 0.8) * 0.5;
      const eDx = mouse.x - 200;
      const eDy = mouse.y - 68;
      const eDist = Math.sqrt(eDx * eDx + eDy * eDy);
      const eMax = 3;
      const eNx = eDist > 0 ? eDx / eDist : 0;
      const eNy = eDist > 0 ? eDy / eDist : 0;
      const eFactor = Math.min(eDist / 200, 1);
      const eOffX = eNx * eMax * eFactor + eyeBreathX;
      const eOffY = eNy * eMax * eFactor;

      for (const eye of [leftEye, rightEye]) {
        const ex = eye.x + eOffX;
        const ey = eye.y + eOffY;
        ctx.save();
        const eyeGrad = ctx.createRadialGradient(ex, ey, 0, ex, ey, 8);
        eyeGrad.addColorStop(0, `rgba(${tc.accentRgb}, 0.6)`);
        eyeGrad.addColorStop(0.5, `rgba(${tc.accentRgb}, 0.15)`);
        eyeGrad.addColorStop(1, "transparent");
        ctx.fillStyle = eyeGrad;
        ctx.beginPath();
        ctx.arc(ex, ey, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = tc.accent;
        ctx.beginPath();
        ctx.arc(ex, ey, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(ex, ey, 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Ground reflection
      ctx.save();
      const groundGrad = ctx.createRadialGradient(200, 430, 0, 200, 430, 80);
      groundGrad.addColorStop(0, `rgba(${tc.accentRgb}, 0.06)`);
      groundGrad.addColorStop(1, "transparent");
      ctx.fillStyle = groundGrad;
      ctx.beginPath();
      ctx.ellipse(200, 430, 80, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Stars
      for (const s of starsRef.current) {
        const twinkle = 0.3 + 0.7 * Math.sin(t * s.speed + s.phase);
        const a = s.alpha * twinkle;

        const sdx = s.x - mouse.x;
        const sdy = s.y - mouse.y;
        const sd = Math.sqrt(sdx * sdx + sdy * sdy);
        let sx = s.x;
        let sy = s.y;
        if (sd < 60 && sd > 0) {
          const f = (60 - sd) / 60;
          sx += (sdx / sd) * f * 20;
          sy += (sdy / sd) * f * 20;
        }

        ctx.save();
        ctx.globalAlpha = a;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 0.4;
        const sz = s.size * 1.5;
        ctx.beginPath();
        ctx.moveTo(sx - sz, sy);
        ctx.lineTo(sx + sz, sy);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx, sy - sz);
        ctx.lineTo(sx, sy + sz);
        ctx.stroke();
        ctx.globalAlpha = a * 0.4;
        ctx.shadowBlur = 4;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("themechange", onThemeChange);
    };
  }, []);

  return (
    <div className="relative w-[320px] h-[400px] sm:w-[380px] sm:h-[460px] select-none">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
