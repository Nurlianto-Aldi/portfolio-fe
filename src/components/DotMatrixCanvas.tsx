"use client";

import { useEffect, useRef } from "react";

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  size: number;
  intensity: number;
}

export function DotMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const spacing = 24;
      for (let r = 0; r < Math.ceil(height / spacing); r++) {
        for (let c = 0; c < Math.ceil(width / spacing); c++) {
          const baseX = c * spacing + 12;
          const baseY = r * spacing + 12;
          dots.push({ baseX, baseY, x: baseX, y: baseY, size: 1.25, intensity: 0 });
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", buildGrid);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const dotBase = styles.getPropertyValue("--dot-base").trim() || "rgba(51, 65, 85, 0.14)";
      const dotGlow = styles.getPropertyValue("--dot-glow").trim() || "rgba(234, 88, 12, 0.72)";

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetIntensity = 0;
        let targetX = d.baseX;
        let targetY = d.baseY;

        if (pointer.active) {
          const dx = d.baseX - pointer.x;
          const dy = d.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const force = 1 - dist / 145;
            targetIntensity = force * force;
            if (dist > 1) {
              targetX = d.baseX + (dx / dist) * (force * 5.5);
              targetY = d.baseY + (dy / dist) * (force * 5.5);
            }
          }
        }

        d.intensity += (targetIntensity - d.intensity) * 0.14;
        d.x += (targetX - d.x) * 0.16;
        d.y += (targetY - d.y) * 0.16;
        d.size += (1.25 + d.intensity * 1.9 - d.size) * 0.16;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = dotBase;
        ctx.fill();

        if (d.intensity > 0.02) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
          ctx.globalAlpha = d.intensity * 0.85;
          ctx.fillStyle = dotGlow;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      frameId = requestAnimationFrame(render);
    };

    buildGrid();
    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", buildGrid);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}
